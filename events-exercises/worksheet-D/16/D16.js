// TODO: Select the 'toggle' button and the paragraph 'targetPara'.
const togglebutton = document.getElementById('toggle');
const targetparagraph = document.getElementById('targetPara');
// TODO: Attach a 'click' listener to toggle a CSS class on the paragraph. (Hint: classList.toggle)
togglebutton.addEventListener('click', function(event) {
    targetparagraph.classList.toggle('hidden');
}); 


