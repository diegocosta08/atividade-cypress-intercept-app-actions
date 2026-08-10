import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que estou na página de login', () => {
  cy.visit('http://localhost:3000/login.html')
})

When('informo um email e uma senha válidos', () => {
  cy.get('#email').type('usuario@teste.com')
  cy.get('#password').type('user123')
})

When('informo um email e uma senha inválidos', () => {
  cy.get('#email').type('usuario@teste.com')
  cy.get('#password').type('senhaerrada')
})

When('clico no botão de login', () => {
  cy.get('#login-btn').click()
})

Then('devo ser direcionado para o dashboard', () => {
  cy.url().should('include', 'dashboard')
})

Then('devo visualizar uma mensagem de erro', () => {
  cy.contains('Email ou senha incorretos').should('be.visible')
})