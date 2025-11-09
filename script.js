// ==================== DATABASES ====================

const flightDatabase = [
    { id: 1, airline: "Air India", code: "AI", flightNumber: "AI-504", from: "BLR", fromName: "Bangalore", to: "DEL", toName: "Delhi", departure: "06:00", arrival: "08:45", duration: "2h 45m", stops: 0, price: 4500 },
    { id: 2, airline: "IndiGo", code: "6E", flightNumber: "6E-2031", from: "BLR", fromName: "Bangalore", to: "DEL", toName: "Delhi", departure: "09:30", arrival: "12:20", duration: "2h 50m", stops: 0, price: 3800 },
    { id: 3, airline: "SpiceJet", code: "SG", flightNumber: "SG-8124", from: "BLR", fromName: "Bangalore", to: "BOM", toName: "Mumbai", departure: "07:15", arrival: "09:00", duration: "1h 45m", stops: 0, price: 3200 },
    { id: 4, airline: "Vistara", code: "UK", flightNumber: "UK-864", from: "BLR", fromName: "Bangalore", to: "BOM", toName: "Mumbai", departure: "14:30", arrival: "16:25", duration: "1h 55m", stops: 0, price: 4100 },
    { id: 5, airline: "Air India", code: "AI", flightNumber: "AI-672", from: "DEL", fromName: "Delhi", to: "GOI", toName: "Goa", departure: "10:45", arrival: "13:30", duration: "2h 45m", stops: 0, price: 5200 },
    { id: 6, airline: "IndiGo", code: "6E", flightNumber: "6E-6237", from: "BOM", fromName: "Mumbai", to: "MAA", toName: "Chennai", departure: "16:00", arrival: "18:10", duration: "2h 10m", stops: 0, price: 3600 },
    { id: 7, airline: "SpiceJet", code: "SG", flightNumber: "SG-525", from: "HYD", fromName: "Hyderabad", to: "CCU", toName: "Kolkata", departure: "11:20", arrival: "13:45", duration: "2h 25m", stops: 0, price: 4800 },
    { id: 8, airline: "Vistara", code: "UK", flightNumber: "UK-992", from: "GOI", fromName: "Goa", to: "BLR", toName: "Bangalore", departure: "08:00", arrival: "09:45", duration: "1h 45m", stops: 0, price: 2900 },
];

const busDatabase = [
    { id: 1, operator: "VRL Travels", busNumber: "VRL-101", from: "Bangalore", to: "Goa", departure: "22:00", arrival: "10:00", duration: "12h", type: "Sleeper", price: 800, seats: 40 },
    { id: 2, operator: "RedBus Express", busNumber: "RBE-204", from: "Bangalore", to: "Chennai", departure: "23:00", arrival: "06:30", duration: "7h 30m", type: "Semi-Sleeper", price: 600, seats: 35 },
    { id: 3, operator: "SRS Travels", busNumber: "SRS-305", from: "Bangalore", to: "Hyderabad", departure: "21:30", arrival: "06:00", duration: "8h 30m", type: "Sleeper", price: 750, seats: 40 },
    { id: 4, operator: "KPN Travels", busNumber: "KPN-102", from: "Mumbai", to: "Pune", departure: "08:00", arrival: "11:30", duration: "3h 30m", type: "AC Seater", price: 400, seats: 45 },
    { id: 5, operator: "Orange Travels", busNumber: "ORT-501", from: "Chennai", to: "Bangalore", departure: "22:30", arrival: "06:00", duration: "7h 30m", type: "Sleeper", price: 650, seats: 40 },
];

