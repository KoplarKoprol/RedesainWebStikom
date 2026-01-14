const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    // Toggle class untuk animasi slide in/out
    navLinks.classList.toggle('nav-active');
});