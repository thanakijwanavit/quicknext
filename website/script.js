// Quicknext Website JavaScript

// Currency and Language Configuration
const currencies = {
    USD: { symbol: '$', rate: 1 },
    THB: { symbol: '฿', rate: 35 },
    RUB: { symbol: '₽', rate: 92 },
    CNY: { symbol: '¥', rate: 7.2 },
    SEK: { symbol: 'kr ', rate: 10.5 },
    EUR: { symbol: '€', rate: 0.92 }
};

const translations = {
    en: {
        hero_title: 'Guaranteed delivery.<br>Fixed scope. Fixed price.<br>Pay per iteration.',
        hero_subtitle: 'Quicknext is a production system for modern digital assets. We deliver websites, content, media, and applications through the same rules: fixed scope, fixed price, optional speed guarantees.',
        clock_label: 'Everything ships on a clock',
        see_modules: 'See Modules',
        contact_us: 'Contact Us',
        predictable_output: 'Predictable Output',
        predictable_cost: 'Predictable Cost',
        predictable_timelines: 'Predictable Timelines',
        delivery_modules: 'Delivery Modules',
        speed_guarantees: 'Speed Guarantees',
        iteration_pricing: 'Iteration Pricing',
        pricing_subtitle: 'Fixed price per module. Scale with speed multipliers.',
        pricing_note: 'All prices per iteration. Volume discounts available for recurring clients.',
        vat_note: 'Need VAT billing? We have a subsidiary in Thailand for local invoicing.',
        ready_to_ship: 'Ready to ship?',
        we_promise: "We don't promise virality. We promise delivery.",
        get_in_touch: 'Get in Touch',
        get_started: 'Get Started'
    },
    th: {
        hero_title: 'รับประกันการส่งมอบ<br>ขอบเขตชัดเจน ราคาตายตัว<br>จ่ายตามรอบการทำงาน',
        hero_subtitle: 'Quicknext คือระบบผลิตสินทรัพย์ดิจิทัลยุคใหม่ เราส่งมอบเว็บไซต์ คอนเทนต์ สื่อ และแอปพลิเคชัน ด้วยหลักการเดียวกัน: ขอบเขตชัดเจน ราคาตายตัว รับประกันความเร็ว',
        clock_label: 'ทุกงานส่งมอบตรงเวลา',
        see_modules: 'ดูบริการ',
        contact_us: 'ติดต่อเรา',
        predictable_output: 'ผลลัพธ์ที่แน่นอน',
        predictable_cost: 'ราคาที่แน่นอน',
        predictable_timelines: 'กำหนดเวลาที่แน่นอน',
        delivery_modules: 'บริการที่เรามี',
        speed_guarantees: 'รับประกันความเร็ว',
        iteration_pricing: 'แผนรายเดือน',
        pricing_subtitle: 'ดูแลโปรเจกต์ของคุณอย่างต่อเนื่อง',
        pricing_note: 'ราคาทั้งหมดต่อรอบการทำงาน ลูกค้าประจำได้รับส่วนลด',
        vat_note: 'ต้องการใบกำกับภาษี? เรามีบริษัทในประเทศไทยออกใบกำกับภาษีได้',
        ready_to_ship: 'พร้อมเริ่มต้นหรือยัง?',
        we_promise: 'เราไม่สัญญาว่าจะไวรัล แต่เราสัญญาว่าจะส่งมอบงาน',
        get_in_touch: 'ติดต่อเรา',
        get_started: 'เริ่มต้นใช้งาน'
    },
    ru: {
        hero_title: 'Гарантированная доставка.<br>Фиксированный объём. Фиксированная цена.<br>Оплата за итерацию.',
        hero_subtitle: 'Quicknext — это производственная система для современных цифровых активов. Мы создаём сайты, контент, медиа и приложения по единым правилам: фиксированный объём, фиксированная цена, гарантии скорости.',
        clock_label: 'Всё отгружается по расписанию',
        see_modules: 'Модули',
        contact_us: 'Связаться',
        predictable_output: 'Предсказуемый результат',
        predictable_cost: 'Предсказуемая стоимость',
        predictable_timelines: 'Предсказуемые сроки',
        delivery_modules: 'Модули доставки',
        speed_guarantees: 'Гарантии скорости',
        iteration_pricing: 'Цены за итерацию',
        pricing_subtitle: 'Фиксированная цена за модуль. Масштабируется множителями скорости.',
        pricing_note: 'Все цены за итерацию. Скидки для постоянных клиентов.',
        vat_note: 'Нужен счёт с НДС? У нас есть дочерняя компания в Таиланде.',
        ready_to_ship: 'Готовы к отгрузке?',
        we_promise: 'Мы не обещаем вирусность. Мы обещаем доставку.',
        get_in_touch: 'Написать',
        get_started: 'Начать'
    },
    zh: {
        hero_title: '保证交付<br>固定范围 固定价格<br>按迭代付费',
        hero_subtitle: 'Quicknext 是现代数字资产的生产系统。我们按照相同的规则交付网站、内容、媒体和应用程序：固定范围、固定价格、可选速度保证。',
        clock_label: '一切按时交付',
        see_modules: '查看模块',
        contact_us: '联系我们',
        predictable_output: '可预测的输出',
        predictable_cost: '可预测的成本',
        predictable_timelines: '可预测的时间表',
        delivery_modules: '交付模块',
        speed_guarantees: '速度保证',
        iteration_pricing: '迭代定价',
        pricing_subtitle: '每个模块固定价格。按速度倍数调整。',
        pricing_note: '所有价格按迭代计算。常客可享受批量折扣。',
        vat_note: '需要增值税发票？我们在泰国有子公司。',
        ready_to_ship: '准备好发货了吗？',
        we_promise: '我们不承诺病毒式传播。我们承诺交付。',
        get_in_touch: '联系我们',
        get_started: '开始'
    },
    sv: {
        hero_title: 'Garanterad leverans.<br>Fast omfattning. Fast pris.<br>Betala per iteration.',
        hero_subtitle: 'Quicknext är ett produktionssystem för moderna digitala tillgångar. Vi levererar webbplatser, innehåll, media och applikationer enligt samma regler: fast omfattning, fast pris, valfria hastighetsgarantier.',
        clock_label: 'Allt levereras enligt schema',
        see_modules: 'Se moduler',
        contact_us: 'Kontakta oss',
        predictable_output: 'Förutsägbar output',
        predictable_cost: 'Förutsägbar kostnad',
        predictable_timelines: 'Förutsägbara tidslinjer',
        delivery_modules: 'Leveransmoduler',
        speed_guarantees: 'Hastighetsgarantier',
        iteration_pricing: 'Iterationspriser',
        pricing_subtitle: 'Fast pris per modul. Skala med hastighetsmultiplikatorer.',
        pricing_note: 'Alla priser per iteration. Volymrabatter för återkommande kunder.',
        vat_note: 'Behöver du momsfaktura? Vi har ett dotterbolag i Thailand.',
        ready_to_ship: 'Redo att leverera?',
        we_promise: 'Vi lovar inte viralitet. Vi lovar leverans.',
        get_in_touch: 'Kontakta',
        get_started: 'Kom igång'
    }
};

