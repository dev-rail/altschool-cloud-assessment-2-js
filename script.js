document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = document.getElementById("age").value;
    const fullName = name.trim().split(" ");
    const [username, domain] = email.split("@");

    if (fullName.length < 2) {
      alert("Please enter your full name");
      return;
    }

    if (password.length < 8) {
      alert("Password should be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      alert("Password and confirmPassword should be the same");
      return;
    }
    if (age < 18) {
      alert("Age should be at least 18");
      return;
    }
    if (name.length < 3) {
      alert("Name should be at least 3 characters");
      return;
    }
    if (!username || !domain || !domain.includes(".")) {
      alert("Email should be valid");
      return;
    }
    alert("Form submitted successfully");
    // console.log(name, email, password, confirmPassword, age);
  });

  form.addEventListener("change", (e) => {
    validateFormInput(e);
  });

  function validateFormInput(e) {
    const value = e.target.value;
    const name = e.target.name;
    const errorMessage = document.querySelector(`.${name}-error`);
    switch (name) {
      case "name":
        const fullName = value.trim().split(" ");
        if (fullName.length < 2) {
          errorMessage.textContent = "Enter a valid full name";
          return;
        }else{
          errorMessage.textContent = "";
        }
        break;
      case "email":
        const [username, domain=''] = value.split("@");
        const [domainName, tld=''] = domain.split(".");
        if (!value || !username || !domainName || !tld) {
          errorMessage.textContent = "Enter a valid email";
          return;
        }else{
          errorMessage.textContent = "";
        }
        break;
      case "password":
        if (value.length < 8) {
          errorMessage.textContent = "Password should be at least 8 characters";
          return;
        }else{
          errorMessage.textContent = "";
        }
        break;
      case "confirmPassword":
        if (value !== document.getElementById("password").value) {
          errorMessage.textContent = "Password and confirmPassword should be the same";
          return;
        }else{
          errorMessage.textContent = "";
        }
        break;
      case "age":
        if (value < 18) {
          errorMessage.textContent = "Age should be at least 18";
          return;
        }else{
          errorMessage.textContent = "";
        }
        break;
      default:
        break;
    }
  }
});
