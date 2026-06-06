let locationData = {};

// Load location data
fetch("data/locations.json")
.then(response => response.json())
.then(data => {

    locationData = data;

})
.catch(error => {

    console.error(
    "Error loading locations:",
    error);

});

// Load States

function loadStates(){

    const stateList =
    document.getElementById(
    "stateList");

    if(!stateList){

        console.log(
        "stateList not found");

        return;

    }

    stateList.innerHTML = "";

    Object.keys(locationData)
    .forEach(state => {

        stateList.innerHTML +=
        `<option value="${state}">`;

    });

}

// State Selected

document.addEventListener(
"change",

function(event){

    if(
    event.target.id ===
    "currentState"
    ){

        loadDistricts();

    }

    if(
    event.target.id ===
    "currentDistrict"
    ){

        loadTowns();

    }

    if(
    event.target.id ===
    "currentTown"
    ){

        loadPincode();

    }

});

// Load Districts

function loadDistricts(){

    const state =
    document.getElementById(
    "currentState").value;

    const districtList =
    document.getElementById(
    "districtList");

    districtList.innerHTML = "";

    if(
    !locationData[state]
    ){

        return;

    }

    Object.keys(
    locationData[state])

    .forEach(district => {

        districtList.innerHTML += `

        <option
        value="${district}">

        `;

    });

}

// Load Towns

function loadTowns(){

    const state =
    document.getElementById(
    "currentState").value;

    const district =
    document.getElementById(
    "currentDistrict").value;

    const townList =
    document.getElementById(
    "townList");

    townList.innerHTML = "";

    if(
    !locationData[state] ||
    !locationData[state][district]
    ){

        return;

    }

    Object.keys(
    locationData[state][district])

    .forEach(town => {

        townList.innerHTML += `

        <option
        value="${town}">

        `;

    });

}

// Load Pincode

function loadPincode(){

    const state =
    document.getElementById(
    "currentState").value;

    const district =
    document.getElementById(
    "currentDistrict").value;

    const town =
    document.getElementById(
    "currentTown").value;

    const pincodeInput =
    document.getElementById(
    "currentPincode");

    if(
    !locationData[state] ||
    !locationData[state][district] ||
    !locationData[state][district][town]
    ){

        pincodeInput.value = "";

        return;

    }

    pincodeInput.value =
    locationData
    [state]
    [district]
    [town];

}