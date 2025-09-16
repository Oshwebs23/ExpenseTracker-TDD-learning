const { addExpense, getExpenses, resetExpenses } = require('../src/expenseTracker');

describe('Expense Tracker', () => {
  beforeEach(() => {
    resetExpenses();
  });

  test('adds a new expense', () => {
    addExpense('Coffee', 3.5);
    const expenses = getExpenses();
    expect(expenses.length).toBe(1);
    expect(expenses[0]).toEqual({ name: 'Coffee', amount: 3.5 });
  });
});