const trainDatabase = [
    { id: 1, trainName: "Shatabdi Express", trainNumber: "12027", from: "Bangalore", to: "Chennai", departure: "06:00", arrival: "11:00", duration: "5h", class: "AC Chair Car", price: 600, quota: "General" },
    { id: 2, trainName: "Rajdhani Express", trainNumber: "12430", from: "Delhi", to: "Mumbai", departure: "16:55", arrival: "08:35", duration: "15h 40m", class: "2AC", price: 2500, quota: "General" },
    { id: 3, trainName: "Duronto Express", trainNumber: "12213", from: "Bangalore", to: "Delhi", departure: "19:00", arrival: "05:30", duration: "34h 30m", class: "3AC", price: 1800, quota: "Tatkal" },
    { id: 4, trainName: "Garib Rath", trainNumber: "12909", from: "Mumbai", to: "Bangalore", departure: "13:00", arrival: "04:30", duration: "15h 30m", class: "3AC", price: 900, quota: "General" },
    { id: 5, trainName: "Howrah Mail", trainNumber: "12841", from: "Chennai", to: "Kolkata", departure: "23:55", arrival: "06:30", duration: "30h 35m", class: "Sleeper", price: 800, quota: "Ladies" },
];

const hotelDatabase = [
    { id: 1, name: "Taj Hotel", city: "Bangalore", rating: 5, type: "Luxury", price: 8000, amenities: "Pool, Spa, WiFi, Restaurant" },
    { id: 2, name: "Lemon Tree", city: "Bangalore", rating: 4, type: "Business", price: 4500, amenities: "WiFi, Gym, Restaurant" },
    { id: 3, name: "The Oberoi", city: "Delhi", rating: 5, type: "Luxury", price: 12000, amenities: "Pool, Spa, WiFi, Bar" },
    { id: 4, name: "Sunstone Hotel", city: "Mumbai", rating: 3, type: "Budget", price: 2500, amenities: "WiFi, Restaurant" },
    { id: 5, name: "Beach Resort", city: "Goa", rating: 4, type: "Resort", price: 6000, amenities: "Beach, Pool, WiFi" },
    { id: 6, name: "Heritage Inn", city: "Jaipur", rating: 4, type: "Heritage", price: 5500, amenities: "WiFi, Traditional Decor" },
    { id: 7, name: "Mountain View", city: "Manali", rating: 3, type: "Budget", price: 3000, amenities: "Mountain View, WiFi" },
];

let selectedItem = null;

// ==================== PAGE LOAD ====================

document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    
    // Set minimum dates
    ['departureDate', 'bus-date', 'train-date', 'hotel-checkin', 'hotel-checkout'].forEach(id => {
        const elem = document.getElementById(id);
        if (elem) elem.min = today;
    });
    
    // FLIGHT EVENTS
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', searchFlights);
        const bookingForm = document.getElementById('bookingForm');
        if (bookingForm) bookingForm.addEventListener('submit', confirmFlightBooking);
        const closeBtn = document.querySelector('.close-btn');
        if (closeBtn) closeBtn.addEventListener('click', () => document.getElementById('bookingModal').classList.add('hidden'));
    }
    
    // BUS EVENTS
    const searchBusBtn = document.getElementById('searchBusBtn');
    if (searchBusBtn) {
        searchBusBtn.addEventListener('click', searchBuses);
        const busBookingForm = document.getElementById('busBookingForm');
        if (busBookingForm) busBookingForm.addEventListener('submit', confirmBusBooking);
        const closeBusBtn = document.querySelector('.close-bus-btn');
        if (closeBusBtn) closeBusBtn.addEventListener('click', () => document.getElementById('busBookingModal').classList.add('hidden'));
    }
    
    // TRAIN EVENTS
    const searchTrainBtn = document.getElementById('searchTrainBtn');
    if (searchTrainBtn) {
        searchTrainBtn.addEventListener('click', searchTrains);
        const trainBookingForm = document.getElementById('trainBookingForm');
        if (trainBookingForm) trainBookingForm.addEventListener('submit', confirmTrainBooking);
        const closeTrainBtn = document.querySelector('.close-train-btn');
        if (closeTrainBtn) closeTrainBtn.addEventListener('click', () => document.getElementById('trainBookingModal').classList.add('hidden'));
    }
    
    // HOTEL EVENTS
    const searchHotelBtn = document.getElementById('searchHotelBtn');
    if (searchHotelBtn) {
        searchHotelBtn.addEventListener('click', searchHotels);
        const hotelBookingForm = document.getElementById('hotelBookingForm');
        if (hotelBookingForm) hotelBookingForm.addEventListener('submit', confirmHotelBooking);
        const closeHotelBtn = document.querySelector('.close-hotel-btn');
        if (closeHotelBtn) closeHotelBtn.addEventListener('click', () => document.getElementById('hotelBookingModal').classList.add('hidden'));
    }
});

