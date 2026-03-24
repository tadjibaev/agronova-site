document.addEventListener('DOMContentLoaded',()=>{
    // Nav scroll
    const nav=document.getElementById('nav');
    window.addEventListener('scroll',()=>{
        nav.classList.toggle('scrolled',window.scrollY>50);
    });

    // Burger
    const burger=document.getElementById('burger');
    const navLinks=document.getElementById('navLinks');
    burger.addEventListener('click',()=>{
        burger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
        burger.classList.remove('active');
        navLinks.classList.remove('open');
    }));

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
        a.addEventListener('click',e=>{
            e.preventDefault();
            const t=document.querySelector(a.getAttribute('href'));
            if(t)window.scrollTo({top:t.offsetTop-70,behavior:'smooth'});
        });
    });

    // Scroll animations
    const obs=new IntersectionObserver(entries=>{
        entries.forEach(e=>{
            if(e.isIntersecting){
                const d=e.target.dataset.delay||0;
                setTimeout(()=>e.target.classList.add('visible'),+d);
                obs.unobserve(e.target);
            }
        });
    },{rootMargin:'0px 0px -60px 0px',threshold:0.1});
    document.querySelectorAll('[data-animate]').forEach(el=>obs.observe(el));

    // Counters
    const cObs=new IntersectionObserver(entries=>{
        entries.forEach(e=>{
            if(e.isIntersecting){
                const target=+e.target.dataset.count;
                const start=performance.now();
                const dur=1800;
                (function update(now){
                    const p=Math.min((now-start)/dur,1);
                    const ease=1-Math.pow(1-p,3);
                    e.target.textContent=Math.round(target*ease);
                    if(p<1)requestAnimationFrame(update);
                })(start);
                cObs.unobserve(e.target);
            }
        });
    },{threshold:.5});
    document.querySelectorAll('[data-count]').forEach(el=>cObs.observe(el));

    // Contact form
    const form=document.getElementById('contactForm');
    form.addEventListener('submit',e=>{
        e.preventDefault();
        const btn=form.querySelector('.btn');
        const orig=btn.textContent;
        btn.textContent='Отправлено!';
        btn.style.background='#10B981';
        setTimeout(()=>{btn.textContent=orig;btn.style.background='';form.reset()},2500);
    });

    // Parallax hero
    const heroContent=document.querySelector('.hero-content');
    window.addEventListener('scroll',()=>{
        const s=window.scrollY;
        if(s<window.innerHeight&&heroContent){
            heroContent.style.transform=`translateY(${s*.1}px)`;
            heroContent.style.opacity=1-s/window.innerHeight*.5;
        }
    });
});
