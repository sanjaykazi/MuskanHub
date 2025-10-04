/**
 * Contact Information Updater
 * Updates contact details from environment variables
 */

class ContactUpdater {
    constructor() {
        this.selectors = {
            email: '[data-contact="email"]',
            phone: '[data-contact="phone"]', 
            location: '[data-contact="location"]',
            tiktok: '[data-social="tiktok"]',
            twitter: '[data-social="twitter"]'
        };
    }

    /**
     * Update contact information from environment variables
     */
    updateFromEnv(envLoader) {
        if (!envLoader.isLoaded()) {
            console.warn('Environment variables not loaded for contact updater');
            return;
        }

        // Update contact information
        this.updateElements(this.selectors.email, envLoader.get('CONTACT_EMAIL'));
        this.updateElements(this.selectors.phone, envLoader.get('CONTACT_PHONE'));
        this.updateElements(this.selectors.location, envLoader.get('CONTACT_LOCATION'));
        
        // Update social media handles
        this.updateElements(this.selectors.tiktok, envLoader.get('TIKTOK_HANDLE'));
        this.updateElements(this.selectors.twitter, envLoader.get('TWITTER_HANDLE'));

        console.log('✅ Contact information updated from environment variables');
    }

    /**
     * Update elements with new content
     */
    updateElements(selector, content) {
        if (!content) return;
        
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = content;
            } else {
                element.textContent = content;
            }
        });
    }
}

// Create global contact updater instance
window.contactUpdater = new ContactUpdater();

// Listen for environment loaded event
window.addEventListener('envLoaded', () => {
    window.contactUpdater.updateFromEnv(window.envLoader);
});