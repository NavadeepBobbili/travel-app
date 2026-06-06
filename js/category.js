const params =
new URLSearchParams(
window.location.search);

const file =
params.get("file");

const title =
params.get("title");

document.getElementById(
"pageTitle").textContent =
title;

fetch(file)

.then(response =>
response.json())

.then(destinations => {

    const container =
    document.getElementById(
    "destinationCards");

    destinations.forEach(
    destination => {

        container.innerHTML += `

        <div class="card"
        onclick="
        openDestination(
        '${destination.id}'
        )">

            <img
            src="${destination.image}">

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

        `;

    });

});

function openDestination(id){

    window.location.href =
    "destination.html?id=" + id;

}