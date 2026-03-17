let bless = [
"Mahadev is protecting you 🔱",
"Divine energy entering your life ✨",
"Success and peace coming 🌙",
"Negativity destroyed 🔥"
]

function blessing(){
document.getElementById("text").innerHTML =
bless[Math.floor(Math.random()*bless.length)]
}

let c = 0
function chant(){
c++
document.getElementById("counter").innerHTML =
"Mantra Count : " + c
}

function meditate(){
document.body.requestFullscreen()
}

function playMusic(){
document.getElementById("music").play()
}

function bell(){
document.getElementById("bell").play()
}

let mantra="ॐ नमः शिवाय"
let i=0
function typing(){
if(i<mantra.length){
document.getElementById("typing").innerHTML+=mantra.charAt(i)
i++
setTimeout(typing,150)
}
}
typing()