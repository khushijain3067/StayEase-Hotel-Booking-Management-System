document.addEventListener("DOMContentLoaded", () => {
    const hotelGrid = document.getElementById("hotelGrid");
    const searchForm = document.getElementById("hotelSearchForm");
    const sortSelect = document.getElementById("sortHotels");
    const noHotelsMessage = document.getElementById("noHotels");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    let visibleHotels = [...hotels];

    // Set sensible default dates in the search panel.
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(today.getDate() + 2);
    document.getElementById("searchCheckin").min = toDateInputValue(today);
    document.getElementById("searchCheckin").value = toDateInputValue(tomorrow);
    document.getElementById("searchCheckout").min = toDateInputValue(dayAfter);
    document.getElementById("searchCheckout").value = toDateInputValue(dayAfter);

    function toDateInputValue(date) {
        const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
        return localDate.toISOString().split("T")[0];
    }

    function renderHotels(list) {
        hotelGrid.innerHTML = "";
        noHotelsMessage.classList.toggle("hidden", list.length !== 0);

        list.forEach((hotel) => {
            const card = document.createElement("article");
            card.className = "hotel-card";
            card.innerHTML = `
                <a class="hotel-image-link" href="hotel.html?id=${hotel.id}">
                    <img src="${hotel.image}" alt="${hotel.name}" loading="lazy">
                    <span class="image-tag">Guest favourite</span>
                </a>
                <div class="hotel-card-content">
                    <div class="card-title-row"><h3>${hotel.name}</h3><span class="rating">★ ${hotel.rating}</span></div>
                    <p class="hotel-location">⌖ ${hotel.area}</p>
                    <div class="card-bottom"><p><strong>${formatCurrency(hotel.price)}</strong><span> / night</span></p><a href="hotel.html?id=${hotel.id}" class="text-link">View stay →</a></div>
                </div>`;
            hotelGrid.appendChild(card);
        });
    }

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const term = document.getElementById("searchLocation").value.trim().toLowerCase();
        const checkin = document.getElementById("searchCheckin").value;
        const checkout = document.getElementById("searchCheckout").value;

        if (checkin && checkout && checkout <= checkin) {
            alert("Check-out date must be after check-in date.");
            return;
        }

        sessionStorage.setItem("staySearch", JSON.stringify({
            checkin,
            checkout,
            guests: document.getElementById("searchGuests").value
        }));
        visibleHotels = hotels.filter((hotel) =>
            `${hotel.name} ${hotel.city} ${hotel.area}`.toLowerCase().includes(term)
        );
        applySort();
        document.getElementById("popular").scrollIntoView({ behavior: "smooth" });
    });

    function applySort() {
        const sortedHotels = [...visibleHotels];
        if (sortSelect.value === "low-high") sortedHotels.sort((a, b) => a.price - b.price);
        if (sortSelect.value === "high-low") sortedHotels.sort((a, b) => b.price - a.price);
        renderHotels(sortedHotels);
    }

    sortSelect.addEventListener("change", applySort);
    if (menuToggle) menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

    // Update the navigation based on the current login state.
    const currentUser = getStoredData("stayEaseCurrentUser", null);
    const accountLinks = document.getElementById("accountLinks");
    if (currentUser && accountLinks) {
        accountLinks.innerHTML = `<span class="welcome-user">Hi, ${escapeText(currentUser.name.split(" ")[0])}</span><button class="nav-logout" id="logoutButton">Log out</button>`;
        document.getElementById("logoutButton").addEventListener("click", () => {
            localStorage.removeItem("stayEaseCurrentUser");
            window.location.reload();
        });
    }

    renderHotels(visibleHotels);
});

function escapeText(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[character]));
}