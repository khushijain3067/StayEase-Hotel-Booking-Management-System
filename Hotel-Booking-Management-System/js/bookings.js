document.addEventListener("DOMContentLoaded", () => {
    const list = document.getElementById("bookingsList");
    const user = getStoredData("stayEaseCurrentUser", null);
    const accountLinks = document.getElementById("bookingAccountLinks");

    if (!user) {
        list.innerHTML = `<div class="empty-panel"><h2>Your bookings live here</h2><p class="muted">Log in to view reservations made with your account.</p><a class="button" href="login.html">Log in</a><a class="text-link" href="signup.html">Create an account</a></div>`;
        return;
    }

    accountLinks.innerHTML = `<span class="welcome-user">Hi, ${escapeHtml(user.name.split(" ")[0])}</span><button class="nav-logout" id="logoutButton">Log out</button>`;
    document.getElementById("logoutButton").addEventListener("click", () => {
        localStorage.removeItem("stayEaseCurrentUser");
        window.location.reload();
    });

    function renderBookings() {
        const bookings = getStoredData("stayEaseBookings", [])
            .filter((booking) => booking.userEmail === user.email);
        if (bookings.length === 0) {
            list.innerHTML = `<div class="empty-panel"><h2>No bookings yet</h2><p class="muted">When you book a stay, the details will appear here.</p><a class="button" href="index.html">Explore stays</a></div>`;
            return;
        }

        list.innerHTML = bookings.map((booking) => `
            <article class="booking-card">
                <img src="${booking.hotelImage}" alt="${escapeHtml(booking.hotelName)}">
                <div class="booking-card-main">
                    <div class="booking-title-row"><div><p class="eyebrow">${escapeHtml(booking.hotelCity)}</p><h2>${escapeHtml(booking.hotelName)}</h2></div><span class="status-pill ${booking.status === "Cancelled" ? "status-cancelled" : "status-confirmed"}">${booking.status}</span></div>
                    <p class="muted">${escapeHtml(booking.roomName)} · ${booking.guests} guests · ${booking.nights} night(s)</p>
                    <p class="booking-dates">${formatDate(booking.checkin)} – ${formatDate(booking.checkout)}</p>
                    <div class="booking-meta"><span>Booking ID: <strong>${booking.id}</strong></span><strong>${formatCurrency(booking.total)}</strong></div>
                    ${booking.status === "Confirmed" ? `<button class="button button-outline button-small cancel-booking" data-booking-id="${booking.id}">Cancel booking</button>` : `<p class="cancel-note">This reservation has been cancelled.</p>`}
                </div>
            </article>`).join("");

        list.querySelectorAll(".cancel-booking").forEach((button) => {
            button.addEventListener("click", () => {
                const shouldCancel = window.confirm("Are you sure you want to cancel this demo booking?");
                if (!shouldCancel) return;
                const allBookings = getStoredData("stayEaseBookings", []);
                const updatedBookings = allBookings.map((booking) =>
                    booking.id === button.dataset.bookingId && booking.userEmail === user.email
                        ? { ...booking, status: "Cancelled" }
                        : booking
                );
                saveStoredData("stayEaseBookings", updatedBookings);
                renderBookings();
            });
        });
    }

    renderBookings();
});

function formatDate(value) {
    return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[character]));
}