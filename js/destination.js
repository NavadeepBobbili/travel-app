let selectedDestination = null;
let selectedTransportType = "";
const params = new URLSearchParams(window.location.search);
const destinationId = params.get("id");

console.log("Destination ID:", destinationId);


Promise.all([

    fetch("data/destinations.json")
    .then(res => res.json()),

    fetch("data/south-india.json")
    .then(res => res.json()),

    fetch("data/north-india.json")
    .then(res => res.json()),

    fetch("data/east-india.json")
    .then(res => res.json()),

    fetch("data/west-india.json")
    .then(res => res.json()),

    fetch("data/island.json")
    .then(res => res.json())

])

.then(data => {

    const destinations = [];

    data.forEach(group => {

        destinations.push(...group);

    });

   console.log("Destination ID:", destinationId);

const destination = destinations.find(
    d => d.id === destinationId
);

selectedDestination = destination;

console.log("Destination:", destination);

if(!destination){

    document.getElementById(
    "destinationPage"
    ).innerHTML = `

    <h1 style="
    text-align:center;
    margin-top:100px;">
    Destination Not Found
    </h1>

    `;

    return;
}

    const placesHTML =
    destination.places.map(place => `

         <div
    class="attraction-card selectable-card"
    data-cost="${place.cost}">

        <h3>
        ${place.name}
        </h3>

        <p>
        Entry Fee : ₹${place.cost}
        </p>

    </div>

    `).join("");

    document.getElementById(
    "destinationPage").innerHTML = `

   <section class="hero">

    <img
    src="${destination.image}"
    class="hero-image">


    <div class="overlay"></div>
    <button
        class="favorite-btn"
        onclick="toggleFavorite()">

            ❤️

        </button>

    <div class="hero-content">

        

        <h1>
        Explore ${destination.name}
        </h1>

        <p>
        ${destination.state}
        </p>

        <div class="hero-info">

            <span>
            ⭐ ${destination.rating}
            </span>

            <span>
            Starting ₹${destination.price}
            </span>

        </div>

    </div>

</section>

    <section class="travel-cost">

        <h2>
        Cost to Reach ${destination.name}
        </h2>

        <div class="travel-cost-grid">

            <div
            class="travel-card low transport-card"
            data-cost="500">

                <i class="fa-solid fa-bus"></i>

                <h3>Low Budget</h3>

                <p>Bus / General Train</p>

                <span>
                ${destination.travelCost.low}
                </span>

            </div>

            <div
            class="travel-card medium transport-card"
            data-cost="1200">

                <i class="fa-solid fa-train"></i>

                <h3>Medium Budget</h3>

                <p>Sleeper / AC Train</p>

                <span>
                ${destination.travelCost.medium}
                </span>

            </div>

            <div
            class="travel-card high transport-card"
            data-cost="3500">

                <i class="fa-solid fa-plane"></i>

                <h3>High Budget</h3>

                <p>Flight</p>

                <span>
                ${destination.travelCost.high}
                </span>

            </div>

        </div>

        <input
        type="hidden"
        id="selectedTransportCost">

    </section>

   

    <section class="planner">

        <h2>
        Plan Your Trip
        </h2>

        <div class="planner-grid">

            <div class="input-group">

                <label>
                Number of Travelers
                </label>

                <input
                type="number"
                id="travellers"
                min="1"
                placeholder="Enter Travelers">

            </div>

            <div class="input-group">

                <label>
                Number of Days
                </label>

                <input
                type="number"
                id="days"
                min="1"
                placeholder="Enter Days">

            </div>

            <div class="input-group">

                <label>
                Trip Start Date
                </label>

                <input
                type="date"
                id="startDate">

            </div>

            <div class="input-group">

                <label>
                Trip End Date
                </label>

                <input
                type="date"
                id="endDate"
                readonly>

            </div>

            <div class="input-group">

                <label>
                Hotel Type
                </label>

                <select id="hotel">

                    <option value="">
                    Select Hotel Type
                    </option>

                    <option value="1000">
                    Budget
                    </option>

                    <option value="3000">
                    Mid Range
                    </option>

                    <option value="6000">
                    Luxury
                    </option>

                </select>

            </div>

        </div>

        <h3>
        Select Attractions
        </h3>

        <div class="places-list">

            ${placesHTML}

        </div>
        <h3>Current Location</h3>

<div class="planner-grid">

    <div class="input-group">
        <label>State</label>
        <input
list="stateList"
id="currentState"
placeholder="Select State">

<datalist id="stateList"></datalist>
    </div>

    <div class="input-group">
        <label>District</label>
       <input
list="districtList"
id="currentDistrict">

<datalist id="districtList"></datalist>
    </div>

    <div class="input-group">
        <label>Town / City</label>
       <input
list="townList"
id="currentTown">

<datalist id="townList"></datalist>
    </div>

    <div class="input-group">
        <label>Pincode</label>
       <input
type="text"
id="currentPincode"
readonly>
    </div>

</div>

        <button
        onclick="calculateTrip()"
        class="calculate-btn">

            Calculate Trip Cost

        </button>

        <div id="result"></div>
        <div id="actionButtons"></div>

    </section>

    `;

   document
.querySelectorAll(".transport-card")
.forEach(card => {

    card.addEventListener("click", () => {

        document
        .querySelectorAll(".transport-card")
        .forEach(item => {

            item.classList.remove(
            "selected");

        });

        card.classList.add(
        "selected");

        document
        .getElementById(
        "selectedTransportCost"
        ).value =
        card.dataset.cost;

        selectedTransportType =
        card.querySelector("h3").innerText;

    });

});
    document
.querySelectorAll(
".selectable-card")

.forEach(card => {

    card.addEventListener(
    "click",

    () => {

        card.classList.toggle(
        "selected");

    });

});

    document.getElementById("days")
    .addEventListener(
    "input",
    updateEndDate);

    document.getElementById("startDate")
    .addEventListener(
    "change",
    updateEndDate);
    
    loadStates();

});

