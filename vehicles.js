import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

export class Vehicles {

    constructor(world, player){

        this.world = world;
        this.player = player;

        this.vehicles = [];
        this.currentVehicle = null;

        this.createSportsCar(20,0,20);
        this.createSportsCar(-40,0,50);
        this.createPoliceCar(100,0,-100);

    }

    createSportsCar(x,y,z){

        const car = new THREE.Group();

        const body = new THREE.Mesh(
            new THREE.BoxGeometry(4,1.2,8),
            new THREE.MeshStandardMaterial({
                color:0xff0000
            })
        );

        body.position.y = 1.2;

        car.add(body);

        for(let i=0;i<4;i++){

            const wheel = new THREE.Mesh(

                new THREE.CylinderGeometry(.6,.6,.5,20),

                new THREE.MeshStandardMaterial({
                    color:0x111111
                })

            );

            wheel.rotation.z = Math.PI/2;

            wheel.position.set(

                i<2?-1.8:1.8,

                .5,

                i%2?-2.5:2.5

            );

            car.add(wheel);

        }

        car.position.set(x,y,z);

        car.userData={
            type:"Sports",
            speed:0,
            maxSpeed:70,
            health:100
        };

        this.world.scene.add(car);

        this.vehicles.push(car);

    }

    createPoliceCar(x,y,z){

        const car = new THREE.Group();

        const body = new THREE.Mesh(

            new THREE.BoxGeometry(4,1.5,8),

            new THREE.MeshStandardMaterial({
                color:0xffffff
            })

        );

        body.position.y=1.2;

        car.add(body);

        const light=new THREE.Mesh(

            new THREE.BoxGeometry(.8,.3,.8),

            new THREE.MeshStandardMaterial({
                color:0x0000ff
            })

        );

        light.position.y=2;

        car.add(light);

        car.position.set(x,y,z);

        car.userData={
            type:"Police",
            speed:0,
            maxSpeed:80,
            health:200
        };

        this.world.scene.add(car);

        this.vehicles.push(car);

    }

    enterVehicle(){

        if(this.currentVehicle) return;

        for(const vehicle of this.vehicles){

            if(vehicle.position.distanceTo(this.player.mesh.position)<5){

                this.currentVehicle=vehicle;

                this.player.inVehicle=true;

                this.player.mesh.visible=false;

                console.log("Entered Vehicle");

                break;

            }

        }

    }

    exitVehicle(){

        if(!this.currentVehicle) return;

        this.player.mesh.visible=true;

        this.player.mesh.position.copy(this.currentVehicle.position);

        this.player.mesh.position.x+=3;

        this.player.inVehicle=false;

        this.currentVehicle=null;

        console.log("Exited Vehicle");

    }

    drive(delta){

        if(!this.currentVehicle) return;

        const keys=this.player.keys;

        const speed=this.currentVehicle.userData.maxSpeed;

        if(keys["w"])
            this.currentVehicle.position.z-=speed*delta;

        if(keys["s"])
            this.currentVehicle.position.z+=speed*delta;

        if(keys["a"])
            this.currentVehicle.rotation.y+=2*delta;

        if(keys["d"])
            this.currentVehicle.rotation.y-=2*delta;

        this.player.camera.position.lerp(

            new THREE.Vector3(

                this.currentVehicle.position.x,

                this.currentVehicle.position.y+8,

                this.currentVehicle.position.z+15

            ),

            0.1

        );

        this.player.camera.lookAt(this.currentVehicle.position);

    }

    update(delta){

        if(this.player.keys["f"]){

            if(this.currentVehicle)
                this.exitVehicle();
            else
                this.enterVehicle();

            this.player.keys["f"]=false;

        }

        this.drive(delta);

    }

}
