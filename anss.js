document.getElementById("addCustomer").addEventListener("click", function () {
    // Get form values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let contact = document.getElementById("contact").value.trim();
    let accountType = document.getElementById("accountType").value;

    // Error placeholders
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let contactError = document.getElementById("contactError");
    let accountTypeError = document.getElementById("accountTypeError");

    // Clear old errors
    nameError.textContent = "";
    emailError.textContent = "";
    contactError.textContent = "";
    accountTypeError.textContent = "";

    // Validation flags
    let isValid = true;

    // Validate Name (only alphabets)
    if (!/^[A-Za-z\s]+$/.test(name)) {
        nameError.textContent = "Please enter only alphabets.";
        isValid = false;
    }

    // Validate Email
    if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    }

    // Validate Contact (10 digits, starts with 7-9)
    if (!/^[7-9][0-9]{9}$/.test(contact)) {
        contactError.textContent = "Contact must be 10 digits and start with 7, 8, or 9.";
        isValid = false;
    }

    // Validate Account Type
    if (accountType === "") {
        accountTypeError.textContent = "Please select an account type.";
        isValid = false;
    }

    // If valid → add to table
    if (isValid) {
        let tableBody = document.querySelector("#customerTable tbody");
        let newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>${name}</td>
            <td>${email}</td>
            <td>${contact}</td>
            <td>${accountType}</td>
        `;

        tableBody.appendChild(newRow);

        // Reset form
        document.getElementById("customerForm").reset();
    }
});