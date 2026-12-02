const STORAGE_KEY = "zinduaUser";

function initializeForm() {
	const form = document.querySelector("#user-form");
	const nameInput = document.querySelector("#user-name");
	const birthDateInput = document.querySelector("#birth-date");

	if (!form || !nameInput || !birthDateInput) return;

	function calculateAgeInMonths(dob) {
		const birthDate = new Date(`${dob}T00:00:00`);
		const today = new Date();
		let months = (today.getFullYear() - birthDate.getFullYear()) * 12;
		months += today.getMonth() - birthDate.getMonth();
		if (today.getDate() < birthDate.getDate()) months--;
		return months;
	}

	function displayUser(user) {
		if (!user || !user.name || !user.dateOfBirth) return;

		const greeting = document.querySelector("#greeting");
		const ageResult = document.querySelector("#age");
		const accessResult = document.querySelector("#access");
		const ageInMonths = calculateAgeInMonths(user.dateOfBirth);

		if (greeting) greeting.textContent = `Hello, ${user.name}!`;
		if (ageResult) ageResult.textContent = `You are ${ageInMonths} months old.`;
		if (accessResult) 
			(accessResult.textContent = ageInMonths > 18 * 12) ? "You can access adult content." : "You are too young for adult content.";
		
	}

	const savedUser = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
	if (savedUser) {
		nameInput.value = savedUser.name || "";
		birthDateInput.value = savedUser.dateOfBirth || "";
		displayUser(savedUser);
	}

	form.addEventListener("submit", (event) => {
		event.preventDefault();
		const user = {
			name: nameInput.value.trim(),
			dateOfBirth: birthDateInput.value,
		};
		const ageInMonths = calculateAgeInMonths(user.dateOfBirth);
		if (!user.name || !user.dateOfBirth || ageInMonths < 0) return;

		localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
		displayUser(user);
	});

	const quotes = document.querySelector("#quotes");
	if (quotes && quotes.children.length === 0) {
		const quote = document.createElement("p");
		quote.textContent = "Tomorrow is not guaranteed";
		quotes.appendChild(quote);
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initializeForm);
} else {
	initializeForm();
}
