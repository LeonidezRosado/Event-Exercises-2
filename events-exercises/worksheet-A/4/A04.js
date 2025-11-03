// TODO: Select the element with id 'mouseBox' and the span with id 'coords'.
const mouseBox = document.getElementById('mouseBox');
const coordsText = document.getElementById('coords');
// TODO: Attach a 'mousemove' event listener to the box.
mouseBox.addEventListener('mousemove', function(event) {
// TODO: Inside the handler, update the coords text.
    coordsText.textContent = `X: ${event.clientX}, Y: ${event.clientY}`;
});
