// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    const navbar = document.querySelector('.navbar');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            const icon = mobileMenuToggle.querySelector('i');
            if (navList.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Sticky Navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link highlighting based on current page
    const currentLocation = location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-link');
    
    navItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href');
        if (href === currentLocation || (currentLocation === '' && href === 'index.html')) {
            item.classList.add('active');
        }
    });

    // Reservation Form Submission Handler (if form exists)
    const resForm = document.getElementById('reservation-form');
    if (resForm) {
        resForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Show confirmation message
            const formStatus = document.getElementById('form-status');
            if(formStatus) {
                formStatus.style.display = 'block';
                formStatus.innerHTML = '<div class="alert success" style="background-color: #28a745; color: white; padding: 15px; border-radius: 4px; margin-top: 15px;">Thank you! Your reservation request has been received. We will call you to confirm shortly.</div>';
                resForm.reset();
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            }
        });
    }
});
