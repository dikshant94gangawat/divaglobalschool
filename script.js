// Loading Screen Handler
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Hide loading screen after a delay
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.classList.add('loaded');
        
        // Remove loading screen from DOM after animation
        setTimeout(() => {
            if (loadingScreen) {
                loadingScreen.remove();
            }
        }, 500);
    }, 1500);
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Reset hamburger icon
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (hamburger && navMenu && 
        !hamburger.contains(e.target) && 
        !navMenu.contains(e.target) && 
        navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Reset hamburger icon
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Enhanced navigation with keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Reset hamburger icon
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Enhanced Header scroll effect
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScrollY = window.scrollY;
    
    if (header) {
        // Add/remove scrolled class for enhanced styling
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll (optional - can be disabled)
        if (currentScrollY > lastScrollY && currentScrollY > 400) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
    }
    
    lastScrollY = currentScrollY;
    
    // Active section highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollPosition = currentScrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    // Back to top button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        if (currentScrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
});

// Back to top functionality
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Enhanced counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    const speed = 100; // Animation speed

    counters.forEach(counter => {
        const updateCount = () => {
            const target = parseInt(counter.getAttribute('data-target')) || 
                          parseInt(counter.innerText.replace(/[^0-9]/g, ''));
            const count = parseInt(counter.innerText.replace(/[^0-9]/g, ''));
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                // Preserve the '+' or '%' suffix
                if (counter.getAttribute('data-suffix')) {
                    counter.innerText += counter.getAttribute('data-suffix');
                }
                setTimeout(updateCount, 20);
            } else {
                // Final value with suffix
                const suffix = counter.innerText.includes('+') ? '+' : 
                              counter.innerText.includes('%') ? '%' : '';
                counter.innerText = target + suffix;
            }
        };

        // Set data attributes if not set
        if (!counter.hasAttribute('data-target')) {
            const originalText = counter.innerText;
            const number = originalText.replace(/[^0-9]/g, '');
            const suffix = originalText.replace(/[0-9]/g, '');
            
            counter.setAttribute('data-target', number);
            if (suffix) counter.setAttribute('data-suffix', suffix);
            counter.innerText = '0' + suffix;
        }

        updateCount();
    });
}

// Enhanced Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animation classes
            entry.target.classList.add('animate');
            
            // Trigger counter animation for stats
            if (entry.target.classList.contains('hero-stats')) {
                setTimeout(() => animateCounters(), 500);
            }
            
            // Add staggered animations for cards
            if (entry.target.classList.contains('facilities-grid')) {
                const cards = entry.target.querySelectorAll('.facility-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animation = `fadeInUp 0.6s ease-out forwards`;
                    }, index * 100);
                });
            }
            
            if (entry.target.classList.contains('grade-levels')) {
                const cards = entry.target.querySelectorAll('.grade-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animation = `fadeInUp 0.6s ease-out forwards`;
                    }, index * 200);
                });
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.hero-stats, .facilities-grid, .grade-levels, .contact-info');
    animateElements.forEach(el => {
        animationObserver.observe(el);
    });
});

// EmailJS Configuration
// 🚨 IMPORTANT: Follow EMAILJS_SETUP.md guide to get your actual credentials
// Replace these with your actual EmailJS credentials from https://www.emailjs.com/
const EMAILJS_CONFIG = {
    SERVICE_ID: 'your_service_id',      // Replace with your EmailJS service ID (e.g., 'service_abc123')
    TEMPLATE_ID: 'your_template_id',    // Replace with your EmailJS template ID (e.g., 'template_xyz789')
    PUBLIC_KEY: 'your_public_key'       // Replace with your EmailJS public key (e.g., 'abcdefghijk123456')
};

// Initialize EmailJS
document.addEventListener('DOMContentLoaded', function() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        console.log('EmailJS initialized successfully');
    } else {
        console.error('EmailJS not loaded. Please check your internet connection.');
    }
});

