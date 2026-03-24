/* ========================================
   WEBGL STARTUP LANDING PAGE
   Animated Gradient Blob + Interactive Sections
   ======================================== */

class GradientBlob {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        this.particles = [];
        this.blobs = [];
        this.time = 0;
        this.gridParticles = [];
        this.mouseX = this.width / 2;
        this.mouseY = this.height / 2;
        this.currentSection = 0;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        
        this.initializeBlobs();
        this.initializeGrid();
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.width = window.innerWidth;
        this.height = window.innerHeight;
    }
    
    handleMouseMove(e) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
    }
    
    initializeBlobs() {
        // Main gradient blob
        this.blobs = [
            {
                x: this.width / 2,
                y: this.height / 2,
                size: 400,
                vx: 0.1,
                vy: 0.05,
                targetX: this.width / 2,
                targetY: this.height / 2,
                colors: ['rgba(200, 100, 255, 0.15)', 'rgba(100, 200, 255, 0.15)', 'rgba(255, 100, 200, 0.15)'],
                rotation: 0
            }
        ];
    }
    
    initializeGrid() {
        // Subtle grid particles for depth
        for (let i = 0; i < 50; i++) {
            this.gridParticles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 1 + 0.5,
                opacity: Math.random() * 0.3 + 0.1
            });
        }
    }
    
    drawGradientBlob(blob) {
        // Disable blob animation for hero section
        if (this.currentSection === 0) {
            return;
        }
        
        // More realistic paint texture with organic irregularities
        const brushStrokes = 12;
        
        // Create multiple paint brush strokes with organic variation
        for (let s = 0; s < brushStrokes; s++) {
            const strokeOffset = (s / brushStrokes) * Math.PI * 2;
            const strokeDelay = s * 0.08;
            
            const numPoints = 200;
            
            // Create actual paint splatter/organic shapes
            for (let segment = 0; segment < 5; segment++) {
                const path = new Path2D();
                let firstPoint = true;
                
                const segmentStart = (segment / 5) * numPoints;
                const segmentEnd = ((segment + 1) / 5) * numPoints;
                
                for (let i = Math.floor(segmentStart); i < Math.floor(segmentEnd); i++) {
                    const progress = i / numPoints;
                    
                    // Multi-layered organic noise for realistic paint
                    const perlin1 = Math.sin(progress * 20 + this.time * 0.8 + strokeDelay) * 60;
                    const perlin2 = Math.sin(progress * 7 + this.time * 1.3 + strokeDelay * 2) * 85;
                    const perlin3 = Math.cos(progress * 12 - this.time * 0.6) * 50;
                    const perlin4 = Math.sin(progress * 3.5 + this.time * 0.3) * 70;
                    
                    // Flow direction with turbulence
                    const flowX = (this.time * 100 + progress * 500) % this.width;
                    const turbulence = Math.sin(progress * 30 + this.time * 2) * 40 + 
                                      Math.cos(progress * 15 - this.time * 1.5) * 35;
                    
                    // Variable horizontal jitter for paint drips
                    const jitter = Math.sin(progress * 25 + this.time * 2.5 + strokeDelay * 3) * 45 +
                                  Math.cos(progress * 18 + this.time * 1.8) * 40;
                    
                    // Base vertical position with heavy variation
                    const baseY = blob.y + (s - brushStrokes / 2) * 100;
                    const naturalVariation = perlin1 + perlin2 + perlin3 + perlin4 + turbulence;
                    
                    const x = flowX + jitter;
                    const y = baseY + naturalVariation;
                    
                    if (firstPoint) {
                        path.moveTo(x, y);
                        firstPoint = false;
                    } else {
                        path.lineTo(x, y);
                    }
                }
                
                // Create paint stroke with texture variation
                const brushGradient = this.ctx.createLinearGradient(
                    blob.x - 250, blob.y,
                    blob.x + 250, blob.y
                );
                
                // Realistic paint color with slight variations
                const colorVar = s * 0.03 + segment * 0.02;
                brushGradient.addColorStop(0, `rgba(140, 70, 210, 0)`);
                brushGradient.addColorStop(0.15, `rgba(${175 + segment * 3}, ${95 + segment}, ${235 - segment * 2}, ${0.12 - colorVar})`);
                brushGradient.addColorStop(0.4, `rgba(${195 + segment * 2}, ${115 + segment}, ${245 - segment}, ${0.18 - colorVar})`);
                brushGradient.addColorStop(0.6, `rgba(${190 + segment * 2}, ${105 + segment}, ${240 - segment}, ${0.18 - colorVar})`);
                brushGradient.addColorStop(0.85, `rgba(${165 + segment}, ${85 + segment}, ${225 - segment}, ${0.12 - colorVar})`);
                brushGradient.addColorStop(1, `rgba(140, 70, 210, 0)`);
                
                this.ctx.strokeStyle = brushGradient;
                this.ctx.lineWidth = 120 - s * 8 + Math.sin(segment * Math.PI) * 30;
                this.ctx.lineCap = 'round';
                this.ctx.lineJoin = 'round';
                this.ctx.globalAlpha = 0.55 + Math.sin(segment * Math.PI) * 0.15;
                this.ctx.stroke(path);
            }
        }
        
        this.ctx.globalAlpha = 1.0;
        
        // Paint texture stipple effect - like actual paint texture
        for (let p = 0; p < 40; p++) {
            const angle = Math.sin(this.time * 0.5 + p) * Math.PI * 2;
            const distance = (p / 40) * 200 + Math.sin(this.time * 0.8 + p * 0.5) * 50;
            
            const px = blob.x + Math.cos(angle) * distance;
            const py = blob.y + Math.sin(angle) * distance;
            
            const stippleSize = 2 + Math.sin(this.time + p) * 1.5;
            const stippleOpacity = 0.04 + Math.sin(this.time * 0.6 + p * 0.3) * 0.03;
            
            this.ctx.fillStyle = `rgba(180, 100, 255, ${stippleOpacity})`;
            this.ctx.beginPath();
            this.ctx.arc(px, py, stippleSize, 0, Math.PI * 2);
            this.ctx.fill();
        }
        
        // Texture overlay - subtle canvas weave
        const textureGradient = this.ctx.createRadialGradient(
            blob.x, blob.y, 0,
            blob.x, blob.y, 200
        );
        textureGradient.addColorStop(0, 'rgba(200, 120, 255, 0.04)');
        textureGradient.addColorStop(0.5, 'rgba(150, 80, 220, 0.02)');
        textureGradient.addColorStop(1, 'rgba(180, 100, 255, 0)');
        
        this.ctx.fillStyle = textureGradient;
        this.ctx.beginPath();
        this.ctx.arc(blob.x, blob.y, 200, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Soft shadow for depth
        this.ctx.shadowColor = 'rgba(100, 50, 160, 0.1)';
        this.ctx.shadowBlur = 35;
        this.ctx.fillStyle = 'rgba(170, 90, 240, 0.04)';
        this.ctx.beginPath();
        this.ctx.arc(blob.x, blob.y, 90, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.shadowColor = 'transparent';
    }
    
    animate() {
        // Clear canvas with black background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 1)';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.time += 0.001;
        
        // Update and draw blobs with purple colors
        this.blobs.forEach(blob => {
            // Smooth movement toward center with mouse influence
            const centerDx = this.width / 2 - blob.x;
            const centerDy = this.height / 2 - blob.y;
            
            blob.vx += centerDx * 0.00005;
            blob.vy += centerDy * 0.00005;
            blob.vx *= 0.98;
            blob.vy *= 0.98;
            
            blob.x += blob.vx;
            blob.y += blob.vy;
            
            // Breathing animation
            blob.size = 400 + Math.sin(this.time * 0.5) * 100;
            
            this.drawGradientBlob(blob);
        });
        
        requestAnimationFrame(() => this.animate());
    }
    
    drawGrid() {
        // Grid disabled
    }
}

/* ========================================
   NETWORK VISUALIZATION
   ======================================== */

class NetworkVisualization {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.nodes = [];
        this.connections = [];
        this.time = 0;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        this.generateNetwork(12);
        this.animate();
    }
    
    resize() {
        this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.canvas.height = this.canvas.parentElement.offsetHeight;
    }
    
    generateNetwork(nodeCount) {
        this.nodes = [];
        this.connections = [];
        
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(this.canvas.width, this.canvas.height) * 0.3;
        
        for (let i = 0; i < nodeCount; i++) {
            const angle = (i / nodeCount) * Math.PI * 2;
            this.nodes.push({
                x: centerX + Math.cos(angle) * radius,
                y: centerY + Math.sin(angle) * radius,
                vx: (Math.random() - 0.5) * 1,
                vy: (Math.random() - 0.5) * 1,
                size: 4,
                opacity: 0.8
            });
        }
        
        // Connect neighboring nodes
        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                if (Math.random() > 0.6) {
                    this.connections.push({ from: i, to: j });
                }
            }
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.time += 0.01;
        
        // Update nodes
        this.nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            node.vx *= 0.95;
            node.vy *= 0.95;
            
            // Keep within bounds
            if (node.x < 20 || node.x > this.canvas.width - 20) node.vx *= -1;
            if (node.y < 20 || node.y > this.canvas.height - 20) node.vy *= -1;
        });
        
        // Draw connections
        this.ctx.strokeStyle = 'rgba(100, 150, 255, 0.2)';
        this.ctx.lineWidth = 1;
        
        this.connections.forEach(conn => {
            const from = this.nodes[conn.from];
            const to = this.nodes[conn.to];
            this.ctx.beginPath();
            this.ctx.moveTo(from.x, from.y);
            this.ctx.lineTo(to.x, to.y);
            this.ctx.stroke();
        });
        
        // Draw nodes
        this.nodes.forEach(node => {
            const pulse = 0.5 + Math.sin(this.time + Math.random()) * 0.5;
            
            this.ctx.fillStyle = `rgba(100, 200, 255, ${node.opacity * 0.8})`;
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Glow
            this.ctx.strokeStyle = `rgba(100, 200, 255, ${node.opacity * 0.4})`;
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

/* ========================================
   ANIMATED COUNTER
   ======================================== */

class AnimatedCounter {
    constructor(element) {
        this.element = element;
        this.displayValue = element.dataset.display; // For non-numeric values like ranges
        this.value = parseFloat(element.dataset.value) || 0;
        this.prefix = element.dataset.prefix || '';
        this.suffix = element.dataset.suffix || '';
        this.current = 0;
        this.duration = 2000; // 2 seconds
        this.startTime = null;
        this.isAnimating = false;
    }
    
    start() {
        if (this.isAnimating) return;
        
        // If it's a display value (range or non-numeric), just set it
        if (this.displayValue) {
            this.element.textContent = this.displayValue;
            return;
        }
        
        // Otherwise, animate the numeric value
        this.isAnimating = true;
        this.current = 0;
        this.startTime = Date.now();
        this.animate();
    }
    
    animate() {
        if (!this.isAnimating) return;
        
        const elapsed = Date.now() - this.startTime;
        const progress = Math.min(elapsed / this.duration, 1);
        
        // Easing function
        const eased = progress < 0.5 
            ? 2 * progress * progress 
            : -1 + (4 - 2 * progress) * progress;
        
        this.current = this.value * eased;
        this.update();
        
        if (progress < 1) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.isAnimating = false;
        }
    }
    
    update() {
        if (this.value % 1 !== 0) {
            // For decimal values, keep one decimal place
            const formatted = this.current.toFixed(1);
            this.element.textContent = `${this.prefix}${formatted}${this.suffix}`;
        } else {
            // For integer values, format with commas
            const formatted = this.current.toLocaleString();
            this.element.textContent = `${this.prefix}${formatted}${this.suffix}`;
        }
    }
}

/* ========================================
   MAIN PRESENTATION APPLICATION
   ======================================== */

class PresentationApp {
    constructor() {
        this.currentSection = 0;
        this.totalSections = 14;
        
        console.log('PresentationApp initialized');
        
        // Initialize canvas background
        const canvas = document.getElementById('background-canvas');
        this.gradientBlob = new GradientBlob(canvas);
        
        // Initialize network canvas
        const networkCanvas = document.getElementById('network-canvas');
        if (networkCanvas) {
            this.networkViz = new NetworkVisualization(networkCanvas);
        }
        
        // Setup sections
        this.sections = document.querySelectorAll('section');
        console.log('Found sections:', this.sections.length);
        
        // Setup navigation
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        console.log('Prev button found:', !!prevBtn);
        console.log('Next button found:', !!nextBtn);
        
        if (prevBtn) prevBtn.addEventListener('click', () => this.previousSection());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextSection());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') this.previousSection();
            if (e.key === 'ArrowDown') this.nextSection();
            if (e.key === ' ') {
                e.preventDefault();
                this.nextSection();
            }
        });
        
        // Initialize
        this.showSection(0);
        
        // Animate numbers when section is shown
        this.sections.forEach((section, index) => {
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    this.animateNumbersInSection(section);
                }
            }, { threshold: 0.5 });
            
            observer.observe(section);
        });
    }
    
    showSection(index) {
        // Clamp to valid range
        index = (index + this.totalSections) % this.totalSections;
        this.currentSection = index;
        
        console.log('Showing section:', index);
        
        // Update gradient blob's current section
        this.gradientBlob.currentSection = index;
        
        // Update active section
        this.sections.forEach((section, i) => {
            section.classList.remove('section-active');
            if (i === index) {
                section.classList.add('section-active');
            }
        });
        
        // Update counter
        document.getElementById('slide-counter').textContent = index;
    }
    
    nextSection() {
        this.showSection(this.currentSection + 1);
    }
    
    previousSection() {
        this.showSection(this.currentSection - 1);
    }
    
    animateNumbersInSection(section) {
        const numbers = section.querySelectorAll('.impact-number');
        numbers.forEach(num => {
            if (!num.hasAttribute('data-animated')) {
                num.setAttribute('data-animated', 'true');
                const counter = new AnimatedCounter(num);
                counter.start();
            }
        });
    }
}

