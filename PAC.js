// 系统代理 PAC 脚本（供 Clash Party / Clash Verge 系统代理 PAC 模式使用）
// 优化：仅在 host 为纯 IPv4 字面量时才调用 isInNet，彻底消除浏览器对域名触发同步 DNS 解析卡顿；
//       末尾不附加 `; DIRECT;` 退路，防止本地代理进程崩溃时 Claude / ChatGPT 请求静默直连泄漏真实 IP。

const DIRECT_DOMAINS = [
  'localhost',
  '*.local',
  '*.lan',
  '*.home',
  '*.ts.net',
  '*.cn',
  '*.baidu.com',
  '*.qq.com',
  '*.weixin.qq.com',
  '*.wechat.com',
  '*.tencent.com',
  '*.gtimg.com',
  '*.aliyun.com',
  '*.aliyuncs.com',
  '*.taobao.com',
  '*.tmall.com',
  '*.jd.com',
  '*.alipay.com',
  '*.bilibili.com',
  '*.douyin.com',
  '*.bytedance.com',
  '*.feishu.cn',
  '*.dingtalk.com',
  '*.zhihu.com',
  '*.163.com',
  '*.weibo.com',
  '*.meituan.com',
  '*.dianping.com',
  '*.amap.com',
  '*.ctrip.com',
  '*.xiaomi.com',
  '*.huawei.com',
  '*.apple.com.cn',
];

const IPV4_LITERAL_RE = /^\d{1,3}(?:\.\d{1,3}){3}$/;

function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || host === '::1') {
    return 'DIRECT';
  }
  if (IPV4_LITERAL_RE.test(host)) {
    if (
      isInNet(host, '127.0.0.0', '255.0.0.0') ||
      isInNet(host, '10.0.0.0', '255.0.0.0') ||
      isInNet(host, '172.16.0.0', '255.240.0.0') ||
      isInNet(host, '192.168.0.0', '255.255.0.0') ||
      isInNet(host, '100.64.0.0', '255.192.0.0')
    ) {
      return 'DIRECT';
    }
  }
  for (let i = 0; i < DIRECT_DOMAINS.length; i++) {
    if (shExpMatch(host, DIRECT_DOMAINS[i])) {
      return 'DIRECT';
    }
  }
  return 'PROXY 127.0.0.1:%mixed-port%; SOCKS5 127.0.0.1:%mixed-port%';
}
