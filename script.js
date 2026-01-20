// ==================== SMOOTH SCROLL & ACTIVE NAV ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Update active nav link based on scroll position
window.addEventListener('scroll', () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--accent)';
        } else {
            link.style.color = 'var(--text)';
        }
    });
});

// ==================== PARALLAX EFFECT ==================== 
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            entry.target.classList.add('animate-on-scroll');
        }
    });
}, observerOptions);

// Observe cards and other elements
document.querySelectorAll('.skill-category, .project-card, .education-card, .info-card, .timeline-content').forEach(el => {
    observer.observe(el);
});

// ==================== PROGRESS BAR ANIMATION ==================== 
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progresses = entry.target.querySelectorAll('.progress');
            progresses.forEach((progress, index) => {
                setTimeout(() => {
                    progress.style.animation = 'progressFill 1.5s ease-out forwards';
                }, index * 100);
            });
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const skillBars = document.querySelector('.skill-bars');
if (skillBars) {
    barObserver.observe(skillBars);
}

// ==================== MOUSE TRACKING 3D EFFECT ==================== 
const cube = document.querySelector('.cube');
if (cube) {
    document.addEventListener('mousemove', (e) => {
        const rect = cube.parentElement.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        const rotateX = (y - 0.5) * 20;
        const rotateY = (x - 0.5) * 20;
        
        cube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    document.addEventListener('mouseleave', () => {
        cube.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}

// ==================== TYPING ANIMATION FOR TITLE ==================== 
const titleElement = document.querySelector('.title-main');
if (titleElement) {
    const text = titleElement.textContent;
    titleElement.textContent = '';
    
    let index = 0;
    const typeInterval = setInterval(() => {
        if (index < text.length) {
            titleElement.textContent += text[index];
            index++;
        } else {
            clearInterval(typeInterval);
        }
    }, 50);
}

// ==================== STARS TWINKLING ANIMATION ==================== 
const starsElement = document.querySelector('.stars');
if (starsElement) {
    // Create individual stars
    const starCount = 50;
    let starsHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">';
    
    for (let i = 0; i < starCount; i++) {
        const cx = Math.random() * 100;
        const cy = Math.random() * 100;
        const r = Math.random() * 1.5;
        const opacity = Math.random() * 0.7 + 0.3;
        starsHTML += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="white" opacity="${opacity}"/>`;
    }
    starsHTML += '</svg>';
    
    starsElement.innerHTML = starsHTML;
}

// ==================== FORM SUBMISSION ==================== 
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Show success message
        alert(`Terima kasih ${name}! Pesan Anda telah dikirim.`);
        
        // Reset form
        contactForm.reset();
    });
}

// ==================== HOVER EFFECTS ON CARDS ==================== 
const cards = document.querySelectorAll('.profile-card, .project-card, .education-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== BUTTON RIPPLE EFFECT ==================== 
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ==================== ADD RIPPLE CSS DYNAMICALLY ==================== 
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleAnimation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleAnimation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== SCROLL HEADER EFFECT ==================== 
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 212, 255, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ==================== STAT COUNTER ANIMATION ==================== 
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat-item h3');
            stats.forEach(stat => {
                const finalValue = stat.textContent;
                const isDecimal = finalValue.includes('.');
                let currentValue = 0;
                const increment = isDecimal ? 0.05 : 1;
                
                const counter = setInterval(() => {
                    currentValue += increment;
                    if (isDecimal) {
                        stat.textContent = currentValue.toFixed(2);
                    } else {
                        stat.textContent = Math.floor(currentValue);
                    }
                    
                    if (parseFloat(currentValue) >= parseFloat(finalValue)) {
                        stat.textContent = finalValue;
                        clearInterval(counter);
                    }
                }, 30);
            });
            
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsContainer = document.querySelector('.stats');
if (statsContainer) {
    statObserver.observe(statsContainer);
}

// ==================== ANIMATED BACKGROUND PARTICLES ==================== 
function createFloatingParticles() {
    const container = document.querySelector('.hero');
    if (!container) return;
    
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(0, 212, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            pointer-events: none;
            animation: float ${Math.random() * 5 + 5}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        container.appendChild(particle);
    }
}

// Add float animation
if (!document.querySelector('style[data-particles]')) {
    const particleStyle = document.createElement('style');
    particleStyle.setAttribute('data-particles', 'true');
    particleStyle.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0px) translateX(0px);
                opacity: 0.5;
            }
            50% {
                transform: translateY(-30px) translateX(${Math.random() * 40 - 20}px);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(particleStyle);
}

createFloatingParticles();

// ==================== PAGE LOAD ANIMATION ==================== 
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ==================== KEYBOARD NAVIGATION ==================== 
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        window.scrollBy(0, -50);
    } else if (e.key === 'ArrowDown') {
        window.scrollBy(0, 50);
    }
});

// ==================== SMOOTH PAGE ENTRANCE ==================== 
document.body.style.opacity = '0';
setTimeout(() => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease-in';
}, 100);

console.log('✨ Welcome to Zam Zam Baihaqi CV - Crafted with passion and code! ✨');
