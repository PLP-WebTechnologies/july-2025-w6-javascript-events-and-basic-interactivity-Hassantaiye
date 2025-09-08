
document.getElementById("form").onsubmit= function(event){
    event.preventDefault(); // Prevent form submission for validation
    let isvalid=true;
    let username=document.getElementById("username").value.trim();
    let password=document.getElementById("password").value.trim();

    document.getElementById("usernameError").innerText="";
    document.getElementById("passwordError").innerText="";

    if(username===""){
        document.getElementById("usernameError").style.color="blue";
        document.getElementById("usernameError").innerText="Username is required.";
        isvalid=false;
    } else if(username.length<3){
        document.getElementById("usernameError").style.color="blue";
        document.getElementById("usernameError").innerText="Username must be at least 3 characters.";
        isvalid=false;
    }
    if(password===""){
        document.getElementById("passwordError").style.color="blue";
        document.getElementById("passwordError").innerText="Password is required.";
        isvalid=false;
    } else if(password.length<6){
        document.getElementById("passwordError").style.color="blue";
        document.getElementById("passwordError").innerText="Password must be at least 6 characters.";
        isvalid=false;
    }
    if (isvalid) {
        alert("Form submitted successfully!");
        // Here you can add code to actually submit the form if needed
    }

}