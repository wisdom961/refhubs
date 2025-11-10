// Smooth scroll for internal links (works across pages if same folder)
document.addEventListener('click', function(e){
    const el = e.target;
    if(el.tagName === 'A' && el.getAttribute('href')?.startsWith('#')){
      e.preventDefault();
      const target = document.querySelector(el.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
  
  // Tiny reveal animation for cards (works on page load)
  document.addEventListener('DOMContentLoaded', ()=>{
    const cards = document.querySelectorAll('.card, .blog-post');
    cards.forEach((c, i)=>{
      setTimeout(()=>{ c.style.opacity=1; c.style.transform='translateY(0)'; c.style.transition='all .5s cubic-bezier(.2,.8,.2,1)'; }, 120*i);
    });
  });
  