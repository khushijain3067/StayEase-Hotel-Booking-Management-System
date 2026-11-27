# StayEase — Hotel Booking Management System

StayEase is a front-end hotel booking management system created as a second-year B.Tech CSE college project. It uses HTML5, CSS3 and vanilla JavaScript. Demo user accounts and reservations are saved in the browser's LocalStorage.

## Features

- Responsive home page with hotel search by hotel name, city or area.
- Hotel cards with hotel images, ratings and starting room prices.
- Sort hotels by price from low to high or high to low.
- Individual hotel detail pages with room choices and amenities.
- Signup and login with basic form validation.
- Booking form with guest details, date validation and room capacity checks.
- Automatic night count, subtotal, 12% demo tax and total calculation.
- Demo payment method selection (no real payment is processed).
- Booking confirmation with a unique booking ID.
- My Bookings page with reservation status and cancellation.
- Data persistence through browser LocalStorage.

## Technology stack

- HTML5 — semantic page structure.
- CSS3 — layout, responsive design, cards and interactions.
- Vanilla JavaScript — validation, search, sorting and booking workflow.
- LocalStorage — demo users, active session and reservations.
- SessionStorage — temporary search preferences between pages.

## Project structure

```text
Hotel-Booking-Management-System/
├── index.html
├── login.html
├── signup.html
├── hotel.html
├── booking.html
├── my-bookings.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── app.js
│   ├── auth.js
│   ├── hotel.js
│   ├── booking.js
│   └── bookings.js
├── assets/
│   └── images/
└── README.md
```

## Setup instructions

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Run `index.html` using the VS Code Live Server extension, or open the file directly in a modern browser.
4. Create an account from the Sign up page.
5. Choose a hotel, select a room and complete the booking form.
6. Open **My bookings** to see or cancel the demo reservation.

No package installation or build command is required.

## Team contributions

| Student | Module | Main responsibilities |
|---|---|---|
| Student 1 | User Authentication | Signup, login, input validation and LocalStorage user records (`login.html`, `signup.html`, `js/auth.js`) |
| Student 2 | Hotel and Room Management | Hotel data, hotel details, room information, search and sorting (`js/data.js`, `hotel.html`, `js/hotel.js`) |
| Student 3 | Room Booking and Payment | Booking form, date and capacity validation, price calculation, demo payment selection and confirmation (`booking.html`, `js/booking.js`) |
| Student 4 | UI/UX, Dashboard and Integration | Shared styling, home page, responsive navigation, booking history and integration (`index.html`, `my-bookings.html`, `css/style.css`, `js/app.js`, `js/bookings.js`) |

## Important demo limitations

- This project is a browser-only academic demonstration. It does not connect to a hotel inventory system or a server.
- LocalStorage is specific to the browser and device being used. Clearing browser data removes saved demo accounts and bookings.
- Passwords are stored in plain text for demonstration only. A real application must use secure server-side authentication and password hashing.
- The payment selection is illustrative. No card details are collected and no real payment is made.
- Hotel listings, prices, ratings and images are sample data. External hotel images and Google Fonts require an internet connection.

## Suggested viva explanation

The website is divided into separate HTML pages. A shared CSS file controls the design. `data.js` stores the sample hotel information and reusable storage helpers. Each page loads only the JavaScript file needed for its functionality. LocalStorage keeps registered users and booking records after the browser is refreshed. The booking module calculates the room subtotal using the selected room price and number of nights, then adds 12% demo tax to show the final amount.
