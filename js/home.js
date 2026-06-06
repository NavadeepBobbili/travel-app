// ==========================
// USER DATA
// ==========================

const user =
JSON.parse(localStorage.getItem("ntripUser"));

if (user) {

    const fullName =
    user.firstName + " " +
    user.lastName;

    document.addEventListener(
    "DOMContentLoaded",
    () => {

        const headerUserName =
        document.getElementById(
        "headerUserName");

        const fullNameElement =
        document.getElementById(
        "fullName");

        const emailValue =
        document.getElementById(
        "emailValue");

        const phoneValue =
        document.getElementById(
        "phoneValue");

        if(headerUserName)
        headerUserName.textContent =
        fullName;

        if(fullNameElement)
        fullNameElement.textContent =
        fullName;

        if(emailValue)
        emailValue.textContent =
        user.email;

        if(phoneValue)
        phoneValue.textContent =
        user.phone;

    });

}

// ==========================
// LOGOUT
// ==========================

function logout(){

    localStorage.removeItem(
    "ntripUser");

    window.location.href =
    "index.html";

}

// ==========================
// OPEN DESTINATION
// ==========================

function openDestination(id){

    window.location.href =
    "destination.html?id=" + id;

}

// ==========================
// LOAD CATEGORY
// ==========================

function loadCategory(
file,
containerId){

    fetch(file)

    .then(response =>
    response.json())

    .then(destinations => {

        const container =
        document.getElementById(
        containerId);

        if(!container) return;

        container.innerHTML = "";

        destinations
        .slice(0,4)

        .forEach(destination => {

            container.innerHTML += `

            <div
            class="small-card"

            onclick="
            openDestination(
            '${destination.id}'
            )">

                <img
                src="${destination.image}"

                onerror="
                this.src=
                'images/goa.jpg'">

                <div
                class="small-card-content">

                    <h3>
                    ${destination.name}
                    </h3>

                    <p>
                    ${destination.state}
                    </p>

                    <h4>
                    ₹${destination.price}
                    </h4>

                </div>

            </div>

            `;

        });

    })

    .catch(error => {

        console.log(
        "Category Error:",
        error);

    });

}

// ==========================
// MAIN
// ==========================

document.addEventListener(
"DOMContentLoaded",

() => {

    console.log(
    "home.js loaded");

    const destinationCards =
    document.getElementById(
    "destinationCards");

    const searchInput =
    document.getElementById(
    "searchInput");

    const searchResults =
    document.getElementById(
    "searchResults");

    const allDestinations = [];

    Promise.all([

        fetch(
        "data/destinations.json")
        .then(res => res.json()),

        fetch(
        "data/south-india.json")
        .then(res => res.json()),

        fetch(
        "data/north-india.json")
        .then(res => res.json()),

        fetch(
        "data/east-india.json")
        .then(res => res.json()),

        fetch(
        "data/west-india.json")
        .then(res => res.json()),

        fetch(
        "data/island.json")
        .then(res => res.json())

    ])

    .then(data => {

        data.forEach(group => {

            allDestinations.push(
            ...group);

        });

        console.log(
        "Total Destinations:",
        allDestinations.length);

        // =====================
        // TRENDING DESTINATIONS
        // =====================

        if(destinationCards){

            destinationCards.innerHTML =
            "";

            allDestinations
            .slice(0,4)

            .forEach(destination => {

                destinationCards.innerHTML += `

                <div
                class="small-card"

                onclick="
                openDestination(
                '${destination.id}'
                )">

                    <img
                    src="${destination.image}"

                    onerror="
                    this.src=
                    'images/goa.jpg'">

                    <div
                    class="small-card-content">

                        <h3>
                        ${destination.name}
                        </h3>

                        <p>
                        ${destination.state}
                        </p>

                        <h4>
                        ₹${destination.price}
                        </h4>

                    </div>

                </div>

                `;

            });

        }

        // =====================
        // SEARCH
        // =====================

        if(searchInput){

            searchInput.addEventListener(
            "input",

            function(){

                const keyword =
                this.value
                .toLowerCase()
                .trim();

                searchResults.innerHTML =
                "";

                if(keyword === ""){

                    searchResults.style.display =
                    "none";

                    return;

                }

                const matches =
                allDestinations.filter(
                destination =>

                destination.name
                .toLowerCase()
                .includes(keyword)

                );

                if(matches.length === 0){

                    searchResults.style.display =
                    "none";

                    return;

                }

                matches.forEach(
                destination => {

                    searchResults.innerHTML += `

                    <div
                    class="search-item"

                    onclick="
                    openDestination(
                    '${destination.id}'
                    )">

                        ${destination.name}

                    </div>

                    `;

                });

                searchResults.style.display =
                "block";

            });

        }

    })

    .catch(error => {

        console.log(
        "Loading Error:",
        error);

    });

    // =====================
    // CATEGORY SECTIONS
    // =====================

    loadCategory(
    "data/south-india.json",
    "southCards");

    loadCategory(
    "data/north-india.json",
    "northCards");

    loadCategory(
    "data/east-india.json",
    "eastCards");

    loadCategory(
    "data/west-india.json",
    "westCards");

    loadCategory(
    "data/island.json",
    "islandCards");

    // =====================
    // CLOSE SEARCH
    // =====================

    document.addEventListener(
    "click",

    function(event){

        if(
        searchInput &&
        searchResults &&

        !searchInput.contains(
        event.target)

        &&

        !searchResults.contains(
        event.target)

        ){

            searchResults.style.display =
            "none";

        }

    });

});

function goHome(){

    window.location.href =
    "home.html";

}

function openCategories(){

    window.location.href =
    "explore-india.html";

}

function openHistory(){

    window.location.href =
    "history.html";

}

function openPlanner(){

    window.location.href =
    "planner.html";

}

function openSettings(){

    window.location.href =
    "settings.html";

}