/* ========================================
   MATHEMATICAL VISUALIZATION SYSTEM
   ======================================== */

class MathematicalVisualizer {
    constructor() {
        this.canvas = document.getElementById('math-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.formulas = [];
        this.lines = [];
        this.currentSection = 0;
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        this.animate();
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // On slide 8, continuously generate new visuals
        if (this.currentSection === 8) {
            if (Math.random() > 0.85) {
                this.createFormula();
            }
            if (Math.random() > 0.88) {
                this.createConnectionLine();
            }
        }
        
        // Draw and animate particles
        this.particles = this.particles.filter(p => p.alive);
        this.particles.forEach(p => {
            p.update();
            p.draw(this.ctx);
        });
        
        // Draw connection lines
        this.lines = this.lines.filter(l => l.alive);
        this.lines.forEach(l => {
            l.update();
            l.draw(this.ctx);
        });
        
        requestAnimationFrame(() => this.animate());
    }
    
    updateSection(sectionIndex) {
        this.currentSection = sectionIndex;
        this.createVisualsForSection(sectionIndex);
    }
    
    createVisualsForSection(sectionIndex) {
        // Only show mathematical visuals on slide 8 (Technology/Futures)
        if (sectionIndex === 8) {
            // Technology slide - show formulas and connections
            if (Math.random() > 0.3) this.createFormula();
            if (Math.random() > 0.5) this.createConnectionLine();
        }
    }
    
    createDiceRoll() {
        const x = Math.random() * this.canvas.width;
        const y = Math.random() * this.canvas.height;
        const size = 30;
        
        this.particles.push({
            x, y, size,
            vx: (Math.random() - 0.5) * 3,
            vy: (Math.random() - 0.5) * 3,
            rotation: 0,
            rotationSpeed: Math.random() * 20,
            life: 3000,
            maxLife: 3000,
            alive: true,
            type: 'dice',
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.rotation += this.rotationSpeed;
                this.life--;
                this.alive = this.life > 0;
            },
            
            draw(ctx) {
                const alpha = this.life / this.maxLife;
                ctx.save();
                ctx.globalAlpha = alpha * 0.3;
                ctx.translate(this.x, this.y);
                ctx.rotate((this.rotation * Math.PI) / 180);
                
                // Draw die outline
                ctx.strokeStyle = `rgba(183, 27, 255, 1)`;
                ctx.lineWidth = 1.5;
                ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
                
                // Draw die pips
                ctx.fillStyle = `rgba(183, 27, 255, 0.6)`;
                const dotSize = 3;
                ctx.fillRect(-dotSize, -dotSize, dotSize * 2, dotSize * 2);
                ctx.fillRect(dotSize + 3, dotSize + 3, dotSize * 2, dotSize * 2);
                
                ctx.restore();
            }
        });
    }
    
