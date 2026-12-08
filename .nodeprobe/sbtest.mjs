import fs from 'fs';
import { execSync, spawn } from 'child_process';
const SB="/Users/bing/Library/Application Support/v2rayN/bin/sing_box/sing-box";
const W="/Users/bing/xdw/easy_proxy_rules/.nodeprobe";
let base=26000;
for(const f of process.argv.slice(2)){
  const nodes=JSON.parse(fs.readFileSync(f,'utf8'));
  const tag=f.split('/').pop();
  console.log(`\n===== ${tag} (${nodes.length} 节点) =====`);
  let i=0; const out=[]; const conc=6;
  const testOne=async(n,idx)=>{
    const port=base+idx;
    const cfg={log:{level:'error'},dns:{servers:[{type:'udp',tag:'d1',server:'223.5.5.5'}]},
      inbounds:[{type:'mixed',tag:'in',listen:'127.0.0.1',listen_port:port}],
      outbounds:[{...n,tag:'p'},{type:'direct',tag:'direct'}],
      route:{final:'p',rules:[{ip_is_private:true,outbound:'direct'}]}};
    const cf=`${W}/t_${tag}_${idx}.json`; fs.writeFileSync(cf,JSON.stringify(cfg));
    const p=spawn(SB,['run','-c',cf],{stdio:'ignore'});
    await new Promise(r=>setTimeout(r,1300));
    const r={tag:n.tag,type:n.type,server:n.server,port:n.server_port,ok:false};
    try{const o=execSync(`env -u http_proxy -u https_proxy -u HTTP_PROXY -u HTTPS_PROXY curl -s -m 11 -x http://127.0.0.1:${port} -o /dev/null -w "%{http_code}|%{time_total}" https://www.gstatic.com/generate_204`,{encoding:'utf8',timeout:15000}).trim();
      const [c,t]=o.split('|'); r.code=c; r.ms=Math.round(parseFloat(t)*1000); r.ok=(c==='204'||c==='200');}catch{r.err='fail';}
    if(r.ok){try{const j=JSON.parse(execSync(`env -u http_proxy -u https_proxy -u HTTP_PROXY -u HTTPS_PROXY curl -s -m 11 -x http://127.0.0.1:${port} https://ipinfo.io/json`,{encoding:'utf8',timeout:15000}));r.country=j.country;r.ip=j.ip;r.org=(j.org||'').slice(0,32);}catch{}}
    try{p.kill('SIGKILL');}catch{}
    await new Promise(r=>setTimeout(r,200));
    try{fs.unlinkSync(cf);}catch{}
    return r;
  };
  await Promise.all(Array.from({length:conc},async()=>{while(i<nodes.length){const k=i++;out.push(await testOne(nodes[k],k));}}));
  const ok=out.filter(x=>x.ok).sort((a,b)=>a.ms-b.ms);
  console.log(`  可用: ${ok.length}/${out.length}  (${(ok.length/out.length*100).toFixed(1)}%)`);
  ok.forEach(x=>console.log(`    ${String(x.ms).padStart(5)}ms  ${(x.country||'?').padEnd(3)} ${x.type.padEnd(10)} ${x.server}:${x.port}  ${x.org||''}`));
  fs.writeFileSync(`${W}/res_${tag}.json`,JSON.stringify(out,null,1));
  base+=100;
}
