/* ==========================================================
   Prime Solution — Futuristic Landing Page Scripts
   Language Toggle · WhatsApp · 3D Tilt · Counter · Reveal
   ========================================================== */

const WHATSAPP_NUMBER = '201003418966'; // ← Official Prime Solution Number

document.addEventListener('DOMContentLoaded', () => {

    // ===================== WHATSAPP HELPER =====================
    function openWhatsApp(msg) {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    }

    // CTA buttons
    document.querySelectorAll('.wa-cta').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const isAr = document.documentElement.getAttribute('lang') === 'ar';
            let msg = btn.getAttribute('data-wa-msg') || 'مرحباً 👋';

            // Smart context-aware message
            if (btn.id === 'heroBookBtn') {
                msg = isAr ? 'مرحباً Prime Solution، أود حجز معاينة لمشروعي 🏠' : 'Hello Prime Solution, I would like to book an inspection for my project 🏠';
            } else if (btn.id === 'heroQuoteBtn') {
                msg = isAr ? 'مرحباً Prime Solution، أود الحصول على عرض سعر لمشروعي 💰' : 'Hello Prime Solution, I would like to request a quote for my project 💰';
            }

            openWhatsApp(msg);
        });
    });

    // Contact form → WhatsApp Professional Formatting
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const f = id => document.getElementById(id);
            const name = f('name'), phone = f('phone'), email = f('email'),
                service = f('service'), message = f('message');

            const isAr = document.documentElement.getAttribute('lang') === 'ar';

            let valid = true;
            [name, phone, service].forEach(el => {
                if (!el.value.trim()) { el.style.borderColor = '#ff4757'; valid = false; }
                else el.style.borderColor = '';
            });
            if (!valid) return;

            // Professional Smart Message System
            let msg = isAr ? `*إشعار طلب جديد - Prime Solution* 🚀\n\n` : `*New Request Notification - Prime Solution* 🚀\n\n`;
            msg += `👤 *${isAr ? 'الاسم' : 'Name'}:* ${name.value.trim()}\n`;
            msg += `📞 *${isAr ? 'الهاتف' : 'Phone'}:* ${phone.value.trim()}\n`;
            if (email.value.trim()) msg += `📧 *${isAr ? 'الإيميل' : 'Email'}:* ${email.value.trim()}\n`;
            msg += `🔧 *${isAr ? 'الخدمة' : 'Service'}:* ${service.value}\n`;
            if (message.value.trim()) msg += `💬 *${isAr ? 'الرسالة' : 'Message'}:* ${message.value.trim()}\n\n`;
            msg += `_تم الإرسال عبر الموقع الإلكتروني_`;

            openWhatsApp(msg);
        });

        contactForm.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('input', () => input.style.borderColor = '');
        });
    }

    // ===================== LANGUAGE TOGGLE (EN ↔ AR) =====================
    const langToggle = document.getElementById('langToggle');
    const langLabel = document.getElementById('langLabel');
    let currentLang = localStorage.getItem('ps_lang') || 'en';

    function setLanguage(lang) {
        currentLang = lang;
        const isAr = lang === 'ar';
        document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', lang);
        langLabel.textContent = isAr ? 'EN' : 'AR';

        // swap text
        document.querySelectorAll('[data-en][data-ar]').forEach(el => {
            el.textContent = el.getAttribute(`data-${lang}`);
        });

        // swap placeholders
        document.querySelectorAll('[data-placeholder-en][data-placeholder-ar]').forEach(el => {
            el.placeholder = el.getAttribute(`data-placeholder-${lang}`);
        });

        localStorage.setItem('ps_lang', lang);
    }

    langToggle.addEventListener('click', () => {
        setLanguage(currentLang === 'en' ? 'ar' : 'en');
    });

    // initialize
    setLanguage(currentLang);

    // ===================== MOBILE NAV =====================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', navToggle.classList.contains('active'));
    });

    navMenu.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // ===================== HEADER SCROLL =====================
    const header = document.getElementById('header');
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                header.classList.toggle('header--scrolled', window.scrollY > 60);
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // ===================== FAQ ACCORDION =====================
    document.querySelectorAll('.faq__item').forEach(item => {
        item.querySelector('.faq__question').addEventListener('click', () => {
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq__item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
            });
            if (!wasActive) {
                item.classList.add('active');
                item.querySelector('.faq__question').setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ===================== CURSOR GLOW =====================
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
        let mx = 0, my = 0, cx = 0, cy = 0;
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
        (function animate() {
            cx += (mx - cx) * 0.08;
            cy += (my - cy) * 0.08;
            cursorGlow.style.left = cx + 'px';
            cursorGlow.style.top = cy + 'px';
            requestAnimationFrame(animate);
        })();
    }

    // ===================== 3D TILT on SERVICE CARDS =====================
    if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('[data-tilt]').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale3d(1.02,1.02,1.02)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.transition = 'transform 0.5s ease';
                setTimeout(() => card.style.transition = '', 500);
            });
        });
    }

    // ===================== COUNTER ANIMATION =====================
    const counters = document.querySelectorAll('[data-count]');
    let counted = false;

    function animateCounters() {
        if (counted) return;
        const heroStats = document.querySelector('.hero__stats');
        if (!heroStats) return;
        const rect = heroStats.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
            counted = true;
            counters.forEach(el => {
                const target = parseInt(el.getAttribute('data-count'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) { current = target; clearInterval(timer); }
                    el.textContent = Math.floor(current);
                }, 16);
            });
        }
    }
    window.addEventListener('scroll', animateCounters, { passive: true });
    animateCounters(); // fire if already in view

    // ===================== SCROLL REVEAL (staggered) =====================
    const reveals = document.querySelectorAll('.reveal-up');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = el.getAttribute('data-delay');
                    const parent = el.closest('.services__grid, .portfolio__grid, .faq__list');
                    let stagger = 0;

                    if (parent) {
                        const siblings = Array.from(parent.querySelectorAll('.reveal-up'));
                        stagger = siblings.indexOf(el) * 80;
                    } else if (delay) {
                        stagger = parseInt(delay) * 120;
                    }

                    setTimeout(() => el.classList.add('visible'), stagger);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

        reveals.forEach(el => observer.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('visible'));
    }

    // ===================== ACTIVE NAV HIGHLIGHT =====================
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const y = window.scrollY + 120;
        sections.forEach(sec => {
            const link = document.querySelector(`.nav__link[href="#${sec.id}"]`);
            if (link) {
                link.classList.toggle('nav__link--active',
                    y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight);
            }
        });
    }, { passive: true });

});