    createFormula() {
        const formulas = [
            'P(A|B)',
            'E[X]',
            'Σ x',
            'μ = E[X]',
            'σ²',
            '∫ f(x)dx',
            'P(X=k)',
            '∇f'
        ];
        
        const formula = formulas[Math.floor(Math.random() * formulas.length)];
        const x = Math.random() * this.canvas.width;
        const y = Math.random() * this.canvas.height;
        
        this.particles.push({
            x, y, formula,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: 4000,
            maxLife: 4000,
            alive: true,
            type: 'formula',
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.life--;
                this.alive = this.life > 0;
            },
            
            draw(ctx) {
                const alpha = this.life / this.maxLife;
                const appearPhase = Math.min(this.life / (this.maxLife * 0.2), 1);
                const disappearPhase = Math.max((this.life - this.maxLife * 0.8) / (this.maxLife * 0.2), 0);
                const opacity = Math.min(appearPhase, disappearPhase) * 0.7;
                
                ctx.save();
                ctx.fillStyle = `rgba(183, 27, 255, 1)`;
                ctx.font = '16px "Space Mono", monospace';
                ctx.globalAlpha = opacity;
                ctx.fillText(this.formula, this.x, this.y);
                ctx.restore();
            }
        });
    }
    
    createConnectionLine() {
        const x1 = Math.random() * this.canvas.width;
        const y1 = Math.random() * this.canvas.height;
        const x2 = x1 + (Math.random() - 0.5) * 300;
        const y2 = y1 + (Math.random() - 0.5) * 300;
        
        this.lines.push({
            x1, y1, x2, y2,
            life: 2500,
            maxLife: 2500,
            alive: true,
            
            update() {
                this.life--;
                this.alive = this.life > 0;
            },
            
            draw(ctx) {
                const alpha = (1 - Math.abs(this.life / (this.maxLife / 2) - 1)) * 0.5;
                
                ctx.save();
                ctx.strokeStyle = `rgba(200, 98, 253, 1)`;
                ctx.lineWidth = 1.5;
                ctx.globalAlpha = alpha;
                ctx.beginPath();
                ctx.moveTo(this.x1, this.y1);
                ctx.lineTo(this.x2, this.y2);
                ctx.stroke();
                ctx.restore();
            }
        });
    }
}