function updateEndDate(){

    const days =
    parseInt(
    document.getElementById(
    "days").value);

    const start =
    document.getElementById(
    "startDate").value;

    if(days && start){

        const date =
        new Date(start);

        date.setDate(
        date.getDate() + days
        );

        document.getElementById(
        "endDate").value =
        date.toISOString()
        .split("T")[0];

    }

}

function calculateTrip(){

    const currentState =
    document.getElementById(
    "currentState").value;

    const currentDistrict =
    document.getElementById(
    "currentDistrict").value;

    const currentTown =
    document.getElementById(
    "currentTown").value;

    const currentPincode =
    document.getElementById(
    "currentPincode").value;

    if(
    !currentState ||
    !currentDistrict ||
    !currentTown ||
    !currentPincode
    ){

        alert(
        "Please enter your current location details");

        return;
    }

    const travellers =
    parseInt(
    document.getElementById(
    "travellers").value);

    const days =
    parseInt(
    document.getElementById(
    "days").value);

    const hotel =
    parseInt(
    document.getElementById(
    "hotel").value);

    const transport =
    parseInt(
    document.getElementById(
    "selectedTransportCost").value);

    const startDate =
    document.getElementById(
    "startDate").value;

    const endDate =
    document.getElementById(
    "endDate").value;

    if(!travellers || travellers <= 0){

        alert(
        "Please enter number of travelers");

        return;
    }

    if(!days || days <= 0){

        alert(
        "Please enter number of days");

        return;
    }

    if(!startDate){

        alert(
        "Please select trip start date");

        return;
    }

    if(!hotel){

        alert(
        "Please select hotel type");

        return;
    }

    if(!transport || isNaN(transport)){

        alert(
        "Please select travel type");

        return;
    }

    let attractionCost = 0;
    let attractionCount = 0;

    document
    .querySelectorAll(
    ".selectable-card.selected")

    .forEach(card => {

        attractionCost +=
        parseInt(
        card.dataset.cost);

        attractionCount++;

    });

    if(attractionCount === 0){

        alert(
        "Please select at least one attraction");

        return;
    }

    const hotelCost =
    hotel * days;

    const foodCost =
    500 * travellers * days;

    const transportCost =
    transport * travellers;

    const total =
    hotelCost +
    foodCost +
    transportCost +
    attractionCost;

    document.getElementById(
    "result").innerHTML = `

    <div class="result-card">

        <h2>
        Trip Summary
        </h2>

        <p>
        Travelers : ${travellers}
        </p>

        <p>
        Days : ${days}
        </p>

        <p>
        Start Date : ${startDate}
        </p>

        <p>
        End Date : ${endDate}
        </p>

        <hr>

        <h3>
        Current Location
        </h3>

        <p>
        State : ${currentState}
        </p>

        <p>
        District : ${currentDistrict}
        </p>

        <p>
        Town : ${currentTown}
        </p>

        <p>
        Pincode : ${currentPincode}
        </p>

        <hr>

        <h3>
        Travel Route
        </h3>

        <p>
        ${currentTown}
        →
        ${selectedDestination.name}
        </p>

        <hr>

        <p>
        Hotel : ₹${hotelCost}
        </p>

        <p>
        Food : ₹${foodCost}
        </p>

        <p>
        Transport : ₹${transportCost}
        </p>

        <p>
        Attractions : ₹${attractionCost}
        </p>

        <h3>
        Total Estimated Cost : ₹${total}
        </h3>

    </div>

    `;

     const trip = {

destination:
selectedDestination.name,

totalCost:
total,

startDate:
startDate,

endDate:
endDate,

travellers:
travellers,

currentTown:
currentTown,

hotelCost:
hotelCost,

foodCost:
foodCost,

transportCost:
transportCost,

attractionCost:
attractionCost,

transportType:
selectedTransportType
};

const history =

JSON.parse(
localStorage.getItem(
"tripHistory"
)
) || [];

history.push(trip);

localStorage.setItem(
"tripHistory",
JSON.stringify(history)
);
showActionButtons();

}

