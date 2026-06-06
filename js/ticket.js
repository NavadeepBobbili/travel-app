if(
localStorage.getItem(
"paymentStatus"
) !== "paid"
){

alert(
"Please complete payment first."
);

window.location.href =
"payment.html";

}
const ticketData =
JSON.parse(
localStorage.getItem(
"currentTicket"
));

if(!ticketData){

    document.body.innerHTML = `
    <h1
    style="
    text-align:center;
    margin-top:100px;">
    No Ticket Found
    </h1>
    `;

}

const destination =
ticketData.destination;

const fromTown =
ticketData.currentTown;

const travellers =
ticketData.travellers;

const startDate =
ticketData.startDate;

const endDate =
ticketData.endDate;

const totalAmount =
ticketData.totalCost;

const transportType =
ticketData.transportType;

const singlePrice =
Math.round(
ticketData.transportCost /
travellers
);

document.getElementById(
"destination"
).textContent =
destination;

document.getElementById(
"fromTown"
).textContent =
fromTown;

document.getElementById(
"travellers"
).textContent =
travellers;

document.getElementById(
"budgetType"
).textContent =
transportType;

document.getElementById(
"startDate"
).textContent =
startDate;

document.getElementById(
"endDate"
).textContent =
endDate;

document.getElementById(
"singlePrice"
).textContent =
singlePrice;

document.getElementById(
"totalAmount"
).textContent =
ticketData.transportCost;

const ticketsContainer =
document.getElementById(
"ticketsContainer"
);

for(
let i = 1;
i <= travellers;
i++
){

let ticketClass = "";
let vehicleNo = "";
let coach = "";
let seat = "";
let icon = "";

if(
transportType ===
"Low Budget"
){

ticketClass =
"low-ticket";

vehicleNo =
"17201";

coach =
"GEN";

seat =
"G" +
(10 + i);

icon =
"🚆";

}

else if(
transportType ===
"Medium Budget"
){

ticketClass =
"medium-ticket";

vehicleNo =
"12780";

coach =
"B2";

seat =
(20 + i);

icon =
"🚄";

}

else{

ticketClass =
"high-ticket";

vehicleNo =
"AI-642";

coach =
"Gate 14";

seat =
"12" +
String.fromCharCode(
64 + i
);

icon =
"✈️";

}

const pnr =
Math.floor(
1000000000 +
Math.random() *
9000000000
);

ticketsContainer.innerHTML += `

<div class="
ticket-card
${ticketClass}
">

<div class="
ticket-header">

<h3>

${icon}

Passenger ${i}

</h3>

<span>

${transportType}

</span>

</div>

<div class="
ticket-body">

<div class="
passenger-title">

Passenger ${i}

</div>

<div class="
route">

${fromTown}

➡

${destination}

</div>

<br>

<div class="
ticket-grid">

<div class="
ticket-info">

<h4>

Vehicle No

</h4>

<p>

${vehicleNo}

</p>

</div>

<div class="
ticket-info">

<h4>

Coach / Gate

</h4>

<p>

${coach}

</p>

</div>

<div class="
ticket-info">

<h4>

Seat

</h4>

<p>

${seat}

</p>

</div>

<div class="
ticket-info">

<h4>

Travel Date

</h4>

<p>

${startDate}

</p>

</div>

<div class="
ticket-info">

<h4>

From

</h4>

<p>

${fromTown}

</p>

</div>

<div class="
ticket-info">

<h4>

Destination

</h4>

<p>

${destination}

</p>

</div>

</div>

</div>

<div class="
ticket-footer">

<div>

Passenger :
${i}

</div>

<div>

Fare :
₹${singlePrice}

</div>

<div class="
pnr">

PNR :
${pnr}

</div>

</div>

</div>

`;

}