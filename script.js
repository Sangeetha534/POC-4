let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


function showProfileLetter() {
    let email =localStorage.getItem("useremail");
    if (!email){
        return;
    }
    let firstLetter=email.charAt(0).toUpperCase();
    let dashboardProfile =document.getElementById("dashboardProfile");
    let expenseProfile =document.getElementById("expenseProfile");
    let profileIcon = document.getElementById("profileIcon");
    if (dashboardProfile){
        dashboardProfile.innerText = firstLetter;
    }
    if (expenseProfile) {
        expenseProfile.innerText = firstLetter;
    }
    if (profileIcon){
        profileIcon.innerText = firstLetter;
    }
}
showProfileLetter();

function toggleMenu() {
    let menu = document.querySelector(".nav .right",".nav .icons");
    menu.classList.toggle("show");
}

let showAllTransactions=false;
const viewAllButton=document.getElementById("viewAllButton");

function displayTransactions() {
    
    let transactionList =document.getElementById("transactionList");
    if (!transactionList){
        return;
    }
    transactionList.innerHTML= "";
    let visibleTransactions=transactions;
    if(!showAllTransactions){
        visibleTransactions=transactions.slice(0,4);
    }
    visibleTransactions.forEach(function(transaction) {
        let date = new Date(transaction.date);
        let formattedDate = date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
        let row =document.createElement("div");
        row.className ="transaction-row";
       
        row.innerHTML = `
            <div class="entity">
                <span class="entity-icon">${getCategoryIcon(transaction.category)}
                </span>
                <div>
                    <strong>${transaction.name}</strong>
                    <small>ID: #${transaction.id}</small>
                </div>
            </div>
            <span class="category category-${transaction.category.toLowerCase()}">
                ${transaction.category}
            </span>
            <span class="transaction-date">${formattedDate}</span>
            <span class="amount ${transaction.amount < 0 ? 'expense-amount' : 'income-amount'}">
                ${transaction.amount < 0 ? '-$' + Math.abs(transaction.amount) : '+$' + transaction.amount}
            </span>
            <span class="status status-${transaction.status.toLowerCase()}">
                ● ${transaction.status}
            </span>
            <div class="action-buttons">
                <button class="edit-button" onclick="editTransaction(${transaction.id})">
                    Edit
                </button>
                <button class="delete-button" onclick="deleteTransaction(${transaction.id})">
                    Delete
                </button>
            </div>
        `;
        transactionList.appendChild(row);
        
        if(transactions.length>4){
            viewAllButton.style.display="block";
        }
        else{
            viewAllButton.style.display="none";
        }
        if(showAllTransactions){
            viewAllButton.textContent="Show less";
        }
        else{
            viewAllButton.textContent="View all transactions";
        }
        
    });
}
displayTransactions();

function getCategoryIcon(category){
    if(category=="Food"){
        return '<img src="images/Overlay (8).png">';
    }else if(category=="Transport"){
        return '<img src="images/Overlay (12).png">';
    }else if(category=="Rent"){
        return '<img src="images/Overlay (13).png">';
    }else if(category=="Entertainment"){
        return '<img src="images/Overlay (12).png">';
    }else if(category=="Income"){
        return '<img src="images/Overlay (14).png">';
    }
}

function viewAllTransactions(){
    showAllTransactions=!showAllTransactions;
    displayTransactions();
}

function addIncome() {
    localStorage.removeItem("editTransactionId");
    localStorage.setItem("transactionType", "Income");
    window.location.href = "expense.html";
}

function cancelExpense() {
    localStorage.removeItem("editTransactionId");
    localStorage.removeItem("transactionType");
    window.location.href = "dashboard.html";
}


function deleteTransaction(id) {
    let answer =confirm("Do you want to delete this transaction?");
    if (answer) {
        let index = transactions.findIndex(function(transaction) {
            return transaction.id == id;
        });
        transactions.splice(index, 1);
        localStorage.setItem("transactions", JSON.stringify(transactions));
        displayTransactions();
    }
}

function editTransaction(id) {
    localStorage.setItem("editTransactionId", id);
    window.location.href = "expense.html";
}

let expenseForm =document.getElementById("expense-form");
if (expenseForm) {
    let editId = localStorage.getItem("editTransactionId");
    if (editId){
        let transaction =transactions.find(function(item) {
            return item.id == editId;
        });
        if (transaction) {
            document.getElementById("entity").value=transaction.entity;
            document.getElementById("amount").value=transaction.amount;
            document.getElementById("category").value=transaction.category;
            document.getElementById("date").value=transaction.date;
            document.getElementById("note").value=transaction.name;
            document.getElementById("status").value = transaction.status;
            document.getElementById("expenseTitle").innerText ="Edit Expense";
            document.getElementById("saveButton").innerText ="Update Transaction";

        }
    }
    expenseForm.addEventListener("submit", function(event) {
        event.preventDefault();
        let entity =document.getElementById("entity").value;
        let amount = Number(document.getElementById("amount").value);
        let category = document.getElementById("category").value;
        let date =document.getElementById("date").value;
        let note =document.getElementById("note").value;
        let status=document.getElementById("status").value;
        if (note==="") {
            note = category +"Expense";
        }
        if (editId) {
            let transaction= transactions.find(function(item) {
                return item.id==editId;
            });
            transaction.amount =amount;
            transaction.category =category;
            transaction.date =date;
            transaction.name=entity;
            transaction.status=status;
            
            localStorage.removeItem("editTransactionId");
        } else {
            let newTransaction ={
                id:Date.now(),
                name: entity,
                category: category,
                date: date,
                amount:amount,
                status: status
            };
            transactions.push(newTransaction);
        }
        localStorage.setItem("transactions",JSON.stringify(transactions));
        localStorage.removeItem("transactionType");
        localStorage.removeItem("editTransactionId")
        window.location.href = "dashboard.html";
    });
}




