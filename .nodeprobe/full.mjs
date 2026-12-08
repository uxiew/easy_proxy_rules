import fs from 'fs';
import { execSync, spawn } from 'child_process';
const MH="/Users/bing/Library/Application Support/v2rayN/bin/mihomo/mihomo";
const W="/Users/bing/xdw/easy_proxy_rules/.nodeprobe";
let base=25000;
for(const f of process.argv.slice(2)){
  const raw=fs.readFileSync(f,'utf8');
  const lines=raw.split('\n');
  const s=lines.findIndex(l=>/^proxies:/.test(l));
  const e=lines.findIndex((l,i)=>i>s&&/^(proxy-groups|rules|rule-providers|mixed-port|port|mode|log-level):/.test(l));
  const tag=f.split('/').pop().replace(/\W/g,'_');
  console.log(`\n===== ${tag} =====`);
  if(s<0){console.log('  无 proxies 段');continue}
  const block=lines.slice(s,e<0?undefined:e).join('\n');
  // 节点条目起始：行首 "- name:" 或 "  - name:"（兼容两种缩进），排除 servername/grpc-service-name
  const names=[...block.matchAll(/^\s*-?\s*name:\s*(.+)$/gm)]
    .map(x=>x[1].trim().replace(/^["']|["']$/g,''))
    .filter(n=>!/\s/.test(n.replace(/[\u{1F300}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}]/gu,'').replace(/[|_\-./]/g,''))||true);
  // 去重保序
  const uniq=[...new Set(names)];
  console.log('  解析节点数:',uniq.length,'| 前3:',uniq.slice(0,3).join(' / '));
  if(!uniq.length) continue;
  const dir=`${W}/f_${tag}`; fs.mkdirSync(dir,{recursive:true});
  const esc=n=>`"${n.replace(/\\/g,'\\\\').replace(/"/g,'\\"')}"`;
  // 校验整体可加载
  const port=base++;
  const cfgAll=`mixed-port: ${port}\nmode: rule\nlog-level: silent\nipv6: false\n${block}\nproxy-groups:\n  - name: G\n    type: select\n    proxies:\n${uniq.map(n=>`      - ${esc(n)}`).join('\n')}\nrules:\n  - MATCH,G\n`;
  const cfAll=`${dir}/all.yaml`; fs.writeFileSync(cfAll,cfgAll);
  let chk='';
  try{chk=execSync(`"${MH}" -d "${dir}" -f "${cfAll}" -t 2>&1`,{encoding:'utf8'});}catch(e){chk='ERR '+e.message;}
  if(/test failed/.test(chk)){console.log('  配置校验失败:',chk.split('\n').filter(l=>/error/.test(l)).slice(0,2).join(' | '));continue}
  // 逐节点测试：用 url-test 组 + 外部控制器切换
  const ctl=base++;
  const cfg=`mixed-port: ${port}\nexternal-controller: 127.0.0.1:${ctl}\nmode: rule\nlog-level: silent\nipv6: false\n${block}\nproxy-groups:\n  - name: G\n    type: select\n    proxies:\n${uniq.map(n=>`      - ${esc(n)}`).join('\n')}\nrules:\n  - MATCH,G\n`;
  const cf=`${dir}/c.yaml`; fs.writeFileSync(cf,cfg);
  const p=spawn(MH,['-d',dir,'-f',cf],{stdio:'ignore'});
  await new Promise(r=>setTimeout(r,3000));
  const curlP=`env -u http_proxy -u https_proxy -u HTTP_PROXY -u HTTPS_PROXY curl -s -m 10 -x http://127.0.0.1:${port}`;
  const ok=[]; const fail=[];
  for(const n of uniq){
    try{ execSync(`curl -s -m 5 -X PUT "http://127.0.0.1:${ctl}/proxies/G" -H "Content-Type: application/json" -d '{"name":${JSON.stringify(n)}}'`,{encoding:'utf8'}); }catch{}
    let code='FAIL',ms=0;
    try{const o=execSync(`${curlP} -o /dev/null -w "%{http_code}|%{time_total}" https://www.gstatic.com/generate_204`,{encoding:'utf8'}).trim();
      const [c,t]=o.split('|'); code=c; ms=Math.round(parseFloat(t)*1000);}catch{}
    if(code==='204'||code==='200') ok.push({n,ms}); else fail.push(n);
  }
  ok.sort((a,b)=>a.ms-b.ms);
  console.log(`  可用: ${ok.length}/${uniq.length}  (${(ok.length/uniq.length*100).toFixed(1)}%)`);
  if(ok.length){console.log('  --- 可用节点 ---');ok.slice(0,12).forEach(x=>console.log(`    ${String(x.ms).padStart(5)}ms  ${x.n}`));}
  try{p.kill('SIGKILL');}catch{}
  await new Promise(r=>setTimeout(r,500));
  fs.writeFileSync(`${W}/res_${tag}.json`,JSON.stringify({ok,fail},null,1));
}