/* ========================================
   DASHBOARD ANIMATOR
   ======================================== */

class DashboardAnimator {
    constructor() {
        this.currentSection = -1;
        this.animationActive = false;
        this.animationTimeout = null;
        this.globalMap = new GlobalIntelligenceMap();
    }
    
    updateSection(sectionIndex) {
        // Only animate on section 7 (dashboard)
        if (sectionIndex === 7) {
            // Stop any existing animation
            if (this.animationActive) {
                this.stopAnimation();
            }
            // Start dashboard animation with a small delay to ensure DOM is ready
            setTimeout(() => this.startDashboardAnimation(), 100);
        } else if (this.animationActive) {
            this.stopAnimation();
        }
        this.currentSection = sectionIndex;
    }
    
    startDashboardAnimation() {
        if (this.animationActive) return;
        this.animationActive = true;
        
        const dashboard = document.querySelector('[data-section="7"] .dashboard-container');
        if (!dashboard) return;
        
        // Reset any existing animations by removing and re-adding elements
        // (This triggers CSS animations to restart)
        const events = dashboard.querySelectorAll('.event-alert, .data-source, .event-response, .system-final-message');
        events.forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight; // Trigger reflow
            el.style.animation = '';
        });
        
        // Start map events synchronized with dashboard events
        this.globalMap.startSequence();
    }
    
    stopAnimation() {
        this.animationActive = false;
        if (this.animationTimeout) {
            clearTimeout(this.animationTimeout);
            this.animationTimeout = null;
        }
        this.globalMap.stopSequence();
    }
}

