// TODO: Select all buttons with the class 'multi'.
const allbuttons = document.querySelectorAll('.multi');
// TODO: Define a handler function that logs the clicked button's text.
function logButtonText(event) {
    console.log(event.target.textContent);
}
// TODO: Attach the same 'click' handler to each of the selected buttons.
allbuttons.forEach(function(button) {
    button.addEventListener('click', logButtonText);
});