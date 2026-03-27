const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");

const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");

const downloadBtn = document.getElementById("download");

let transactions = [];

// ADD TRANSACTION
function addTransaction(e) {
  e.preventDefault();

  let amt = +amount.value;

  if (type.value === "expense") {
    amt = -Math.abs(amt);
  }

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: amt,
    category: category.value,
    type: type.value
  };

  transactions.push(transaction);

  addTransactionDOM(transaction);
  updateValues();

  form.reset();
}

// DISPLAY TRANSACTION
function addTransactionDOM(transaction) {
  const item = document.createElement("li");
  item.classList.add(transaction.amount < 0 ? "minus" : "plus");

  item.innerHTML = `
    <div>
      <strong>${transaction.text}</strong><br>
      <small>${transaction.category}</small>
    </div>
    <div>
      ₹${Math.abs(transaction.amount)}
      <button class="delete-btn" onclick="removeTransaction(${transaction.id})">X</button>
    </div>
  `;

  list.appendChild(item);
}

// DELETE TRANSACTION
function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);

  init(); // re-render
}

// UPDATE VALUES
function updateValues() {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0);
  const inc = amounts.filter(i => i > 0).reduce((a, i) => a + i, 0);
  const exp = amounts.filter(i => i < 0).reduce((a, i) => a + i, 0);

  balance.innerText = `₹${total}`;
  income.innerText = `₹${inc}`;
  expense.innerText = `₹${Math.abs(exp)}`;
}

// DOWNLOAD CSV
function downloadCSV() {
  let csv = "Description,Category,Type,Amount\n";

  transactions.forEach(t => {
    csv += `${t.text},${t.category},${t.type},${t.amount}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.csv";
  a.click();
}

// INITIAL RENDER
function init() {
  list.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

// EVENTS
form.addEventListener("submit", addTransaction);
downloadBtn.addEventListener("click", downloadCSV);