// Test IDs for site-wide navigation, theme, and core actions.
export const SITE = {
    headerLogo: 'site-header-logo',
    headerSearchInput: 'site-header-search-input',
    headerSearchSubmit: 'site-header-search-submit',
    headerSearchOpenMobile: 'site-header-search-open-mobile',
    headerLanguageSelector: 'site-header-language-selector',
    headerThemeToggle: 'site-header-theme-toggle',
    primaryNav: 'site-primary-navigation',
    mobileMenuOpen: 'site-mobile-menu-open',
    navLinkPrefix: 'site-nav-link', // navLink(slug) => `${navLinkPrefix}-${slug}`
    footer: 'site-footer',
    footerLinkAbout: 'site-footer-link-about',
    footerLinkContact: 'site-footer-link-contact',
    footerLinkPrivacy: 'site-footer-link-privacy',
};

export const HOME = {
    heroContainer: 'home-hero-featured',
    heroReadButton: 'home-hero-read-button',
    sectionTrending: 'home-section-trending',
    sectionAINews: 'home-section-ai-news',
    sectionAITools: 'home-section-ai-tools',
};

export const ARTICLE = {
    cardLinkPrefix: 'article-card-link', // article-card-link-<slug>
    title: 'article-title',
    content: 'article-content',
};

export const NEWSLETTER = {
    emailInput: 'newsletter-email-input',
    submitButton: 'newsletter-submit-button',
    successMessage: 'newsletter-success-message',
    errorMessage: 'newsletter-error-message',
};

export const CONTACT = {
    nameInput: 'contact-name-input',
    emailInput: 'contact-email-input',
    messageInput: 'contact-message-textarea',
    submitButton: 'contact-submit-button',
    successMessage: 'contact-success-message',
};

export const SEARCH = {
    query: 'search-query-text',
    resultsList: 'search-results-list',
    empty: 'search-empty-state',
};

export const ADMIN = {
    loginUsername: 'admin-login-username-input',
    loginPassword: 'admin-login-password-input',
    loginSubmit: 'admin-login-submit-button',
    logout: 'admin-logout-button',
    table: 'admin-articles-table',
    newArticle: 'admin-new-article-button',
    editorTitle: 'admin-editor-title-input',
    editorExcerpt: 'admin-editor-excerpt-input',
    editorContent: 'admin-editor-content-textarea',
    editorCategory: 'admin-editor-category-select',
    editorImageUrl: 'admin-editor-image-url-input',
    editorImageUpload: 'admin-editor-image-upload-input',
    editorImageUploadBtn: 'admin-editor-image-upload-button',
    editorImagePreview: 'admin-editor-image-preview',
    editorPriority: 'admin-editor-priority-input',
    editorTags: 'admin-editor-tags-input',
    editorFeatured: 'admin-editor-featured-switch',
    editorTrending: 'admin-editor-trending-switch',
    editorPublished: 'admin-editor-published-switch',
    editorSave: 'admin-editor-save-button',
    editorCancel: 'admin-editor-cancel-button',
    confirmDelete: 'admin-confirm-delete-button',
    rowDeletePrefix: 'admin-row-delete', // -<id>
    rowEditPrefix: 'admin-row-edit',     // -<id>
    analyticsTotalViews: 'admin-analytics-total-views',
    analyticsTotalArticles: 'admin-analytics-total-articles',
    analyticsTopList: 'admin-analytics-top-list',
};
