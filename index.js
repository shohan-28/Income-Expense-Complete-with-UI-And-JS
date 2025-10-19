let typeSelector = document.getElementById("type");
let inputIncome = document.getElementById("input-income");
let inputAmount = document.getElementById("input-amount");
let listsRecord = document.getElementById("lists-record");
let button = document.getElementById("button");
let TotalIncome = document.getElementById("total-income");
let TotalExpense = document.getElementById("total-expense");
let TotalBalance = document.getElementById("total-balance");

let data = [];

function AddIncome(type, description, amount) {
    let newTranslation = {
        id: data.length + 1,
        type: type,
        description: description,
        amount: amount
    }
    data.push(newTranslation);
    inputAmount.value = "";
    inputIncome.value = "";
    RecordShow();
    TotalCalculation();
}

function AddExpense(type, description, amount) {

    let newTranslation = {
        id: data.length + 1,
        type: type,
        description: description,
        amount: amount
    }
    data.push(newTranslation);
    inputAmount.value = "";
    inputIncome.value = "";
    RecordShow();
    TotalCalculation();
}

function RecordShow() {
    listsRecord.innerHTML = "";
    data.map((p) => {
        let pTag = document.createElement("p");
        pTag.innerText = (`${p.id}.${p.type} - ${p.description} - ${p.amount}`);
        listsRecord.appendChild(pTag);
    })
    
}

button.addEventListener("click", () => {
    let type = typeSelector.value;
    let description = inputIncome.value;
    let amount = parseFloat(inputAmount.value);

    if (description === "" || description === undefined) {
        alert("Please give me Description");
        return;
    }
    if (amount < 1 || isNaN(amount)) {
         alert("Please give me valid number");
        return;
    }
    if (type === "income") {
        AddIncome(type, description, amount);
    }
    else {
        AddExpense(type, description, amount)
    }

})

function TotalCalculation() {
    let totalIncome = 0;
    let totalExpense = 0;

    data.map((p) => {
        if (p.type === "income") {
            totalIncome = totalIncome + p.amount;
        }
        if (p.type === "expense") {
            totalExpense = totalExpense + p.amount;
        }
    });

    let balance = totalIncome - totalExpense;

    TotalIncome.innerText= (`Total income: ${totalIncome}`);
    TotalExpense.innerText= (`Total expense: ${totalExpense}`);
    TotalBalance.innerText= (`Total balance: ${balance}`);
    balance.style.color = "text-red-500";

}