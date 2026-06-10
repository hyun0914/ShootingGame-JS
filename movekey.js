var Main = {
    timeid1: null
}

var PLAYER = {
    X: 200,
    Y: 500,
}

var bullets = [];

var player;

Main.on_load = function() {
    player = document.getElementById("player");
    player.src = 'images/player.png';
    player.style.left = '200px';
    player.style.top = '500px';
    player.style.position = 'absolute';
    player.style.width = '50px';
    player.style.height = '70px';
}

Main.key_down = function() {
    var key = event.keyCode;

    switch(key) {
        case 37:
            PLAYER.X -= 10;
            player.style.left = PLAYER.X + "px";
            break;
        case 39:
            PLAYER.X += 10;
            player.style.left = PLAYER.X + "px";
            break;
        case 38:
            PLAYER.Y -= 10;
            player.style.top = PLAYER.Y + "px";
            break;
        case 40:
            PLAYER.Y += 10;
            player.style.top = PLAYER.Y + "px";
            break;
        case 32:
            bulletcreate();
            break;
    }
}

function bulletcreate() {
    var bulletimg = document.createElement('img');
    bulletimg.src = 'images/bullet.png';
    bulletimg.style.left = (PLAYER.X + 15) + "px";
    bulletimg.style.top = (PLAYER.Y - 20) + "px";
    bulletimg.style.position = "absolute";
    bulletimg.style.width = '10px';
    bulletimg.style.height = '25px';
    document.body.appendChild(bulletimg);
    bullets.push({ img: bulletimg, y: PLAYER.Y - 20 });

    if (Main.timeid1 == null) {
        Main.timeid1 = setInterval(bulletmove, 1000 / 30);
    }
}

function bulletmove() {
    for (var i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= 10;
        bullets[i].img.style.top = bullets[i].y + "px";

        if (bullets[i].y < 0) {
            document.body.removeChild(bullets[i].img);
            bullets.splice(i, 1);
        }
    }

    if (bullets.length == 0) {
        clearInterval(Main.timeid1);
        Main.timeid1 = null;
    }
}