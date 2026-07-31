// JavaScript para interações da Página Inicial - BREEZY Estética Automotiva Premium
document.addEventListener('DOMContentLoaded', () => {
    console.log('BREEZY Estética Automotiva carregada com sucesso.');

    // ======================================
    // MOBILE MENU TOGGLE
    // ======================================
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menuOverlay = document.getElementById('mobile-menu-overlay');
    const menuPanel = document.getElementById('mobile-menu-panel');

    function openMobileMenu() {
        menuOverlay.classList.add('active');
        menuPanel.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Swap icon to close
        const icon = menuBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = 'close';
    }

    function closeMobileMenu() {
        menuOverlay.classList.remove('active');
        menuPanel.classList.remove('active');
        document.body.style.overflow = '';
        const icon = menuBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = 'menu';
    }

    if (menuBtn && menuOverlay && menuPanel) {
        menuBtn.addEventListener('click', () => {
            const isOpen = menuPanel.classList.contains('active');
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        menuOverlay.addEventListener('click', closeMobileMenu);

        // Close menu when a link is clicked
        menuPanel.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menuPanel.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }

    // ======================================
    // NAVEGAÇÃO SUAVE
    // ======================================
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    if (targetId === '#inicio') {
                        window.scrollTo({
                            top: 0,
                            behavior: 'smooth'
                        });
                    } else {
                        // Calcular a posição exata em pixels para centralizar verticalmente no meio da tela
                        const elementRect = targetElement.getBoundingClientRect();
                        const absoluteElementTop = elementRect.top + window.pageYOffset;
                        const elementHeight = targetElement.offsetHeight;
                        const windowHeight = window.innerHeight;

                        const centerTop = absoluteElementTop - (windowHeight / 2) + (elementHeight / 2);

                        window.scrollTo({
                            top: Math.max(0, centerTop),
                            behavior: 'smooth'
                        });
                    }

                    // Atualizar estado ativo apenas dos links de texto
                    if (!link.classList.contains('bg-primary')) {
                        const textLinks = document.querySelectorAll('nav div a[href^="#"]');
                        textLinks.forEach(nav => {
                            nav.classList.remove('text-primary', 'font-bold');
                            nav.classList.add('text-secondary');
                        });
                        link.classList.add('text-primary', 'font-bold');
                        link.classList.remove('text-secondary');
                    }
                }
            }
        });
    });

    // ======================================
    // AÇÕES DOS BOTÕES
    // ======================================
    const bookingButtons = document.querySelectorAll('button');
    bookingButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const text = e.target.innerText.trim();
            if (text.includes('Agendar') || text.includes('WhatsApp')) {
                console.log(`Ação disparada: ${text}`);
            }
        });
    });

    // ======================================
    // EFEITO HERO LETRA POR LETRA
    // ======================================
    const heroTitleTop = document.getElementById('hero-title-top');
    const heroTitleBottom = document.getElementById('hero-title-bottom');

    function wrapTextInLetterSpans(element) {
        if (!element) return [];
        const originalText = element.innerText.trim();
        element.innerHTML = '';
        const letterSpans = [];

        for (let i = 0; i < originalText.length; i++) {
            const char = originalText[i];
            const span = document.createElement('span');
            span.innerText = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            span.style.transition = 'opacity 0.05s ease-out, transform 0.05s ease-out';
            element.appendChild(span);
            letterSpans.push(span);
        }
        return letterSpans;
    }

    if (heroTitleTop && heroTitleBottom) {
        const topLetters = wrapTextInLetterSpans(heroTitleTop);
        const bottomLetters = wrapTextInLetterSpans(heroTitleBottom);
        const allLetters = [...topLetters, ...bottomLetters];

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < 850) {
                allLetters.forEach((span, index) => {
                    // Atribui um atraso (delay) individual para cada letra criar a onda de fade-out
                    const letterDelay = index * 14; 
                    const effectiveScroll = Math.max(0, scrollY - letterDelay);
                    const opacityVal = Math.max(0, 1 - (effectiveScroll / 200));
                    const translateY = -effectiveScroll * 0.25;

                    span.style.opacity = opacityVal;
                    span.style.transform = `translateY(${translateY}px)`;
                });
            }
        });
    }

    // ======================================
    // ANIMAÇÃO CARRO 2 (SCROLL PARALLAX)
    // ======================================
    const scrollCar = document.getElementById('scroll-car-image');
    if (scrollCar) {
        window.addEventListener('scroll', () => {
            const rect = scrollCar.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Quando o elemento está visível na tela
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Progresso de 0 (entrando na tela pela parte inferior) a 1 (saindo pelo topo)
                const scrollProgress = (windowHeight - rect.top) / (windowHeight + rect.height);
                // Move suavemente da direita (+60px) para a esquerda (-60px) sem quebrar o layout
                const moveX = 60 - (scrollProgress * 120);
                scrollCar.style.transform = `translateX(${moveX}px)`;
            }
        });
    }

    // ======================================
    // AUTO-CLOSE MOBILE MENU ON RESIZE
    // ======================================
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // If viewport grows past lg breakpoint, close mobile menu
            if (window.innerWidth >= 1024 && menuPanel && menuPanel.classList.contains('active')) {
                closeMobileMenu();
            }
        }, 100);
    });

    // ======================================
    // TESTIMONIAL CAROUSEL
    // ======================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dot');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    let currentSlide = 0;
    let autoPlayTimer = null;
    const totalSlides = slides.length;

    function goToSlide(index) {
        // Wrap around
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        // Fade out current slide
        slides[currentSlide].style.opacity = '0';
        slides[currentSlide].style.transform = 'translateY(8px)';

        setTimeout(() => {
            // Hide all slides
            slides.forEach(slide => {
                slide.classList.add('hidden');
                slide.style.opacity = '0';
                slide.style.transform = 'translateY(8px)';
            });

            // Show target slide
            slides[index].classList.remove('hidden');

            // Trigger reflow then animate in
            requestAnimationFrame(() => {
                slides[index].style.opacity = '1';
                slides[index].style.transform = 'translateY(0)';
            });

            // Update dots
            dots.forEach(dot => {
                dot.classList.remove('bg-primary');
                dot.classList.add('bg-outline-variant');
            });
            dots[index].classList.remove('bg-outline-variant');
            dots[index].classList.add('bg-primary');

            currentSlide = index;
        }, 200);
    }

    function startAutoPlay() {
        stopAutoPlay();
        autoPlayTimer = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 6000);
    }

    function stopAutoPlay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
    }

    if (totalSlides > 0) {
        // Apply transition styles to all slides
        slides.forEach(slide => {
            slide.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        });
        // Make first slide visible
        slides[0].style.opacity = '1';
        slides[0].style.transform = 'translateY(0)';

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                goToSlide(currentSlide - 1);
                startAutoPlay(); // Reset timer on manual interaction
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                goToSlide(currentSlide + 1);
                startAutoPlay();
            });
        }

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const target = parseInt(dot.getAttribute('data-dot'));
                if (target !== currentSlide) {
                    goToSlide(target);
                    startAutoPlay();
                }
            });
        });

        // Touch/swipe support for mobile
        const carousel = document.getElementById('testimonial-carousel');
        if (carousel) {
            let touchStartX = 0;
            let touchEndX = 0;

            carousel.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            carousel.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;
                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        goToSlide(currentSlide + 1); // swipe left = next
                    } else {
                        goToSlide(currentSlide - 1); // swipe right = prev
                    }
                    startAutoPlay();
                }
            }, { passive: true });
        }

        // Start auto-play
        startAutoPlay();
    }
});
