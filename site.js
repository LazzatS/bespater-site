(()=>{const L=['ru','kk','en'],root=document.documentElement;
const pick=()=>{const h=location.hash.slice(1);if(L.includes(h))return h;for(const n of navigator.languages||[]){const c=n.slice(0,2).toLowerCase();if(L.includes(c))return c}return 'en'};
const show=()=>{const k=pick();root.lang=k;
document.querySelectorAll('[data-l]').forEach(e=>e.classList.toggle('on',e.dataset.l===k));
document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
document.querySelectorAll('a[data-keep]').forEach(a=>{a.hash=k});
const t=document.querySelector('[data-l].on[data-title]');if(t)document.title=t.dataset.title};
addEventListener('hashchange',show);show()})();
