const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // Increase default timeout to 8 seconds (8000ms)
    defaultCommandTimeout: 8000, 
    
    // Set default viewport dimensions globally
    viewportWidth: 1920, 
    viewportHeight: 1080, 

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});