// ==================== FLIGHTS ====================

function searchFlights() {
    const origin = document.getElementById('origin').value;
    const destination = document.getElementById('destination').value;
    const date = document.getElementById('departureDate').value;
    const passengers = document.getElementById('passengers').value;
    
    if (!origin || !destination || !date) {
        showError('error-message', 'Please fill all fields!');
        return;
    }
    
    if (origin === destination) {
        showError('error-message', 'Origin and destination cannot be same!');
        return;
    }
    
    const results = flightDatabase.filter(f => f.from === origin && f.to === destination);
    displayFlights(results, passengers);
}

function displayFlights(flights, passengers) {
    const container = document.getElementById('flights-container');
    const section = document.getElementById('flight-results');
    container.innerHTML = '';
    
    if (flights.length === 0) {
        container.innerHTML = '<p style="text-align:center;grid-column:1/-1;">No flights found</p>';
    } else {
        flights.forEach(flight => {
            const totalPrice = flight.price * passengers;
            const card = document.createElement('div');
            card.className = 'flight-card';
            card.innerHTML = `
                <div class="flight-header">
                    <div class="airline-info">
                        <div class="airline-logo">${flight.code}</div>
                        <div>
                            <div class="airline-name">${flight.airline}</div>
                            <div class="flight-number">${flight.flightNumber}</div>
                        </div>
                    </div>
                    <div class="price">₹${totalPrice.toLocaleString()}</div>
                </div>
                <div class="flight-route">
                    <div class="airport-info">
                        <div class="airport-code">${flight.from}</div>
                        <div class="airport-name">${flight.fromName}</div>
                        <div class="time">${flight.departure}</div>
                    </div>
                    <div class="flight-path">
                        <div class="duration">${flight.duration}</div>
                        <div class="path-line"><span class="plane-icon">✈️</span></div>
                        <div class="stops">${flight.stops === 0 ? 'Non-stop' : flight.stops + ' stops'}</div>
                    </div>
                    <div class="airport-info">
                        <div class="airport-code">${flight.to}</div>
                        <div class="airport-name">${flight.toName}</div>
                        <div class="time">${flight.arrival}</div>
                    </div>
                </div>
                <button class="btn-select" onclick="selectFlight(${flight.id}, ${passengers})">Select Flight →</button>
            `;
            container.appendChild(card);
        });
    }
    
    section.classList.remove('hidden');
    section.scrollIntoView({ behavior: 'smooth' });
}

function selectFlight(flightId, passengers) {
    selectedItem = flightDatabase.find(f => f.id === flightId);
    const totalPrice = selectedItem.price * passengers;
    const date = document.getElementById('departureDate').value;
    
    document.getElementById('booking-summary').innerHTML = `
        <h4>Flight Details</h4>
        <div class="summary-item">
            <span class="summary-label">Flight:</span>
            <span class="summary-value">${selectedItem.airline} ${selectedItem.flightNumber}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Route:</span>
            <span class="summary-value">${selectedItem.fromName} → ${selectedItem.toName}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Date:</span>
            <span class="summary-value">${new Date(date).toLocaleDateString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Time:</span>
            <span class="summary-value">${selectedItem.departure} - ${selectedItem.arrival}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Passengers:</span>
            <span class="summary-value">${passengers}</span>
        </div>
        <div class="summary-item" style="border:none;">
            <span class="summary-label">Total:</span>
            <span class="total-price">₹${totalPrice.toLocaleString()}</span>
        </div>
    `;
    
    document.getElementById('bookingForm').dataset.passengers = passengers;
    document.getElementById('bookingForm').dataset.totalPrice = totalPrice;
    document.getElementById('bookingModal').classList.remove('hidden');
}

