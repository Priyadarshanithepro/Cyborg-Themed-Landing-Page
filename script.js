/* ==========================================
   CYBORG LANDING PAGE - JAVASCRIPT
   ========================================== */

// =========================================
// PARTICLE BACKGROUND ANIMATION
// =========================================

class ParticleBackground {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container = document.getElementById('particle-background');
        this.particles = [];
        this.particleCount = 80;

        this.setupCanvas();
        this.createParticles();
        this.animate();
        window.addEventListener('resize', () => this.setupCanvas());
    }

    setupCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            pointer-events: none;
            z-index: -1;
            opacity: 0.6;
        `;
        
        // Clear and re-append
        if (this.container.querySelector('canvas')) {
            this.container.querySelector('canvas').remove();
        }
        this.container.appendChild(this.canvas);
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                color: this.getRandomNeonColor(),
                opacity: Math.random() * 0.5 + 0.3
            });
        }
    }

    getRandomNeonColor() {
        const colors = [
            'rgba(0, 212, 255, ',      // cyan
            'rgba(0, 153, 255, ',      // blue
            'rgba(179, 0, 255, ',      // purple
            'rgba(255, 0, 255, '       // pink
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let particle of this.particles) {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Wrap around screen
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;

            // Draw particle
            this.ctx.fillStyle = particle.color + particle.opacity + ')';
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();

            // Draw connections
            this.drawConnections(particle);
        }

        requestAnimationFrame(() => this.animate());
    }

    drawConnections(particle) {
        for (let other of this.particles) {
            const dx = particle.x - other.x;
            const dy = particle.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                const opacity = (1 - distance / 150) * 0.2;
                this.ctx.strokeStyle = particle.color + opacity + ')';
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                this.ctx.moveTo(particle.x, particle.y);
                this.ctx.lineTo(other.x, other.y);
                this.ctx.stroke();
            }
        }
    }
}

// Initialize particle background
document.addEventListener('DOMContentLoaded', () => {
    new ParticleBackground();
});

// =========================================
// MOBILE NAVIGATION TOGGLE
// =========================================

function setupMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// =========================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// =========================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Start counter animation if it's a stat box
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe all feature cards, tech items, testimonial cards, and stat boxes
    document.querySelectorAll('.feature-card, .tech-item, .testimonial-card, .stat-box, .stat-number').forEach(el => {
        observer.observe(el);
    });
}

// =========================================
// COUNTER ANIMATION
// =========================================

function animateCounter(element) {
    if (element.dataset.animated) return;
    element.dataset.animated = 'true';

    const target = parseFloat(element.dataset.target);
    const duration = 2000; // 2 seconds
    const start = 0;
    const startTime = performance.now();

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        let value;
        if (target === 99.9) {
            value = (start + (target - start) * easeOutQuad(progress)).toFixed(1);
        } else if (target === 24) {
            value = Math.floor(start + (target - start) * easeOutQuad(progress));
        } else {
            value = Math.floor(start + (target - start) * easeOutQuad(progress));
        }

        element.textContent = value;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}

// Easing function
function easeOutQuad(t) {
    return t * (2 - t);
}

// =========================================
// SMOOTH SCROLL BEHAVIOR
// =========================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// =========================================
// HOVER GLOW EFFECTS
// =========================================

function setupHoverEffects() {
    const glowElements = document.querySelectorAll('.feature-card, .tech-item, .testimonial-card, .btn');

    glowElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            element.style.setProperty('--mouse-x', x + 'px');
            element.style.setProperty('--mouse-y', y + 'px');
        });
    });
}

// =========================================
// FORM SUBMISSION HANDLER
// =========================================

function setupFormHandler() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const formData = new FormData(form);
            const data = {
                name: form.elements[0].value,
                email: form.elements[1].value,
                message: form.elements[2].value
            };

            // Show success message
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = '✓ Message Sent!';
            submitBtn.style.background = 'linear-gradient(90deg, #00d4ff, #00ff00)';

            // Reset form
            form.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
            }, 3000);

            console.log('Form submitted:', data);
        });
    }
}

// =========================================
// NAVBAR SCROLL EFFECT
// =========================================

function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(5, 8, 22, 0.98)';
            navbar.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.3)';
        } else {
            navbar.style.background = 'rgba(5, 8, 22, 0.95)';
            navbar.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.2)';
        }

        lastScroll = currentScroll;
    });
}

// =========================================
// PARALLAX EFFECT
// =========================================

function setupParallax() {
    const heroSection = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        if (heroSection) {
            heroSection.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
        }
    });
}

// =========================================
// PARTICLE CURSOR (Optional - creates particles on mouse move)
// =========================================

function setupCursorParticles() {
    document.addEventListener('mousemove', (e) => {
        createCursorParticle(e.pageX, e.pageY);
    });
}

function createCursorParticle(x, y) {
    // This creates a subtle glow effect at cursor position
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 100;
        left: ${x}px;
        top: ${y}px;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, rgba(0, 212, 255, 0.5), transparent);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: particleFade 0.6s ease-out forwards;
    `;

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 600);
}

// Add animation to document
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFade {
        from {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// =========================================
// INITIALIZATION
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    setupMobileNav();
    setupScrollAnimations();
    setupSmoothScroll();
    setupHoverEffects();
    setupFormHandler();
    setupNavbarScroll();
    setupParallax();
    setupCursorParticles();

    console.log('🤖 CyberSync Landing Page Initialized Successfully!');
});

// =========================================
// KEYBOARD SHORTCUTS (Optional)
// =========================================

document.addEventListener('keydown', (e) => {
    // Press 'H' to go to hero section
    if (e.key.toLowerCase() === 'h') {
        document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
    }
    // Press 'C' to go to contact section
    if (e.key.toLowerCase() === 'c') {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// =========================================
// PERFORMANCE OPTIMIZATION
// =========================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for mouse move events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        if (!inThrottle) {
            func.apply(this, arguments);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