// Enhanced form handling with EmailJS integration
const admissionForm = document.querySelector('#inquiryForm');
if (admissionForm) {
    admissionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Enhanced validation
        const requiredFields = this.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            const value = field.value.trim();
            
            // Remove previous error styling
            field.style.borderColor = '';
            field.style.boxShadow = '';
            
            if (!value) {
                field.style.borderColor = '#ff4444';
                field.style.boxShadow = '0 0 0 2px rgba(255, 68, 68, 0.2)';
                isValid = false;
                
                // Add shake animation
                field.style.animation = 'shake 0.5s ease-in-out';
                setTimeout(() => {
                    field.style.animation = '';
                }, 500);
            } else {
                // Specific validation
                if (field.type === 'email' && !isValidEmail(value)) {
                    field.style.borderColor = '#ff4444';
                    field.style.boxShadow = '0 0 0 2px rgba(255, 68, 68, 0.2)';
                    isValid = false;
                    showNotification('Please enter a valid email address.', 'error');
                } else if (field.type === 'tel' && !isValidPhone(value)) {
                    field.style.borderColor = '#ff4444';
                    field.style.boxShadow = '0 0 0 2px rgba(255, 68, 68, 0.2)';
                    isValid = false;
                    showNotification('Please enter a valid 10-digit phone number.', 'error');
                } else {
                    field.style.borderColor = '#4CAF50';
                    field.style.boxShadow = '0 0 0 2px rgba(76, 175, 80, 0.2)';
                }
            }
        });
        
        if (isValid) {
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Prepare template parameters for EmailJS
            const templateParams = {
                student_name: this.student_name.value.trim(),
                parent_name: this.parent_name.value.trim(),
                from_email: this.from_email.value.trim(),
                phone: this.phone.value.trim(),
                class_interested: this.class_interested.value,
                message: this.message.value.trim() || 'No additional message provided.',
                to_email: 'divaglobalschool@gmail.com', // School's email address
                reply_to: this.from_email.value.trim(),
                school_name: 'Diva Global School'
            };
            
            // Send email using EmailJS
            if (typeof emailjs !== 'undefined') {
                emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, templateParams)
                    .then(function(response) {
                        console.log('Email sent successfully:', response);
                        showNotification('Thank you for your inquiry! We will contact you within 24 hours.', 'success');
                        admissionForm.reset();
                        
                        // Reset field styles
                        requiredFields.forEach(field => {
                            field.style.borderColor = '';
                            field.style.boxShadow = '';
                        });
                    }, function(error) {
                        console.error('Email sending failed:', error);
                        showNotification('Sorry, there was an error sending your inquiry. Please try again or call us directly.', 'error');
                    })
                    .finally(function() {
                        // Reset button state
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    });
            } else {
                // Fallback if EmailJS is not available
                console.warn('EmailJS not available, showing fallback message');
                setTimeout(() => {
                    showNotification('EmailJS not configured. Please contact the school directly.', 'error');
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 1000);
            }
        } else {
            showNotification('Please fill in all required fields correctly.', 'error');
        }
    });
}

