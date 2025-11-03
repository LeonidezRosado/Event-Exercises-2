// TODO: Select the buttons 'plus' and 'minus', and the span 'value'.
const plusButton = document.getElementById('plus');
const minusButton = document.getElementById('minus');
const valueSpan = document.getElementById('value');
// TODO: Initialize a number variable to track the counter.
let counter = 0;
// TODO: Attach a 'click' listener to 'plus' that (when implemented) would increment and update the span.
plusButton.addEventListener('click', function(event) {
    counter++;
    valueSpan.textContent = counter;
});
// TODO: Attach a 'click' listener to 'minus' that (when implemented) would decrement and update the span.
minusButton.addEventListener('click', function(event) {
    counter--;
    valueSpan.textContent = counter;
}); 
