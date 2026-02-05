const balanceEl = document.getElementById('balance');
const incomeAmountEl = document.getElementById('income-amount');
const expenseAmountEl = document.getElementById('expense-amount');
const transactionListEl = document.getElementById('transaction-list');
const transactionFormEl = document.getElementById('transaction-form');
const textEl = document.getElementById('description');
const amountEl = document.getElementById('amount');


let data = JSON.parse(localStorage.getItem('data')) || [];

transactionFormEl.addEventListener('submit', function(e) {
    e.preventDefault();

    const text = textEl.value.trim();
    const amount = parseFloat(amountEl.value);

    data.push(
        {id:Date.now(), text, amount}
    )

    localStorage.setItem('data', JSON.stringify(data));

    render();
    updateSummary();

    transactionFormEl.reset();
})

function render() {
    transactionListEl.innerHTML = ""

    const sortedData = [...data].reverse();
    sortedData.forEach((transaction) => {
        const formEl = createFormEl(transaction);
        transactionListEl.appendChild(formEl);
    })
}

function createFormEl(transaction) {
    const li = document.createElement('li');
    li.classList.add('transaction')
    li.classList.add(transaction.amount > 0 ? 'income' : 'expense')

    li.innerHTML = `
        <span>${transaction.text}</span>
        <span>${transaction.amount}
        <button class="delete-btn" onclick="removeEl(${transaction.id})">x</button>
        </span>
    `

    return li;
}

function updateSummary() {
    const amounts = data.map(item => parseFloat(item.amount))
    
    const totalBalance =  amounts.reduce((acc, item) => acc + item, 0);
    const income = amounts.filter(amount => amount > 0).reduce((acc, item) => acc + item, 0);
    const expense = amounts.filter(amount => amount < 0).reduce((acc, item) => acc + item, 0);

    balanceEl.innerHTML = `$ ${totalBalance.toFixed(2)}`;
    incomeAmountEl.innerHTML = `$ ${income.toFixed(2)}`;
    expenseAmountEl.innerHTML = `$ ${expense.toFixed(2)}`;
}

function removeEl(id) {
    data = data.filter((item) => item.id !== id);

    localStorage.setItem('data', JSON.stringify(data))
    render();
    updateSummary();
}

render();
updateSummary();