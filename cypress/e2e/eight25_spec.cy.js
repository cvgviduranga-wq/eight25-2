// Start a new group of instructions called "Eight25media Tasks"
describe('Eight25media Tasks', () => {

    // --- 1. Homepage Test ---
    it('1. should visit the homepage and check the title', () => {
        // Robot, please visit this website!
        cy.visit('https://www.eight25media.com/');

        // Robot, check the page title! It should have the text "eight25" somewhere in it.
        cy.title().should('include', 'eight25');
    });

    // --- 2. Navigation Test ---
    it('2. should navigate to the Work page and verify text', () => {
        // Visit the homepage again, just to be sure
        cy.visit('https://www.eight25media.com/');

        // Robot, find the thing on the page that says 'Work' (this is the menu item)
        // and please click on it!
        cy.contains('Work').click();

        // Robot, wait for the new page to load, then check if it has the words 'Our Work'
        // on it to make sure we are on the right page.
        cy.contains('Our Work').should('be.visible');
    });

    // --- 3. Form Interaction ---
    it('3. should navigate to Contact and fill out the form', () => {
        // Robot, go to the Contact page by clicking the 'Contact' link.
        cy.contains('Contact').click();

        // Find the Name field and type "Test User"
        // I'm using a special Cypress command for finding inputs that match the label.
        cy.get('input[name="your-name"]').type('Test User').should('have.value', 'Test User');

        // Find the Email field and type the email, then check if it worked.
        cy.get('input[name="your-email"]').type('testuser@example.com').should('have.value', 'testuser@example.com');

        // Find the Message box (a <textarea>) and type the message, then check it.
        cy.get('textarea[name="your-message"]').type('This is a test message').should('have.value', 'This is a test message');

        // We check the fields one after the other to make sure the robot typed correctly!
    });

    // --- 4. Responsive Check (Bonus) ---
    it('4. (Bonus) should show the mobile menu on a small screen', () => {
        // Robot, pretend you are a small phone screen (375 pixels wide, 667 pixels tall)
        cy.viewport(375, 667);

        // Robot, visit the homepage
        cy.visit('https://www.eight25media.com/');

        // Robot, find the special button for the mobile menu (the 'hamburger' icon).
        // It has a special label called 'data-toggle="dropdown"'.
        // We make sure it IS visible on this small screen.
        cy.get('.navbar-toggle').should('be.visible');

        // Optional: Click the menu to open it.
        // cy.get('.navbar-toggle').click();

    });
});
