document.addEventListener("DOMContentLoaded", () => {
    const page = document.getElementById("bookingPage");
    const params = new URLSearchParams(window.location.search);
    const hotel = getHotelById(params.get("hotel"));
    const user = getStoredData("stayEaseCurrentUser", null);

    if (!user) {
        page.innerHTML = `<div class="empty-panel"><h2>Log in to continue</h2><p class="muted">Please log in or create an account before making a booking.</p><a class="button" href="login.html">Log in</a><a class="text-link" href="signup.html">Create account</a></div>`;
        return;
    }
    if (!hotel) {
        page.innerHTML = `<div class="empty-panel"><h2>Choose a stay first</h2><a class="button" href="index.html">Browse hotels</a></div>`;
        return;
    }

    const savedSearch = getStoredDataFromSession("staySearch", {});
    const selectedRoom = hotel.rooms.find((room) => room.id === params.get("room")) || hotel.rooms[0];
    const today = new Date();
    const tomorrow = addDays(today, 1);
    const dayAfter = addDays(today, 2);
    const defaultCheckin = savedSearch.checkin || toDateInputValue(tomorrow);
    const defaultCheckout = savedSearch.checkout || toDateInputValue(dayAfter);

    page.innerHTML = `
        <section class="form-panel">
            <h2>Guest details</h2>
            <form id="bookingForm" class="stack-form" novalidate>
                <label>Full name<input id="guestName" type="text" required value="${escapeHtml(user.name)}"></label>
                <label>Email address<input id="guestEmail" type="email" required value="${escapeHtml(user.email)}"></label>
                <label>Phone number<input id="guestPhone" type="tel" required pattern="[0-9]{10}" maxlength="10" placeholder="10-digit mobile number"></label>
                <div class="form-two-column">
                    <label>Check-in<input id="checkinDate" type="date" min="${toDateInputValue(today)}" value="${defaultCheckin}" required></label>
                    <label>Check-out<input id="checkoutDate" type="date" min="${toDateInputValue(dayAfter)}" value="${defaultCheckout}" required></label>
                </div>
                <div class="form-two-column">
                    <label>Guests<select id="guestCount">${[1, 2, 3, 4].map((count) => `<option value="${count}" ${Number(savedSearch.guests) === count ? "selected" : ""}>${count} ${count === 1 ? "guest" : "guests"}</option>`).join("")}</select></label>
                    <label>Room<select id="roomChoice">${hotel.rooms.map((room) => `<option value="${room.id}" ${room.id === selectedRoom.id ? "selected" : ""}>${room.name} — ${formatCurrency(room.price)}/night</option>`).join("")}</select></label>
                </div>
                <fieldset class="payment-options"><legend>Demo payment method</legend>
                    <label class="radio-option"><input type="radio" name="paymentMethod" value="Pay at property" checked> Pay at property</label>
                    <label class="radio-option"><input type="radio" name="paymentMethod" value="Demo card payment"> Demo card payment</label>
                </fieldset>
                <p class="secure-note">This is a college demonstration. No card details or real money are involved.</p>
                <p class="form-message" id="bookingMessage" aria-live="polite"></p>
                <button class="button button-full" type="submit">Confirm booking</button>
            </form>
        </section>
        <aside class="summary-panel">
            <img src="${hotel.image}" alt="${hotel.name}">
            <div class="summary-content"><p class="eyebrow">Your selected stay</p><h2>${hotel.name}</h2><p class="muted">${hotel.area}</p><div class="summary-room" id="summaryRoom">${selectedRoom.name}</div>
                <div class="price-lines"><div><span>Room rate</span><strong id="rateLine">${formatCurrency(selectedRoom.price)} / night</strong></div><div><span>Number of nights</span><strong id="nightCount">1</strong></div><div><span>Room subtotal</span><strong id="subtotalLine">—</strong></div><div><span>Taxes (12%)</span><strong id="taxLine">—</strong></div></div>
                <div class="total-line"><span>Total amount</span><strong id="totalLine">—</strong></div>
            </div>
        </aside>`;

    const checkinInput = document.getElementById("checkinDate");
    const checkoutInput = document.getElementById("checkoutDate");
    const roomInput = document.getElementById("roomChoice");
    const guestInput = document.getElementById("guestCount");

    function updateCheckoutMinimum() {
        const checkinDate = parseDate(checkinInput.value);
        if (checkinDate) {
            const nextDate = addDays(checkinDate, 1);
            checkoutInput.min = toDateInputValue(nextDate);
            if (!checkoutInput.value || checkoutInput.value <= checkinInput.value) {
                checkoutInput.value = toDateInputValue(nextDate);
            }
        }
    }

    function calculateTotal() {
        const room = hotel.rooms.find((item) => item.id === roomInput.value);
        const checkin = parseDate(checkinInput.value);
        const checkout = parseDate(checkoutInput.value);
        const nights = checkin && checkout ? Math.max(1, Math.round((checkout - checkin) / 86400000)) : 1;
        const subtotal = room.price * nights;
        const tax = Math.round(subtotal * 0.12);
        document.getElementById("summaryRoom").textContent = room.name;
        document.getElementById("rateLine").textContent = `${formatCurrency(room.price)} / night`;
        document.getElementById("nightCount").textContent = nights;
        document.getElementById("subtotalLine").textContent = formatCurrency(subtotal);
        document.getElementById("taxLine").textContent = formatCurrency(tax);
        document.getElementById("totalLine").textContent = formatCurrency(subtotal + tax);
        return { room, nights, subtotal, tax, total: subtotal + tax };
    }

    [checkinInput, checkoutInput, roomInput, guestInput].forEach((field) => {
        field.addEventListener("change", () => {
            if (field === checkinInput) updateCheckoutMinimum();
            calculateTotal();
        });
    });
    updateCheckoutMinimum();
    calculateTotal();

    document.getElementById("bookingForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const message = document.getElementById("bookingMessage");
        const name = document.getElementById("guestName").value.trim();
        const email = document.getElementById("guestEmail").value.trim();
        const phone = document.getElementById("guestPhone").value.trim();
        const checkin = checkinInput.value;
        const checkout = checkoutInput.value;
        const guests = Number(guestInput.value);
        const totals = calculateTotal();

        if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{10}$/.test(phone)) {
            showBookingMessage(message, "Enter a valid name, email and 10-digit phone number.", true);
            return;
        }
        if (!checkin || !checkout || checkout <= checkin || checkin < toDateInputValue(new Date())) {
            showBookingMessage(message, "Please choose valid check-in and check-out dates.", true);
            return;
        }
        if (guests > totals.room.capacity) {
            showBookingMessage(message, `This room can accommodate up to ${totals.room.capacity} guests.`, true);
            return;
        }

        const bookings = getStoredData("stayEaseBookings", []);
        const booking = {
            id: `SE${Date.now().toString().slice(-8)}`,
            userEmail: user.email,
            guestName: name,
            guestEmail: email,
            guestPhone: phone,
            hotelId: hotel.id,
            hotelName: hotel.name,
            hotelCity: hotel.city,
            hotelImage: hotel.image,
            roomName: totals.room.name,
            checkin,
            checkout,
            nights: totals.nights,
            guests,
            subtotal: totals.subtotal,
            tax: totals.tax,
            total: totals.total,
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
            status: "Confirmed",
            createdAt: new Date().toISOString()
        };
        bookings.unshift(booking);
        saveStoredData("stayEaseBookings", bookings);
        page.innerHTML = `<section class="confirmation-panel"><div class="confirmation-icon">✓</div><p class="eyebrow">You're all set</p><h1>Booking confirmed!</h1><p class="muted">Your demo reservation at ${hotel.name} has been saved.</p><div class="confirmation-number">Booking ID <strong>${booking.id}</strong></div><p><strong>${booking.roomName}</strong><br>${formatDate(checkin)} – ${formatDate(checkout)} · ${guests} guests</p><h2>${formatCurrency(booking.total)}</h2><a class="button" href="my-bookings.html">View my bookings</a> <a class="text-link" href="index.html">Back to home</a></section>`;
    });
});

function getStoredDataFromSession(key, fallback) {
    try { return JSON.parse(sessionStorage.getItem(key)) || fallback; }
    catch (error) { return fallback; }
}
function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}
function parseDate(value) {
    if (!value) return null;
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
}
function toDateInputValue(date) {
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return localDate.toISOString().split("T")[0];
}
function formatDate(value) {
    return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[character]));
}
function showBookingMessage(element, message, isError) {
    element.textContent = message;
    element.className = isError ? "form-message error-message" : "form-message success-message";
}