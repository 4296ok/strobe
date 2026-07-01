const changeSpeed = 600

const fonts = [
"Arial",
]

const colorPalettes = [
["#ffffff","#000000"],  // white text on black
["#000000","#ffffff"],  // black text on white
]

// VARIABLES

let words = []
let currentWord = 0
let currentPalette = 0

const text = document.getElementById("text")

// LOAD WORDS

fetch("range.txt")
.then(r => r.text())
.then(data => {

words = data
.replace(/,/g, "")   // omit commas
.split(/\s+/)        // one word at a time, in order
.map(w => w.trim())
.filter(w => w.length)

start()

})

// MAIN LOOP

function start(){

setInterval(()=>{

nextWord()
randomFont()
randomColor()

}, changeSpeed)

}

// FUNCTIONS

function nextWord(){

text.textContent = words[currentWord]
currentWord = (currentWord + 1) % words.length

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
