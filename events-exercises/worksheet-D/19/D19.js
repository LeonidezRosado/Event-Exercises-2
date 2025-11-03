// TODO: Select the 'swap' button and the 'photo' image.
const swapbutton = document.getElementById('swap');
const photoimage = document.getElementById('photo');
// TODO: Attach a 'click' listener to the button.
swapbutton.addEventListener('click', function(event) {
// TODO: Inside the handler, change the image src to a new URL.
photoimage.src = 'https://picsum.photos/120?random=2';
});
