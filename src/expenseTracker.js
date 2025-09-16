let expenses = [];

function addExpense(name, amount) {
  expenses.push({ name, amount });
}

function getExpenses() {
  return expenses;
}

function resetExpenses() {
  expenses = [];
}

module.exports = { addExpense, getExpenses, resetExpenses };
