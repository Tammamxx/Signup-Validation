var firstNameInput = document.getElementById("firstNameInput");
var lastNameInput = document.getElementById("lastNameInput");
var emailInput = document.getElementById("emailInput");
var phoneInput = document.getElementById("phoneNumberInput");
var passwordInput = document.getElementById("passwordInput");
var confirmPasswordInput = document.getElementById("confirmPasswordInput");
var maleBtnInput = document.getElementById("maleBtnInput");
var femaleBtnInput = document.getElementById("femaleBtnInput");
var dateSelectorInput = document.getElementById("dateSelectorInput");

var firstNameLabel = document.getElementById("firstNameLabel");
var lastNameLabel = document.getElementById("lastNameLabel");
var emailLabel = document.getElementById("emailLabel");
var phoneLabel = document.getElementById("phoneNumberLabel");
var passwordLabel = document.getElementById("passwordLabel");
var confirmPasswordLabel = document.getElementById("confirmPasswordLabel");
var genderLabel = document.getElementById("genderLabel");
var dateSelectorLabel = document.getElementById("dateSelectorLabel");

var isValid = true;

function setError(label, errTxt) {
    label.className = "text-danger fw-bold";
    label.innerHTML = errTxt;
}

function clearError(label, normalTxt) {
    label.className = "text-primary fw-bold";
    label.innerHTML = normalTxt;
}

function validateForm() {

    // First name validation 
    /*
    rules:
    1. not emptty
    2. no spaces
    3. first letter must be capital
    4. >= 3
    */
    if (firstNameInput.value == "" || firstNameInput.value[0] != firstNameInput.value[0].toUpperCase()
        || firstNameInput.value.includes(" ") || firstNameInput.value.length < 3) {
        setError(firstNameLabel, "Enter a valid First Name!");
        isValid = false;
    }else {
        clearError(firstNameLabel, "First Name:"); 
    }

    // Last name validation
    /*
    rules:
    1. not emptty
    2. no spaces
    3. first letter must be capital
    4. >= 3
    */
    if (lastNameInput.value == "" || lastNameInput.value[0] != lastNameInput.value[0].toUpperCase()
        || lastNameInput.value.includes(" ") || lastNameInput.value.length < 3) {
        setError(lastNameLabel, "Enter a valid Last Name!");
        isValid = false;
    }else {
        clearError(lastNameLabel, "Last Name:"); 
    }

    // Email validation
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(emailInput.value)) {
        setError(emailLabel, "Enter a valid Email address!");
        isValid = false;
    } else {
        clearError(emailLabel, "Email:")
    }

    // Phone validation arkam el masry bs
    if (!/^01[0-2,5]{1}[0-9]{8}$/.test(phoneInput.value)) {
        setError(phoneLabel, "Enter a valid Phone number!");
        isValid = false;
    }
    else {
        clearError(phoneLabel, "Phone Number:")
    }

    // Password validation
    /*
    rules:
    1. greater than 6 chars
    2. must contain "!"
    3. password = confirm password
    */
    if (passwordInput.value.length < 6 || !passwordInput.value.includes('!')) {
        setError(passwordLabel, "Enter a valid Password!");
        isValid = false;
    } else {
        clearError(passwordLabel, "Password:");
    }

    // Confirm password validation
    if (passwordInput.value !== confirmPasswordInput.value) {
        setError(confirmPasswordLabel, "Passwords do not match!");
        isValid = false;
    } else {
        clearError(confirmPasswordLabel, "Confirm Password:");
    }

    // Gender validation
    if (!maleBtnInput.checked && !femaleBtnInput.checked) {
        setError(genderLabel, "Please select a gender!");
        isValid = false;
    } else {
        clearError(genderLabel, "Gender:");
    }

    // Birthdate validation
    if (dateSelectorInput.value == "") {
        setError(dateSelectorLabel, "Please select your birthdate!");
        isValid = false;
    } else {
        clearError(dateSelectorLabel, "Birthdate:");
    }

    return isValid;
} 