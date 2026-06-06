const bookings =

JSON.parse(
localStorage.getItem(
"tripHistory"
)
) || [];

const container =

document.getElementById(
"bookingsContainer"
);

if(bookings.length === 0){

    container.innerHTML = `

    <div class="empty-box">

        <h2>
        No Bookings Yet 🎫
        </h2>

        <p>
        Your booked trips will appear here.
        </p>

    </div>

    `;

}else{

    bookings.reverse().forEach(
    trip => {

        container.innerHTML += `

        <div class="booking-card">

            <h2>
            ${trip.destination}
            </h2>

            <p>

                👥 Travelers :
                ${trip.travellers}

            </p>

            <p>

                📅 Start :
                ${trip.startDate}

            </p>

            <p>

                📅 End :
                ${trip.endDate}

            </p>

            <div class="amount">

                ₹${trip.totalCost}

            </div>

        </div>

        `;

    });

}