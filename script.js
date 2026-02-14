// ========== OBTENER ELEMENTOS DEL DOM ==========
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const successMessage = document.getElementById('successMessage');
const question = document.getElementById('question');
const buttonsContainer = document.getElementById('buttonsContainer');
const card = document.getElementById('card');
const title = document.getElementById('title');
const effectsContainer = document.getElementById('effectsContainer');

// ========== VARIABLES GLOBALES ==========
let yesScale = 1;
let noScale = 1;
let clickCount = 0;
let particlesArray = [];
let animationFrame;
let gradientInterval;
let confettiInterval;

// Colores y gradientes
const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
];

// Frases para el botón NO
const noPhrases = [
    '¿Segura?',
    '¡Piénsalo!',
    '¿En serio?',
    '¡Otra vez!',
    'Mira el SÍ',
    '¡Última!',
    'Ya cede...',
    'No te rindas',
    '¡Casi!',
    'Un poco más',
    '¡Ya falta!',
    '¡SÍ! ¡SÍ!'
];

// Símbolos para efectos
const symbols = ['✨', '⭐', '🌟', '💫', '⚡', '🎉', '🎊', '✨'];

// ========== CONFIGURAR CANVAS ==========
function setupCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', setupCanvas);
setupCanvas();

// ========== CLASE PARTÍCULA ==========
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = `rgba(255, 255, 255, ${Math.random() * 0.5})`;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
        }
    }
    
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// ========== INICIALIZAR PARTÍCULAS ==========
function initParticles() {
    particlesArray = [];
    for (let i = 0; i < 100; i++) {
        particlesArray.push(new Particle());
    }
}

// ========== ANIMAR PARTÍCULAS ==========
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    
    animationFrame = requestAnimationFrame(animateParticles);
}

// ========== CREAR EFECTO DE PARTÍCULAS ==========
function createEffectParticles(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'effect-particle';
            particle.style.left = `${x + (Math.random() - 0.5) * 100}px`;
            particle.style.top = `${y + (Math.random() - 0.5) * 100}px`;
            particle.style.fontSize = `${Math.random() * 30 + 20}px`;
            particle.style.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
            particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            effectsContainer.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }, i * 30);
    }
}

// ========== CREAR ONDA EXPANSIVA ==========
function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'effect-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.transform = 'translate(-50%, -50%)';
    effectsContainer.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 1000);
}

// ========== CREAR CONFETI ==========
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'effect-confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.top = '-10px';
            confetti.style.width = `${Math.random() * 15 + 5}px`;
            confetti.style.height = `${Math.random() * 15 + 5}px`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.opacity = Math.random() * 0.7 + 0.3;
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confetti.style.animationDuration = `${Math.random() * 2 + 2}s`;
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;
            effectsContainer.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 20);
    }
}

// ========== INICIAR CONFETI CONTINUO ==========
function startConfetti() {
    if (confettiInterval) clearInterval(confettiInterval);
    confettiInterval = setInterval(createConfetti, 300);
    
    setTimeout(() => {
        if (confettiInterval) clearInterval(confettiInterval);
    }, 10000);
}

// ========== CAMBIAR GRADIENTE DE FONDO ==========
function changeGradient() {
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
    document.body.style.background = randomGradient;
}

// ========== INICIAR CAMBIO DE GRADIENTES ==========
function startGradientChange() {
    if (gradientInterval) clearInterval(gradientInterval);
    gradientInterval = setInterval(changeGradient, 800);
    
    setTimeout(() => {
        if (gradientInterval) clearInterval(gradientInterval);
    }, 10000);
}

// ========== CELEBRACIÓN PRINCIPAL ==========
function celebrate() {
    // Animar salida de botones y pregunta
    buttonsContainer.style.transition = 'all 0.6s ease';
    question.style.transition = 'all 0.6s ease';
    
    buttonsContainer.style.opacity = '0';
    buttonsContainer.style.transform = 'scale(0.7) translateY(50px)';
    question.style.opacity = '0';
    question.style.transform = 'translateY(-50px)';
    
    setTimeout(() => {
        buttonsContainer.style.display = 'none';
        question.style.display = 'none';
        
        // Mostrar mensaje de éxito
        successMessage.style.display = 'block';
        
        // Cambiar título
        title.textContent = '🎉 ¡FELICIDADES! 🎉';
        
        // Efectos de celebración
        createRipple(window.innerWidth / 2, window.innerHeight / 2);
        createEffectParticles(window.innerWidth / 2, window.innerHeight / 2, 30);
        startConfetti();
        startGradientChange();
        
        // Crear múltiples ondas
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createRipple(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight
                );
            }, i * 200);
        }
        
    }, 600);
}

