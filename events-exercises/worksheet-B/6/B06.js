// TODO: Select the button with id 'btnA'.
const buttonA = document.getElementById('btnA');
// TODO: Attach the first 'click' listener that logs a distinct message (e.g., 'first').
buttonA.addEventListener('click', function(event) {
    console.log('first');
});

// TODO: Attach the second 'click' listener that logs a different message (e.g., 'second').
buttonA.addEventListener('click', function(event) {
    console.log('second');
});

