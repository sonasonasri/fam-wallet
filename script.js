// LOAD DATA
let balance = localStorage.getItem("balance")
  ? Number(localStorage.getItem("balance"))
  : 0;

let transactions = localStorage.getItem("transactions")
  ? JSON.parse(localStorage.getItem("transactions"))
  : [];

// ELEMENTS
const balanceEl = document.getElementById("balance");
const amountEl = document.getElementById("amount");
const categoryEl = document.getElementById("category");
const transactionList = document.getElementById("transactions");

// SHOW BALANCE
balanceEl.innerText = balance;

// SHOW OLD TRANSACTIONS
transactionList.innerHTML = "";
transactions.forEach(showTransaction);

// ADD MONEY ✅
function addMoney() {
  let amount = Number(amountEl.value);

  if (!amount || amount <= 0) {
    alert("Please enter valid amount");
    return;
  }

  balance += amount;

  saveTransaction("credit", amount, "Salary");
}

// SPEND MONEY ✅
function spendMoney() {
  let amount = Number(amountEl.value);
  let category = categoryEl.value;

  if (!amount || amount <= 0) {
    alert("Please enter valid amount");
    return;
  }

  if (amount > balance) {
    alert("Insufficient balance");
    return;
  }

  balance -= amount;

  saveTransaction("debit", amount, category);
}

// SAVE TRANSACTION
function saveTransaction(type, amount, category) {
  balanceEl.innerText = balance;

  let transaction = {
    type,
    amount,
    category,
    time: new Date().toLocaleString()
  };

  transactions.push(transaction);

  localStorage.setItem("balance", balance);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  showTransaction(transaction);

  amountEl.value = "";
}

// SHOW TRANSACTION
function showTransaction(tx) {
  let li = document.createElement("li");

  li.style.color = tx.type === "credit" ? "green" : "red";

  li.innerText =
    (tx.type === "credit" ? "Added ₹" : "Spent ₹") +
    tx.amount +
    " - " +
    tx.category +
    " • " +
    tx.time;

  transactionList.appendChild(li);
}
