// TODO: Select the 'onceBtn' button.
const onceBtn = document.getElementById('onceBtn');
// TODO: Attach a 'click' listener configured to run only once. (Hint: use the option { once: true })
onceBtn.addEventListener('click', function(event) {
    console.log('This button will only work once');
}, { once: true });
// TODO: Alternatively, remove the listener inside its own handler. 
onceBtn.removeEventListener('click', function(event) {
    console.log('This button will only work once');
});