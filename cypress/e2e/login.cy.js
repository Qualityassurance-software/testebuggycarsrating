/// <reference types="cypress"/>
describe('Testes modulo login', () => {
    
});
beforeEach(() => {
    cy.visit('/')

});

it('Deve fazer login com sucesso', () => {

    cy.login('marcos123', '12345678mM@');
    cy.contains('Hi, Marcos').should('be.visible')

});

it('Nao deve permitir fazer logim com senha invalida', () => {

    cy.usuarioFaker().then((usuario) => {
        cy.login('marcos123', usuario.password);

    cy.contains('Invalid username/password').should('be.visible')
    })
    
});

it('Nao deve permitir fazer logim com usuario invalido', () => {

    cy.usuarioFaker().then((usuario) => {
        cy.login(usuario.username, '12345678mM@');
       cy.contains('Invalid username/password').should('be.visible')
    })
});

it('Deve fazer login com fixture', () => {
    cy.fixture('usuario').then((usuario) => {
        cy.login(usuario.username, usuario.password);

        cy.contains('Hi, Marcos').should('be.visible')
    })

});