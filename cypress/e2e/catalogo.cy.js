///<reference types="cypress"/>

describe('selecionar modelos', () => {
    
});
beforeEach(() => {
    cy.intercept('GET', '**/makes/**').as('getModels')
    cy.visit('/')

});

it('deve selecionar com sucesso modelo lamborghini veneno', () => {
cy.get('.card a').first().click();

cy.wait('@getModels');

cy.contains('Veneno').should('be.visible').click()
   
});

it('Deve seleccionar com sucesso modelo aventador', () => {
    cy.get('.card a').first().click()
    cy.wait('@getModels')

    cy.contains('AVENTADOR').should('be.visible').click()

});

it('Deve seleccionar com sucesso modelo murcielago', () => {
    cy.get('.card a').first().click()
    cy.wait('@getModels')

    cy.contains('Murciélago').should('be.visible').click()

});
it('Deve seleccionar com sucesso modelo huracan', () => {
    cy.get('.card a').first().click()
    cy.wait('@getModels')
    cy.get('.pull-xs-right').eq(1).contains('a', '»').click()
    

    cy.contains('HURACÁN').should('be.visible').click()


});





