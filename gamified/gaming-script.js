// Gaming Website Interactive JavaScript
class GamingWebsite {
    constructor() {
        this.currentTheme = 'default';
        this.particles = [];
        this.isAnimating = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeColorMixer();
        this.initializeParticles();
        this.createFloatingElements();
        this.setupScrollEffects();
        this.initializeThemeSelector();
    }

    setupEventListeners() {
        // Theme selector
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.changeTheme(e.target.closest('.theme-btn').dataset.theme));
        });

        // Navigation menu toggle for mobile
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Hero buttons
        const playNowBtn = document.getElementById('playNowBtn');
        const exploreBtn = document.getElementById('exploreBtn');

        if (playNowBtn) {
            playNowBtn.addEventListener('click', () => {
                this.showGameModal();
            });
        }

        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
                document.getElementById('games').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }

        // Game cards
        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('mouseenter', () => this.animateGameCard(card, true));
            card.addEventListener('mouseleave', () => this.animateGameCard(card, false));
            
            // Add click handler for cards
            card.addEventListener('click', () => this.handleGameCardClick(card));
        });

        // Tournament cards
        document.querySelectorAll('.btn-tournament').forEach(btn => {
            btn.addEventListener('click', () => this.showTournamentModal());
        });

        // Particle effect button
        const particleBtn = document.getElementById('particleBtn');
        if (particleBtn) {
            particleBtn.addEventListener('click', () => this.createParticleExplosion());
        }
    }

    changeTheme(theme) {
        this.currentTheme = theme;
        document.body.setAttribute('data-theme', theme);
        
        // Update active theme button
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-theme="${theme}"]`).classList.add('active');

        // Animate theme change
        this.animateThemeChange();
        
        // Save theme preference
        localStorage.setItem('gaming-theme', theme);
    }

    animateThemeChange() {
        const body = document.body;
        body.style.transform = 'scale(0.98)';
        body.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            body.style.transform = 'scale(1)';
            setTimeout(() => {
                body.style.transition = '';
            }, 300);
        }, 150);
    }

    initializeColorMixer() {
        const redSlider = document.getElementById('redSlider');
        const greenSlider = document.getElementById('greenSlider');
        const blueSlider = document.getElementById('blueSlider');
        const colorDisplay = document.getElementById('colorDisplay');

        if (redSlider && greenSlider && blueSlider && colorDisplay) {
            const updateColor = () => {
                const r = redSlider.value;
                const g = greenSlider.value;
                const b = blueSlider.value;
                const color = `rgb(${r}, ${g}, ${b})`;
                
                colorDisplay.style.background = color;
                colorDisplay.style.boxShadow = `0 0 30px ${color}`;
                
                // Create ripple effect
                this.createColorRipple(colorDisplay, color);
            };

            [redSlider, greenSlider, blueSlider].forEach(slider => {
                slider.addEventListener('input', updateColor);
            });

            // Initialize with default color
            updateColor();
        }
    }

    createColorRipple(element, color) {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.width = '10px';
        ripple.style.height = '10px';
        ripple.style.background = color;
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'rippleExpand 1s ease-out forwards';

        element.style.position = 'relative';
        element.appendChild(ripple);

        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 1000);
    }

    initializeParticles() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;

        this.particleCanvas = canvas;
        this.particleCtx = canvas.getContext('2d');
        this.particles = [];

        // Create initial particles
        this.createInitialParticles();
        this.animateParticles();
    }

    createInitialParticles() {
        const canvas = this.particleCanvas;
        for (let i = 0; i < 20; i++) {
            this.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                radius: Math.random() * 3 + 1,
                color: this.getRandomColor(),
                life: 1
            });
        }
    }

    createParticleExplosion() {
        const canvas = this.particleCanvas;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        for (let i = 0; i < 50; i++) {
            const angle = (Math.PI * 2 * i) / 50;
            const speed = Math.random() * 5 + 2;
            
            this.particles.push({
                x: centerX,
                y: centerY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: Math.random() * 4 + 2,
                color: this.getRandomColor(),
                life: 1,
                decay: Math.random() * 0.02 + 0.01
            });
        }
    }

    animateParticles() {
        if (!this.particleCtx) return;

        const ctx = this.particleCtx;
        const canvas = this.particleCanvas;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw particles
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Update life
            if (particle.decay) {
                particle.life -= particle.decay;
            }
            
            // Bounce off walls
            if (particle.x <= 0 || particle.x >= canvas.width) {
                particle.vx *= -0.8;
                particle.x = Math.max(0, Math.min(canvas.width, particle.x));
            }
            if (particle.y <= 0 || particle.y >= canvas.height) {
                particle.vy *= -0.8;
                particle.y = Math.max(0, Math.min(canvas.height, particle.y));
            }
            
            // Draw particle
            ctx.save();
            ctx.globalAlpha = particle.life;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
            
            // Add glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = particle.color;
            ctx.fill();
            ctx.restore();
            
            // Remove dead particles
            if (particle.life <= 0) {
                this.particles.splice(index, 1);
            }
        });
        
        requestAnimationFrame(() => this.animateParticles());
    }

    getRandomColor() {
        const colors = [
            '#ff6b35', '#f7931e', '#4facfe', '#00f2fe',
            '#667eea', '#764ba2', '#11998e', '#38ef7d'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animateGameCard(card, isHovered) {
        const icon = card.querySelector('.game-placeholder i');
        const overlay = card.querySelector('.game-overlay');
        
        if (isHovered) {
            icon.style.transform = 'scale(1.2) rotate(10deg)';
            icon.style.transition = 'all 0.3s ease';
            
            // Add floating animation
            card.style.animation = 'cardFloat 2s ease-in-out infinite';
        } else {
            icon.style.transform = 'scale(1) rotate(0deg)';
            card.style.animation = '';
        }
    }

    createFloatingElements() {
        // Add floating gaming icons in the background
        const floatingContainer = document.createElement('div');
        floatingContainer.className = 'floating-icons';
        floatingContainer.style.position = 'fixed';
        floatingContainer.style.top = '0';
        floatingContainer.style.left = '0';
        floatingContainer.style.width = '100%';
        floatingContainer.style.height = '100%';
        floatingContainer.style.pointerEvents = 'none';
        floatingContainer.style.zIndex = '-1';
        floatingContainer.style.opacity = '0.1';

        const icons = ['🎮', '🎯', '🏆', '⚡', '🔥', '💎', '🚀', '⭐'];
        
        for (let i = 0; i < 8; i++) {
            const iconElement = document.createElement('div');
            iconElement.textContent = icons[i];
            iconElement.style.position = 'absolute';
            iconElement.style.fontSize = '3rem';
            iconElement.style.left = Math.random() * 100 + '%';
            iconElement.style.top = Math.random() * 100 + '%';
            iconElement.style.animation = `floatIcon ${5 + Math.random() * 5}s ease-in-out infinite`;
            iconElement.style.animationDelay = Math.random() * 5 + 's';
            
            floatingContainer.appendChild(iconElement);
        }

        document.body.appendChild(floatingContainer);
    }

    setupScrollEffects() {
        // Parallax effect for hero section
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            const gameController = document.querySelector('.game-controller');
            
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
            
            if (gameController) {
                gameController.style.transform = `translateY(${scrolled * -0.3}px) rotate(${scrolled * 0.1}deg)`;
            }

            // Navbar background opacity
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                const opacity = Math.min(scrolled / 100, 0.95);
                navbar.style.background = `rgba(10, 10, 10, ${opacity})`;
            }

            // Animate elements on scroll
            this.animateOnScroll();
        });
    }

    animateOnScroll() {
        const elements = document.querySelectorAll('.game-card, .tournament-card, .leaderboard-item, .demo-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate-in');
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    initializeThemeSelector() {
        // Load saved theme
        const savedTheme = localStorage.getItem('gaming-theme');
        if (savedTheme) {
            this.changeTheme(savedTheme);
        }

        // Add hover effects to theme buttons
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                btn.style.transform = 'scale(1.1)';
                btn.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.5)';
            });
            
            btn.addEventListener('mouseleave', () => {
                if (!btn.classList.contains('active')) {
                    btn.style.transform = 'scale(1)';
                    btn.style.boxShadow = '';
                }
            });
        });
    }

    showGameModal() {
        // Create modal for game selection
        const modal = document.createElement('div');
        modal.className = 'game-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>🎮 Choose Your Game</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="game-options">
                        <button class="game-option" onclick="window.location.href='index.html'">
                            <i class="fas fa-calculator"></i>
                            <span>Math Snake Adventure</span>
                        </button>
                        <button class="game-option" onclick="window.location.href='index.html'">
                            <i class="fas fa-dragon"></i>
                            <span>Dragon Quest Snake</span>
                        </button>
                        <button class="game-option" onclick="alert('Coming Soon!')">
                            <i class="fas fa-rocket"></i>
                            <span>Space Warriors</span>
                        </button>
                        <button class="game-option" onclick="alert('Coming Soon!')">
                            <i class="fas fa-car"></i>
                            <span>Turbo Rush</span>
                        </button>
                        <button class="game-option" onclick="window.location.href='mathquiz.html'">
                            <i class="fas fa-puzzle-piece"></i>
                            <span>Mind Bender Math Quiz</span>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(5px);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        document.body.appendChild(modal);
        
        // Animate modal in
        setTimeout(() => modal.style.opacity = '1', 10);

        // Close modal functionality
        const closeBtn = modal.querySelector('.modal-close');
        const closeModal = () => {
            modal.style.opacity = '0';
            setTimeout(() => document.body.removeChild(modal), 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    showTournamentModal() {
        alert('🏆 Tournament registration will be available soon! Stay tuned for epic competitions!');
    }

    handleGameCardClick(card) {
        const gameType = card.dataset.game;
        
        switch(gameType) {
            case 'puzzle':
                window.location.href = 'mathquiz.html';
                break;
            case 'adventure':
            case 'existing':
                window.location.href = 'index.html';
                break;
            case 'action':
                alert('🚀 Space Warriors - Coming Soon! Epic space battles await!');
                break;
            case 'racing':
                alert('🏎️ Turbo Rush - Coming Soon! High-speed racing action!');
                break;
            default:
                this.showGameModal();
        }
    }
}

// Add custom CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes cardFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    @keyframes floatIcon {
        0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.1;
        }
        50% { 
            transform: translateY(-20px) rotate(180deg); 
            opacity: 0.3;
        }
    }
    
    @keyframes rippleExpand {
        from {
            width: 10px;
            height: 10px;
            opacity: 0.8;
        }
        to {
            width: 100px;
            height: 100px;
            opacity: 0;
        }
    }
    
    .modal-content {
        background: linear-gradient(135deg, rgba(10, 10, 10, 0.95), rgba(20, 20, 20, 0.95));
        border-radius: 15px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        border: 1px solid rgba(255, 107, 53, 0.3);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        color: #ff6b35;
        font-family: 'Orbitron', monospace;
    }
    
    .modal-close {
        background: none;
        border: none;
        color: #ff6b35;
        font-size: 2rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .modal-close:hover {
        color: #fff;
        transform: scale(1.2);
    }
    
    .game-options {
        display: grid;
        gap: 1rem;
    }
    
    .game-option {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: rgba(255, 107, 53, 0.1);
        border: 2px solid rgba(255, 107, 53, 0.3);
        border-radius: 10px;
        color: white;
        cursor: pointer;
        transition: all 0.3s ease;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.1rem;
    }
    
    .game-option:hover {
        background: rgba(255, 107, 53, 0.2);
        border-color: #ff6b35;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(255, 107, 53, 0.3);
    }
    
    .game-option i {
        font-size: 1.5rem;
        color: #ff6b35;
    }
    
    /* Initial state for scroll animations */
    .game-card, .tournament-card, .leaderboard-item, .demo-card {
        opacity: 0.8;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
`;
document.head.appendChild(style);

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const website = new GamingWebsite();
    
    // Add some easter eggs
    console.log(`
    🎮 Welcome to GameZone! 🎮
    
    Easter Egg: Try pressing the Konami Code!
    ↑ ↑ ↓ ↓ ← → ← → B A
    `);
    
    // Konami Code easter egg
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.code);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            // Activate special effects
            document.body.style.animation = 'rainbow 2s infinite';
            setTimeout(() => {
                document.body.style.animation = '';
                alert('🎉 Konami Code activated! You found the secret! 🎉');
            }, 4000);
            konamiCode = [];
        }
    });
});

// Add rainbow animation for Konami Code
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);
