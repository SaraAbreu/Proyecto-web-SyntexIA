document.addEventListener('DOMContentLoaded', () => {

    // 1. TYPING EFFECT
    const typingElement = document.getElementById('typing-text');
    const textToType = "Inteligencia Artificial con Alma Humana";
    const cursor = document.querySelector('.cursor');

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typingElement) {
        if (prefersReducedMotion) {
            // Show text immediately if reduced motion is preferred
            typingElement.textContent = textToType;
            if (cursor) cursor.style.display = 'none';
        } else {
            let charIndex = 0;
            const typeSpeed = 40; // ms per char

            function type() {
                if (charIndex < textToType.length) {
                    typingElement.textContent += textToType.charAt(charIndex);
                    charIndex++;
                    setTimeout(type, typeSpeed);
                } else {
                    // Stop blinking cursor after typing is done (optional)
                    // if(cursor) cursor.style.animation = 'none';
                }
            }
            // Start typing after a short delay
            setTimeout(type, 500);
        }
    }

    // 2. SCROLL ANIMATIONS (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0 && !prefersReducedMotion) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px', // Trigger slightly before element is fully in view
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, observerOptions);

        revealElements.forEach(el => observer.observe(el));
    } else {
        // If reduced motion or no elements, make sure they are visible
        revealElements.forEach(el => el.classList.add('visible'));
    }

    // 3. CONTACT FORM VALIDATION
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Basic validation (HTML5 'required' attribute handles most of it)
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                // Simulate form submission
                const btn = contactForm.querySelector('button[type="submit"]');
                const originalText = btn.textContent;

                btn.textContent = 'Enviando...';
                btn.disabled = true;

                setTimeout(() => {
                    formStatus.textContent = "¡Gracias! Hemos recibido tu mensaje. Te contactaremos pronto.";
                    formStatus.style.color = "var(--primary)";
                    contactForm.reset();
                    btn.textContent = originalText;
                    btn.disabled = false;
                }, 1500);
            }
        });
    }

    // 4. DYNAMIC SERVICES LOADING
    const servicesGrid = document.getElementById('services-grid');
    const serviceTemplate = document.getElementById('service-card-template');

    if (servicesGrid && serviceTemplate) {
        fetch('src/data/services.json')
            .then(response => {
                if (!response.ok) throw new Error('Network response was not ok');
                return response.json();
            })
            .then(services => {
                services.forEach((service, index) => {
                    const clone = serviceTemplate.content.cloneNode(true);

                    const card = clone.querySelector('.card');
                    // Add stagger delay based on index
                    card.style.animationDelay = `${(index + 1) * 0.1}s`;

                    clone.querySelector('.card__icon').textContent = service.icon;
                    clone.querySelector('.card__title').textContent = service.title;
                    clone.querySelector('.card__text').textContent = service.text;

                    const tagsContainer = clone.querySelector('.card__tags');
                    if (service.tags) {
                        service.tags.forEach(tag => {
                            const li = document.createElement('li');
                            li.className = 'tag';
                            li.textContent = tag;
                            tagsContainer.appendChild(li);
                        });
                    }

                    servicesGrid.appendChild(clone);

                    // Observe the new card for animation
                    if (!prefersReducedMotion) {
                        const observer = new IntersectionObserver((entries, obs) => {
                            entries.forEach(entry => {
                                if (entry.isIntersecting) {
                                    entry.target.classList.add('visible');
                                    obs.unobserve(entry.target);
                                }
                            });
                        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
                        observer.observe(card);
                    } else {
                        card.classList.add('visible');
                    }
                });
            })
            .catch(error => console.error('Error loading services:', error));
    }

    // 5. HEADER SCROLL EFFECT (Optional Polish)
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(11, 15, 20, 0.95)';
        } else {
            header.style.background = 'var(--bg-card)';
        }
    });

});
const phrases = [
  "Creamos soluciones que empoderan, no excluyen.",
  "La IA que respeta tu identidad.",
  "Tecnología con propósito humano."
];
let index = 0;
setInterval(() => {
  document.querySelector(".hero__subtitle").textContent = phrases[index];
  index = (index + 1) % phrases.length;
}, 5000);
// =========================================
//    NEURAL NETWORK BACKGROUND ANIMATION
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const nodes = document.querySelectorAll('.js-network-node');

    if (nodes.length === 0) return;

    // 1. Configuración Inicial de Posición
    nodes.forEach(node => {
        const x = node.getAttribute('data-x');
        const y = node.getAttribute('data-y');
        // Usamos translate para el movimiento sutil posterior
        node.style.left = `${x}%`;
        node.style.top = `${y}%`;
        node.style.transform = 'translate(0, 0)';
    });

    // 2. Función para el Movimiento Sutil de los Nodos
    function moveNodes() {
        nodes.forEach(node => {
            // Genera un movimiento sutil y aleatorio (-10px a 10px)
            const offsetX = (Math.random() - 0.5) * 20; 
            const offsetY = (Math.random() - 0.5) * 20;
            
            node.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        });
    }

    // Mover nodos cada 4 segundos
    setInterval(moveNodes, 4000);
    moveNodes(); // Llamada inicial

    // 3. Función para el Parpadeo (Pulse)
    function pulseRandomNode() {
        // Quita la clase de todos los nodos primero
        nodes.forEach(node => node.classList.remove('pulsing'));

        // Selecciona un nodo aleatorio
        const randomIndex = Math.floor(Math.random() * nodes.length);
        const randomNode = nodes[randomIndex];

        // Aplica el efecto de parpadeo (usa la clase pulse en CSS)
        randomNode.classList.add('pulsing');
        
        // Quita la clase después de un breve periodo para que parezca un flash
        setTimeout(() => {
            randomNode.classList.remove('pulsing');
        }, 500); // El pulso dura 500ms
    }

    // Iniciar el parpadeo cada 2 segundos
    setInterval(pulseRandomNode, 2000);
});
// =========================================
//    REVELAR CONTENIDO DE ORIGEN (TOGGLE)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.querySelector('.js-toggle-origen');
    const contentToToggle = document.querySelector('.js-origen-content');

    if (toggleButton && contentToToggle) {
        // 1. Ocultar el contenido al inicio
        contentToToggle.classList.add('hidden');
        
        toggleButton.addEventListener('click', (e) => {
            e.preventDefault(); // Evita que el enlace salte a una URL

            if (contentToToggle.classList.contains('hidden')) {
                // Revelar contenido
                contentToToggle.classList.remove('hidden');
                contentToToggle.classList.add('visible-content');
                toggleButton.innerHTML = 'Cerrar historia 🔼'; // Cambiar texto del botón
            } else {
                // Ocultar contenido
                contentToToggle.classList.remove('visible-content');
                contentToToggle.classList.add('hidden');
                toggleButton.innerHTML = '🌐 Conoce nuestro origen'; // Restaurar texto del botón

                // Pequeño timeout para manejar la animación
                setTimeout(() => {
                    contentToToggle.classList.add('hidden');
                }, 500);
            }
        });
    }
});
document.querySelector('.js-toggle-origen')?.addEventListener('click', function(e) {
    e.preventDefault();
    const content = document.querySelector('.js-origen-content');
    content.classList.toggle('visible');
    this.textContent = content.classList.contains('visible') 
        ? '🌐 Cerrar historia ✕' 
        : '🌐 Conoce nuestro origen';
});
/* =========================================
    BENEFITS CAROUSEL FUNCTIONALITY
    ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('benefitsTrack');
    const prevBtn = document.getElementById('benefitsPrev');
    const nextBtn = document.getElementById('benefitsNext');
    const indicators = document.querySelectorAll('#benefitsIndicators .indicator');
    
    if (!track) return;

    let currentIndex = 0;
    const totalItems = document.querySelectorAll('.carousel__item').length;
    const itemWidth = 100; // porcentaje

    function updateCarousel() {
        // Actualizar posición del track
        const offset = -currentIndex * itemWidth;
        track.style.transform = `translateX(${offset}%)`;

        // Actualizar indicadores
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateCarousel();
    }

    // Event listeners para botones
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Event listeners para indicadores
    indicators.forEach((indicator) => {
        indicator.addEventListener('click', (e) => {
            currentIndex = parseInt(e.target.getAttribute('data-index'));
            updateCarousel();
        });
    });

    // Auto-slide cada 6 segundos (opcional)
    // setInterval(nextSlide, 6000);
});
/* =========================================
    WORKSHOP MODULES INTERACTIVITY
    ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const modulePills = document.querySelectorAll('.module-pill');
    const modulePanels = document.querySelectorAll('.module-panel');

    if (modulePills.length === 0) return;

    modulePills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            const moduleNum = pill.getAttribute('data-module');
            
            // Remover clase active de todos los pills
            modulePills.forEach(p => p.classList.remove('active'));
            
            // Remover clase active de todos los panels
            modulePanels.forEach(panel => panel.classList.remove('active'));
            
            // Agregar clase active al pill y panel seleccionado
            pill.classList.add('active');
            const targetPanel = document.getElementById(`module-${moduleNum}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
});
/* =========================================
    NEWSLETTER FORM - VALIDATION
    ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterMessage = document.getElementById('newsletter-message');

    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailInput = newsletterForm.querySelector('.newsletter-input');
        const email = emailInput.value.trim();

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNewsletterMessage('Por favor ingresa un email válido.', 'error');
            return;
        }

        // Simular envío
        const btn = newsletterForm.querySelector('.newsletter-btn');
        const originalText = btn.textContent;

        btn.disabled = true;
        btn.textContent = 'Suscribiendo...';

        setTimeout(() => {
            showNewsletterMessage('¡Suscripción exitosa! Revisa tu email para confirmar.', 'success');
            emailInput.value = '';
            btn.disabled = false;
            btn.textContent = originalText;

            // Limpiar mensaje después de 5 segundos
            setTimeout(() => {
                newsletterMessage.classList.remove('show');
            }, 5000);
        }, 1500);
    });

    function showNewsletterMessage(message, type) {
        newsletterMessage.textContent = message;
        newsletterMessage.className = `newsletter-message show ${type}`;
    }
});
// =========================================
//    SMOOTH SCROLL FOR INTERNAL LINKS
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    // Obtener todos los enlaces internos (que comienzan con #)
    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Ignorar enlaces vacíos o que apunten a #
            if (href === '#' || href === '') {
                return;
            }

            e.preventDefault();

            // Obtener el elemento objetivo
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Hacer scroll suave al elemento
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Opcional: actualizar la URL del navegador
                window.history.pushState(null, null, href);
            }
        });
    });

    // ==================== TIMELINE ANIMATION ====================
    const timelineItems = document.querySelectorAll('.timeline-item');

    if (timelineItems.length > 0) {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -50px 0px'
        };

        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        timelineItems.forEach((item) => {
            timelineObserver.observe(item);
        });
    }
});