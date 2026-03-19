import { useState } from 'react'
import './App.css'
import type { Expense } from './types/expense'

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

  const handleAddExpense = () => {
    setError('')

    // Validate name
    if (name.trim() === '') {
      setError('Name cannot be empty')
      return
    }

    // Validate amount
    const parsedAmount = parseFloat(amount)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Amount must be greater than zero')
      return
    }

    // Add expense
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      name: name.trim(),
      amount: parsedAmount,
    }

    setExpenses([...expenses, newExpense])
    setName('')
    setAmount('')
  }

  const handleRemoveExpense = (id: string) => {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  return (
    <div className="app-container">
      <h1 className="app-title">Personal Finance Tracker</h1>

      <div className="input-section">
        <div className="input-group">
          <input
            type="text"
            data-cy="expense-name-input"
            placeholder="Expense name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field"
          />
          <input
            type="number"
            data-cy="expense-amount-input"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-field input-amount"
          />
          <button data-cy="add-expense-button" onClick={handleAddExpense} className="btn-add">
            Add Expense
          </button>
        </div>

        {error && <div data-cy="error-message" className="error-message">{error}</div>}
      </div>

      <div className="expense-list">
        {expenses.map((expense) => (
          <div key={expense.id} data-cy="expense-item" data-expense-id={expense.id} className="expense-card">
            <div className="expense-info">
              <span className="expense-name">{expense.name}</span>
              <span className="expense-amount">{expense.amount.toFixed(2)}</span>
            </div>
            <button
              data-cy="remove-expense-button"
              onClick={() => handleRemoveExpense(expense.id)}
              className="btn-remove"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