function showActionButtons(){

document.getElementById(
"actionButtons"
).innerHTML = `

<div style="
margin-top:20px;
display:flex;
justify-content:center;
">

<button
onclick="doPayment()"
class="calculate-btn">

Do Payment

</button>

</div>

`;

}

function doPayment(){

const history = JSON.parse(
localStorage.getItem(
"tripHistory"
));

const latestTrip =
history[history.length - 1];

localStorage.setItem(
"paymentTrip",
JSON.stringify(latestTrip)
);

window.location.href =
"payment.html";

}

function viewTicket(){

const history = JSON.parse(
localStorage.getItem(
"tripHistory"
)
);

const latestTrip =
history[history.length - 1];

localStorage.setItem(
"currentTicket",
JSON.stringify(latestTrip)
);

window.location.href =
"ticket.html";

}

function toggleFavorite(){

    if(!selectedDestination)
    return;

    let favorites =

    JSON.parse(
    localStorage.getItem(
    "favorites"
    )
    ) || [];

    const exists =

    favorites.find(
    item =>
    item.id ===
    selectedDestination.id
    );

    if(exists){

        alert(
        "Already in Favorites ❤️"
        );

        return;
    }

    favorites.push({

        id:
        selectedDestination.id,

        name:
        selectedDestination.name,

        state:
        selectedDestination.state,

        image:
        selectedDestination.image,

        price:
        selectedDestination.price

    });

    localStorage.setItem(

    "favorites",

    JSON.stringify(
    favorites
    )

    );

    alert(
    "Added to Favorites ❤️"
    );

}