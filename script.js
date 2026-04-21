// Scroll progress bar
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = (winScroll / height) * 100;
    document.getElementById('progressBar').style.width = pct + '%';
});

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            entry.target.style.transitionDelay = (i % 4) * 0.08 + 's';
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// Time slot selector
function selectSlot(el) {
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
    el.classList.add('active');
}

// Smooth scroll helper
function scrollTo(id) {
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
}

// Mobile menu
function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMenu() {
    document.getElementById('mobileMenu').classList.remove('open');
}

// Toast
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3500);
}

// Form submissions
function handleFormSubmit(e, type) {
    if (e && e.preventDefault) e.preventDefault();
    const msgs = {
        guide: '🎉 Application submitted! We\'ll contact you within 24 hours.',
        booking: '🗺️ Finding your perfect guide... We\'ll confirm shortly!',
        contact: '✉️ Message sent! Our team will respond soon.'
    };
    showToast(msgs[type] || 'Done! ✅');
}

// Nav scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.style.background = window.scrollY > 60 ? 'rgba(14,11,8,0.97)' : 'rgba(14,11,8,0.85)';
});

// Set today as min date for booking
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
}