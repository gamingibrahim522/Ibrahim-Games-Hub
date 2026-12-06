// ==========================================
// Ibrahim City - Robbery System
// robbery.js
// ==========================================

export class Robbery {

    constructor(world, player, police) {

        this.world = world;
        this.player = player;
        this.police = police;

        this.active = false;
        this.type = null;
        this.timeLeft = 0;
        this.reward = 0;

        this.bankPosition = { x:120, z:100 };
        this.shopPosition = { x:40, z:-80 };
        this.atmPosition = { x:-50, z:60 };

    }

    distance(pos){

        const dx = this.player.mesh.position.x - pos.x;
        const dz = this.player.mesh.position.z - pos.z;

        return Math.sqrt(dx*dx + dz*dz);

    }

    startBankRobbery(){

        if(this.active) return;

        if(this.distance(this.bankPosition) > 8){

            console.log("Go near the Bank.");
            return;

        }

        this.active = true;
        this.type = "BANK";
        this.timeLeft = 45;
        this.reward = 5000;

        console.log("🏦 Bank Robbery Started");

        this.police.addWanted(3);

    }

    startShopRobbery(){

        if(this.active) return;

        if(this.distance(this.shopPosition) > 6){

            console.log("Go near the Shop.");
            return;

        }

        this.active = true;
        this.type = "SHOP";
        this.timeLeft = 20;
        this.reward = 1200;

        console.log("🏪 Shop Robbery Started");

        this.police.addWanted(1);

    }

    startATMRobbery(){

        if(this.active) return;

        if(this.distance(this.atmPosition) > 5){

            console.log("Go near the ATM.");
            return;

        }

        this.active = true;
        this.type = "ATM";
        this.timeLeft = 12;
        this.reward = 600;

        console.log("🏧 ATM Robbery Started");

        this.police.addWanted(2);

    }

    completeRobbery(){

        this.player.money += this.reward;

        console.log(
            "Mission Complete | Reward: $" + this.reward
        );

        this.active = false;
        this.type = null;
        this.reward = 0;
        this.timeLeft = 0;

    }

    cancelRobbery(){

        console.log("Robbery Failed");

        this.active = false;
        this.type = null;
        this.reward = 0;
        this.timeLeft = 0;

    }

    update(delta){

        if(this.player.keys["1"]){

            this.startBankRobbery();
            this.player.keys["1"] = false;

        }

        if(this.player.keys["2"]){

            this.startShopRobbery();
            this.player.keys["2"] = false;

        }

        if(this.player.keys["3"]){

            this.startATMRobbery();
            this.player.keys["3"] = false;

        }

        if(!this.active) return;

        this.timeLeft -= delta;

        if(this.timeLeft <= 0){

            this.completeRobbery();

        }

    }

}
