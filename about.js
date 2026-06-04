window.addEventListener('scroll', () => {

    const header = document.querySelector('header');

    if(window.scrollY > 50){

        header.classList.add('scrolled');

    } else {

        header.classList.remove('scrolled');

    }

});

/* GAME MODAL */

const trigger = document.getElementById('gameTrigger');

const modal = document.getElementById('gameModal');

const closeBtn = document.getElementById('closeGame');

/* OPEN GAME */

trigger.addEventListener('click', () => {

    modal.style.display = 'flex';

});

/* CLOSE GAME */

closeBtn.addEventListener('click', () => {

    modal.style.display = 'none';

});

/* GAME */

const canvas = document.getElementById('gameCanvas');

const ctx = canvas.getContext('2d');

canvas.width = 400;
canvas.height = 500;

/* PLAYER */

let car = {

    x: 170,
    y: 400,

    width: 60,
    height: 90

};

/* ENEMY */

let enemy = {

    x: Math.random() * 300 + 20,
    y: -120,

    width: 60,
    height: 90,

    speed: 20

};

/* SCORE */

let score = 0;

/* ROAD LINES */

let lines = [];

for(let i = 0; i < 5; i++){

    lines.push({

        x: 195,
        y: i * 120

    });

}

/* SMOOTH CONTROLS */

let keys = {

    left: false,
    right: false

};

document.addEventListener('keydown', (e) => {

    if(e.key === 'ArrowLeft' || e.key === 'a'){

        keys.left = true;

    }

    if(e.key === 'ArrowRight' || e.key === 'd'){

        keys.right = true;

    }

});

document.addEventListener('keyup', (e) => {

    if(e.key === 'ArrowLeft' || e.key === 'a'){

        keys.left = false;

    }

    if(e.key === 'ArrowRight' || e.key === 'd'){

        keys.right = false;

    }

});

/* DRAW ROAD */

function drawRoad(){

    ctx.fillStyle = '#555';

    for(let line of lines){

        ctx.fillRect(

            line.x,
            line.y,

            10,
            80

        );

        line.y += 40;

        if(line.y > canvas.height){

            line.y = -80;

        }

    }

}

/* PLAYER CAR */

function drawCar(){

    ctx.fillStyle = 'red';

    ctx.fillRect(

        car.x,
        car.y,

        car.width,
        car.height

    );

}

/* ENEMY CAR */

function drawEnemy(){

    ctx.fillStyle = 'white';

    ctx.fillRect(

        enemy.x,
        enemy.y,

        enemy.width,
        enemy.height

    );

    enemy.y += enemy.speed;

    if(enemy.y > canvas.height){

        enemy.y = -120;

        enemy.x = Math.random() * 300 + 20;

        score++;

    }

}

function checkCollision(){

    if(

        car.x < enemy.x + enemy.width &&
        car.x + car.width > enemy.x &&
        car.y < enemy.y + enemy.height &&
        car.y + car.height > enemy.y

    ){

        gameOver = true;

    }

}

/* SCORE TEXT */

function drawScore(){

    ctx.fillStyle = 'white';

    ctx.font = '20px Arial';

    ctx.fillText(

        'Score: ' + score,

        40,
        40

    );

}

/* UPDATE PLAYER */

function updateCar(){

    if(keys.left && car.x > 20){

        car.x -= 12;

    }

    if(keys.right && car.x < 320){

        car.x += 12;

    }

}




/* GAME LOOP */

function gameLoop(){

    ctx.fillStyle = '#222';

    ctx.fillRect(

        0,
        0,

        canvas.width,
        canvas.height

    );

if(!gameOver){

    updateCar();

    drawRoad();

    drawCar();

    drawEnemy();

    drawScore();

    checkCollision();

    requestAnimationFrame(gameLoop);

}

    else {

        /* GAME OVER SCREEN */

        ctx.fillStyle = 'white';
        
        // 1. Tell the canvas to center text based on the X coordinate
        ctx.textAlign = 'center'; 

        // 2. Use canvas.width / 2 to find the exact middle dynamically
        ctx.font = '34px Arial';
        ctx.fillText(
            'GAME OVER',
            canvas.width / 2,
            220
        );

        ctx.font = '22px Arial';
        ctx.fillText(
            'Score: ' + score,
            canvas.width / 2,
            270
        );

        ctx.font = '16px Arial';
        ctx.fillText(
            'Press SPACE to Restart',
            canvas.width / 2,
            330
        );

    }

}
let gameOver = false;

/* RESTART GAME */

document.addEventListener('keydown', (e) => {

    if(e.code === 'Space' && gameOver){

        gameOver = false;

        score = 0;

        car.x = 170;

        enemy.y = -120;

        enemy.x = Math.random() * 300 + 20;

        gameLoop();

    }

});

gameLoop();