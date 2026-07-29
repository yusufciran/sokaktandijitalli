// Kasaphane Bursa - Ortak Etkileşim Dosyası
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('mobileCloseBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const header = document.getElementById('mainHeader');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
        });
    }
    if (closeBtn && mobileMenu) {
        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        });
    }
    if (mobileMenu) {
        mobileMenu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                mobileMenu.classList.add('translate-x-full');
                document.body.style.overflow = '';
            });
        });
    }

    // Header'a scroll durumuna göre gölge/boyut ekle
    if (header) {
        const onScroll = () => {
            if (window.scrollY > 12) {
                header.classList.add('shadow-md');
            } else {
                header.classList.remove('shadow-md');
            }
        };
        window.addEventListener('scroll', onScroll);
        onScroll();
    }

    // Ürün sekmeleri (urunler.html) - varsa çalışır
    const tabButtons = document.querySelectorAll('[data-tab-target]');
    if (tabButtons.length) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-tab-target');
                document.querySelectorAll('[data-tab-panel]').forEach(p => {
                    p.classList.toggle('hidden', p.getAttribute('data-tab-panel') !== target);
                });
                tabButtons.forEach(b => {
                    b.classList.remove('bg-kh-oxblood', 'text-white');
                    b.classList.add('bg-transparent', 'text-kh-charcoal');
                });
                btn.classList.add('bg-kh-oxblood', 'text-white');
                btn.classList.remove('bg-transparent', 'text-kh-charcoal');
            });
        });
    }

    // Basit iletişim formu geri bildirimi (statik demo)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const box = document.getElementById('formFeedback');
            if (box) {
                box.classList.remove('hidden');
                contactForm.reset();
            }
        });
    }

    // Scroll reveal
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    if ('IntersectionObserver' in window && revealEls.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('page-fade-in');
                    entry.target.style.opacity = 1;
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealEls.forEach(el => { el.style.opacity = 0; io.observe(el); });
    }
});
