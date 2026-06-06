
document
.getElementById("loginForm")

.addEventListener(
"submit",

function(e){

    e.preventDefault();

    const user = {

        firstName:
        document.getElementById(
        "firstName").value,

        lastName:
        document.getElementById(
        "lastName").value,

        email:
        document.getElementById(
        "email").value,

        phone:
        document.getElementById(
        "phone").value

    };

    localStorage.setItem(
    "ntripUser",
    JSON.stringify(user));

    window.location.href =
    "home.html";

});

