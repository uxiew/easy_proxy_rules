import fs from 'fs';
const W='/Users/bing/xdw/easy_proxy_rules/.nodeprobe';
const dec=s=>{try{return decodeURIComponent(s)}catch{return s}};
function parseURI(line){
  const m=line.match(/^([a-z0-9]+):\/\/(.*)$/i); if(!m) return null;
  const scheme=m[1].toLowerCase(); let rest=m[2];
  let tag='';
  const hash=rest.indexOf('#'); if(hash>=0){tag=dec(rest.slice(hash+1));rest=rest.slice(0,hash);}
  if(scheme==='vmess'){
    let j; try{j=JSON.parse(Buffer.from(rest,'base64').toString('utf8'))}catch{return null}
    const o={type:'vmess',tag:tag||`vmess ${j.add}`,server:j.add,server_port:parseInt(j.port),uuid:j.id,security:j.scy||'auto',alter_id:parseInt(j.aid||0)};
    if(j.net==='ws'){o.transport={type:'ws',path:j.path||'/',headers:j.host?{Host:j.host}:{}};}
    else if(j.net==='grpc'){o.transport={type:'grpc',service_name:j.path||''};}
    else if(j.net==='h2'){o.transport={type:'http',path:j.path||'/',host:j.host?[j.host]:undefined};}
    if(j.tls==='tls'){o.tls={enabled:true,server_name:j.sni||j.host||j.add,insecure:true};}
    return o;
  }
  const qidx=rest.indexOf('?');
  let main=rest, query='';
  if(qidx>=0){main=rest.slice(0,qidx);query=rest.slice(qidx+1);}
  const params={}; query.split('&').filter(Boolean).forEach(kv=>{const i=kv.indexOf('=');if(i<0)params[kv]='';else params[kv.slice(0,i)]=dec(kv.slice(i+1));});
  const at=main.lastIndexOf('@'); if(at<0) return null;
  const userinfo=main.slice(0,at), hostport=main.slice(at+1);
  const colon=hostport.lastIndexOf(':');
  const server=hostport.slice(0,colon), port=parseInt(hostport.slice(colon+1));
  if(!server||!port) return null;
  const o={type:scheme,tag:tag||`${scheme} ${server}:${port}`,server,server_port:port};
  if(scheme==='vless'){o.uuid=userinfo;}
  else if(scheme==='trojan'){o.password=dec(userinfo);}
  else if(scheme==='ss'){
    let method,pass;
    if(userinfo.includes(':')){[method,pass]=userinfo.split(':');}
    else{try{const d=Buffer.from(userinfo,'base64').toString('utf8');const i=d.indexOf(':');method=d.slice(0,i);pass=d.slice(i+1);}catch{return null}}
    o.method=method;o.password=dec(pass);
  } else if(scheme==='hysteria2'||scheme==='hy2'){o.type='hysteria2';o.password=dec(userinfo);}
  else if(scheme==='anytls'){o.password=dec(userinfo);}
  else return null;
  const net=params.type||params.net||'tcp';
  if(net==='ws'){o.transport={type:'ws',path:params.path||'/',headers:params.host?{Host:params.host}:{}};}
  else if(net==='grpc'){o.transport={type:'grpc',service_name:params.serviceName||params['grpc-service-name']||params.path||''};}
  else if(net==='http'||net==='h2'){o.transport={type:'http',path:params.path||'/',host:params.host?[params.host]:undefined};}
  const sec=(params.security||'').toLowerCase();
  if(sec==='tls'||sec==='reality'){
    o.tls={enabled:true,server_name:params.sni||params.host||server,insecure:true};
    if(params.fp)o.tls.utls={enabled:true,fingerprint:params.fp};
    if(sec==='reality'){o.tls.reality={enabled:true,public_key:params.pbk||'',short_id:params.sid||''};}
  }
  if(params.flow)o.flow=params.flow;
  return o;
}
const files=process.argv.slice(2);
for(const f of files){
  let raw=fs.readFileSync(f,'utf8').trim(); let t=raw;
  try{const b=Buffer.from(raw.replace(/\s/g,''),'base64').toString('utf8');if(/^[a-z0-9]+:\/\//im.test(b))t=b;}catch{}
  const lines=t.split('\n').map(x=>x.trim()).filter(x=>/^[a-z0-9]+:\/\//i.test(x));
  const nodes=[]; let bad=0;
  lines.forEach(l=>{const o=parseURI(l); if(o&&o.server&&o.server_port)nodes.push(o); else bad++;});
  const name=f.split('/').pop().replace(/\W/g,'_');
  fs.writeFileSync(`${W}/sb_${name}.json`,JSON.stringify(nodes,null,1));
  console.log(`${name}: URI ${lines.length} -> sing-box 节点 ${nodes.length} (解析失败 ${bad})`);
  const p={};nodes.forEach(n=>p[n.type]=(p[n.type]||0)+1);console.log('  协议:',JSON.stringify(p));
}