/* ========================================
   GLOBAL INTELLIGENCE MAP
   ======================================== */

class GlobalIntelligenceMap {
    constructor() {
        this.canvas = document.getElementById('global-intel-map');
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
        this.sequenceActive = false;
        this.eventTimings = {
            weather: 1800,      // 1.8s - Rain in NYC
            cybersecurity: 3200, // 3.2s - Bot traffic
            global: 4600,        // 4.6s - Japan disruption
            economic: 6000       // 6.0s - Interest rates
        };
        
        if (this.canvas) {
            this.resizeCanvas();
            window.addEventListener('resize', () => this.resizeCanvas());
            this.drawWorldMap();
        }
    }
    
    resizeCanvas() {
        if (!this.canvas) return;
        const container = this.canvas.parentElement;
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
    }
    
    drawWorldMap() {
        if (!this.ctx) return;
        
        const w = this.canvas.width;
        const h = this.canvas.height;
        this.ctx.clearRect(0, 0, w, h);
        
        // Set drawing style for map outline
        this.ctx.strokeStyle = 'rgba(183, 27, 255, 0.25)';
        this.ctx.lineWidth = 1;
        
        // Draw simplified continents as outlines
        // Americas
        this.drawSimplifiedContinent(w * 0.15, h * 0.3, w * 0.15, h * 0.4);
        // Europe/Africa
        this.drawSimplifiedContinent(w * 0.45, h * 0.25, w * 0.25, h * 0.45);
        // Asia
        this.drawSimplifiedContinent(w * 0.7, h * 0.3, w * 0.25, h * 0.35);
        
        // Subtle grid lines
        this.ctx.strokeStyle = 'rgba(183, 27, 255, 0.08)';
        this.ctx.lineWidth = 0.5;
        
        // Vertical lines (longitude)
        for (let i = 0; i < 5; i++) {
            const x = (w / 5) * i;
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, h);
            this.ctx.stroke();
        }
    }
    
    drawSimplifiedContinent(x, y, w, h) {
        this.ctx.fillRect(x, y, w, h);
        this.ctx.strokeRect(x, y, w, h);
    }
    
    startSequence() {
        if (this.sequenceActive) return;
        this.sequenceActive = true;
        
        // Weather event - NYC
        setTimeout(() => this.activateNode('nyc', 'weather'), this.eventTimings.weather);
        
        // Cybersecurity event - Network stress
        setTimeout(() => this.activateNetworkStress(), this.eventTimings.cybersecurity);
        
        // Global event - Japan to USA
        setTimeout(() => this.activateConnection('japan'), this.eventTimings.global);
        
        // Economic event - DC signal
        setTimeout(() => this.activateSignal('dc'), this.eventTimings.economic);
        
        // Stabilization
        setTimeout(() => this.stabilizeMap(), 7500);
    }
    
    activateNode(nodeId, eventType) {
        const node = document.querySelector(`.map-node.node${nodeId}`);
        if (!node) return;
        
        node.classList.add('active');
        
        // Add ripple effect
        const nodeCore = node.querySelector('.node-core');
        if (nodeCore) {
            const rect = nodeCore.getBoundingClientRect();
            const containerRect = this.canvas.parentElement.getBoundingClientRect();
            const ripple = document.createElement('div');
            ripple.className = 'signal-ripple';
            ripple.style.left = (rect.left - containerRect.left + rect.width / 2 - 10) + 'px';
            ripple.style.top = (rect.top - containerRect.top + rect.height / 2 - 10) + 'px';
            this.canvas.parentElement.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 1500);
        }
        
        // Remove active state after animation
        setTimeout(() => node.classList.remove('active'), 800);
    }
    
    activateConnection(fromNode) {
        const line = document.querySelector('.data-line.japan-usa');
        if (line) {
            line.classList.add('active');
            setTimeout(() => line.classList.remove('active'), 1500);
        }
        
        // Activate both nodes
        this.activateNode('japan', 'supply');
        setTimeout(() => this.activateNode('nyc', 'connection'), 300);
    }
    
    activateNetworkStress() {
        const grid = document.querySelector('.map-stress-grid') || this.createStressGrid();
        grid.classList.add('active');
        
        // Blink secondary nodes
        const nodes = document.querySelectorAll('.map-node');
        nodes.forEach((node, i) => {
            setTimeout(() => {
                node.classList.add('active');
                setTimeout(() => node.classList.remove('active'), 300);
            }, i * 200);
        });
    }
    
    createStressGrid() {
        const container = this.canvas.parentElement;
        const grid = document.createElement('div');
        grid.className = 'map-stress-grid';
        container.appendChild(grid);
        return grid;
    }
    
    activateSignal(nodeId) {
        const node = document.querySelector(`.map-node.node${nodeId}`);
        if (!node) return;
        
        // Activate node with ripple
        this.activateNode(nodeId, 'signal');
        
        // Create expanding ripple
        const nodeCore = node.querySelector('.node-core');
        if (nodeCore) {
            const rect = nodeCore.getBoundingClientRect();
            const containerRect = this.canvas.parentElement.getBoundingClientRect();
            const ripple = document.createElement('div');
            ripple.className = 'signal-ripple';
            ripple.style.left = (rect.left - containerRect.left + rect.width / 2 - 10) + 'px';
            ripple.style.top = (rect.top - containerRect.top + rect.height / 2 - 10) + 'px';
            ripple.style.borderColor = 'rgba(255, 200, 0, 0.6)';
            this.canvas.parentElement.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 1500);
        }
    }
    
    stabilizeMap() {
        // All nodes glow softly
        const nodes = document.querySelectorAll('.map-node');
        nodes.forEach(node => {
            node.style.opacity = '1';
        });
        
        // Lines continue flowing
        const lines = document.querySelectorAll('.data-line');
        lines.forEach(line => {
            line.style.opacity = '0.3';
        });
    }
    
    stopSequence() {
        this.sequenceActive = false;
        const nodes = document.querySelectorAll('.map-node');
        nodes.forEach(node => node.classList.remove('active'));
        
        const grids = document.querySelectorAll('.map-stress-grid');
        grids.forEach(grid => grid.classList.remove('active'));
        
        const lines = document.querySelectorAll('.data-line');
        lines.forEach(line => line.classList.remove('active'));
    }
}

/* ========================================
   INITIALIZATION
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    const app = new PresentationApp();
    const visualizer = new MathematicalVisualizer();
    const dashboardAnimator = new DashboardAnimator();
    
    // Update visualizer and dashboard when section changes
    const originalShowSection = app.showSection.bind(app);
    app.showSection = function(index) {
        originalShowSection(index);
        visualizer.updateSection(index);
        dashboardAnimator.updateSection(index);
        // Create one subtle visual on section change
        if (Math.random() > 0.4) {
            visualizer.createVisualsForSection(index);
        }
    };
});