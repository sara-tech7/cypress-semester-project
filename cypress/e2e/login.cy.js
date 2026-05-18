describe('Login Tests - saucedemo.com', () => {

    it('Login Test 1: Valid login redirects to dashboard', () => {
        cy.visit('https://www.saucedemo.com')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
        cy.url().should('include', '/inventory')
        cy.get('.title').should('be.visible')
    })

    it('Login Test 2: Invalid password shows error', () => {
        cy.visit('https://www.saucedemo.com')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('wrongpassword')
        cy.get('#login-button').click()
        cy.get('[data-test="error"]').should('be.visible')
    })

    it('Login Test 3: Empty fields show validation error', () => {
        cy.visit('https://www.saucedemo.com')
        cy.get('#login-button').click()
        cy.get('[data-test="error"]').should('be.visible')
        cy.get('[data-test="error"]').should('contain', 'Username is required')
    })

})