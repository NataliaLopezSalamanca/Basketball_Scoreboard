let homeStoreEl = document.getElementById("homeScore");
let guestStoreEl = document.getElementById("guestScore");

let homePoints = 0;
let guestPoints = 0;

function increaseHomeScoreOne() {
    homePoints += 1;
    homeStoreEl.textContent = homePoints;
}

function increaseHomeScoreTwo() {
    homePoints += 2;
    homeStoreEl.textContent = homePoints;
}

function increaseHomeScoreThree() {
    homePoints += 3;
    homeStoreEl.textContent = homePoints;
}

function increaseGuestScoreOne() {
    guestPoints += 1;
    guestStoreEl.textContent = guestPoints;
}

function increaseGuestScoreTwo() {
    guestPoints += 2;
    guestStoreEl.textContent = guestPoints;
}

function increaseGuestScoreThree() {
    guestPoints += 3;
    guestStoreEl.textContent = guestPoints;
}