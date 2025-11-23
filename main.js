document.addEventListener('DOMContentLoaded', () => {

    // 1. TYPING EFFECT
    const typingElement = document.getElementById('typing-text');
    const textToType = "Donde la inteligencia artificial se convierte en una aliada accesible y ética";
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