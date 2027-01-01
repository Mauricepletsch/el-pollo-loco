class World {

    character = new Character();
    level = level1;
    canvas;
    ctx;
    keyboard;
    camera_x = -100;
    statusBar = new StatusBar;
    coinBar = new CoinBar();
    throwableObject = [];



    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
        this.checkCollisions();
        this.run();

    }

    /** Gibt Pepe Zugriff auf die Welt. */
    setWorld() {
        this.character.world = this;
    }


    /** Prüft alle 200 ms Kollisionen und Würfe. */
    run() {
        setInterval(() => {

            this.checkCollisions();
            this.checkThrowObjects();
        }, 200);
    }

    /** Wirft eine Flasche, wenn D gedrückt ist. */
    checkThrowObjects() {
        if (this.keyboard.D) {
            let bottle = new ThrowableObject(this.character.x + 100, this.character.y + 100);
            this.throwableObject.push(bottle);
        }
    }

    /** Prüft, ob Pepe einen Gegner berührt. */
    checkCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (this.character.isColliding(enemy) && !this.character.isHurt()) {
                this.character.hit();
                this.statusBar.setPercentage(this.character.energy)
                console.log("Collison with Characterm enemy", this.character.energy);
            }
        });
    }

    /** Zeichnet das ganze Spiel immer wieder neu. */
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.backgroundObjects);
        this.ctx.translate(-this.camera_x, 0);
        this.addToMap(this.statusBar);
        this.addToMap(this.coinBar);
        this.ctx.translate(this.camera_x, 0);
        this.addToMap(this.character);
        this.addObjectsToMap(this.level.clouds);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.throwableObject);
        this.ctx.translate(-this.camera_x, 0);



        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }


/**
 * Zeichnet mehrere Objekte.
 * @param {DrawableObject[]} objects - Liste mit Objekten
 */
    addObjectsToMap(objects) {
        objects.forEach(o => {
            this.addToMap(o);
        });
    }


    /**
 * Zeichnet ein einzelnes Objekt.
 * @param {DrawableObject} mo - Das Objekt
 */
    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo)

        }
        mo.draw(this.ctx);
        mo.drawFrame(this.ctx);


        if (mo.otherDirection) {
            this.flipImageBack(mo);

        }
    }


/**
 * Spiegelt das Bild.
 * @param {DrawableObject} mo - Das Objekt
 */
    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }


    /**
 * Macht die Spiegelung rückgängig.
 * @param {DrawableObject} mo - Das Objekt
 */
    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }

}