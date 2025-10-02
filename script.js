// Partículas animadas
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
for (let i = 0; i < 50; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedX: Math.random() * 0.5 - 0.25,
        speedY: Math.random() * 0.5 - 0.25
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(0, 102, 204, 0.1)';
    
    particles.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
    });
    
    requestAnimationFrame(animateParticles);
}
animateParticles();

// Animação dos contadores
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Observador de interseção para os contadores
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
            });
            observer.unobserve(entry.target);
        }
    });
});

observer.observe(document.querySelector('.estatisticas'));

// Carousel de depoimentos
const depoimentos = document.querySelectorAll('.depoimento');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentIndex = 0;

function showDepoimento(index) {
    depoimentos.forEach(depoimento => depoimento.classList.remove('active'));
    depoimentos[index].classList.add('active');
    currentIndex = index;
}

nextBtn.addEventListener('click', () => {
    let nextIndex = (currentIndex + 1) % depoimentos.length;
    showDepoimento(nextIndex);
});

prevBtn.addEventListener('click', () => {
    let prevIndex = (currentIndex - 1 + depoimentos.length) % depoimentos.length;
    showDepoimento(prevIndex);
});

// Auto-rotate do carousel
setInterval(() => {
    let nextIndex = (currentIndex + 1) % depoimentos.length;
    showDepoimento(nextIndex);
}, 5000);

// Ajustar canvas quando a janela for redimensionada
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});


// Otimizar partículas para mobile
function optimizeParticlesForMobile() {
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 20 : 50; // Reduzir partículas em mobile
    
    // Limpar partículas existentes
    particles.length = 0;
    
    // Adicionar novas partículas otimizadas
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: isMobile ? Math.random() * 1.5 + 0.5 : Math.random() * 2 + 1,
            speedX: (Math.random() * 0.5 - 0.25) * (isMobile ? 0.7 : 1),
            speedY: (Math.random() * 0.5 - 0.25) * (isMobile ? 0.7 : 1)
        });
    }
}

// Detectar touch events para melhor interação
document.addEventListener('touchstart', function() {}, {passive: true});

// Otimizar resize para mobile
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        optimizeParticlesForMobile();
    }, 250);
});

// Inicializar otimizações mobile
optimizeParticlesForMobile();