// Form validation helpers
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[6-9]\d{9}$/; // Indian mobile number format
    const cleanPhone = phone.replace(/\D/g, '');
    return phoneRegex.test(cleanPhone);
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Choose icon based on type
    let icon = 'fas fa-info-circle';
    if (type === 'success') icon = 'fas fa-check-circle';
    if (type === 'error') icon = 'fas fa-exclamation-circle';
    if (type === 'warning') icon = 'fas fa-exclamation-triangle';
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="${icon}"></i>
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Close notification">&times;</button>
        </div>
    `;
    
    // Enhanced styles
    const styles = {
        position: 'fixed',
        top: '100px',
        right: '20px',
        minWidth: '300px',
        maxWidth: '400px',
        background: type === 'success' ? 'linear-gradient(45deg, #2E7D32, #4CAF50)' : 
                   type === 'error' ? 'linear-gradient(45deg, #d32f2f, #f44336)' :
                   type === 'warning' ? 'linear-gradient(45deg, #f57c00, #ff9800)' :
                   'linear-gradient(45deg, #FF6B35, #F7931E)',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '15px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
        zIndex: '10001',
        transform: 'translateX(calc(100% + 40px))',
        transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
    };
    
    Object.assign(notification.style, styles);
    
    // Style the content
    const content = notification.querySelector('.notification-content');
    content.style.display = 'flex';
    content.style.alignItems = 'center';
    content.style.gap = '12px';
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.background = 'rgba(255, 255, 255, 0.2)';
    closeBtn.style.border = 'none';
    closeBtn.style.borderRadius = '50%';
    closeBtn.style.width = '24px';
    closeBtn.style.height = '24px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.color = 'white';
    closeBtn.style.marginLeft = 'auto';
    closeBtn.style.transition = 'all 0.3s ease';
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.background = 'rgba(255, 255, 255, 0.3)';
        closeBtn.style.transform = 'scale(1.1)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.background = 'rgba(255, 255, 255, 0.2)';
        closeBtn.style.transform = 'scale(1)';
    });
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Trigger slide-in animation
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(calc(100% + 40px))';
        setTimeout(() => notification.remove(), 400);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(calc(100% + 40px))';
            setTimeout(() => notification.remove(), 400);
        }
    }, 5000);
}

// Enhanced phone number formatting for Indian mobile numbers
const phoneInputs = document.querySelectorAll('input[type="tel"]');
phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        // Limit to 10 digits for Indian mobile numbers
        if (value.length > 10) {
            value = value.substring(0, 10);
        }
        
        // Format as Indian mobile number
        if (value.length > 0) {
            if (value.length <= 5) {
                value = value;
            } else if (value.length <= 10) {
                value = value.substring(0, 5) + ' ' + value.substring(5);
            }
        }
        
        e.target.value = value;
    });
    
    // Enhanced placeholder
    input.placeholder = 'Mobile Number (e.g., 97829 75850)';
    
    // Add focus and blur effects
    input.addEventListener('focus', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
    });
    
    input.addEventListener('blur', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    });
});

// Enhanced focus effects for all form inputs
const allInputs = document.querySelectorAll('input, select, textarea');
allInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateY(-2px)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateY(0)';
    });
});

// Add floating animation to various elements
function addFloatingAnimation() {
    const floatingElements = document.querySelectorAll('.grade-icon, .facility-icon, .logo-image, .footer-logo-image');
    
    floatingElements.forEach((element, index) => {
        element.style.animation = `float 3s ease-in-out infinite`;
        element.style.animationDelay = `${index * 0.5}s`;
    });
}

// Dynamic particle effect for hero section
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: rgba(255, 215, 0, 0.4);
            border-radius: 50%;
            pointer-events: none;
            animation: particleFloat ${8 + Math.random() * 12}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 1;
        `;
        
        hero.appendChild(particle);
    }
}

