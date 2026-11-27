document.addEventListener("DOMContentLoaded", () => {
    const detailsContainer = document.getElementById("hotelDetails");
    const hotelId = new URLSearchParams(window.location.search).get("id");
    const hotel = getHotelById(hotelId);

    if (!hotel) {
        detailsContainer.innerHTML = `<div class="empty-panel"><h2>Stay not found</h2><p class="muted">This hotel may no longer be available in the demo.</p><a class="button" href="index.html">Browse stays</a></div>`;
        return;
    }

    detailsContainer.innerHTML = `
        <a class="back-link" href="index.html">← Back to stays</a>
        <div class="hotel-detail-heading">
            <div><p class="eyebrow">${hotel.city}, India</p><h1>${hotel.name}</h1><p class="muted">⌖ ${hotel.area}</p></div>
            <div class="detail-rating"><strong>★ ${hotel.rating}</strong><span>${hotel.reviews} guest reviews</span></div>
        </div>
        <div class="detail-gallery"><img src="${hotel.image}" alt="${hotel.name}"><div class="gallery-caption">A closer look at your next stay</div></div>
        <div class="detail-columns">
            <section class="detail-main">
                <h2>A little about this stay</h2><p class="detail-description">${hotel.description}</p>
                <h2>Room options</h2>
                <div class="room-options">${hotel.rooms.map((room) => `
                    <article class="room-card"><div><h3>${room.name}</h3><p>${room.description}</p><small>Up to ${room.capacity} guests</small></div>
                    <div class="room-price"><strong>${formatCurrency(room.price)}</strong><span>per night</span>
                    <a class="button button-small" href="booking.html?hotel=${hotel.id}&room=${room.id}">Choose room</a></div></article>`).join("")}</div>
                <h2>What this place offers</h2>
                <div class="amenity-list">${hotel.amenities.map((amenity) => `<span>✓ ${amenity}</span>`).join("")}</div>
            </section>
            <aside class="detail-aside"><p class="eyebrow">Rooms from</p><h2>${formatCurrency(hotel.price)} <small>/ night</small></h2><p class="muted">Select a room to see your complete booking total, including taxes.</p><a class="button button-full" href="booking.html?hotel=${hotel.id}&room=${hotel.rooms[0].id}">Book this stay</a><p class="secure-note">No real payment is collected in this demo.</p></aside>
        </div>`;
});