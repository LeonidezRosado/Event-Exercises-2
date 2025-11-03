// TODO: Select the input with id 'keyInput' and the span with id 'lastKey'.
const keyInput = document.getElementById('keyInput');
const lastKeyText = document.getElementById('lastKey');
// TODO: Attach a 'keydown' event listener to the input.
keyInput.addEventListener('keydown', function(event) {
// TODO: Inside the handler, set the span's text to the key pressed.
    lastKeyText.textContent = `Last Key Pressed: ${event.key}`;
});
