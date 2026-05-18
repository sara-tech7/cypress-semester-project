# Cypress Semester Project — CSE482 Software Testing

## Website Tested
https://www.saucedemo.com

## How to Install
npm install

## How to Run Tests

### Headless (terminal output)
npx cypress run

### With browser UI
npx cypress open

## Task 1 — UI Test Suite
- login.cy.js — 3 login tests (valid login, wrong password, empty fields)
- navigation.cy.js — 2 navigation tests + 1 checkout form test

## Task 2 — Assertions, Aliases & Custom Commands
- assertions.cy.js — 3 assertion types, 1 negative assertion, 1 alias test, 1 screenshot
- commands.js — custom cy.login() command used via beforeEach

## Reflection
One thing I found difficult was understanding how Cypress aliases work. At first I tried storing
an element in a regular JavaScript variable, but Cypress commands are asynchronous so the
variable was empty when I tried to use it. I solved this by using .as('name') to save the element
and cy.get('@name') to retrieve it later inside the same test, which is the correct Cypress
pattern for reusing DOM elements across multiple steps.