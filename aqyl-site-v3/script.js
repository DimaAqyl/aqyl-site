const wa = `https://wa.me/${AQYL.phone}?text=${encodeURIComponent(AQYL.whatsappText)}`;
document.querySelectorAll('[data-wa]').forEach(a => a.href = wa);
const burger=document.querySelector('.burger'), mobile=document.querySelector('.mobile-nav');
burger?.addEventListener('click',()=>mobile.classList.toggle('open'));
mobile?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));
