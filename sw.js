// 세기강업 AR 검수 v5.9.1 — 인터넷 없이 열기 위한 파일 (index.html과 같은 곳에 올리세요)
var N='segi-ar-v5.9.1',J='https://cdn.jsdelivr.net/npm/',P=J+'pdfjs-dist@3.11.174/';
var F=['./','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',J+'fflate@0.8.2/umd/index.js',J+'web-ifc@0.0.66/web-ifc-api-iife.js',J+'web-ifc@0.0.66/web-ifc.wasm',P+'build/pdf.min.js',P+'build/pdf.worker.min.js']
 .concat(['UniKS-UTF16-H','UniKS-UTF16-V','UniKS-UCS2-H','UniKS-UCS2-V','KSCms-UHC-H','KSCms-UHC-V','KSCms-UHC-HW-H','KSC-EUC-H','KSC-H','KSCpc-EUC-H','Adobe-Korea1-UCS2'].map(function(x){return P+'cmaps/'+x+'.bcmap'}))
 .concat(['LiberationSans-Regular.ttf','LiberationSans-Bold.ttf','FoxitFixed.pfb','FoxitSerif.pfb','FoxitSymbol.pfb','FoxitDingbats.pfb'].map(function(x){return P+'standard_fonts/'+x}));
self.addEventListener('install',function(e){e.waitUntil(caches.open(N).then(function(c){return Promise.all(F.map(function(u){return fetch(new Request(u,{cache:'reload'})).then(function(r){if(!r.ok)throw new Error(u);return c.put(u,r);});}));}).then(function(){return self.skipWaiting()}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('segi-ar-')===0&&x!==N}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}));});
self.addEventListener('fetch',function(e){var q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate'){var u=new URL(q.url),K=/\/(index\.html)?$/.test(u.pathname)?'./':u.origin+u.pathname; // 같은 주소의 다른 페이지(anchor.html 등)는 따로 저장
  e.respondWith(caches.open(N).then(function(c){return new Promise(function(ok){var d=false,t=setTimeout(old,4000);function old(){c.match(K).then(function(r){if(r&&!d){d=true;ok(r);}});}
  fetch(q).then(function(r){clearTimeout(t);if(r.ok)c.put(K,r.clone());if(!d){d=true;ok(r);}},function(){clearTimeout(t);c.match(K).then(function(r){if(!d){d=true;ok(r||Response.error());}});});});}));return;}
 if(q.url.indexOf(J)===0||q.url.indexOf('https://cdnjs.cloudflare.com/')===0)e.respondWith(caches.open(N).then(function(c){return c.match(q.url).then(function(r){return r||fetch(q).then(function(n){if(n.ok)c.put(q.url,n.clone());return n;});});}));
});
