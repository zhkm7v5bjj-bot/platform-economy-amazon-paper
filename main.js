
const progress = document.createElement('div');
progress.style.cssText = 'position:fixed;left:0;top:0;height:4px;background:#c0643b;z-index:9999;width:0;box-shadow:0 1px 8px rgba(192,100,59,.35)';
document.body.appendChild(progress);
window.addEventListener('scroll',()=>{const h=document.documentElement;const pct=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;progress.style.width=pct+'%';});