function confirmFlightBooking(e) {
    e.preventDefault();
    const passengers = e.target.dataset.passengers;
    const totalPrice = e.target.dataset.totalPrice;
    const bookingRef = 'FL' + Math.random().toString(36).substr(2, 8).toUpperCase();
    
    document.getElementById('confirmation-details').innerHTML = `
        <h4>Booking Reference: ${bookingRef}</h4>
        <div class="summary-item">
            <span class="summary-label">Flight:</span>
            <span class="summary-value">${selectedItem.airline} ${selectedItem.flightNumber}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Route:</span>
            <span class="summary-value">${selectedItem.fromName} → ${selectedItem.toName}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Passengers:</span>
            <span class="summary-value">${passengers}</span>
        </div>
        <div class="summary-item" style="border:none;">
            <span class="summary-label">Total Paid:</span>
            <span class="total-price">₹${parseInt(totalPrice).toLocaleString()}</span>
        </div>
        <p style="text-align:center;margin-top:20px;color:#666;">✅ Confirmation email sent</p>
    `;
    
    document.getElementById('bookingModal').classList.add('hidden');
    document.getElementById('confirmationModal').classList.remove('hidden');
    e.target.reset();
}

// ==================== BUSES ====================

function searchBuses() {
    const origin = document.getElementById('bus-origin').value;
    const destination = document.getElementById('bus-destination').value;
    const date = document.getElementById('bus-date').value;
    const passengers = document.getElementById('bus-passengers').value;
    
    if (!origin || !destination || !date) {
        showError('bus-error', 'Please fill all fields!');
        return;
    }
    
    if (origin === destination) {
        showError('bus-error', 'Origin and destination cannot be same!');
        return;
    }
    
    const results = busDatabase.filter(b => b.from === origin && b.to === destination);
    displayBuses(results, passengers);
}

function displayBuses(buses, passengers) {
    const container = document.getElementById('buses-container');
    const section = document.getElementById('bus-results');
    container.innerHTML = '';
    
    if (buses.length === 0) {
        container.innerHTML = '<p style="text-align:center;grid-column:1/-1;">No buses found</p>';
    } else {
        buses.forEach(bus => {
            const totalPrice = bus.price * passengers;
            const card = document.createElement('div');
            card.className = 'flight-card';
            card.innerHTML = `
                <div class="flight-header">
                    <div class="airline-info">
                        <div class="airline-logo">🚌</div>
                        <div>
                            <div class="airline-name">${bus.operator}</div>
                            <div class="flight-number">${bus.busNumber}</div>
                        </div>
                    </div>
                    <div class="price">₹${totalPrice.toLocaleString()}</div>
                </div>
                <div class="flight-route">
                    <div class="airport-info">
                        <div class="airport-code">${bus.from}</div>
                        <div class="time">${bus.departure}</div>
                    </div>
                    <div class="flight-path">
                        <div class="duration">${bus.duration}</div>
                        <div class="path-line"><span class="plane-icon">→</span></div>
                        <div class="stops">${bus.type}</div>
                    </div>
                    <div class="airport-info">
                        <div class="airport-code">${bus.to}</div>
                        <div class="time">${bus.arrival}</div>
                    </div>
                </div>
                <button class="btn-select" onclick="selectBus(${bus.id}, ${passengers})">Select Bus →</button>
            `;
            container.appendChild(card);
        });
    }
    
    section.classList.remove('hidden');
    section.scrollIntoView({ behavior: 'smooth' });
}

function selectBus(busId, passengers) {
    selectedItem = busDatabase.find(b => b.id === busId);
    const totalPrice = selectedItem.price * passengers;
    const date = document.getElementById('bus-date').value;
    
    document.getElementById('bus-booking-summary').innerHTML = `
        <h4>Bus Details</h4>
        <div class="summary-item">
            <span class="summary-label">Operator:</span>
            <span class="summary-value">${selectedItem.operator}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Route:</span>
            <span class="summary-value">${selectedItem.from} → ${selectedItem.to}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Date:</span>
            <span class="summary-value">${new Date(date).toLocaleDateString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Type:</span>
            <span class="summary-value">${selectedItem.type}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Passengers:</span>
            <span class="summary-value">${passengers}</span>
        </div>
        <div class="summary-item" style="border:none;">
            <span class="summary-label">Total:</span>
            <span class="total-price">₹${totalPrice.toLocaleString()}</span>
        </div>
    `;
    
    document.getElementById('busBookingForm').dataset.passengers = passengers;
    document.getElementById('busBookingForm').dataset.totalPrice = totalPrice;
    document.getElementById('busBookingModal').classList.remove('hidden');
}

