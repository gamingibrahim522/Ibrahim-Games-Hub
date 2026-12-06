import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

export class Player {

    constructor(world){

        this.world = world;

        this.speed = 20;
        this.runSpeed = 35;
        this.jumpForce = 15;

        this.health = 100;
        this.armor = 100;

        this.money = 0;

        this.wantedLevel = 0;

        this.weapon = "None";

        this.isRunning = false;
        this.isJumping = false;
        this.inVehicle = false;

        this.keys = {};

        this.createPlayer();

        this.createCamera();

        this.controls();

    }

    createPlayer(){

        this.mesh = new THREE.Group();

        const body = new THREE.Mesh(

            new THREE.CapsuleGeometry(1,2,8,16),

            new THREE.MeshStandardMaterial({
                color:0x00aaff
            })

        );

        body.castShadow = true;

        this.mesh.add(body);

        this.mesh.position.set(0,2,0);

        this.world.scene.add(this.mesh);

    }

    createCamera(){

        this.camera = new THREE.PerspectiveCamera(

            75,

            window.innerWidth/window.innerHeight,

            0.1,

            3000

        );

        this.camera.position.set(0,6,12);

    }

    controls(){

        window.addEventListener("keydown",(e)=>{

            this.keys[e.key.toLowerCase()] = true;

        });

        window.addEventListener("keyup",(e)=>{

            this.keys[e.key.toLowerCase()] = false;

        });

    }

    movement(delta){

        let speed = this.speed;

        if(this.keys["shift"]){

            speed = this.runSpeed;

        }

        if(this.keys["w"]) this.mesh.position.z -= speed*delta;

        if(this.keys["s"]) this.mesh.position.z += speed*delta;

        if(this.keys["a"]) this.mesh.position.x -= speed*delta;

        if(this.keys["d"]) this.mesh.position.x += speed*delta;

    }

    updateCamera(){

        this.camera.position.lerp(

            new THREE.Vector3(

                this.mesh.position.x,

                this.mesh.position.y+6,

                this.mesh.position.z+12

            ),

            0.1

        );

        this.camera.lookAt(this.mesh.position);

    }

    interact(){

        if(this.keys["e"]){

            console.log("Interaction");

        }

    }

    update(delta){

        this.movement(delta);

        this.updateCamera();

        this.interact();

    }

}
