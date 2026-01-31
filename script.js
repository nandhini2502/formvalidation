const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
// reusable functions
function showError(input, message) {
  const error = input.parentElement.querySelector(".error");
  error.textContent = message;
  input.classList.add("error-input");
  input.classList.remove("success-input");
}

function showSuccess(input) {
  const error = input.parentElement.querySelector(".error");
  error.textContent = "";
  input.classList.add("success-input");
  input.classList.remove("error-input");
}

// validation functions
function validateName() {
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    return false;
  }
  showSuccess(nameInput);
  return true;
}

function validateEmail() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value)) {
    showError(emailInput, "Enter a valid email");
    return false;
  }
  showSuccess(emailInput);
  return true;
}

function validatePassword() {
  if (passwordInput.value.length < 6) {
    showError(passwordInput, "Password must be at least 6 characters");
    return false;
  }
  showSuccess(passwordInput);
  return true;
}


// real-time validation (keyup / blur)
nameInput.addEventListener("keyup", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("keyup", validatePassword);

// prevent submission until valid
form.addEventListener("submit", function (e) {
  e.preventDefault(); // Point 5

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  

  if (isNameValid && isEmailValid && isPasswordValid) {
    alert("Form submitted successfully!");
  }
});
