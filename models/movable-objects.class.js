class MovableObject extends DrawableObject {
    speed = 0.15;
    otherDirection = false;
    speedY = 0;
    acceleration = 2.5;
    energy = 100;
    lastHit = 0;

    /** Lässt das Objekt nach unten fallen. */
    applyGravity() {
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }
        }, 1000 / 25);
    }



    /**
 * Prüft, ob das Objekt in der Luft ist.
 * @returns {boolean}
 */
    isAboveGround() {
        if (this instanceof ThrowableObject) {
            return true;

        } else {
            return this.y < 180;
        }
    }

    /**
 * Prüft, ob sich zwei Objekte berühren.
 * @param {MovableObject} mo - Das andere Objekt
 * @returns {boolean}
 */
    isColliding(mo) {
        return this.x + this.width > mo.x &&
            this.y + this.height > mo.y &&
            this.x < mo.x + mo.width &&
            this.y < mo.y + mo.height;
    }

    /** Zieht bei einem Treffer Energie ab. */
    hit() {
        this.energy -= 5;
        if (this.energy < 0) {
            this.energy = 0;
        } else {
            this.lastHit = new Date().getTime();
        }

    }

    /**
 * Prüft, ob das Objekt gerade verletzt wurde.
 * @returns {boolean}
 */
    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 1000;
        return timepassed < 0.5;
    }

    /**
 * Prüft, ob keine Energie mehr da ist.
 * @returns {boolean}
 */
    isDead() {
        return this.energy == 0;
    }

    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    /**
 * Zeigt das nächste Bild der Animation.
 * @param {string[]} images - Liste mit Bildpfaden */
    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    }
    
/** Bewegt das Objekt nach rechts. */
    moveRight() {
        this.x += this.speed
        this.otherDirection = false;

    }

    /** Bewegt das Objekt nach links. */
    moveLeft() {
        this.x -= this.speed;
    }

    JUMP() {
        this.speedY = 30;
    }
}
