describe('Funcionalidade: Busca de Endereço por CEP', () => {
  beforeEach(() => {
    // Dado que estou na página de busca de CEP
    cy.visit('/cep');
  });

  it('Cenário: Busca com sucesso de um CEP válido', () => {
    // Quando eu digito um CEP válido (Ex: 01001-000 - Praça da Sé)
    cy.get('input#cep').type('01001000');

    // E clico no botão de buscar
    cy.contains('button', 'Buscar').click();

    // Então devo ver os detalhes do endereço
    cy.contains('Praça da Sé').should('be.visible');
    cy.contains('Sé').should('be.visible');
    cy.contains('São Paulo').should('be.visible');
    cy.contains('SP').should('be.visible');
  });

  it('Cenário: Busca de um CEP inexistente', () => {
    // Quando eu digito um CEP inexistente
    cy.get('input#cep').type('99999999');

    // E clico no botão de buscar
    cy.contains('button', 'Buscar').click();

    // Então devo ver uma mensagem de erro
    // Nota: O texto exato depende da implementação do erro no componente
    cy.contains('Erro').should('be.visible');
  });

  it('Cenário: Validação de formato do CEP', () => {
    // Quando eu digito caracteres não numéricos
    cy.get('input#cep').type('abcde');

    // Então o campo não deve aceitar as letras (deve estar vazio ou mascarado)
    cy.get('input#cep').should('have.value', '');
  });
});
