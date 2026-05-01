// 1. Sahifa yuklanganda elementlarning sekin chiqib kelishi (Scroll Animation)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Sinf kartalari va matnlarga animatsiya berish
document.querySelectorAll('.class-card, .about-card, .feat-item').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease-out";
    observer.observe(el);
});

// 2. Neon tugmalarga bosganda "to'lqin" (ripple) effekti
document.querySelectorAll('.neon-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;

        let ripple = document.createElement('span');
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple-effect');
        
        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// 3. Sinf tugmalariga bosganda maxsus effekt
document.querySelectorAll('.class-card').forEach(card => {
    card.addEventListener('click', function() {
        // Avval hamma kartalardan 'active' klassini olib tashlaymiz
        document.querySelectorAll('.class-card').forEach(c => c.style.background = "white");
        
        // Bosilgan kartani ko'k neon rangga o'tkazamiz (image_652564.png dagi kabi)
        this.style.background = "#4a90e2";
        this.style.color = "white";
        
        const sinf = this.querySelector('h3').innerText;
        alert(sinf + "-sinf darsliklari bo'limiga xush kelibsiz!");
    });
});