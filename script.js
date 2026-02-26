/* ========================================
   TreeLife International - JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // ===== Preloader =====
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => preloader.classList.add('hidden'), 800);
    });
    // Fallback
    setTimeout(() => preloader.classList.add('hidden'), 3000);

    // ===== Navbar Scroll =====
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    
    const handleScroll = () => {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 80);
        backToTop.classList.toggle('visible', scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ===== Mobile Navigation =====
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ===== Back to Top =====
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== Hero Particles =====
    const particlesContainer = document.getElementById('heroParticles');
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'hero-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (6 + Math.random() * 6) + 's';
            particle.style.width = (2 + Math.random() * 4) + 'px';
            particle.style.height = particle.style.width;
            particlesContainer.appendChild(particle);
        }
    }

    // ===== Counter Animation =====
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();
        
        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            
            el.textContent = current.toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target.toLocaleString();
        };
        requestAnimationFrame(update);
    };

    // ===== Scroll Reveal & Counter Triggers =====
    const observerOptions = { threshold: 0.2, rootMargin: '0px 0px -50px 0px' };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger counters
                entry.target.querySelectorAll('[data-target]').forEach(counter => {
                    if (!counter.dataset.animated) {
                        counter.dataset.animated = 'true';
                        animateCounter(counter);
                    }
                });
                
                // Trigger stat bars
                entry.target.querySelectorAll('.stat-bar-fill').forEach(bar => {
                    setTimeout(() => bar.classList.add('animated'), 300);
                });
                
                // Trigger progress bars
                entry.target.querySelectorAll('.progress-fill').forEach(bar => {
                    setTimeout(() => bar.classList.add('animated'), 300);
                });
            }
        });
    }, observerOptions);

    // Add reveal class to sections
    document.querySelectorAll('.section-header, .about-card, .focus-card, .stat-card, .project-card, .involve-card, .team-card, .news-card, .contact-info-card, .objective-item').forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // Observe stat and project sections
    document.querySelectorAll('.impact-stats, .projects, .hero-stats').forEach(section => {
        revealObserver.observe(section);
    });

    // ===== Project Filter =====
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            projectCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ===== Testimonials Slider =====
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('testimonialDots');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    
    if (track) {
        const slides = track.children;
        let currentSlide = 0;
        const totalSlides = slides.length;

        // Create dots
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }

        const goToSlide = (index) => {
            currentSlide = index;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            dotsContainer.querySelectorAll('.testimonial-dot').forEach((d, i) => {
                d.classList.toggle('active', i === currentSlide);
            });
        };

        prevBtn.addEventListener('click', () => goToSlide((currentSlide - 1 + totalSlides) % totalSlides));
        nextBtn.addEventListener('click', () => goToSlide((currentSlide + 1) % totalSlides));

        // Auto-play
        let autoPlay = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
        
        track.closest('.testimonials-slider').addEventListener('mouseenter', () => clearInterval(autoPlay));
        track.closest('.testimonials-slider').addEventListener('mouseleave', () => {
            autoPlay = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
        });
    }

    // ===== Donation Form =====
    const donateForm = document.getElementById('donateForm');
    const amountBtns = document.querySelectorAll('.amount-btn');
    const customAmountInput = document.getElementById('customAmount');
    const donateAmountDisplay = document.getElementById('donateAmountDisplay');
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    let selectedAmount = 50;

    // Toggle one-time / monthly
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Amount buttons
    amountBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            amountBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedAmount = parseInt(btn.dataset.amount);
            donateAmountDisplay.textContent = '$' + selectedAmount;
            customAmountInput.value = '';
        });
    });

    // Custom amount
    if (customAmountInput) {
        customAmountInput.addEventListener('input', () => {
            if (customAmountInput.value) {
                amountBtns.forEach(b => b.classList.remove('active'));
                selectedAmount = parseInt(customAmountInput.value) || 0;
                donateAmountDisplay.textContent = '$' + selectedAmount;
            }
        });
    }

    // ===== Form Submissions =====
    const modal = document.getElementById('successModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const modalClose = document.getElementById('modalClose');

    const showModal = (title, message) => {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modal.classList.add('active');
    };

    modalClose.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showModal('Message Sent!', 'Thank you for reaching out. We\'ll get back to you within 48 hours.');
            contactForm.reset();
        });
    }

    // Donate Form
    if (donateForm) {
        donateForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showModal('Thank You for Your Generosity!', `Your donation of $${selectedAmount} will help us plant more trees and support communities worldwide.`);
            donateForm.reset();
            amountBtns.forEach(b => b.classList.remove('active'));
            amountBtns[2].classList.add('active');
            selectedAmount = 50;
            donateAmountDisplay.textContent = '$50';
        });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showModal('Subscribed!', 'You\'ve been added to our newsletter. Welcome to the TreeLife community!');
            newsletterForm.reset();
        });
    }

    // ===== Language Selector =====
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Language switching placeholder - shows notification
            const lang = btn.dataset.lang;
            const langNames = { en: 'English', fr: 'Français', es: 'Español' };
            if (lang !== 'en') {
                showModal('Language', `${langNames[lang]} translation coming soon. Currently available in English.`);
            }
        });
    });

    // ===== Smooth Scroll for anchor links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ===== Active nav link on scroll =====
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-link:not(.nav-cta)');
    
    const highlightNav = () => {
        const scrollPos = window.scrollY + 150;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPos >= top && scrollPos < top + height) {
                navLinksAll.forEach(link => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    };
    window.addEventListener('scroll', highlightNav, { passive: true });
});
