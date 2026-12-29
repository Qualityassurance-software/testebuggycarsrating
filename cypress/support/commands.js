// ***********************************************
import { faker } from '@faker-js/faker';
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('login', (username, password) => {

  cy.get('[name="login"]').type(username,{log:false})
  cy.get('[name="password"]').type(password,{log:false})
  cy.get('.btn-success').click()

})

Cypress.Commands.add('cadastro', (username, firstName, lastName, password, confirmPassword) => {

  cy.get('[name="username"]').type(username);
  cy.get('[name="firstName"]').type(firstName);
  cy.get('[name="lastName"]').type(lastName);

  if (password !== undefined) {
    cy.get('input#password').type(password, {log:false})
  }

  if (confirmPassword !== undefined) {
    cy.get('[name="confirmPassword"]').type(confirmPassword, {log:false})
  }

})

Cypress.Commands.add('usuarioFaker', () => {
  const usuario = {
    username: faker.internet.username(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    password: faker.internet.password(12, true, /[A-Z]/) + '!',
  };

  usuario.confirmPassword = usuario.password;

  return cy.wrap(usuario);
});

Cypress.Commands.add('registrarYLogin', (usuario) => {
  cy.cadastro(
    usuario.username,
    usuario.firstName,
    usuario.lastName,
    usuario.password,
    usuario.confirmPassword
  );

  cy.get('.btn-default').click();
  cy.contains('Registration is successful').should('be.visible');

  cy.visit('/');
  cy.login(usuario.username, usuario.password);
});

Cypress.Commands.add('abrirModelo', (modelo = 'AVENTADOR') =>{

  cy.get('.card a').first().should('be.visible').click();

  cy.wait('@getModels').its('response.statusCode').should('eq', 200);

  cy.contains(modelo).should('be.visible').click();
});



