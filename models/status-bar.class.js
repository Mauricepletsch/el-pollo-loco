class StatusBar extends DrawableObject {

    IMAGES = [
        "img/7_statusbars/1_statusbar/2_statusbar_health/blue/0.png",
        "img/7_statusbars/1_statusbar/2_statusbar_health/blue/20.png",
        "img/7_statusbars/1_statusbar/2_statusbar_health/blue/40.png",
        "img/7_statusbars/1_statusbar/2_statusbar_health/blue/60.png",
        "img/7_statusbars/1_statusbar/2_statusbar_health/blue/80.png",
        "img/7_statusbars/1_statusbar/2_statusbar_health/blue/100.png"

    ]

    precentage = 100;
    
    constructor(){
        super();
        this.loadImages(this.IMAGES);
        this.x = 50;
        this.y = 20;
        this.width = 200;
        this.height = 60;
        this.setPercentage(100);
    }


    /**
 * Setzt den Wert und zeigt das passende Bild.
 * @param {number} precentage - Wert von 0 bis 100
 */
    setPercentage(precentage) {
        this.precentage = precentage;
        let path = this.IMAGES[this.resolveImageIndex()];
        this.img = this.imageCache[path];
    }


    /**
 * Ermittelt, welches Bild zum Wert passt.
 * @returns {number}
 */
    resolveImageIndex() {
        if (this.precentage == 100) {
            return 5;
        } else if (this.precentage > 80) {
            return 4;
        } else if(this.precentage > 60) {
            return 3;
        } else if(this.precentage > 40) {
            return 2;
        } else if(this.precentage > 20) {
            return 1;
        } else {
            return 0;
        }
    }
}


