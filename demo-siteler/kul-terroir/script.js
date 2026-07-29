// KÜL | TERROIR GASTRONOMY — Ortak JavaScript Dosyası
// Tüm sayfalarda paylaşılan menü, form ve etkileşim davranışları buradadır.

document.addEventListener('DOMContentLoaded', () => {

    // Lucide İkonlarını Başlatma
    if (window.lucide) lucide.createIcons();

    // Mobil Menü Yönetimi
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuBackdrop = document.getElementById('menu-backdrop');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('translate-x-full');
            mobileMenu.classList.add('translate-x-0');
            menuBackdrop.classList.remove('hidden');
            menuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6 text-fireOrange"></i>';
        } else {
            mobileMenu.classList.add('translate-x-full');
            mobileMenu.classList.remove('translate-x-0');
            menuBackdrop.classList.add('hidden');
            menuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6 text-volcanic"></i>';
        }
        lucide.createIcons();
    }

    if (menuBtn) {
        menuBtn.addEventListener('click', toggleMenu);
        menuBackdrop.addEventListener('click', toggleMenu);
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (isMenuOpen) toggleMenu();
            });
        });
    }

    // Header Scroll Efekti
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('py-2', 'bg-champagne/98', 'shadow-md');
                header.classList.remove('bg-champagne/95');
            } else {
                header.classList.remove('py-2', 'shadow-md');
                header.classList.add('bg-champagne/95');
            }
        });
    }

    // SSS Akordeonu (Rezervasyon sayfası)
    document.querySelectorAll('.accordion-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.accordion-item');
            const panel = item.querySelector('.accordion-panel');
            const isOpen = item.classList.contains('accordion-open');

            document.querySelectorAll('.accordion-item').forEach(other => {
                other.classList.remove('accordion-open');
                other.querySelector('.accordion-panel').style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('accordion-open');
                panel.style.maxHeight = panel.scrollHeight + 'px';
            }
        });
    });
});

// Yaşayan Menü Filtreleme Fonksiyonu (menu.html)
function filterMenu(category, btn) {
    const items = document.querySelectorAll('.menu-item');
    const buttons = document.querySelectorAll('.menu-tab-btn');

    buttons.forEach(b => {
        b.classList.remove('active', 'border-fireOrange', 'text-fireOrange');
        b.classList.add('border-transparent', 'text-volcanic/60');
    });

    const target = btn || (window.event && window.event.currentTarget);
    if (target) {
        target.classList.add('active', 'border-fireOrange', 'text-fireOrange');
        target.classList.remove('border-transparent', 'text-volcanic/60');
    }

    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'flex';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Rezervasyon Formu Yönetimi (Custom Notification)
function handleReservation(event) {
    event.preventDefault();
    const alertBox = document.getElementById('reservation-alert');
    const form = document.getElementById('reservation-form');

    alertBox.classList.remove('hidden');
    form.reset();
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
        alertBox.classList.add('hidden');
    }, 7000);
}

// Akademi Atölye Başvuru Formu Yönetimi
function handleWorkshopSignup(event) {
    event.preventDefault();
    const alertBox = document.getElementById('workshop-alert');
    const form = document.getElementById('workshop-form');

    alertBox.classList.remove('hidden');
    form.reset();
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
        alertBox.classList.add('hidden');
    }, 7000);
}
