describe('Task 2 - Assertions, Aliases & Custom Commands', () => {

    beforeEach(() => {
        cy.login('standard_user', 'secret_sauce')
    })

    it('Assertion 1: Products title is visible', () => {
        cy.get('.title').should('be.visible')
    })

    it('Assertion 2: Add to cart button has correct text', () => {
        cy.get('.inventory_item').first().find('button').should('have.text', 'Add to cart')
    })

    it('Assertion 3: Login button has submit attribute', () => {
        cy.visit('https://www.saucedemo.com')
        cy.get('#login-button').should('have.attr', 'type', 'submit')
    })

    it('Negative Assertion: No error shown after valid login', () => {
        cy.get('[data-test="error"]').should('not.exist')
    })

    it('Alias: Save cart icon as alias and reuse it', () => {
        cy.get('.shopping_cart_link').as('cartIcon')
        cy.get('@cartIcon').should('be.visible')
        cy.get('@cartIcon').click()
        cy.url().should('include', '/cart')
    })

    it('Screenshot: Capture the products page', () => {
        cy.screenshot('products-page')
    })

})