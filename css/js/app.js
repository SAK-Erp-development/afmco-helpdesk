// Language Translation System
let currentLang = 'en';
function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) {
            if (el.children.length === 0 || el.tagName === 'BUTTON' || el.tagName === 'A') {
                el.textContent = text;
            } else {
                const firstTextNode = Array.from(el.childNodes).find(n => n.nodeType === 3 && n.textContent.trim());
                if (firstTextNode) {
                    firstTextNode.textContent = text;
                }
            }
        }
    });
    document.querySelectorAll('[data-lang]').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-lang="${lang}"]`)?.classList.add('active');
    localStorage.setItem('afmco-lang', lang);
}
document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        setLanguage(btn.getAttribute('data-lang'));
    });
});
const savedLang = localStorage.getItem('afmco-lang') || 'en';
setLanguage(savedLang);

// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Smooth Scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    const formMessage = document.getElementById('form-message');
    const submitButton = document.getElementById('form-submit-btn');
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        submitButton.disabled = true;
        submitButton.textContent = currentLang === 'ar' ? 'جاري الإرسال...' : 'Submitting...';
        formMessage.classList.add('hidden');
        const formData = new FormData(contactForm);
        const data = new URLSearchParams();
        for (const pair of formData) {
            data.append(pair[0], pair[1]);
        }
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Accept': 'application/json' 
                },
                body: data
            });
            const result = await response.json();
            if (response.ok && result.message && result.message.success) {
                formMessage.textContent = result.message.message;
                formMessage.classList.remove('hidden', 'bg-red-200', 'text-red-900');
                formMessage.classList.add('bg-green-200', 'text-green-900');
                contactForm.reset();
            } else {
                throw new Error(result.message || 'An unknown error occurred.');
            }
        } catch (error) {
            const errorText = currentLang === 'ar' ? `خطأ: ${error.message}` : `Error: ${error.message}`;
            formMessage.textContent = errorText;
            formMessage.classList.remove('hidden', 'bg-green-200', 'text-green-900');
            formMessage.classList.add('bg-red-200', 'text-red-900');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = currentLang === 'ar' ? 'إرسال طلب تقنية معلومات' : 'Submit IT Request';
        }
    });
}
