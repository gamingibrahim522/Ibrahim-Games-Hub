// ===========================================
// Ibrahim City - Main Game
// ===========================================

import { World } from "./world.js";
import { Player } from "./player.js";
import { Robbery } from "./robbery.js";
import { Police } from "./police.js";
import { Vehicles } from "./vehicles.js";
class Game {

    constructor() {

        this.world = null;
        this.player = null;

        this.clock = new THREE.Clock();

        this.start();

    }

    start() {

        console.log("Starting Ibrahim City...");

        this.world = new World();

        this.player = new Player(this.world);

        this.update();

    }

    update() {

        requestAnimationFrame(() => this.update());

        const delta = this.clock.getDelta();

        this.player.update(delta);

        this.world.update(delta);

    }

}

window.addEventListener("load", () => {

    new Game();

});