// Base prices in USD
const basePrices = {
    web: 12500,
    content: 7500,
    media: 10000,
    apps: 18000
};

let currentCurrency = 'USD';
let currentLanguage = 'en';

function formatPrice(usdAmount, currency) {
    const { symbol, rate } = currencies[currency];
    const converted = Math.round(usdAmount * rate);
    return `${symbol}${converted.toLocaleString()}`;
}

function updatePrices() {
    const rows = document.querySelectorAll('.pricing-table tbody tr');
    const priceKeys = ['web', 'content', 'media', 'apps'];
    
    rows.forEach((row, index) => {
        const basePrice = basePrices[priceKeys[index]];
        const cells = row.querySelectorAll('td');
        
        // Base price (5 days)
        cells[1].innerHTML = `${formatPrice(basePrice, currentCurrency)}<span class="per-iteration">/iter</span>`;
        
        // 48h rush (base + 50%)
        const rush48 = basePrice * 0.5;
        cells[2].innerHTML = `<span class="base-ref">${formatPrice(basePrice, currentCurrency)}</span> + <span class="rush-fee">${formatPrice(rush48, currentCurrency)}</span>`;
        
        // 24h rush (base + 100%)
        const rush24 = basePrice;
        cells[3].innerHTML = `<span class="base-ref">${formatPrice(basePrice, currentCurrency)}</span> + <span class="rush-fee">${formatPrice(rush24, currentCurrency)}</span>`;
    });
}

