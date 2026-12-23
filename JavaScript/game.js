let canvas;
let ctx;
let character = new MovableObject();

function init(){
    canvas = document.getElementById('canvas');
    ctx = canvas.getContext('2d');
    character.src = 'img/2_character_pepe/2_walk/W-21.png'

console.log('my Character is', character);

}

