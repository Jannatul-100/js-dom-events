//  html element like h1 e onclick use optional : option 1
    // <h1 onclick="console.log('you can click here')">DOM events</h1>

// option-2: add onclick functtion on the html element  
// important we will use this
function makeRed(){
     document.body.style.backgroundColor = 'red'
}

// option-3: blue
const makeBlueButton = document.getElementById('make-blue');

// makeBlueButton.onclick = makeBlue(); by default oi color diye rakhbe tai use korbona        
makeBlueButton.onclick = makeBlue;
function makeBlue(){
    document.body.style.backgroundColor = 'blue'
}

// option-3 another: kom use korbo
const makePurpleButton = document.getElementById('make-purple');    
makePurpleButton.onclick = function makePurple(){
    document.body.style.backgroundColor = 'purple'
}

// option 4:
const pinkButton = document.getElementById('make-pink');
pinkButton.addEventListener('click', makePink);
function makePink(){
    document.body.style.backgroundColor = 'pink';
}

// option 4 another:
const greenButton = document.getElementById('make-green');
greenButton.addEventListener('click', function makeGreen(){
    document.body.style.backgroundColor = 'green';
})

// option 4 main, important, use korbo:
document.getElementById('make-goldenrod').addEventListener('click', function(){
    document.body.style.backgroundColor = 'goldenrod';
})