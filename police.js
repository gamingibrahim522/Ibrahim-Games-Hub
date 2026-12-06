import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

export class Police {

    constructor(world, player, vehicles) {

        this.world = world;
        this.player = player;
        this.vehicles = vehicles;

        this.policeUnits = [];
        this.maxPolice = 10;

        this.spawnPolice();

    }

    spawnPolice() {

        for (let i = 0; i < this.maxPolice; i++) {

            const officer = new THREE.Group();

            const body = new THREE.Mesh(

                new THREE.CapsuleGeometry(1,2,8,16),

                new THREE.MeshStandardMaterial({
                    color:0x0033ff
                })

            );

            body.castShadow = true;

            officer.add(body);

            officer.position.set(

                Math.random()*300-150,

                2,

                Math.random()*300-150

            );

            officer.userData = {

                speed:12,

                health:100,

                attackRange:15,

                active:false

            };

            this.world.scene.add(officer);

            this.policeUnits.push(officer);

        }

    }

    updateWanted(){

        const level = this.player.wantedLevel;

        this.policeUnits.forEach((police,index)=>{

            police.userData.active = index < level*2;

        });

    }

    chasePlayer(delta){

        this.policeUnits.forEach(police=>{

            if(!police.userData.active) return;

            const dir = new THREE.Vector3();

            dir.subVectors(

                this.player.mesh.position,

                police.position

            ).normalize();

            police.position.add(

                dir.multiplyScalar(

                    police.userData.speed*delta

                )

            );

        });

    }

    attackPlayer(){

        this.policeUnits.forEach(police=>{

            if(!police.userData.active) return;

            const d = police.position.distanceTo(this.player.mesh.position);

            if(d < police.userData.attackRange){

                this.player.health -= 0.2;

                if(this.player.health < 0)
                    this.player.health = 0;

            }

        });

    }

    loseWanted(delta){

        if(this.player.wantedLevel==0)
            return;

        let nearPolice=false;

        this.policeUnits.forEach(police=>{

            if(!police.userData.active)
                return;

            if(police.position.distanceTo(this.player.mesh.position)<60)
                nearPolice=true;

        });

        if(!nearPolice){

            if(!this.timer)
                this.timer=0;

            this.timer+=delta;

            if(this.timer>20){

                this.player.wantedLevel--;

                this.timer=0;

            }

        }else{

            this.timer=0;

        }

    }

    addWanted(level=1){

        this.player.wantedLevel+=level;

        if(this.player.wantedLevel>5)
            this.player.wantedLevel=5;

    }

    resetWanted(){

        this.player.wantedLevel=0;

    }

    update(delta){

        this.updateWanted();

        this.chasePlayer(delta);

        this.attackPlayer();

        this.loseWanted(delta);

    }

}
