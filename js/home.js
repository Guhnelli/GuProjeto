// Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show-menu');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Form handling and validation
document.addEventListener('DOMContentLoaded', function() {
    // Exam appointment form
    const examForm = document.querySelector('.appointment__form');
    if (examForm) {
        examForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const examType = document.getElementById('exam-type').value;
            const examDate = document.getElementById('exam-date').value;
            const examTime = document.getElementById('exam-time').value;
            
            if (!examType || !examDate || !examTime) {
                showNotification('Por favor, preencha todos os campos.', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Solicitação de agendamento enviada com sucesso! Entraremos em contato em breve.', 'success');
            examForm.reset();
        });
    }
    
    // Contact form
    const contactForm = document.querySelector('.contact__form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            if (!name || !email || !message) {
                showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }
            
            showNotification('Mensagem enviada com sucesso! Retornaremos em breve.', 'success');
            contactForm.reset();
        });
    }
    
    // Notification system
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification__close">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.remove();
        }, 5000);
        
        // Close button
        notification.querySelector('.notification__close').addEventListener('click', () => {
            notification.remove();
        });
    }
    
    // Smooth scrolling for anchor links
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
    
    // Current year for footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    function scrollActive() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav__link[href*=' + sectionId + ']').classList.add('active-link');
            } else {
                document.querySelector('.nav__link[href*=' + sectionId + ']').classList.remove('active-link');
            }
        });
    }
    
    window.addEventListener('scroll', scrollActive);
    
    // Animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.service__card, .doctor__card, .specialty__card').forEach(el => {
        observer.observe(el);
    });
    
    // Map initialization function (if needed for future enhancements)
    function initMap() {
        // This function can be used to initialize custom map features
        // Currently using embedded Google Maps iframe
        console.log('Map section loaded');
    }
    
    // Initialize map when location section is in view
    const locationSection = document.getElementById('location');
    if (locationSection) {
        const locationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    initMap();
                    locationObserver.unobserve(entry.target);
                }
            });
        });
        
        locationObserver.observe(locationSection);
    }
});