// ========== EVENTO BOTÓN SÍ ==========
btnYes.addEventListener('click', (e) => {
    const rect = btnYes.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    createRipple(e.clientX, e.clientY);
    createEffectParticles(x, y, 20);
    celebrate();
});

// ========== EVENTO BOTÓN NO ==========
btnNo.addEventListener('click', (e) => {
    clickCount++;
    
    const rect = btnNo.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    // Efectos visuales
    createRipple(e.clientX, e.clientY);
    createEffectParticles(x, y, 8);
    
    // Cambiar gradiente
    changeGradient();
    
    // Animar tarjeta
    card.classList.add('shake');
    setTimeout(() => card.classList.remove('shake'), 500);
    
    // Reducir tamaño del botón NO
    noScale = Math.max(0.3, noScale - 0.12);
    btnNo.style.transform = `scale(${noScale})`;
    
    // Aumentar tamaño del botón SÍ
    yesScale = Math.min(2.8, yesScale + 0.18);
    btnYes.style.transform = `scale(${yesScale})`;
    
    // Cambiar texto del botón NO
    if (clickCount <= noPhrases.length) {
        btnNo.querySelector('.btn-text').textContent = noPhrases[clickCount - 1];
    } else {
        btnNo.querySelector('.btn-text').textContent = '¡YA! 😅';
    }
    
    // Si el botón NO es muy pequeño, forzar celebración
    if (noScale <= 0.35) {
        btnNo.style.opacity = '0';
        btnNo.style.pointerEvents = 'none';
        setTimeout(() => {
            celebrate();
        }, 300);
    }
});

// ========== EFECTO DE HUIDA DEL BOTÓN NO ==========
btnNo.addEventListener('mouseenter', (e) => {
    if (clickCount > 2) {
        const rect = btnNo.getBoundingClientRect();
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        const btnX = rect.left + rect.width / 2;
        const btnY = rect.top + rect.height / 2;
        
        // Si el mouse está cerca, el botón "huye"
        if (Math.abs(mouseX - btnX) < 200 && Math.abs(mouseY - btnY) < 200) {
            const randomX = (Math.random() - 0.5) * 150;
            const randomY = (Math.random() - 0.5) * 150;
            btnNo.style.transform = `scale(${noScale}) translate(${randomX}px, ${randomY}px)`;
        }
    }
});

btnNo.addEventListener('mouseleave', () => {
    btnNo.style.transform = `scale(${noScale}) translate(0, 0)`;
});

// ========== EFECTO BRILLO EN BOTÓN SÍ ==========
btnYes.addEventListener('mousemove', (e) => {
    const rect = btnYes.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    btnYes.style.background = `radial-gradient(circle at ${x}% ${y}%, #8896ff, #667eea)`;
});

btnYes.addEventListener('mouseleave', () => {
    btnYes.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
});

// ========== INICIALIZAR TODO ==========
window.addEventListener('load', () => {
    initParticles();
    animateParticles();
    
    // Crear efectos de bienvenida
    setTimeout(() => {
        createEffectParticles(window.innerWidth / 2, window.innerHeight / 2, 15);
        createRipple(window.innerWidth / 2, window.innerHeight / 2);
    }, 500);
});

// ========== LIMPIEZA AL CERRAR ==========
window.addEventListener('beforeunload', () => {
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }
    if (gradientInterval) {
        clearInterval(gradientInterval);
    }
    if (confettiInterval) {
        clearInterval(confettiInterval);
    }
});

// ========== PREVENIR SELECCIÓN DE TEXTO ==========
document.addEventListener('selectstart', (e) => e.preventDefault());