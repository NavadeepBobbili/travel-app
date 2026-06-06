const trip = JSON.parse(
localStorage.getItem(
"paymentTrip"
));

document.getElementById(
"destination"
).textContent =
trip.destination;

document.getElementById(
"travellers"
).textContent =
trip.travellers;

document.getElementById(
"travelType"
).textContent =
trip.transportType;

document.getElementById(
"startDate"
).textContent =
trip.startDate;

document.getElementById(
"amount"
).textContent =
trip.totalCost;

const bookingId =
"YTRIP-" +
Math.floor(
100000 +
Math.random()*900000
);

function paymentSuccess(){

localStorage.setItem(
"paymentStatus",
"paid"
);

document.getElementById(
"bookingId"
).textContent =
bookingId;

document.getElementById(
"successModal"
).style.display =
"block";

}

function goToTicket(){

const trip = JSON.parse(
localStorage.getItem(
"paymentTrip"
));

localStorage.setItem(
"currentTicket",
JSON.stringify(trip)
);

window.location.href =
"ticket.html";

}