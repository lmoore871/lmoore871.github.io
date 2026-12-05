//Script for form landing page
const entryForm = document.getElementById("entry-form");
const firstNameInput = document.getElementById("first-name");
const submitButton = document.getElementById("entry-submit");
const formStatus = document.getElementById("form-status");


entryForm.addEventListener("submit", function(event) {
	event.preventDefault();
	
	const firstName = firstNameInput.value.trim();
	
	if (firstName === ""){
	firstNameInput.setCustomValidity("Please enter your first name.");
	firstNameInput.reportValidity();
	return;
}
    formStatus.textContent = 
    `Mission acknowledged ${firstName}! ` +
    "This is a portfolio demonstration. " +
    "Your information has not been sent or saved.";
});

firstNameInput.addEventListener("input", function(){
	firstNameInput.setCustomValidity("");
});

entryForm.addEventListener("input", function () {
	formStatus.textContent = "";
});

submitButton.disabled = false;