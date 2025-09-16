const form = document.getElementById('expense-form');
const nameInput = document.getElementById('name');
const amountInput = document.getElementById('amount');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');

let expenses = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (!name || isNaN(amount)) return;

  expenses.push({ name, amount });
  nameInput.value = '';
  amountInput.value = '';
  renderExpenses();
});

function renderExpenses() {
  expenseList.innerHTML = '';
  let total = 0;

  expenses.forEach((expense, index) => {
    total += expense.amount;
    const li = document.createElement('li');
    li.innerHTML = `${expense.name} - £${expense.amount.toFixed(2)}
      <button onclick="removeExpense(${index})">❌</button>`;
    expenseList.appendChild(li);
  });

  totalDisplay.textContent = `Total: £${total.toFixed(2)}`;
}

function removeExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}
