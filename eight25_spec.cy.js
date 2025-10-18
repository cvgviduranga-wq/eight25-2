/// <reference types="cypress" />

Cypress.on('uncaught:exception', (err, runnable) => {
    if (err.message.includes('The play() request was interrupted by a call to pause()')) {
        return false
    }
    return true
})

describe('Eight25media Website Automation Tests - Final Fixes', () => {

    // Helper function to handle cookie consent
    const acceptCookies = () => {
        // Use a more specific selector if available, or fall back to general
        cy.get('body').then(($body) => {
            // Check for common button texts/ids used by cookie consent plugins
            if ($body.find('button:contains("Accept")').length > 0) {
                cy.contains('Accept', { timeout: 1000 }).click({ force: true });
                cy.log('🍪 Cookie banner accepted (via "Accept").');
            } else if ($body.find('#cn-accept-cookie').length > 0) {
                cy.get('#cn-accept-cookie', { timeout: 1000 }).click({ force: true });
                cy.log('🍪 Cookie banner accepted (via ID).');
            }
        });
    };

    beforeEach(() => {
        // Use default configuration from cypress.config.js (1920x1080 and 8000ms timeout)
        cy.viewport(1920, 1080);
        cy.visit('https://www.eight25media.com/'); 
        acceptCookies();
    });

    // ----------------------------------------------------
    // 1. Homepage Test
    // ----------------------------------------------------
    it('1. Homepage Test: Visits the homepage and asserts the title', () => {
        cy.title().should('include', 'eight25');
        cy.log('✅ Homepage visited and title assertion passed.');
    });

    // ----------------------------------------------------
    // 2. Navigation Test 
    // ----------------------------------------------------
    it('2. Navigation Test: Clicks on Work menu item, verifies page, and refreshes (TIMEOUT FIX)', () => {
        const workLinkSelector = 'a[data-text="Work"]';

        // Click on the Work menu item
        cy.get(workLinkSelector)
            .should('exist') 
            .click({ force: true }); 
        
        cy.log('➡️ Clicked on the Work menu item with force: true.');

        // Verify page content
        cy.url().should('include', '/eight25-work/');
        
        cy.contains('Our Work', { timeout: 15000 }).should('be.visible'); 
        cy.log('✅ Work page loaded and "Our Work" text verified (with extended timeout).');
        
        // Add a page refresh
        cy.reload(); 
        cy.log('🔄 Page refreshed successfully.');
    });

    // ----------------------------------------------------
    // 3. Form Interaction 
    // ----------------------------------------------------
    it('3. Form Interaction: Navigates to "Lets Talk" page, fills the form, asserts data, and clicks submit', () => {
        // Navigate directly to the "Lets Talk" page
        cy.visit('https://www.eight25media.com/lets-talk/');
        cy.url().should('include', '/lets-talk/'); 
        
        const sampleData = {
            name: 'Test User',
            email: 'testuser@example.com',
            message: 'This is a test message'
        };

        const nameFieldSelector = 'input[name="your-name"]';
        const emailFieldSelector = 'input[name="your-email"]';
        const messageFieldSelector = 'textarea[name="your-message"]';
        const submitButtonSelector = 'input[type="submit"]'; 

        // Fill fields and assert value
        cy.get(nameFieldSelector).type(sampleData.name).should('have.value', sampleData.name);
        cy.get(emailFieldSelector).type(sampleData.email).should('have.value', sampleData.email);
        cy.get(messageFieldSelector).type(sampleData.message).should('have.value', sampleData.message);
        
        cy.log('📝 Contact form fields filled and asserted correctly.');

        // Click the submit button
        cy.get(submitButtonSelector).click(); 
        
        cy.log('✅ Submit button clicked.');
    });

    // ----------------------------------------------------
    // 4. Responsive Check (Bonus) - With updated selector check
    // ----------------------------------------------------
    it('4. Responsive Check (Bonus): Mobile viewport check for hamburger and revisit button', () => {
        // Override global viewport setting for the mobile test
        cy.viewport(375, 667); 
        
        // Visit and handle cookies for the mobile viewport specifically
        cy.visit('https://www.eight25media.com/');
        acceptCookies(); 

        cy.title().should('include', 'eight25');
        cy.log('✅ Homepage visited in mobile viewport.');

        // 1. Verify that the mobile menu (hamburger icon) is visible (main requirement)
        const mobileMenuIconSelector = '.mobile-menu-icon'; // Standard hamburger icon selector
        cy.get(mobileMenuIconSelector)
            .should('be.visible')
            .should('have.css', 'display', 'block'); 
        cy.log('📱 Mobile menu (hamburger icon) is visible.');

        // 2. **NEW REQUIREMENT CHECK:** Verify the Cookie Revisit Button is visible
        const cookieRevisitButtonSelector = 'img[alt="Revisit consent button"]';
        cy.get(cookieRevisitButtonSelector)
            .should('be.visible');
        cy.log('🍪 Cookie Revisit Button is visible.');
    });
});