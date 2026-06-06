// ======================
// FAVORITE DESTINATIONS
// ======================

const favoritesContainer =
document.getElementById(
"favoritesContainer"
);

const favorites =
JSON.parse(
localStorage.getItem(
"favorites"
)
) || [];

if(favoritesContainer){

    if(favorites.length === 0){

        favoritesContainer.innerHTML = `

        <div class="empty-card">

            <h3>
            No Favorite Destinations ❤️
            </h3>

            <p>
            Save destinations from the
            destination page to see them here.
            </p>

        </div>

        `;

    }else{

        favorites.forEach(
        destination => {
favoritesContainer.innerHTML += `

<div
class="favorite-card"
onclick="
window.location.href=
'destination.html?id=${destination.id}'
">

    <img
    src="${destination.image}"
    alt="${destination.name}">

    <div class="favorite-content">

        <h3>
        ${destination.name}
        </h3>

        <p>
        ${destination.state}
        </p>

    </div>

</div>

`;

        });

    }

}



// ======================
// UPCOMING TRIPS
// ======================

const tripsContainer =
document.getElementById(
"upcomingTripsContainer"
);

const trips =
JSON.parse(
localStorage.getItem(
"tripHistory"
)
) || [];

if(tripsContainer){

    if(trips.length === 0){

        tripsContainer.innerHTML = `

        <div class="empty-card">

            <h3>
            No Upcoming Trips 
            </h3>

            <p>
            Plan your next adventure
            and it will appear here.
            </p>

        </div>

        `;

    }else{

        trips.sort((a,b)=>

            new Date(a.startDate)
            -
            new Date(b.startDate)

        );

        trips.forEach(
        trip => {

            let daysLeft = 0;

            if(trip.startDate){

                const today =
                new Date();

                const start =
                new Date(
                trip.startDate
                );

                daysLeft =

                Math.ceil(

                (start - today)

                /

                (1000*60*60*24)

                );

            }

            tripsContainer.innerHTML += `

            <div class="trip-card">

                <h3>
                ${trip.destination}
                </h3>

                <p>

                    📅
                    ${trip.startDate}

                </p>

                <p>

                    👥
                    ${trip.travellers}
                    Travelers

                </p>

                <p>

                    💰
                    ₹${trip.totalCost}

                </p>

                <div
                class="days-left">

                    ✈️ Starts in
                    ${daysLeft}
                    Days

                </div>

                <button
                class="view-btn">

                    View Trip

                </button>

            </div>

            `;

        });

    }

}