// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');
    if (toggle && nav) {
        toggle.addEventListener('click', () => nav.classList.toggle('open'));
    }

    // Dropdown click on mobile
    document.querySelectorAll('.nav ul li.has-dropdown > a').forEach(link => {
        link.addEventListener('click', function (e) {
            if (window.innerWidth < 992) {
                e.preventDefault();
                this.parentElement.classList.toggle('open');
            }
        });
    });

    // FAQ toggle
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', function () {
            this.parentElement.classList.toggle('active');
        });
    });

    // Simple form validation
    const form = document.querySelector('#contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Thank you! Your message has been received. Our team at Locksmith Ninja Perth will contact you shortly.');
            form.reset();
        });
    }
});
