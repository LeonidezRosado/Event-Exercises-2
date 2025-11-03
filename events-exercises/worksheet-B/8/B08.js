// TODO: Select the input with id 'name' and the span with id 'len'.
const nameinput = document.getElementById('name');
const lentext = document.getElementById('len');
// TODO: Attach an 'input' listener to the input.
nameinput.addEventListener('input', function(event) {
// TODO: Inside the handler, set the span text to the current input length. (Hint: event.target.value.length)
    lentext.textContent = `Length: ${event.target.value.length}`;
});

