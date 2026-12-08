import fs from 'fs';
import { execSync, spawn } from 'child_process';
const MH="/Users/bing/Library/Application Support/v2rayN/bin/mihomo/mihomo";
const W="/Users/bing/xdw/easy_proxy_rules/.nodeprobe";
let base=23000;
for(const f of process.argv.slice(2)){
  const raw=fs.readFileSync(f,'utf8');
  const lines=raw.split('\n');
  const s=lines.findIndex(l=>/^proxies:/.test(l));
  const e=lines.findIndex((l,i)=>i>s&&/^(proxy-groups|rules|rule-providers|mixed-port|port|mode|log-level):/.test(l));
  console.log(`\n===== ${f.split('/').pop()} =====`);
  if(s<0){console.log('  未找到 proxies 段');continue}
  const block=lines.slice(s,e<0?undefined:e).join('\n');
  const names=[...block.matchAll(/name:\s*"?([^",}\n]+)/g)].map(x=>x[1].trim()).filter(n=>n&&!n.includes(':'));
  console.log('  节点数:',names.length);
  if(!names.length) continue;
  const dir=`${W}/mh_${f.split('/').pop().replace(/\W/g,'_')}`;
  fs.mkdirSync(dir,{recursive:true});
  const port=base++;
  const cfg=`mixed-port: ${port}\nmode: rule\nlog-level: silent\nipv6: false\n${block}\nproxy-groups:\n  - name: G\n    type: select\n    proxies:\n${names.slice(0,150).map(n=>`      - "${n.replace(/"/g,'')}"`).join('\n')}\nrules:\n  - MATCH,G\n`;
  const cf=`${dir}/c.yaml`; fs.writeFileSync(cf,cfg);
  const p=spawn(MH,['-d',dir,'-f',cf],{stdio:'ignore'});
  await new Promise(r=>setTimeout(r,3000));
  let code='FAIL',ip='-';
  try{code=execSync(`env -u http_proxy -u https_proxy -u HTTP_PROXY -u HTTPS_PROXY curl -s -m 12 -x http://127.0.0.1:${port} -o /dev/null -w "%{http_code}" https://www.gstatic.com/generate_204`,{encoding:'utf8'}).trim();}catch{}
  if(code==='204'||code==='200'){try{const j=JSON.parse(execSync(`env -u http_proxy -u https_proxy -u HTTP_PROXY -u HTTPS_PROXY curl -s -m 12 -x http://127.0.0.1:${port} https://ipinfo.io/json`,{encoding:'utf8'}));ip=j.country+' | '+(j.org||'').slice(0,35)+' | '+j.ip;}catch{ip='ip fail';}}
  console.log(`  默认节点: http=${code} 出口=${ip}`);
  try{p.kill('SIGKILL');}catch{}
  await new Promise(r=>setTimeout(r,500));
}
