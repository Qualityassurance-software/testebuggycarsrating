///<reference types="cypress"/>
import { faker } from '@faker-js/faker';
beforeEach(() => {
    cy.intercept('GET', '**/makes/**').as('getModels')

});

describe('Cadastro, login, comentario', () => {

    it('Deve cadastrar usuario, realizar login e comentar em modelo AVENTADOR', () => {

        const comment = faker.lorem.paragraph();

        cy.visit('/');

        cy.usuarioFaker().then((usuario) => {
            cy.get('.btn-success-outline').click();

            cy.registrarYLogin(usuario);

            cy.abrirModelo('AVENTADOR');

            cy.get('#comment').type(comment);
            cy.get('.btn').click();

            cy.contains('Thank you for your vote!', {timeout: 10000}).should('be.visible');

        })

    });

});