// School hours real-time status
function updateSchoolStatus() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentTime = hour * 60 + minute;
    
    let isOpen = false;
    let status = '';
    let nextChange = '';
    
    if (day >= 1 && day <= 5) { // Monday to Friday
        const openTime = 8 * 60; // 8:00 AM
        const closeTime = 14 * 60; // 2:00 PM
        isOpen = currentTime >= openTime && currentTime < closeTime;
        
        if (isOpen) {
            status = 'Open Now';
            const minutesUntilClose = closeTime - currentTime;
            const hoursUntilClose = Math.floor(minutesUntilClose / 60);
            const minsUntilClose = minutesUntilClose % 60;
            nextChange = `Closes at 2:00 PM (${hoursUntilClose}h ${minsUntilClose}m remaining)`;
        } else if (currentTime < openTime) {
            status = 'Closed - Opens at 8:00 AM';
            const minutesUntilOpen = openTime - currentTime;
            const hoursUntilOpen = Math.floor(minutesUntilOpen / 60);
            const minsUntilOpen = minutesUntilOpen % 60;
            nextChange = `Opens in ${hoursUntilOpen}h ${minsUntilOpen}m`;
        } else {
            status = 'Closed - Opens Tomorrow at 8:00 AM';
        }
    } else if (day === 6) { // Saturday
        const openTime = 9 * 60; // 9:00 AM
        const closeTime = 12 * 60; // 12:00 PM
        isOpen = currentTime >= openTime && currentTime < closeTime;
        
        if (isOpen) {
            status = 'Open Now';
            const minutesUntilClose = closeTime - currentTime;
            const hoursUntilClose = Math.floor(minutesUntilClose / 60);
            const minsUntilClose = minutesUntilClose % 60;
            nextChange = `Closes at 12:00 PM (${hoursUntilClose}h ${minsUntilClose}m remaining)`;
        } else {
            status = 'Closed';
            nextChange = day === 6 && currentTime < openTime ? 'Opens at 9:00 AM' : 'Opens Monday at 8:00 AM';
        }
    } else { // Sunday
        status = 'Closed';
        nextChange = 'Opens Monday at 8:00 AM';
    }
    
    // Find and update school hours element
    const schoolHoursElements = document.querySelectorAll('.contact-details');
    schoolHoursElements.forEach(element => {
        if (element.textContent.includes('School Hours')) {
            let statusElement = element.querySelector('.school-status');
            if (!statusElement) {
                statusElement = document.createElement('div');
                statusElement.className = 'school-status';
                element.appendChild(statusElement);
            }
            
            statusElement.innerHTML = `
                <div style="margin-top: 8px; padding: 8px 12px; border-radius: 20px; font-size: 0.9rem; font-weight: 600; 
                     background: ${isOpen ? 'linear-gradient(45deg, #4CAF50, #8BC34A)' : 'linear-gradient(45deg, #f44336, #ff5722)'};
                     color: white; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.2);">
                    <i class="fas fa-${isOpen ? 'clock' : 'clock'}"></i> ${status}
                    ${nextChange ? `<br><small style="opacity: 0.9;">${nextChange}</small>` : ''}
                </div>
            `;
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    addFloatingAnimation();
    createParticles();
    updateSchoolStatus();
    
    // Update school status every minute
    setInterval(updateSchoolStatus, 60000);
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes particleFloat {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .particle {
            animation: particleFloat linear infinite;
        }
    `;
    document.head.appendChild(style);
});

// Google Maps Configuration and Integration
const SCHOOL_LOCATION = {
    lat: 26.8467,  // Approximate coordinates for Govindpura, Jaipur
    lng: 75.7794,
    address: "Niwaru Link Road, Balaji Vihar 37, Govindpura, Jaipur, Rajasthan 302044",
    name: "Diva Global School"
};

let map = null;
let marker = null;

// Initialize Google Maps
function initMap() {
    try {
        // Create map
        map = new google.maps.Map(document.getElementById('schoolMap'), {
            zoom: 16,
            center: SCHOOL_LOCATION,
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            styles: [
                {
                    featureType: 'poi',
                    elementType: 'labels',
                    stylers: [{ visibility: 'on' }]
                },
                {
                    featureType: 'poi.school',
                    elementType: 'labels',
                    stylers: [{ visibility: 'on' }]
                }
            ],
            mapTypeControl: true,
            streetViewControl: true,
            fullscreenControl: true,
            zoomControl: true
        });

        // Create custom marker icon
        const markerIcon = {
            url: 'data:image/svg+xml;base64,' + btoa(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48">
                    <circle cx="12" cy="12" r="10" fill="#FF6B35" stroke="#FFFFFF" stroke-width="2"/>
                    <path d="M12 2L15.5 8.5H22L17 13L19 21L12 17L5 21L7 13L2 8.5H8.5L12 2Z" fill="#FFFFFF"/>
                </svg>
            `),
            scaledSize: new google.maps.Size(48, 48),
            anchor: new google.maps.Point(24, 48)
        };

        // Add marker
        marker = new google.maps.Marker({
            position: SCHOOL_LOCATION,
            map: map,
            title: SCHOOL_LOCATION.name,
            icon: markerIcon,
            animation: google.maps.Animation.DROP
        });

        // Info window
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px; font-family: 'Inter', sans-serif;">
                    <h3 style="color: #FF6B35; margin: 0 0 10px 0; font-size: 1.2rem;">🎓 ${SCHOOL_LOCATION.name}</h3>
                    <p style="margin: 0 0 8px 0; color: #333; line-height: 1.4;">
                        <strong>📍 Address:</strong><br>
                        ${SCHOOL_LOCATION.address}
                    </p>
                    <p style="margin: 0 0 8px 0; color: #333;">
                        <strong>📞 Phone:</strong> +91 7426942788
                    </p>
                    <p style="margin: 0 0 8px 0; color: #333;">
                        <strong>🕘 Hours:</strong> Mon-Fri 8:00 AM - 2:00 PM
                    </p>
                    <div style="margin-top: 10px;">
                        <a href="https://maps.google.com/?q=${SCHOOL_LOCATION.lat},${SCHOOL_LOCATION.lng}" 
                           target="_blank" 
                           style="color: #FF6B35; text-decoration: none; font-weight: 600;">
                           📱 Open in Google Maps →
                        </a>
                    </div>
                </div>
            `
        });

        // Show info window on marker click
        marker.addListener('click', () => {
            infoWindow.open(map, marker);
        });

        // Auto-open info window after a delay
        setTimeout(() => {
            infoWindow.open(map, marker);
        }, 1500);

        // Hide loading overlay
        const loadingElement = document.querySelector('.map-loading');
        if (loadingElement) {
            loadingElement.style.opacity = '0';
            setTimeout(() => {
                loadingElement.style.display = 'none';
            }, 500);
        }

        console.log('✅ Google Maps loaded successfully for Diva Global School');

    } catch (error) {
        console.error('❌ Error initializing Google Maps:', error);
        showMapError();
    }
}

// Handle Google Maps loading errors
function showMapError() {
    const mapElement = document.getElementById('schoolMap');
    if (mapElement) {
        mapElement.innerHTML = `
            <div class="map-error" style="
                width: 100%; height: 100%; 
                background: linear-gradient(135deg, #ff6b35, #f7931e);
                display: flex; flex-direction: column; justify-content: center; align-items: center;
                color: white; text-align: center; padding: 20px;
            ">
                <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.9;"></i>
                <h3>Map Loading Error</h3>
                <p>Unable to load Google Maps.<br>Please check your API key configuration.</p>
                <button onclick="retryMapLoad()" style="
                    margin-top: 15px; padding: 10px 20px; background: white; color: #ff6b35;
                    border: none; border-radius: 20px; font-weight: 600; cursor: pointer;
                ">Retry</button>
            </div>
        `;
    }
}

// Retry map loading
function retryMapLoad() {
    location.reload();
}

// Map control functions
function openInGoogleMaps() {
    const url = `https://maps.google.com/?q=${SCHOOL_LOCATION.lat},${SCHOOL_LOCATION.lng}`;
    window.open(url, '_blank');
}

function getDirections() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                const url = `https://maps.google.com/maps?saddr=${userLat},${userLng}&daddr=${SCHOOL_LOCATION.lat},${SCHOOL_LOCATION.lng}`;
                window.open(url, '_blank');
            },
            (error) => {
                // Fallback to directions without current location
                const url = `https://maps.google.com/maps?daddr=${SCHOOL_LOCATION.lat},${SCHOOL_LOCATION.lng}`;
                window.open(url, '_blank');
            }
        );
    } else {
        // Fallback for browsers without geolocation
        const url = `https://maps.google.com/maps?daddr=${SCHOOL_LOCATION.lat},${SCHOOL_LOCATION.lng}`;
        window.open(url, '_blank');
    }
}

