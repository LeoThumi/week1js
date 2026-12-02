const STORAGE_KEY = "zinduaUser";
const MOTIVATIONAL_QUOTE = "Tomorrow is not guaranteed.";

function calculateAgeInMonths(ageInYears) {
	return ageInYears * 12;
}

function displayUser(user) {
	const greeting = document.querySelector("#greeting");
	const ageResult = document.querySelector("#age");
	const accessResult = document.querySelector("#access");

	greeting.textContent = `Hello, ${user.name}!`;
	ageResult.textContent = `You are ${calculateAgeInMonths(user.age)} months old.`;

	if (user.age > 18) {
		accessResult.textContent = "You can access adult content.";
	} else {
		accessResult.textContent = "You are too young for adult content.";
	}
}

function renderQuotes() {
	const quotes = document.querySelector("#quotes");

	for (let count = 0; count < 5; count++) {
		const quote = document.createElement("p");
		quote.className = "quote";
		quote.textContent = MOTIVATIONAL_QUOTE;
		quotes.appendChild(quote);
	}
}

function initializeForm() {
	const form = document.querySelector("#user-form");
	const nameInput = document.querySelector("#user-name");
	const ageInput = document.querySelector("#user-age");
	const formMessage = document.querySelector("#form-message");

	if (!form || !nameInput || !ageInput || !formMessage) return;

	try {
		const savedUser = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
		if (savedUser && typeof savedUser.name === "string" && Number.isInteger(savedUser.age)) {
			nameInput.value = savedUser.name;
			ageInput.value = savedUser.age;
			displayUser(savedUser);
		}
	} catch (error) {
		formMessage.textContent = "Your saved details could not be read. You can enter them again.";
	}

	form.addEventListener("submit", (event) => {
		event.preventDefault();
		const user = {
			name: nameInput.value.trim(),
			age: Number(ageInput.value),
		};

		if (!user.name) {
			formMessage.textContent = "Please enter your name.";
			nameInput.focus();
			return;
		}

		if (!Number.isInteger(user.age) || user.age < 0 || user.age > 120) {
			formMessage.textContent = "Please enter an age between 0 and 120.";
			ageInput.focus();
			return;
		}

		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
		} catch (error) {
			formMessage.textContent = "Your details could not be saved in this browser.";
			return;
		}

		formMessage.textContent = "Your details have been saved.";
		displayUser(user);
	});

	renderQuotes();
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initializeForm);
} else {
	initializeForm();
}
