const trips =

JSON.parse(
localStorage.getItem(
"tripHistory"
)
) || [];

const container =

document.getElementById(
"historyContainer"
);

if(trips.length === 0){

    container.innerHTML =

    `
    <p>
    No trips yet
    </p>
    `;

}else{

    trips
    .slice()
    .reverse()
    .forEach(

    (trip,index) => {

        container.innerHTML += `

        <div class="trip-card">

            <button
            class="delete-btn"
            onclick="deleteTrip(${trips.length - 1 - index})">

                ✖

            </button>

            <h3>

                ${trip.currentTown}
                →

                ${trip.destination}

            </h3>

            <p>

                Travelers :
                ${trip.travellers}

            </p>

            <p>

                Start :
                ${trip.startDate}

            </p>

            <p>

                End :
                ${trip.endDate}

            </p>

            <h4>

                ₹${trip.totalCost}

            </h4>

        </div>

        `;

    });

}

function deleteTrip(index){

    let history =

    JSON.parse(
    localStorage.getItem(
    "tripHistory"
    )
    ) || [];

    const confirmDelete =

    confirm(
    "Delete this trip?"
    );

    if(!confirmDelete){

        return;

    }

    history.splice(
    index,
    1
    );

    localStorage.setItem(

    "tripHistory",

    JSON.stringify(
    history
    )

    );

    location.reload();

}