// Initialize map on page load if Google Maps API is available
document.addEventListener('DOMContentLoaded', function() {
    if (typeof google === 'undefined') {
        console.warn('⚠️ Google Maps API not loaded. Please configure your API key.');
        setTimeout(showMapError, 2000);
    }
});

// Enhanced console branding
console.log('%c🎓 Diva Global School', 'color: #FF6B35; font-size: 24px; font-weight: bold;');
console.log('%cWebsite loaded successfully!', 'color: #2E7D32; font-size: 16px; font-weight: bold;');
console.log('%c📞 Contact: +91 74269 42788 | +91 97722 77531', 'color: #555; font-size: 14px;');
console.log('%c📍 Location: Niwaru Link Road, Govindpura, Jaipur, Rajasthan', 'color: #555; font-size: 14px;');
console.log('%c🌟 CBSE English Medium Day Boarding School', 'color: #FF6B35; font-size: 14px;');
console.log('%c🗺️ Google Maps Integration Ready', 'color: #4285F4; font-size: 14px;');
console.log('%c🤖 AI Learning Assistant - Divi Ready (Fullscreen & Minimize Support)', 'color: #4CAF50; font-size: 14px;');

// AI Learning Assistant Implementation
class DiviAIAssistant {
    constructor() {
        this.chatTrigger = document.getElementById('chatTrigger');
        this.chatContainer = document.getElementById('chatContainer');
        this.chatClose = document.getElementById('chatClose');
        this.chatMinimize = document.getElementById('chatMinimize');
        this.chatFullscreen = document.getElementById('chatFullscreen');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendMessage = document.getElementById('sendMessage');
        this.chatNotification = document.getElementById('chatNotification');
        
        this.isOpen = false;
        this.isTyping = false;
        this.isFullscreen = false;
        this.isMinimized = false;
        
        // AI Configuration
        this.AI_CONFIG = {
            API_KEY: 'your_openai_api_key', // Replace with your OpenAI API key
            MODEL: 'gpt-3.5-turbo',
            MAX_TOKENS: 300,
            TEMPERATURE: 0.8
        };
        
        this.initializeChat();
        this.showWelcomeNotification();
    }
    

    
    initializeChat() {
        // Event listeners
        this.chatTrigger.addEventListener('click', () => this.toggleChat());
        this.chatClose.addEventListener('click', () => this.closeChat());
        this.chatMinimize.addEventListener('click', () => this.minimizeChat());
        this.chatFullscreen.addEventListener('click', () => this.toggleFullscreen());
        this.sendMessage.addEventListener('click', () => this.handleSendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSendMessage();
        });
        
