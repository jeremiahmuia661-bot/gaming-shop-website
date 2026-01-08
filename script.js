let sales = JSON.parse(localStorage.getItem("sales")) || [];
let editIndex = null;

// Add or Save a sale
function addSale() {
    const date = document.getElementById("date").value;
    const amount = parseFloat(document.getElementById("amount").value);

    if (!date || !amount) {
        alert("Please fill all fields");
        return;
    }

    const addButton = document.querySelector('button[onclick="addSale()"]');

    if (editIndex !== null) {
        // Update existing record
        sales[editIndex] = { date, amount };
        editIndex = null;
        addButton.textContent = "Add Record";
    } else {
        // Add new record
        sales.push({ date, amount });
    }

    localStorage.setItem("sales", JSON.stringify(sales));

    document.getElementById("date").value = "";
    document.getElementById("amount").value = "";

    loadSales();
}

// Edit a sale
function editSale(index) {
    const sale = sales[index];

    document.getElementById("date").value = sale.date;
    document.getElementById("amount").value = sale.amount;

    editIndex = index;

    const addButton = document.querySelector('button[onclick="addSale()"]');
    addButton.textContent = "Save Changes";
}

// Delete a sale
function deleteSale(index) {
    if (confirm("Are you sure you want to delete this record?")) {
        sales.splice(index, 1);
        localStorage.setItem("sales", JSON.stringify(sales));
        loadSales();
    }
}

// Load and display sales
function loadSales() {
    const table = document.getElementById("salesTable");
    table.innerHTML = "";

    let todayTotal = 0;
    let monthTotal = 0;
    let yearTotal = 0;

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    sales.forEach((sale, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${sale.date}</td>
            <td>${sale.amount.toFixed(2)}</td>
            <td>
                <button onclick="editSale(${index})">Edit</button>
                <button onclick="deleteSale(${index})">Delete</button>
            </td>
        `;

        table.appendChild(row);

        const d = new Date(sale.date);

        if (d.toDateString() === today.toDateString()) todayTotal += sale.amount;
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) monthTotal += sale.amount;
        if (d.getFullYear() === currentYear) yearTotal += sale.amount;
    });

    document.getElementById("todayTotal").textContent = todayTotal.toFixed(2);
    document.getElementById("monthTotal").textContent = monthTotal.toFixed(2);
    document.getElementById("yearTotal").textContent = yearTotal.toFixed(2);
}

// Load sales when page opens
loadSales();
