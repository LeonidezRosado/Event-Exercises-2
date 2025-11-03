// TODO: Select the input 'typeField', the span 'count', and the buttons 'start' and 'stop'.
const typeField = document.getElementById('typeField');
const countText = document.getElementById('count');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
// TODO: Initialize a numeric counter variable.
let counter = 0;
// TODO: Write a named function (skeleton only) intended to increment the counter and update the span.
function keydownHandler(event) {
    counter++;
    countText.textContent = `Count: ${counter}`;
}
// TODO: On 'start' click, add the 'keydown' listener to the input.
startBtn.addEventListener('click', function(event) {
    typeField.addEventListener('keydown', keydownHandler);
});
// TODO: On 'stop' click, remove the 'keydown' listener from the input.
stopBtn.addEventListener('click', function(event) {
    typeField.removeEventListener('keydown', keydownHandler);
});
