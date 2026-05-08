/* ============================================
   PORTFOLIO SITE JAVASCRIPT
   Smooth scrolling and light interactivity
   ============================================ */

// Smooth scroll for nav links (modern browsers support this natively,
// but this ensures compatibility)
document.addEventListener('DOMContentLoaded', function() {
    // Get all nav links
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Don't prevent default - modern browsers handle scroll-behavior: smooth
            // This is just a fallback for older browsers
        });
    });

    // Optional: Add a subtle animation on page load
    const sections = document.querySelectorAll('section');

    // Fade in sections as they come into view (intersection observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(10px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Optional: Log page load (remove in production if you want)
console.log('Portfolio site loaded. Let\'s build something great.');
