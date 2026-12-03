// VERSION: v20261203-1
// 優佳人力資源 v2 - 前端共用設定（未來若更換部署網址，只改這裡即可）
window.YOUJIA_CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/AKfycbxXs2mDh1cZYy64cFJ87VGqiTl49wbTlPudoevmojhudp0diUZhffLrRWfkC8ZzRGef/exec',
  LIFF_ID: '2010283197-bzuS2WUI',
  VERSION: 'v20261203-1'
};

// 通用 GET 呼叫
window.apiGet = async function (params) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(window.YOUJIA_CONFIG.GAS_URL + '?' + qs, { method: 'GET', redirect: 'follow' });
  return await res.json();
};

// 通用 POST 呼叫（使用 text/plain 避免 GAS CORS 預檢失敗）
window.apiPost = async function (payload) {
  const res = await fetch(window.YOUJIA_CONFIG.GAS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow'
  });
  return await res.json();
};
