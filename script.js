const changeSpeed = 300

const fonts = [
"Arial",
"Arial Narrow",
"Arial Black",
// "Times New Roman",
"Impact",
// "ITC Garamond Std Light"
]

const colorPalettes = [
["#ffffff","#000000"],
["#0000FF","#000000"],
["#ff0000","#0000FF"],
["#0000ff","#ff0000"],
["#000000","#ffffff"],
["#ffffff","#000000"],
]

// VARIABLES

let words = []
let currentPalette = 0

const text = document.getElementById("text")

// LOAD WORDS

fetch("words.txt")
.then(r => r.text())
.then(data => {

words = data
.split("\n")
.map(w => w.trim())
.filter(w => w.length)

start()

})

// MAIN LOOP

function start(){

setInterval(()=>{

randomWord()
randomFont()
randomColor()

}, changeSpeed)

}

// FUNCTIONS

function randomWord(){

const w = words[Math.floor(Math.random()*words.length)]
text.textContent = w

}

function randomFont(){

const f = fonts[Math.floor(Math.random()*fonts.length)]
text.style.fontFamily = f

}

function randomColor(){

currentPalette = Math.floor(Math.random()*colorPalettes.length)

document.body.style.background = colorPalettes[currentPalette][1]
text.style.color = colorPalettes[currentPalette][0]

}