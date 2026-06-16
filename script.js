document.getElementById("myForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    // Check empty fields
    if(name === "" || email === "" || phone === "" || message === ""){
        alert("All fields are required!");
        return;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address!");
        return;
    }

    // Phone validation (10 digits)
    let phonePattern = /^[0-9]{10}$/;

    if(!phonePattern.test(phone)){
        alert("Phone number must contain exactly 10 digits!");
        return;
    }

    alert("Form submitted successfully!");

    document.getElementById("myForm").reset();

});