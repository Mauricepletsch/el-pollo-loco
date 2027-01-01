class Cloud extends MovableObject {
    y = 20;
    width = 500;
    height = 200;

    constructor() {
        super().loadImage("img/5_background/layers/4_clouds/1.png")

        this.x = Math.random() * 500;
        this.animate();

    }
    
    /** Bewegt die Wolke nach links. */
    animate() {
        setInterval(() => {
            this.moveLeft();
        }, 1000 / 60);
    }

}   