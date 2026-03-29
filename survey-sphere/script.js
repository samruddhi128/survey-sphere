// Wait for the document to fully load before running the script
document.addEventListener('DOMContentLoaded', function() {
    
    // Get the form element using its ID
    const form = document.getElementById('survey-form');

    // Listen for the form submission
    form.addEventListener('submit', function(event) {
        // Prevent the default behavior which is refreshing the page
        event.preventDefault();

        // Get the name entered by the user
        const nameInputValue = document.getElementById('name').value;

        // Display a simple thank you message
        alert(`Thank you, ${nameInputValue}! Your feedback has been submitted successfully.`);

        // Clear all the fields in the form so it is ready for another entry
        form.reset();
    });
    
});
