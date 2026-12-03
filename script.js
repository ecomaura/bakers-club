const WA='919999999999'; // <- replace with your WhatsApp number (country code + number, no + or spaces)
const I={
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
insta:'<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
cake:'<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1M2 21h20M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01"/>',
heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.7a1 1 0 0 0-.2-.6l-3-3.7a1 1 0 0 0-.8-.4H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.4-6.6"/>',
arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
wa:'<path class="f" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.05 21.8h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88ZM20.5 3.49A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.44-8.42Z"/>'};
const ic=n=>`<svg class="ico${n==='wa'?' fill':''}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const pages=[['index.html','Home'],['cakes.html','Cakes'],['order.html','Custom orders'],['about.html','Our story']];
const cur=document.body.dataset.page;
document.getElementById('hdr').outerHTML=`<header class="hdr"><div class="wrap"><a class="logo" href="index.html"><i>${ic('cake')}</i>Baker&rsquo;s Club</a>
<button class="burger" aria-label="Menu" aria-expanded="false">${ic('menu')}</button>
<nav class="nav">${pages.map(p=>`<a href="${p[0]}"${p[0]===cur?' aria-current="page"':''}>${p[1]}</a>`).join('')}<a class="btn" href="${wa('Hi Baker\u2019s Club! I\u2019d like to place an order.')}" target="_blank" rel="noopener">${ic('wa')}Order</a></nav></div></header>`;
document.getElementById('ftr').outerHTML=`<footer class="ftr"><div class="wrap"><div class="grid"><div><a class="logo" href="index.html" style="color:#fff"><i>${ic('cake')}</i>Baker&rsquo;s Club</a><p style="margin-top:1rem;opacity:.8">Small-batch cakes, baked to order and finished by hand.</p></div>
<div><h3>Explore</h3><ul>${pages.map(p=>`<li><a href="${p[0]}">${p[1]}</a></li>`).join('')}</ul></div>
<div><h3>Say hello</h3><ul><li>${ic('wa')}<a href="${wa('Hi Baker\u2019s Club!')}" target="_blank" rel="noopener">WhatsApp us</a></li><li>${ic('phone')}+91 99999 99999</li><li>${ic('insta')}@bakersclub</li><li>${ic('pin')}Your address, City</li><li>${ic('clock')}Daily, 10am to 8pm</li></ul></div></div>
<small>&copy; ${new Date().getFullYear()} Baker&rsquo;s Club. Baked with butter.</small></div></footer>
<a class="fab" aria-label="Chat on WhatsApp" href="${wa('Hi Baker\u2019s Club! I have a question.')}" target="_blank" rel="noopener">${ic('wa')}</a>`;
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',ic(e.dataset.i)));
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const b=document.querySelector('.burger'),n=document.querySelector('.nav');
b.onclick=()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.innerHTML=ic(o?'x':'menu')};
const f=document.getElementById('orderForm');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
const m=`Hi Baker\u2019s Club! I\u2019d like to order a cake.\n\nName: ${d.get('name')}\nCake: ${d.get('cake')}\nWeight: ${d.get('weight')}\nNeeded on: ${d.get('date')}\nEggless: ${d.get('eggless')?'Yes':'No'}\nMessage on cake / notes: ${d.get('notes')||'-'}`;
window.open(wa(m),'_blank')};
