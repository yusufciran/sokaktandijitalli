// Neva Bricks - Ortak Site Fonksiyonları (Tüm sayfalarda kullanılır)

document.addEventListener('DOMContentLoaded', () => {
    // MOBİL MENÜ TETİKLEYİCİSİ
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileCloseBtn = document.getElementById('mobileCloseBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
        });
    }
    if (mobileCloseBtn && mobileMenu) {
        mobileCloseBtn.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    }
    if (mobileMenu) {
        document.querySelectorAll('#mobileMenu nav a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('translate-x-full');
            });
        });
    }

    // SCROLL İLE HEADER KÜÇÜLTME
    const mainHeader = document.getElementById('mainHeader');
    if (mainHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                mainHeader.classList.add('py-1', 'shadow-md', 'bg-white');
                mainHeader.classList.remove('py-3');
            } else {
                mainHeader.classList.remove('py-1', 'shadow-md');
                mainHeader.classList.add('py-3');
            }
        });
    }

    // BÜLTEN (NEWSLETTER) FORMLARI - data-newsletter-form ile işaretli tüm formlar
    document.querySelectorAll('[data-newsletter-input]').forEach(input => {
        const btn = input.parentElement.querySelector('[data-newsletter-btn]');
        if (btn) {
            btn.addEventListener('click', () => handleNewsletter(input));
        }
    });
});

// Toast ve Form İşlemleri
function showToast(message, type = "success") {
    const toastNotification = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');
    if (!toastNotification || !toastMessage) return;

    toastNotification.classList.remove('bg-green-600', 'bg-red-600');
    toastNotification.classList.add(type === "error" ? 'bg-red-600' : 'bg-green-600');

    toastMessage.innerText = message;
    toastNotification.classList.remove('translate-y-32', 'opacity-0');

    setTimeout(() => {
        toastNotification.classList.add('translate-y-32', 'opacity-0');
    }, 4000);
}

function handleNewsletter(input) {
    if (input.value.trim() !== "" && input.value.includes('@')) {
        showToast("Bülten aboneliğiniz başarıyla tamamlandı. En güncel projelerimizi paylaşacağız.", "success");
        input.value = "";
    } else {
        showToast("Lütfen geçerli bir e-posta adresi yazınız.", "error");
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    const nameField = document.getElementById('name');
    const name = nameField ? nameField.value : "";
    const form = document.getElementById('contactForm');
    if (form) form.reset();

    const simValuesNotice = document.getElementById('simValuesNotice');
    if (simValuesNotice) simValuesNotice.classList.add('hidden');

    showToast(`Sayın ${name}, mesajınız ve sürdürülebilir mimari analiz talebiniz başarıyla Neva Bricks mühendislerine ulaştı! En kısa sürede iletişime geçeceğiz.`, "success");
}
