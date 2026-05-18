describe('Navigation & Form Tests - saucedemo.com', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
    })

    it('Navigation Test 1: Products page heading is correct', () => {
        cy.url().should('include', '/inventory')
        cy.get('.title').should('be.visible')
        cy.get('.title').should('have.text', 'Products')
    })

    it('Navigation Test 2: Products and Cart pages have correct headings', () => {
        cy.get('.title').should('have.text', 'Products')
        cy.get('.shopping_cart_link').click()
        cy.url().should('include', '/cart')
        cy.get('.title').should('have.text', 'Your Cart')
    })

    it('Form Test 1: Checkout form submission works', () => {
        cy.get('.inventory_item').first().find('button').click()
        cy.get('.shopping_cart_link').click()
        cy.get('#checkout').click()
        cy.get('#first-name').type('Ali')
        cy.get('#last-name').type('Khan')
        cy.get('#postal-code').type('54000')
        cy.get('#continue').click()
        cy.get('.title').should('have.text', 'Checkout: Overview')
    })

})