// Default configuration
const defaultConfig = {
    hero_title: 'Declare seu IR com <span class="gradient-text">segurança</span> sem sair de casa',
    hero_subtitle: 'Processo 100% digital, rápido e seguro. Deixe sua declaração com especialistas e fique longe da malha fina.',
    cta_text: 'Falar no WhatsApp',
    services_title: 'Nossos Serviços',
    faq_title: 'Perguntas Frequentes',
    background_color: '#0A0F1E',
    surface_color: '#101729',
    text_color: '#FFFFFF',
    accent_color: '#00E676',
    secondary_color: '#9CA3AF'
};

// Função global para o FAQ (conectada diretamente ao onclick do HTML)
window.toggleFaq = function (button) {
    const item = button.closest('.faq-item');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');

    // Fecha todas as outras abas
    document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
            otherItem.querySelector('.faq-content').classList.add('hidden');
            otherItem.querySelector('.faq-icon').style.transform = 'rotate(0deg)';
        }
    });

    // Abre ou fecha a aba atual
    content.classList.toggle('hidden');
    icon.style.transform = content.classList.contains('hidden') ? 'rotate(180deg)' : 'rotate(0deg)';
};

// Initialize Element SDK
if (window.elementSdk) {
    window.elementSdk.init({
        defaultConfig,
        onConfigChange: async (config) => {
            // Update hero title
            const heroTitle = document.getElementById('hero-title');
            if (heroTitle) heroTitle.innerHTML = config.hero_title || defaultConfig.hero_title;

            // Update hero subtitle
            const heroSubtitle = document.getElementById('hero-subtitle');
            if (heroSubtitle) heroSubtitle.textContent = config.hero_subtitle || defaultConfig.hero_subtitle;

            // Update CTA text
            const ctaText = document.getElementById('cta-text');
            if (ctaText) ctaText.textContent = config.cta_text || defaultConfig.cta_text;

            // Update services title
            const servicesTitle = document.getElementById('services-title');
            if (servicesTitle) servicesTitle.textContent = config.services_title || defaultConfig.services_title;

            // Update FAQ title
            const faqTitle = document.getElementById('faq-title');
            if (faqTitle) faqTitle.textContent = config.faq_title || defaultConfig.faq_title;

            // Apply colors
            const bgColor = config.background_color || defaultConfig.background_color;
            const surfaceColor = config.surface_color || defaultConfig.surface_color;
            const textColor = config.text_color || defaultConfig.text_color;
            const accentColor = config.accent_color || defaultConfig.accent_color;
            const secondaryColor = config.secondary_color || defaultConfig.secondary_color;

            document.body.style.backgroundColor = bgColor;

            // Update text colors
            document.querySelectorAll('h1, h2, h3, h4').forEach(el => {
                el.style.color = textColor;
            });

            // Update accent colors
            document.querySelectorAll('.text-emerald-accent').forEach(el => {
                el.style.color = accentColor;
            });

            document.querySelectorAll('.bg-emerald-accent').forEach(el => {
                el.style.backgroundColor = accentColor;
            });
        },
        mapToCapabilities: (config) => ({
            recolorables: [
                {
                    get: () => config.background_color || defaultConfig.background_color,
                    set: (value) => window.elementSdk.setConfig({ background_color: value })
                },
                {
                    get: () => config.surface_color || defaultConfig.surface_color,
                    set: (value) => window.elementSdk.setConfig({ surface_color: value })
                },
                {
                    get: () => config.text_color || defaultConfig.text_color,
                    set: (value) => window.elementSdk.setConfig({ text_color: value })
                },
                {
                    get: () => config.accent_color || defaultConfig.accent_color,
                    set: (value) => window.elementSdk.setConfig({ accent_color: value })
                },
                {
                    get: () => config.secondary_color || defaultConfig.secondary_color,
                    set: (value) => window.elementSdk.setConfig({ secondary_color: value })
                }
            ],
            borderables: [],
            fontEditable: undefined,
            fontSizeable: undefined
        }),
        mapToEditPanelValues: (config) => new Map([
            ['hero_title', config.hero_title || defaultConfig.hero_title],
            ['hero_subtitle', config.hero_subtitle || defaultConfig.hero_subtitle],
            ['cta_text', config.cta_text || defaultConfig.cta_text],
            ['services_title', config.services_title || defaultConfig.services_title],
            ['faq_title', config.faq_title || defaultConfig.faq_title]
        ])
    });
}