Feature: Expense Management Component
  As a developer integrating the expense management component
  I want to interact with a well-defined expense management API
  So that I can build UI features for tracking spending

  Background:
    This feature describes the behavior of the expense management component.
    Tests are written at the component level, testing behavior through the public API.

  Scenario: Display expenses in a table with headers
    Given I have an empty expense list
    When I add an expense with name "Groceries" and amount 50.00
    Then the expenses should be displayed in a table
    And the table should have headers "Name", "Amount", and "Actions"
    And the table should contain 1 row for the expense

  Scenario: Display multiple expenses as table rows
    Given I have an empty expense list
    When I add an expense with name "Groceries" and amount 50.00
    And I add an expense with name "Gas" and amount 30.00
    And I add an expense with name "Coffee" and amount 5.50
    Then the expenses should be displayed in a table
    And the table should contain 3 rows
    And each row should display the expense name in the first column
    And each row should display the expense amount in the second column
    And each row should have a remove button in the third column

  Scenario: Add expense with valid name and amount
    Given I have an empty expense list
    When I add an expense with name "Groceries" and amount 50.00
    Then the expense list should contain 1 expense
    And the expense should have name "Groceries"
    And the expense should have amount 50.00
    And the expense should have a unique ID

  Scenario: Add multiple expenses
    Given I have an empty expense list
    When I add an expense with name "Groceries" and amount 50.00
    And I add an expense with name "Gas" and amount 30.00
    And I add an expense with name "Coffee" and amount 5.50
    Then the expense list should contain 3 expenses
    And each expense should have a unique ID

  Scenario: Reject expense with empty name
    Given I have an empty expense list
    When I attempt to add an expense with name "" and amount 50.00
    Then the expense should be rejected
    And the error message should contain "Name cannot be empty"
    And the expense list should contain 0 expenses

  Scenario: Reject expense with zero amount
    Given I have an empty expense list
    When I attempt to add an expense with name "Test" and amount 0
    Then the expense should be rejected
    And the error message should contain "Amount must be greater than zero"
    And the expense list should contain 0 expenses

  Scenario: Reject expense with negative amount
    Given I have an empty expense list
    When I attempt to add an expense with name "Test" and amount -10.00
    Then the expense should be rejected
    And the error message should contain "Amount must be greater than zero"
    And the expense list should contain 0 expenses

  Scenario: Remove expense by ID
    Given I have an expense list with the following expenses:
      | name      | amount |
      | Groceries | 50.00  |
      | Gas       | 30.00  |
    When I remove the expense with name "Groceries"
    Then the expense list should contain 1 expense
    And the expense list should not contain an expense with name "Groceries"
    And the expense list should contain an expense with name "Gas"

  Scenario: Remove specific expense when multiple exist
    Given I have an expense list with the following expenses:
      | name      | amount |
      | Groceries | 50.00  |
      | Gas       | 30.00  |
      | Coffee    | 5.50   |
    When I remove the expense with name "Gas"
    Then the expense list should contain 2 expenses
    And the expense list should contain an expense with name "Groceries"
    And the expense list should not contain an expense with name "Gas"
    And the expense list should contain an expense with name "Coffee"

  Scenario: Attempt to remove non-existent expense
    Given I have an expense list with the following expenses:
      | name      | amount |
      | Groceries | 50.00  |
    When I attempt to remove an expense with ID "non-existent-id"
    Then the removal should be rejected
    And the error message should contain "Expense not found"
    And the expense list should contain 1 expense
