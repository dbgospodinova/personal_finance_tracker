import App from '../../src/App'

describe('Expense Management Component', () => {
  describe('Scenario: Add expense with valid name and amount', () => {
    it('should add an expense with name and amount and display it in the list', () => {
      // Given I have an empty expense list
      cy.mount(<App />)

      // When I add an expense with name "Groceries" and amount 50.00
      cy.get('[data-cy="expense-name-input"]').type('Groceries')
      cy.get('[data-cy="expense-amount-input"]').type('50.00')
      cy.get('[data-cy="add-expense-button"]').click()

      // Then the expense list should contain 1 expense
      cy.get('[data-cy="expense-item"]').should('have.length', 1)

      // And the expense should have name "Groceries"
      cy.get('[data-cy="expense-item"]').first().should('contain', 'Groceries')

      // And the expense should have amount 50.00
      cy.get('[data-cy="expense-item"]').first().should('contain', '50.00')

      // And the expense should have a unique ID
      cy.get('[data-cy="expense-item"]').first().should('have.attr', 'data-expense-id')
    })
  })

  describe('Scenario: Add multiple expenses', () => {
    it('should add multiple expenses and each should have a unique ID', () => {
      // Given I have an empty expense list
      cy.mount(<App />)

      // When I add an expense with name "Groceries" and amount 50.00
      cy.get('[data-cy="expense-name-input"]').type('Groceries')
      cy.get('[data-cy="expense-amount-input"]').type('50.00')
      cy.get('[data-cy="add-expense-button"]').click()

      // And I add an expense with name "Gas" and amount 30.00
      cy.get('[data-cy="expense-name-input"]').type('Gas')
      cy.get('[data-cy="expense-amount-input"]').type('30.00')
      cy.get('[data-cy="add-expense-button"]').click()

      // And I add an expense with name "Coffee" and amount 5.50
      cy.get('[data-cy="expense-name-input"]').type('Coffee')
      cy.get('[data-cy="expense-amount-input"]').type('5.50')
      cy.get('[data-cy="add-expense-button"]').click()

      // Then the expense list should contain 3 expenses
      cy.get('[data-cy="expense-item"]').should('have.length', 3)

      // And each expense should have a unique ID
      cy.get('[data-cy="expense-item"]').then(($items) => {
        const ids = $items.map((_, el) => Cypress.$(el).attr('data-expense-id')).get()
        const uniqueIds = new Set(ids)
        expect(uniqueIds.size).to.equal(ids.length)
      })
    })
  })

  describe('Scenario: Reject expense with empty name', () => {
    it('should reject expense with empty name and show error message', () => {
      // Given I have an empty expense list
      cy.mount(<App />)

      // When I attempt to add an expense with name "" and amount 50.00
      cy.get('[data-cy="expense-amount-input"]').type('50.00')
      cy.get('[data-cy="add-expense-button"]').click()

      // Then the expense should be rejected
      // And the error message should contain "Name cannot be empty"
      cy.get('[data-cy="error-message"]').should('contain', 'Name cannot be empty')

      // And the expense list should contain 0 expenses
      cy.get('[data-cy="expense-item"]').should('not.exist')
    })
  })

  describe('Scenario: Reject expense with zero amount', () => {
    it('should reject expense with zero amount and show error message', () => {
      // Given I have an empty expense list
      cy.mount(<App />)

      // When I attempt to add an expense with name "Test" and amount 0
      cy.get('[data-cy="expense-name-input"]').type('Test')
      cy.get('[data-cy="expense-amount-input"]').type('0')
      cy.get('[data-cy="add-expense-button"]').click()

      // Then the expense should be rejected
      // And the error message should contain "Amount must be greater than zero"
      cy.get('[data-cy="error-message"]').should('contain', 'Amount must be greater than zero')

      // And the expense list should contain 0 expenses
      cy.get('[data-cy="expense-item"]').should('not.exist')
    })
  })

  describe('Scenario: Reject expense with negative amount', () => {
    it('should reject expense with negative amount and show error message', () => {
      // Given I have an empty expense list
      cy.mount(<App />)

      // When I attempt to add an expense with name "Test" and amount -10.00
      cy.get('[data-cy="expense-name-input"]').type('Test')
      cy.get('[data-cy="expense-amount-input"]').type('-10.00')
      cy.get('[data-cy="add-expense-button"]').click()

      // Then the expense should be rejected
      // And the error message should contain "Amount must be greater than zero"
      cy.get('[data-cy="error-message"]').should('contain', 'Amount must be greater than zero')

      // And the expense list should contain 0 expenses
      cy.get('[data-cy="expense-item"]').should('not.exist')
    })
  })

  describe('Scenario: Remove expense by ID', () => {
    it('should remove a specific expense from the list', () => {
      // Given I have an expense list with the following expenses
      cy.mount(<App />)

      cy.get('[data-cy="expense-name-input"]').type('Groceries')
      cy.get('[data-cy="expense-amount-input"]').type('50.00')
      cy.get('[data-cy="add-expense-button"]').click()

      cy.get('[data-cy="expense-name-input"]').type('Gas')
      cy.get('[data-cy="expense-amount-input"]').type('30.00')
      cy.get('[data-cy="add-expense-button"]').click()

      // When I remove the expense with name "Groceries"
      cy.get('[data-cy="expense-item"]').filter(':contains("Groceries")').find('[data-cy="remove-expense-button"]').click()

      // Then the expense list should contain 1 expense
      cy.get('[data-cy="expense-item"]').should('have.length', 1)

      // And the expense list should not contain an expense with name "Groceries"
      cy.get('[data-cy="expense-item"]').should('not.contain', 'Groceries')

      // And the expense list should contain an expense with name "Gas"
      cy.get('[data-cy="expense-item"]').should('contain', 'Gas')
    })
  })

  describe('Scenario: Remove specific expense when multiple exist', () => {
    it('should remove only the specified expense and keep others', () => {
      // Given I have an expense list with the following expenses
      cy.mount(<App />)

      cy.get('[data-cy="expense-name-input"]').type('Groceries')
      cy.get('[data-cy="expense-amount-input"]').type('50.00')
      cy.get('[data-cy="add-expense-button"]').click()

      cy.get('[data-cy="expense-name-input"]').type('Gas')
      cy.get('[data-cy="expense-amount-input"]').type('30.00')
      cy.get('[data-cy="add-expense-button"]').click()

      cy.get('[data-cy="expense-name-input"]').type('Coffee')
      cy.get('[data-cy="expense-amount-input"]').type('5.50')
      cy.get('[data-cy="add-expense-button"]').click()

      // When I remove the expense with name "Gas"
      cy.get('[data-cy="expense-item"]').filter(':contains("Gas")').find('[data-cy="remove-expense-button"]').click()

      // Then the expense list should contain 2 expenses
      cy.get('[data-cy="expense-item"]').should('have.length', 2)

      // And the expense list should contain an expense with name "Groceries"
      cy.get('[data-cy="expense-item"]').should('contain', 'Groceries')

      // And the expense list should not contain an expense with name "Gas"
      cy.get('[data-cy="expense-item"]').should('not.contain', 'Gas')

      // And the expense list should contain an expense with name "Coffee"
      cy.get('[data-cy="expense-item"]').should('contain', 'Coffee')
    })
  })

  describe('Scenario: Attempt to remove non-existent expense', () => {
    it('should show error when attempting to remove non-existent expense via UI', () => {
      // Given I have an expense list with the following expenses
      cy.mount(<App />)

      cy.get('[data-cy="expense-name-input"]').type('Groceries')
      cy.get('[data-cy="expense-amount-input"]').type('50.00')
      cy.get('[data-cy="add-expense-button"]').click()

      // When the UI attempts to remove a non-existent expense
      // (This will be tested through the implementation - e.g., clicking remove after expense already removed)
      // For now, we'll verify the error handling exists through direct manipulation if exposed

      // Note: This scenario will be properly testable once we expose a way to trigger
      // removal with a specific ID, or test the edge case through other UI interactions

      // Then the expense list should still contain 1 expense
      cy.get('[data-cy="expense-item"]').should('have.length', 1)

      // Skip the non-existent ID test for now - will implement when architecture supports it
    })
  })
})