function updateLanguage() {
    const t = translations[currentLanguage];
    
    // Update hero
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) heroTitle.innerHTML = t.hero_title;
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) heroSubtitle.textContent = t.hero_subtitle;
    
    const clockLabel = document.querySelector('.clock-label');
    if (clockLabel) clockLabel.textContent = t.clock_label;
    
    // Update buttons
    const seeModulesBtn = document.querySelector('.hero-cta .btn-primary');
    if (seeModulesBtn) seeModulesBtn.textContent = t.see_modules;
    
    const contactUsBtn = document.querySelector('.hero-cta .btn-secondary');
    if (contactUsBtn) contactUsBtn.textContent = t.contact_us;
    
    // Update section titles
    const deliveryModulesTitle = document.querySelector('#modules .section-title');
    if (deliveryModulesTitle) deliveryModulesTitle.textContent = t.delivery_modules;
    
    const speedTitle = document.querySelector('#speed .section-title');
    if (speedTitle) speedTitle.textContent = t.speed_guarantees;
    
    const pricingTitle = document.querySelector('#pricing .section-title');
    if (pricingTitle) pricingTitle.textContent = t.iteration_pricing;
    
    const pricingSubtitle = document.querySelector('#pricing .section-subtitle');
    if (pricingSubtitle) pricingSubtitle.textContent = t.pricing_subtitle;
    
    // Update pricing notes
    const pricingNotes = document.querySelectorAll('.pricing-note');
    if (pricingNotes[0]) pricingNotes[0].textContent = t.pricing_note;
    if (pricingNotes[1]) pricingNotes[1].textContent = t.vat_note;
    
    // Update contact section
    const contactTitle = document.querySelector('.contact h2');
    if (contactTitle) contactTitle.textContent = t.ready_to_ship;
    
    const contactText = document.querySelector('.contact-content > p');
    if (contactText) contactText.textContent = t.we_promise;
    
    const getInTouchBtn = document.querySelector('.contact .btn');
    if (getInTouchBtn) getInTouchBtn.textContent = t.get_in_touch;
    
    // Update nav Get Started
    const getStartedBtn = document.querySelector('.nav-links .btn-primary');
    if (getStartedBtn) getStartedBtn.textContent = t.get_started;
}

// URL parameter handling for SEO
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        lang: params.get('lang'),
        currency: params.get('currency')
    };
}

function updateUrlParams() {
    const url = new URL(window.location);
    url.searchParams.set('lang', currentLanguage);
    url.searchParams.set('currency', currentCurrency);
    window.history.replaceState({}, '', url);
    
    // Update HTML lang attribute for SEO
    document.documentElement.lang = currentLanguage;
    
    // Update meta tags for SEO
    updateMetaTags();
}

function updateMetaTags() {
    const t = translations[currentLanguage];
    
    // Update title
    const titleMap = {
        en: 'Quicknext - Guaranteed Delivery. Fixed Scope. Pay Per Iteration.',
        th: 'Quicknext - การส่งมอบที่รับประกัน ขอบเขตคงที่ จ่ายต่อรอบ',
        ru: 'Quicknext - Гарантированная доставка. Фиксированный объём. Оплата за итерацию.',
        zh: 'Quicknext - 保证交付 固定范围 按迭代付费',
        sv: 'Quicknext - Garanterad leverans. Fast omfattning. Betala per iteration.'
    };
    document.title = titleMap[currentLanguage] || titleMap.en;
    
    // Update meta description
    const descMap = {
        en: 'Quicknext is a production system for modern digital assets. We deliver websites, content, media, and applications with fixed scope, fixed price, and speed guarantees.',
        th: 'Quicknext คือระบบการผลิตสำหรับสินทรัพย์ดิจิทัลสมัยใหม่ ส่งมอบเว็บไซต์ เนื้อหา สื่อ และแอปพลิเคชัน ด้วยราคาคงที่และรับประกันความเร็ว',
        ru: 'Quicknext — производственная система для цифровых активов. Сайты, контент, медиа и приложения с фиксированной ценой и гарантией сроков.',
        zh: 'Quicknext 是现代数字资产的生产系统。我们以固定范围、固定价格和速度保证交付网站、内容、媒体和应用程序。',
        sv: 'Quicknext är ett produktionssystem för moderna digitala tillgångar. Vi levererar webbplatser, innehåll, media och applikationer med fast pris och hastighetsgarantier.'
    };
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = descMap[currentLanguage] || descMap.en;
    
    // Update OG tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = titleMap[currentLanguage] || titleMap.en;
    
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = descMap[currentLanguage] || descMap.en;
}

