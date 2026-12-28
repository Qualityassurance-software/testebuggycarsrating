/// <reference types="cypress"/>

describe('funcionalidade: cadastro na pagina buggycarsrating', () => {
    beforeEach(() => {
        cy.visit('/register')

    });

    it('deve fazer cadastro com sucesso, usando JS', () => {
        let username = `teste${Date.now()}@marcos.com`
        cy.cadastro(username, 'Marcos', 'Gonzalez', 'Marcos123@Gonzalez', 'Marcos123@Gonzalez')
        cy.get('.btn-default').click();
        //Resultado esperado
        cy.contains('Registration is successful').should('be.visible');

    });

    it('deve fazer cadastro com sucesso, usando massa de dados faker', () => {

        cy.usuarioFaker().then((usuario) => {
            cy.cadastro(
                usuario.username,
                usuario.firstName,
                usuario.lastName,
                usuario.password,
                usuario.confirmPassword,
            );
            cy.get('.btn-default').click();
            //Resultado esperado
            cy.contains('Registration is successful').should('be.visible');
        });

    });

    it('Nao deve permitir cadastro com usuario repetido', () => {
        cy.usuarioFaker().then((usuario) => {
            cy.cadastro(
                usuario.username,
                usuario.firstName,
                usuario.lastName,
                usuario.password,
                usuario.confirmPassword,

            );
            cy.get('.btn-default').click();
            //Resultado esperado
            cy.contains('Registration is successful').should('be.visible');

            cy.visit('/register');

            cy.cadastro(
                usuario.username,
                usuario.firstName,
                usuario.lastName,
                usuario.password,
                usuario.confirmPassword,
            );
            cy.get('.btn-default').click();
            cy.contains('UsernameExistsException: User already exists').should('be.visible');
        });

    });
    it('Nao deve permitir cadastro com senha invalida ', () => {
        cy.usuarioFaker().then((usuario) => {
            cy.cadastro(
                usuario.username,
                usuario.firstName,
                usuario.lastName,
                '12345678',
                '12345678',
            );
            cy.get('.btn-default').click();
            //Resultado esperado
            cy.contains('InvalidPasswordException: Password did not conform with policy: Password must have lowercase characters').should('be.visible');
        });
    });

    it('Não deve permitir o cadastro se a senha e a confirmação de senha não coincidirem.', () => {
        cy.usuarioFaker().then((usuario) => {
            cy.cadastro(
                usuario.username,
                usuario.firstName,
                usuario.lastName,
                '123456789',
                '12345678'
            );
            //Resultado esperado
            cy.contains('Passwords do not match').should('be.visible');
        });

    });

    it('Não deve permitir o cadastro com campo senha vazio', () => {
        cy.usuarioFaker().then((usuario) => {
            cy.cadastro(
                usuario.username,
                usuario.firstName,
                usuario.lastName,
                undefined,
                '12345678',
            );
            //Resultado esperado
            cy.contains('Passwords do not match').should('be.visible');

        });
    });

    it('O sistema deve impedir o cadastro de usuários cuja senha tenha menos de 6 caracteres.', () => {

        cy.usuarioFaker().then((usuario) => {
            cy.cadastro(
                usuario.username,
                usuario.firstName,
                usuario.lastName,
                '12345',
                '12345',

            );
            //resultado esperado
            cy.get('.btn-default').click()
            cy.contains('InvalidParameter: 1 validation error(s) found. - minimum field size of 6, SignUpInput.Password.').should('be.visible')

        });

    });

});