function confirmBusBooking(e) {
    e.preventDefault();
    const passengers = e.target.dataset.passengers;
    const totalPrice = e.target.dataset.totalPrice;
    const bookingRef = 'BUS' + Math.random().toString(36).substr(2, 8).toUpperCase();
    
    document.getElementById('bus-confirmation-details').innerHTML = `
        <h4>Booking Reference: ${bookingRef}</h4>
        <div class="summary-item">
            <span class="summary-label">Bus:</span>
            <span class="summary-value">${selectedItem.operator}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Route:</span>
            <span class="summary-value">${selectedItem.from} → ${selectedItem.to}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Passengers:</span>
            <span class="summary-value">${passengers}</span>
        </div>
        <div class="summary-item" style="border:none;">
            <span class="summary-label">Total Paid:</span>
            <span class="total-price">₹${parseInt(totalPrice).toLocaleString()}</span>
        </div>
        <p style="text-align:center;margin-top:20px;color:#666;">✅ Ticket sent to your email</p>
    `;
    
    document.getElementById('busBookingModal').classList.add('hidden');
    document.getElementById('busConfirmationModal').classList.remove('hidden');
    e.target.reset();
}

// ==================== TRAINS ====================

function searchTrains() {
    const origin = document.getElementById('train-origin').value;
    const destination = document.getElementById('train-destination').value;
    const date = document.getElementById('train-date').value;
    const passengers = document.getElementById('train-passengers').value;
    
    if (!origin || !destination || !date) {
        showError('train-error', 'Please fill all fields!');
        return;
    }
    
    if (origin === destination) {
        showError('train-error', 'Origin and destination cannot be same!');
        return;
    }
    
    const results = trainDatabase.filter(t => t.from === origin && t.to === destination);
    displayTrains(results, passengers);
}

function displayTrains(trains, passengers) {
    const container = document.getElementById('trains-container');
    const section = document.getElementById('train-results');
    container.innerHTML = '';
    
    if (trains.length === 0) {
        container.innerHTML = '<p style="text-align:center;grid-column:1/-1;">No trains found</p>';
    } else {
        trains.forEach(train => {
            const totalPrice = train.price * passengers;
            const card = document.createElement('div');
            card.className = 'flight-card';
            card.innerHTML = `
                <div class="flight-header">
                    <div class="airline-info">
                        <div class="airline-logo">🚂</div>
                        <div>
                            <div class="airline-name">${train.trainName}</div>
                            <div class="flight-number">${train.trainNumber}</div>
                        </div>
                    </div>
                    <div class="price">₹${totalPrice.toLocaleString()}</div>
                </div>
                <div class="flight-route">
                    <div class="airport-info">
                        <div class="airport-code">${train.from}</div>
                        <div class="time">${train.departure}</div>
                    </div>
                    <div class="flight-path">
                        <div class="duration">${train.duration}</div>
                        <div class="path-line"><span class="plane-icon">→</span></div>
                        <div class="stops">${train.class}</div>
                    </div>
                    <div class="airport-info">
                        <div class="airport-code">${train.to}</div>
                        <div class="time">${train.arrival}</div>
                    </div>
                </div>
                <button class="btn-select" onclick="selectTrain(${train.id}, ${passengers})">Select Train →</button>
            `;
            container.appendChild(card);
        });
    }
    
    section.classList.remove('hidden');
    section.scrollIntoView({ behavior: 'smooth' });
}