// Persistence functions using localStorage
function savePreferences() {
    try {
        localStorage.setItem('quicknext_lang', currentLanguage);
        localStorage.setItem('quicknext_currency', currentCurrency);
    } catch (e) {
        // localStorage not available
    }
}

function loadPreferences() {
    try {
        return {
            lang: localStorage.getItem('quicknext_lang'),
            currency: localStorage.getItem('quicknext_currency')
        };
    } catch (e) {
        return { lang: null, currency: null };
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Priority: 1. URL params, 2. localStorage, 3. Default (English/USD)
    const params = getUrlParams();
    const saved = loadPreferences();
    
    // Determine language (URL > localStorage > default 'en')
    if (params.lang && translations[params.lang]) {
        currentLanguage = params.lang;
    } else if (saved.lang && translations[saved.lang]) {
        currentLanguage = saved.lang;
    } else {
        currentLanguage = 'en'; // Default to English
    }
    
    // Determine currency (URL > localStorage > default 'USD')
    if (params.currency && currencies[params.currency]) {
        currentCurrency = params.currency;
    } else if (saved.currency && currencies[saved.currency]) {
        currentCurrency = saved.currency;
    } else {
        currentCurrency = 'USD'; // Default to USD
    }
    
    // Apply saved/default preferences
    const langSelect = document.getElementById('language-select');
    const currSelect = document.getElementById('currency-select');
    
    if (langSelect) langSelect.value = currentLanguage;
    if (currSelect) currSelect.value = currentCurrency;
    
    // Only update if not English (default)
    if (currentLanguage !== 'en') {
        updateLanguage();
    }
    if (currentCurrency !== 'USD') {
        updatePrices();
    }
    
    // Save and update URL if preferences were loaded from localStorage
    if (saved.lang || saved.currency) {
        updateUrlParams();
    }
    
    // Currency selector
    const currencySelect = document.getElementById('currency-select');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            currentCurrency = this.value;
            updatePrices();
            updateUrlParams();
            savePreferences();
        });
    }
    
    // Language selector
    const languageSelect = document.getElementById('language-select');
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            currentLanguage = this.value;
            updateLanguage();
            updateUrlParams();
            savePreferences();
        });
    }
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                }
            }
        });
    });

    // Navbar Background on Scroll
    const nav = document.querySelector('.nav');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.8)';
        }

        lastScroll = currentScroll;
    });

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.module-card, .speed-card, .benefit, .use-case, .stack-category'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add visible class styles
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Clock Animation Enhancement
    const clock = document.querySelector('.clock');
    if (clock) {
        // Add hour markers
        for (let i = 0; i < 12; i++) {
            const marker = document.createElement('div');
            marker.style.cssText = `
                position: absolute;
                width: 3px;
                height: 10px;
                background: #666;
                top: 10px;
                left: 50%;
                transform: translateX(-50%) rotate(${i * 30}deg);
                transform-origin: center 120px;
            `;
            clock.appendChild(marker);
        }
    }

    // Pricing Table Hover Effect
    const pricingRows = document.querySelectorAll('.pricing-table tbody tr');
    pricingRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.background = '#1a1a1a';
        });
        row.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
        });
    });

    // Module Card Stagger Animation
    const moduleCards = document.querySelectorAll('.module-card');
    moduleCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Speed Card Stagger Animation
    const speedCards = document.querySelectorAll('.speed-card');
    speedCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Console branding
    console.log('%cQuicknext', 'font-size: 24px; font-weight: bold; color: #3b82f6;');
    console.log('%cGuaranteed delivery. Fixed scope. Pay per iteration.', 'color: #10b981;');
});
