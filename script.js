const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const balanceElement = document.getElementById("balance");
const totalIncomeElement=document.getElementById("total-income");
const totalExpensesElement=document.getElementById("total-expenses");
const transactionList = document.getElementById("transaction-list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
    transactionList.innerHTML = "";
    let balance = 0;
    let totalIncome=0;
    let totalExpenses=0;

    transactions.forEach((transaction, index) => {
        const li = document.createElement("li");
        li.classList.add(transaction.type);
        const span=document.createElement("span");
        span.textContent=`${transaction.description}-${transaction.amount}`;
        const deleteButton=document.createElement("button");
        deleteButton.textContent="Delete";
        deleteButton.addEventListener("click",()=>{deleteTransaction(index);

        });
        li.appendChild(span);
        li.appendChild(deleteButton);


        transactionList.appendChild(li);
        if(transaction.type==="income"){
            balance+=transaction.amount;
            totalIncome+=transaction.amount;
        }else{
            balance-=transaction.amount;
            totalExpenses+=transaction.amount;
        }

    });

    balanceElement.textContent = balance;
    totalIncomeElement.textContent=totalIncome;
    totalExpensesElement.textContent=totalExpenses;
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
}
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const description=descriptionInput.value.trim();
    const amount=Number(amountInput.value);
    if(description===""){
        alert("Please enter a description.");
        return;
    }
    if(amount<=0||!Number.isFinite(amount)){
        alert("Please enter a valid amount greater than 0.");
        return;
    }
    const transaction={
        description:description,
        amount:amount,
        type:typeInput.value
    };
    transactions.push(transaction);
    form.reset();
    updateUI();
});


updateUI();