function selectTrain(trainId, passengers) {
    selectedItem = trainDatabase.find(t => t.id === trainId);
    const totalPrice = selectedItem.price * passengers;
    const date = document.getElementById('train-date').value;
    
    document.getElementById('train-booking-summary').innerHTML = `
        <h4>Train Details</h4>
        <div class="summary-item">
            <span class="summary-label">Train:</span>
            <span class="summary-value">${selectedItem.trainName}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Route:</span>
            <span class="summary-value">${selectedItem.from} → ${selectedItem.to}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Date:</span>
            <span class="summary-value">${new Date(date).toLocaleDateString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Class:</span>
            <span class="summary-value">${selectedItem.class}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Passengers:</span>
            <span class="summary-value">${passengers}</span>
        </div>
        <div class="summary-item" style="border:none;">
            <span class="summary-label">Total:</span>
            <span class="total-price">₹${totalPrice.toLocaleString()}</span>
        </div>
    `;
    
    document.getElementById('trainBookingForm').dataset.passengers = passengers;
    document.getElementById('trainBookingForm').dataset.totalPrice = totalPrice;
    document.getElementById('trainBookingModal').classList.remove('hidden');
}

function confirmTrainBooking(e) {
    e.preventDefault();
    const passengers = e.target.dataset.passengers;
    const totalPrice = e.target.dataset.totalPrice;
    const bookingRef = 'TR' + Math.random().toString(36).substr(2, 8).toUpperCase();
    
    document.getElementById('train-confirmation-details').innerHTML = `
        <h4>PNR: ${bookingRef}</h4>
        <div class="summary-item">
            <span class="summary-label">Train:</span>
            <span class="summary-value">${selectedItem.trainName}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Route:</span>
            <span class="summary-value">${selectedItem.from} → ${selectedItem.to}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Passengers:</span>
            <span class="summary-value">${passengers}</span>
        </div>
        <div class="summary-item" style="border:none;">
            <span class="summary-label">Total Paid:</span>
            <span class="total-price">₹${parseInt(totalPrice).toLocaleString()}</span>
        </div>
        <p style="text-align:center;margin-top:20px;color:#666;">✅ E-ticket sent to your email</p>
    `;
    
    document.getElementById('trainBookingModal').classList.add('hidden');
    document.getElementById('trainConfirmationModal').classList.remove('hidden');
    e.target.reset();
}

// ==================== HOTELS ====================

function searchHotels() {
    const city = document.getElementById('hotel-city').value;
    const checkin = document.getElementById('hotel-checkin').value;
    const checkout = document.getElementById('hotel-checkout').value;
    const guests = document.getElementById('hotel-guests').value;
    
    if (!city || !checkin || !checkout) {
        showError('hotel-error', 'Please fill all fields!');
        return;
    }
    
    if (new Date(checkout) <= new Date(checkin)) {
        showError('hotel-error', 'Check-out must be after check-in!');
        return;
    }
    
    const results = hotelDatabase.filter(h => h.city === city);
    displayHotels(results, checkin, checkout, guests);
}

function displayHotels(hotels, checkin, checkout, guests) {
    const container = document.getElementById('hotels-container');
    const section = document.getElementById('hotel-results');
    container.innerHTML = '';
    
    const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24));
    
    if (hotels.length === 0) {
        container.innerHTML = '<p style="text-align:center;grid-column:1/-1;">No hotels found</p>';
    } else {
        hotels.forEach(hotel => {
            const totalPrice = hotel.price * nights;
            const card = document.createElement('div');
            card.className = 'flight-card';
            card.innerHTML = `
                <div class="flight-header">
                    <div class="airline-info">
                        <div class="airline-logo">🏨</div>
                        <div>
                            <div class="airline-name">${hotel.name}</div>
                            <div class="flight-number">${'⭐'.repeat(hotel.rating)} ${hotel.type}</div>
                        </div>
                    </div>
                    <div class="price">₹${totalPrice.toLocaleString()}</div>
                </div>
                <div style="margin:15px 0;">
                    <p style="color:#666;margin:5px 0;"><strong>City:</strong> ${hotel.city}</p>
                    <p style="color:#666;margin:5px 0;"><strong>Amenities:</strong> ${hotel.amenities}</p>
                    <p style="color:#666;margin:5px 0;"><strong>Nights:</strong> ${nights}</p>
                    <p style="color:#666;margin:5px 0;"><strong>Price per night:</strong> ₹${hotel.price.toLocaleString()}</p>
                </div>
                <button class="btn-select" onclick="selectHotel(${hotel.id}, ${nights}, ${guests})">Book Now →</button>
            `;
            container.appendChild(card);
        });
    }
    
    section.classList.remove('hidden');
    section.scrollIntoView({ behavior: 'smooth' });
}

