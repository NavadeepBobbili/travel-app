// PROFILE DATA

const user =

JSON.parse(
localStorage.getItem(
"ntripUser"
)
);

if(user){

    document.getElementById(
    "profileName"
    ).textContent =

    user.firstName +
    " " +
    user.lastName;

    document.getElementById(
    "profileEmail"
    ).textContent =

    user.email;

    document.getElementById(
    "profilePhone"
    ).textContent =

    user.phone;
}


// DARK MODE

function enableDarkMode(){

    document.body.classList.add(
    "dark-mode"
    );

    localStorage.setItem(
    "theme",
    "dark"
    );
}


// LIGHT MODE

function enableLightMode(){

    document.body.classList.remove(
    "dark-mode"
    );

    localStorage.setItem(
    "theme",
    "light"
    );
}


// LOAD SAVED THEME

if(

localStorage.getItem(
"theme"
)

===

"dark"

){

    document.body.classList.add(
    "dark-mode"
    );
}


// LOGOUT

function logout(){

    localStorage.removeItem(
    "ntripUser"
    );

    window.location.href =
    "login.html";
}