        // Escape key to exit fullscreen
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isFullscreen) {
                this.toggleFullscreen();
            }
        });
        
        // Auto-resize textarea
        this.chatInput.addEventListener('input', () => {
            this.chatInput.style.height = 'auto';
            this.chatInput.style.height = this.chatInput.scrollHeight + 'px';
        });
    }
    
    showWelcomeNotification() {
        setTimeout(() => {
            this.chatNotification.classList.add('show');
            setTimeout(() => {
                this.chatNotification.classList.remove('show');
            }, 5000);
        }, 3000);
    }
    
    toggleChat() {
        if (this.isMinimized) {
            this.restoreFromMinimized();
        } else if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }
    
    openChat() {
        this.isOpen = true;
        this.isMinimized = false;
        this.chatContainer.classList.add('open');
        this.chatContainer.classList.remove('minimized');
        this.chatTrigger.classList.remove('has-minimized');
        this.chatNotification.classList.remove('show');
        setTimeout(() => this.chatInput.focus(), 300);
    }
    

    
    closeChat() {
        this.isOpen = false;
        this.isMinimized = false;
        this.isFullscreen = false;
        this.chatContainer.classList.remove('open', 'minimized', 'fullscreen');
        this.chatTrigger.classList.remove('has-minimized');
    }
    
    minimizeChat() {
        if (!this.isOpen) return;
        
        this.isMinimized = true;
        this.isOpen = false;
        this.isFullscreen = false;
        this.chatContainer.classList.add('minimized');
        this.chatContainer.classList.remove('open', 'fullscreen');
        this.chatTrigger.classList.add('has-minimized');
        
        // Show notification about minimize
        this.showMinimizedNotification();
    }
    
    restoreFromMinimized() {
        this.isMinimized = false;
        this.isOpen = true;
        this.chatContainer.classList.remove('minimized');
        this.chatContainer.classList.add('open');
        this.chatTrigger.classList.remove('has-minimized');
        setTimeout(() => this.chatInput.focus(), 300);
    }
    
    toggleFullscreen() {
        if (!this.isOpen && !this.isMinimized) return;
        
        this.isFullscreen = !this.isFullscreen;
        
        if (this.isFullscreen) {
            this.isMinimized = false;
            this.isOpen = true;
            this.chatContainer.classList.add('fullscreen', 'open');
            this.chatContainer.classList.remove('minimized');
            this.chatTrigger.classList.remove('has-minimized');
            
            // Update fullscreen button icon
            this.chatFullscreen.innerHTML = '<i class="fas fa-compress"></i>';
            this.chatFullscreen.title = 'Exit Fullscreen';
        } else {
            this.chatContainer.classList.remove('fullscreen');
            
            // Restore fullscreen button icon
            this.chatFullscreen.innerHTML = '<i class="fas fa-expand"></i>';
            this.chatFullscreen.title = 'Fullscreen Mode';
        }
        
        // Scroll to bottom after fullscreen toggle
        setTimeout(() => this.scrollToBottom(), 100);
    }
    
    showMinimizedNotification() {
        // Create temporary notification
        const notification = document.createElement('div');
        notification.className = 'chat-notification show';
        notification.style.bottom = '70px';
        notification.style.right = '70px';
        notification.innerHTML = '<span>Chat minimized! Click to restore 💬</span>';
        
        this.chatTrigger.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
    
    async handleSendMessage() {
        const message = this.chatInput.value.trim();
        if (!message || this.isTyping) return;
        
        // Add user message
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            const aiResponse = await this.getAIResponse(message);
            this.hideTypingIndicator();
            this.addMessage(aiResponse, 'ai');
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage("Sorry, I'm having trouble thinking right now! 🤔 Can you try asking me again?", 'ai');
        }
    }
    
    async getAIResponse(userMessage) {
        // Check if it's a simple math problem
        const mathResult = this.solveMath(userMessage);
        if (mathResult) return mathResult;
        
        // Check for school-related questions
        const schoolResponse = this.getSchoolResponse(userMessage);
        if (schoolResponse) return schoolResponse;
        
        // Use AI API for complex questions
        if (this.AI_CONFIG.API_KEY && this.AI_CONFIG.API_KEY !== 'your_openai_api_key') {
            return await this.callOpenAI(userMessage);
        } else {
            // Fallback responses for common educational topics
            return this.getFallbackResponse(userMessage);
        }
    }
    
    solveMath(message) {
        // Simple math problem solver
        const mathPatterns = [
            { pattern: /what\s+is\s+(\d+)\s*\+\s*(\d+)/i, operation: '+' },
            { pattern: /what\s+is\s+(\d+)\s*-\s*(\d+)/i, operation: '-' },
            { pattern: /what\s+is\s+(\d+)\s*\*\s*(\d+)/i, operation: '*' },
            { pattern: /what\s+is\s+(\d+)\s*\/\s*(\d+)/i, operation: '/' },
            { pattern: /(\d+)\s*\+\s*(\d+)/i, operation: '+' },
            { pattern: /(\d+)\s*-\s*(\d+)/i, operation: '-' },
            { pattern: /(\d+)\s*\*\s*(\d+)/i, operation: '*' },
            { pattern: /(\d+)\s*\/\s*(\d+)/i, operation: '/' }
        ];
        
        for (const { pattern, operation } of mathPatterns) {
            const match = message.match(pattern);
            if (match) {
                const num1 = parseInt(match[1]);
                const num2 = parseInt(match[2]);
                let result;
                
                switch (operation) {
                    case '+': result = num1 + num2; break;
                    case '-': result = num1 - num2; break;
                    case '*': result = num1 * num2; break;
                    case '/': result = num2 !== 0 ? num1 / num2 : 'undefined (cannot divide by zero)'; break;
                }
                
                return `🧮 Great question! ${num1} ${operation} ${num2} = ${result}\n\nMath is so much fun! Would you like me to explain how I solved this? 😊`;
            }
        }
        return null;
    }
    
    getSchoolResponse(message) {
        const schoolKeywords = {
            'school': "🏫 Diva Global School is an amazing CBSE English Medium Day Boarding School in Jaipur! We teach students from Play Group to Class 8th with lots of love and care. Our school has great teachers, fun activities, and we help you learn and grow! 🌟",
            'address': "📍 You can find our beautiful school at: Niwaru Link Road, Balaji Vihar 37, Govindpura, Jaipur, Rajasthan 302044. Come visit us anytime! 🚌",
            'phone': "📞 You can call us at +91 7426942788 or +91 9772277531. Our friendly staff will be happy to help you! 😊",
            'hours': "🕐 Our school is open Monday to Friday from 8:00 AM to 2:00 PM, and Saturday from 9:00 AM to 12:00 PM. We have lots of fun learning during these times! ⏰",
            'classes': "📚 We have classes from Play Group and Nursery all the way up to Class 8th! Every class is special and we make learning super fun with activities, games, and projects! 🎨",
            'cbse': "📖 We follow the CBSE curriculum, which means you'll learn everything you need to know in a structured and fun way! CBSE helps prepare you for your future studies! 🎓"
        };
        
        for (const [keyword, response] of Object.entries(schoolKeywords)) {
            if (message.toLowerCase().includes(keyword)) {
                return response;
            }
        }
        return null;
    }
    
    getFallbackResponse(message) {
        const educationalResponses = {
            'science': "🔬 Science is amazing! It helps us understand how the world works. Did you know that plants make their own food using sunlight? It's called photosynthesis! What science topic would you like to explore? 🌱",
            'math': "🧮 Math is like solving puzzles! It's everywhere around us - when we count toys, share snacks, or even play games! Practice makes it easier and more fun. What math topic can I help you with? ➕",
            'reading': "📖 Reading is like going on adventures without leaving your seat! The more you read, the better you become at understanding stories and learning new things. What kind of books do you like? 📚",
            'english': "🗣️ English is a beautiful language that helps us communicate with people all around the world! Practice speaking, reading, and writing every day to become better. Would you like some fun English activities? ✏️",
            'help': "💡 I'm here to help you learn and have fun! You can ask me about:\n• Math problems (like 5+3=?)\n• Science facts\n• Reading tips\n• Our school information\n• Fun learning activities\n\nWhat would you like to know? 😊"
        };
        
        for (const [keyword, response] of Object.entries(educationalResponses)) {
            if (message.toLowerCase().includes(keyword)) {
                return response;
            }
        }
        
        // Default encouraging response
        const defaultResponses = [
            "That's a great question! 🤔 I love curious minds like yours! Can you tell me more about what you'd like to learn?",
            "Wow, you're so smart to ask that! 🌟 Learning new things is the best adventure. What specific topic interests you most?",
            "I can see you love learning! 📚 That makes me so happy! Can you help me understand what you'd like to know more about?",
            "You have such a wonderful curiosity! 🔍 Keep asking questions - that's how we learn and grow! What else would you like to explore?"
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    async callOpenAI(message) {
        const prompt = `You are Divi, a friendly AI learning assistant for children aged 5-14 at Diva Global School. 
        
        Guidelines:
        - Use simple, age-appropriate language
        - Be encouraging and positive
        - Include relevant emojis
        - Keep responses under 200 words
        - Focus on educational content
        - Make learning fun and engaging
        - If asked about inappropriate topics, redirect to learning
        
        Student question: ${message}`;
        
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.AI_CONFIG.API_KEY}`
            },
            body: JSON.stringify({
                model: this.AI_CONFIG.MODEL,
                messages: [{ role: 'user', content: prompt }],
                max_tokens: this.AI_CONFIG.MAX_TOKENS,
                temperature: this.AI_CONFIG.TEMPERATURE
            })
        });
        
        const data = await response.json();
        return data.choices[0].message.content;
    }
    
    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        avatarDiv.innerHTML = sender === 'ai' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        // Parse markdown-like formatting
        const formattedContent = content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
        
        contentDiv.innerHTML = `<p>${formattedContent}</p>`;
        
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    showTypingIndicator() {
        this.isTyping = true;
        this.sendMessage.disabled = true;
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message typing-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    Divi is thinking
                    <div class="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;
        
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        this.isTyping = false;
        this.sendMessage.disabled = false;
        
        const typingMessage = this.chatMessages.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }
    
    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
}

// Quick message function for buttons
function sendQuickMessage(message) {
    if (window.diviAI) {
        window.diviAI.chatInput.value = message;
        window.diviAI.handleSendMessage();
        if (!window.diviAI.isOpen) {
            window.diviAI.openChat();
        }
    }
}

// Initialize AI Assistant when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.diviAI = new DiviAIAssistant();
});



// Simple debug function for checking AI buttons
window.checkAIButtons = function() {
    if (window.diviAI) {
        console.log('🔍 AI Button Status:');
        console.log('Minimize:', !!window.diviAI.chatMinimize);
        console.log('Fullscreen:', !!window.diviAI.chatFullscreen);
        console.log('Close:', !!window.diviAI.chatClose);
    } else {
        console.error('❌ AI Assistant not initialized');
    }
};

// Add click effects to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle); 