function selectHotel(hotelId, nights, guests) {
    selectedItem = hotelDatabase.find(h => h.id === hotelId);
    const totalPrice = selectedItem.price * nights;
    const checkin = document.getElementById('hotel-checkin').value;
    const checkout = document.getElementById('hotel-checkout').value;
    
    document.getElementById('hotel-booking-summary').innerHTML = `
        <h4>Hotel Details</h4>
        <div class="summary-item">
            <span class="summary-label">Hotel:</span>
            <span class="summary-value">${selectedItem.name}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">City:</span>
            <span class="summary-value">${selectedItem.city}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Check-in:</span>
            <span class="summary-value">${new Date(checkin).toLocaleDateString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Check-out:</span>
            <span class="summary-value">${new Date(checkout).toLocaleDateString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Nights:</span>
            <span class="summary-value">${nights}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Guests:</span>
            <span class="summary-value">${guests}</span>
        </div>
        <div class="summary-item" style="border:none;">
            <span class="summary-label">Total:</span>
            <span class="total-price">₹${totalPrice.toLocaleString()}</span>
        </div>
    `;
    
    document.getElementById('hotelBookingForm').dataset.nights = nights;
    document.getElementById('hotelBookingForm').dataset.guests = guests;
    document.getElementById('hotelBookingForm').dataset.totalPrice = totalPrice;
    document.getElementById('hotelBookingModal').classList.remove('hidden');
}

function confirmHotelBooking(e) {
    e.preventDefault();
    const nights = e.target.dataset.nights;
    const guests = e.target.dataset.guests;
    const totalPrice = e.target.dataset.totalPrice;
    const bookingRef = 'HTL' + Math.random().toString(36).substr(2, 8).toUpperCase();
    const checkin = document.getElementById('hotel-checkin').value;
    const checkout = document.getElementById('hotel-checkout').value;
    
    document.getElementById('hotel-confirmation-details').innerHTML = `
        <h4>Booking ID: ${bookingRef}</h4>
        <div class="summary-item">
            <span class="summary-label">Hotel:</span>
            <span class="summary-value">${selectedItem.name}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Check-in:</span>
            <span class="summary-value">${new Date(checkin).toLocaleDateString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Check-out:</span>
            <span class="summary-value">${new Date(checkout).toLocaleDateString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Nights:</span>
            <span class="summary-value">${nights}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Guests:</span>
            <span class="summary-value">${guests}</span>
        </div>
        <div class="summary-item" style="border:none;">
            <span class="summary-label">Total Paid:</span>
            <span class="total-price">₹${parseInt(totalPrice).toLocaleString()}</span>
        </div>
        <p style="text-align:center;margin-top:20px;color:#666;">✅ Booking voucher sent to your email</p>
    `;
    
    document.getElementById('hotelBookingModal').classList.add('hidden');
    document.getElementById('hotelConfirmationModal').classList.remove('hidden');
    e.target.reset();
}



function showError(elemId, message) {
    const elem = document.getElementById(elemId);
    if (elem) {
        elem.textContent = '⚠️ ' + message;
        elem.classList.remove('hidden');
        setTimeout(() => elem.classList.add('hidden'), 3000);
    }
}

function closeConfirmation() {
    document.getElementById('confirmationModal').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeBusConfirmation() {
    document.getElementById('busConfirmationModal').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeTrainConfirmation() {
    document.getElementById('trainConfirmationModal').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeHotelConfirmation() {
    document.getElementById('hotelConfirmationModal').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.selectFlight = selectFlight;
window.selectBus = selectBus;
window.selectTrain = selectTrain;
window.selectHotel = selectHotel;
window.closeConfirmation = closeConfirmation;
window.closeBusConfirmation = closeBusConfirmation;
window.closeTrainConfirmation = closeTrainConfirmation;
window.closeHotelConfirmation = closeHotelConfirmation;
