/**
 * Look At Me Production - Premium JavaScript
 * Modern animations and interactive functionality
 */

document.addEventListener('DOMContentLoaded', function() {

    // ========================================
    // PARTICLES BACKGROUND
    // ========================================

    const particlesContainer = document.getElementById('particles');

    function createParticles() {
        if (!particlesContainer) return;

        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            // Random position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';

            // Random size
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';

            // Random animation delay and duration
            particle.style.animationDelay = Math.random() * 20 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 15) + 's';

            // Random opacity
            particle.style.opacity = Math.random() * 0.3 + 0.1;

            particlesContainer.appendChild(particle);
        }
    }

    createParticles();

    // ========================================
    // PARALLAX EFFECT FOR GRADIENT ORBS
    // ========================================

    const gradientOrbs = document.querySelectorAll('.gradient-orb');

    function handleParallax() {
        const scrolled = window.pageYOffset;

        gradientOrbs.forEach((orb, index) => {
            const speed = 0.1 + (index * 0.05);
            orb.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }

    window.addEventListener('scroll', handleParallax);

    // ========================================
    // NAVIGATION
    // ========================================

    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // Scroll effect for navbar
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    // Mobile menu toggle
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            document.body.style.overflow = mobileMenu.classList.contains('hidden') ? '' : 'hidden';
        });

        // Close mobile menu on link click
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                document.body.style.overflow = '';
            });
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ========================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.glass-card, .stat-card, .service-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animateOnScroll.observe(el);
    });

    // ========================================
    // COUNTER ANIMATION
    // ========================================

    const counters = document.querySelectorAll('.counter');
    const counterObserverOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2500;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
            } else {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            }
        };

        updateCounter();
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                animateCounter(entry.target);
            }
        });
    }, counterObserverOptions);

    counters.forEach(counter => counterObserver.observe(counter));

    // ========================================
    // PORTFOLIO TABS
    // ========================================

    const tabButtons = document.querySelectorAll('#portfolio-tabs .tab-btn');
    const tabContents = document.querySelectorAll('#portfolio .tab-content');

    // Tab functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById('tab-' + tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // ========================================
    // PORTFOLIO VIDEO MODAL
    // ========================================

    const videoModal = document.getElementById('video-modal');
    const videoModalOverlay = document.getElementById('video-modal-overlay');
    const videoModalClose = document.getElementById('video-modal-close');
    const videoModalFrame = document.getElementById('video-modal-frame');

    const openVideoModal = (videoUrl) => {
        if (videoModal && videoModalFrame) {
            videoModalFrame.src = videoUrl;
            videoModal.classList.remove('hidden');

            // Trigger reflow
            void videoModal.offsetWidth;

            videoModal.classList.add('is-flex', 'is-visible');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeVideoModal = () => {
        if (videoModal && videoModalFrame) {
            videoModal.classList.remove('is-visible');

            setTimeout(() => {
                videoModal.classList.add('hidden');
                videoModal.classList.remove('is-flex');
                videoModalFrame.src = '';
                document.body.style.overflow = '';
            }, 300);
        }
    };

    if (videoModalClose) {
        videoModalClose.addEventListener('click', closeVideoModal);
    }

    if (videoModalOverlay) {
        videoModalOverlay.addEventListener('click', closeVideoModal);
    }

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (videoModal && !videoModal.classList.contains('hidden')) {
                closeVideoModal();
            }
            if (contactModal && !contactModal.classList.contains('hidden')) {
                closeContactModal();
            }
        }
    });

    // ========================================
    // PORTFOLIO VIDEO CLICK HANDLER
    // ========================================

    // Handle clicks on portfolio cards to open video in modal
    document.getElementById('portfolio')?.addEventListener('click', function(e) {
        const pfCard = e.target.closest('.pf-card');
        if (pfCard) {
            const iframe = pfCard.querySelector('iframe');
            if (iframe) {
                const videoUrl = iframe.src;
                if (videoUrl && videoUrl.includes('rutube.ru')) {
                    openVideoModal(videoUrl);
                }
            }
        }
    });

    // ========================================
    // CONTACT MODAL
    // ========================================

    const contactModal = document.getElementById('contact-modal');
    const contactModalOverlay = document.getElementById('contact-modal-overlay');
    const contactModalClose = document.getElementById('contact-modal-close');
    const portfolioCta = document.getElementById('portfolio-cta');
    const modalService = document.getElementById('modal-service');
    const modalCategory = document.getElementById('modal-category');

    const openContactModal = (service = '', category = 'Общая заявка') => {
        if (contactModal) {
            if (modalService) modalService.value = service;
            if (modalCategory) modalCategory.textContent = 'Категория: ' + category;
            contactModal.classList.remove('hidden');

            // Trigger reflow
            void contactModal.offsetWidth;

            contactModal.classList.add('is-flex', 'is-visible');
            document.body.style.overflow = 'hidden';

            // Focus on name input
            setTimeout(() => {
                const nameInput = document.getElementById('modal-name');
                if (nameInput) nameInput.focus();
            }, 100);
        }
    };

    const closeContactModal = () => {
        if (contactModal) {
            contactModal.classList.remove('is-visible');

            setTimeout(() => {
                contactModal.classList.add('hidden');
                contactModal.classList.remove('is-flex');
                document.body.style.overflow = '';
            }, 300);
        }
    };

    if (portfolioCta) {
        portfolioCta.addEventListener('click', function() {
            const activeTab = document.querySelector('.tab-btn.active');
            const category = activeTab ? activeTab.textContent : 'Портфолио';
            openContactModal('portfolio', category);
        });
    }

    if (contactModalClose) {
        contactModalClose.addEventListener('click', closeContactModal);
    }

    if (contactModalOverlay) {
        contactModalOverlay.addEventListener('click', closeContactModal);
    }

    // ========================================
    // MODAL CHANNEL BUTTONS
    // ========================================

    const modalChannelBtns = document.querySelectorAll('.modal-channel-btn');

    modalChannelBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const channel = this.getAttribute('data-channel');
            const name = document.getElementById('modal-name')?.value || '';
            const phone = document.getElementById('modal-phone')?.value || '';
            const comment = document.getElementById('modal-comment')?.value || '';
            const service = modalService?.value || 'Общая заявка';

            if (!name || !phone) {
                alert('Пожалуйста, заполните имя и телефон');
                return;
            }

            // Build message
            let message = `Здравствуйте! Хочу обсудить проект.\n\n`;
            message += `Имя: ${name}\n`;
            message += `Телефон: ${phone}\n`;
            message += `Услуга: ${service}\n`;
            if (comment) message += `Комментарий: ${comment}\n`;
            message += `\n— Look At Me Production`;

            const encodedMsg = encodeURIComponent(message);

            // Close modal and open messenger
            closeContactModal();

            setTimeout(() => {
                if (channel === 'whatsapp') {
                    window.open(`https://wa.me/79054321448?text=${encodedMsg}`, '_blank');
                } else if (channel === 'telegram') {
                    window.open('https://t.me/arsenkam', '_blank');
                }
            }, 300);
        });
    });

    // ========================================
    // CONTACT FORM SUBMISSION
    // ========================================

    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name')?.value || '';
            const phone = document.getElementById('phone')?.value || '';
            const service = document.getElementById('service')?.value || '';
            const message = document.getElementById('message')?.value || '';

            if (!name || !phone) {
                alert('Пожалуйста, заполните имя и телефон');
                return;
            }

            // Build message
            let msg = `Здравствуйте! Хочу обсудить проект.\n\n`;
            msg += `Имя: ${name}\n`;
            msg += `Телефон: ${phone}\n`;
            if (service) msg += `Услуга: ${getServiceName(service)}\n`;
            if (message) msg += `Комментарий: ${message}\n`;
            msg += `\n— Look At Me Production`;

            const encodedMsg = encodeURIComponent(msg);

            // Ask user which channel to use
            const useWhatsapp = confirm('Нажмите OK для WhatsApp или Отмена для Telegram');

            if (useWhatsapp) {
                window.open(`https://wa.me/79054321448?text=${encodedMsg}`, '_blank');
            } else {
                window.open('https://t.me/arsenkam', '_blank');
            }

            // Reset form
            contactForm.reset();
            showSuccessMessage('Заявка сформирована! Перенаправляем в мессенджер...');
        });
    }

    function getServiceName(value) {
        const services = {
            'ads': 'Рекламные ролики',
            'corp': 'Корпоративные видео',
            'social': 'Контент для соцсетей',
            'blogs': 'Видео для блогов',
            'motion': 'Анимация',
            'events': 'События',
            'other': 'Другое'
        };
        return services[value] || value;
    }

    // ========================================
    // FAQ ACCORDION
    // ========================================

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const content = item.querySelector('.faq-content');

        if (header) {
            header.addEventListener('click', function() {
                const isActive = item.classList.contains('active');

                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherContent = otherItem.querySelector('.faq-content');
                        if (otherContent) {
                            otherContent.classList.add('hidden');
                            otherContent.style.maxHeight = '0';
                        }
                    }
                });

                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                    if (content) {
                        content.style.maxHeight = '0';
                        setTimeout(() => content.classList.add('hidden'), 300);
                    }
                } else {
                    item.classList.add('active');
                    if (content) {
                        content.classList.remove('hidden');
                        content.style.maxHeight = content.scrollHeight + 'px';
                    }
                }
            });
        }
    });

    // ========================================
    // PHONE INPUT MASK
    // ========================================

    const phoneInputs = document.querySelectorAll('input[type="tel"]');

    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');

            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = value.substring(1);
                }

                let formatted = '+7';
                if (value.length > 0) formatted += ' (' + value.substring(0, 3);
                if (value.length > 3) formatted += ') ' + value.substring(3, 6);
                if (value.length > 6) formatted += '-' + value.substring(6, 8);
                if (value.length > 8) formatted += '-' + value.substring(8, 10);

                e.target.value = formatted;
            }
        });
    });

    // ========================================
    // SCROLL SPY FOR NAVIGATION
    // ========================================

    const sections = document.querySelectorAll('section[id]');

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                const navLinks = document.querySelectorAll('.nav-link');

                navLinks.forEach(link => {
                    link.classList.remove('text-primary');
                    link.classList.add('text-white/70');

                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.remove('text-white/70');
                        link.classList.add('text-primary');
                    }
                });
            }
        });
    }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

    sections.forEach(section => scrollSpyObserver.observe(section));

    // ========================================
    // SUCCESS MESSAGE
    // ========================================

    function showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'fixed top-24 right-4 z-[200] bg-green-500 text-white px-6 py-4 rounded-xl shadow-lg animate-fade-in-up';
        successDiv.style.cssText = `
            background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
            box-shadow: 0 10px 40px rgba(34, 197, 94, 0.4);
        `;
        successDiv.textContent = message;
        document.body.appendChild(successDiv);

        setTimeout(() => {
            successDiv.style.opacity = '0';
            successDiv.style.transform = 'translateY(-20px)';
            successDiv.style.transition = 'all 0.3s ease';
            setTimeout(() => successDiv.remove(), 300);
        }, 3000);
    }

    // ========================================
    // HERO VIDEO HANDLER
    // ========================================

    const heroVideo = document.getElementById('hero-video');

    if (heroVideo) {
        // Ensure video is muted for autoplay
        heroVideo.muted = true;
        heroVideo.playsInline = true;

        // Try to play on load
        heroVideo.play().catch(e => {
            console.log('Autoplay was prevented, will play on interaction');
        });

        // Play on first interaction
        const playOnInteraction = () => {
            heroVideo.play();
            document.removeEventListener('click', playOnInteraction);
            document.removeEventListener('touchstart', playOnInteraction);
        };

        document.addEventListener('click', playOnInteraction);
        document.addEventListener('touchstart', playOnInteraction);
    }

    // ========================================
    // SMOOTH REVEAL ANIMATION
    // ========================================

    const revealElements = document.querySelectorAll('.section-header, .stat-card, .service-card, .process-step, .why-us-card, .faq-item');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        revealObserver.observe(el);
    });

    // ========================================
    // INITIALIZE
    // ========================================

    console.log('🎬 Look At Me Production — Premium Website loaded successfully');

});
