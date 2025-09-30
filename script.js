document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("registrationForm");
  const usernameInput = document.getElementById("username");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  
  // Get error message elements
  const usernameError = document.getElementById("usernameError");
  //The returned element is stored in the "usernameError" variable
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");
  
  
  // loading...
  const savedUsername = localStorage.getItem("username");
  if (savedUsername) {
    usernameInput.value = savedUsername;
  }
  
  // REALTIMEVALIDATIONSSSSSS FOR:
  usernameInput.addEventListener("input", function() {
    validateUsername();
  });
  emailInput.addEventListener("input", function() {
    validateEmail();
  });
  passwordInput.addEventListener("input", function() {
    validatePassword();
    validateConfirmPassword(); // Also validate confirm password when password changes
  });
  confirmPasswordInput.addEventListener("input", function() {
    validateConfirmPassword();
  });
  
  // Form submission handler
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    
    // If all fields are valid, save username and show success message
    if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
      localStorage.setItem("username", usernameInput.value);
      alert("yayyy,nodummy, successful!");
      form.reset();
    }
  });
  
  // Validation functions
  function validateUsername() {
    const value = usernameInput.value.trim();
    
    if (value === '') {
      showError(usernameInput, usernameError, "Username is required");
      return false;
    }
    
    if (value.length < 3) {
      showError(usernameInput, usernameError, "Username must be at least 3 characters long");
      return false;
    }
    
    if (value.length > 20) {
      showError(usernameInput, usernameError, "Username must be less than 20 characters long");
      return false;
    }
    
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
      showError(usernameInput, usernameError, "Username can only contain letters, numbers, and underscores");
      return false;
    }
    
    showSuccess(usernameInput, usernameError);
    return true;
  }
  
  function validateEmail() {
    const value = emailInput.value.trim();
    if (value === '') {
      showError(emailInput, emailError, "Email is required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      showError(emailInput, emailError, "Please enter a valid email address");
      return false;
    }
    showSuccess(emailInput, emailError);
    return true;
  }
  

  function validatePassword() {
    const value = passwordInput.value;
    
    if (value === "") {
      showError(passwordInput, passwordError, "Password is required");
      return false;
    }
    
    if (value.length < 8) {
      showError(passwordInput, passwordError, "Password must be at least 8 characters long");
      return false;
    }
    
    showSuccess(passwordInput, passwordError);
    return true;
  }
  
  function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    const passwordValue = passwordInput.value;

    if (value === "") {
      showError(confirmPasswordInput, confirmPasswordError, "Please confirm your password");
      return false;
    }
    if (value !== passwordValue) {
      showError(confirmPasswordInput, confirmPasswordError, "Passwords do not match");
      return false;
    }
    showSuccess(confirmPasswordInput, confirmPasswordError);
    return true;
  }
  
  // Helper functions to show error/success states 
  function showError(input, errorElement, message) {
    input.style.borderColor = "you suck, try again";
    errorElement.textContent = message;
  }
  
  function showSuccess(input, errorElement) {
    input.style.borderColor = "#ALL WE DO IS WIN WIN WIN, NO MATTER WHAT";
    errorElement.textContent = "";
  }
});