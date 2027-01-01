class DrawableObject {

    img;
    imageCache = {};
    currentImage = 0;
    x = 120;
    y = 300;
    height = 150;
    width = 100;

    /**
 * Lädt ein einzelnes Bild.
 * @param {string} path - Pfad zum Bild
 */

    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
 * Zeichnet das Objekt auf das Canvas.
 * @param {CanvasRenderingContext2D} ctx - Zeichenfläche
 */

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);

    }


        /**
 * Zeichnet einen blauen Rahmen um Pepe und die Hühner.
 * @param {CanvasRenderingContext2D} ctx - Zeichenfläche
 */

    drawFrame(ctx) {
        if (this instanceof Character || this instanceof Chicken) {

            ctx.beginPath();
            ctx.lineWidth = "10";
            ctx.strokeStyle = "blue";
            ctx.rect(this.x, this.y, this.width, this.height);
            ctx.stroke();
        }
    }



/**
 * Lädt mehrere Bilder in den Zwischenspeicher.
 * @param {string[]} arr - Liste mit Bildpfaden
 */

    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }
}