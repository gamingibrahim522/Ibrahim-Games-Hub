import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

export class World {

    constructor() {

        this.scene = new THREE.Scene();

        this.scene.background = new THREE.Color(0x87CEEB);

        this.objects = [];

        this.createGround();
        this.createRoads();
        this.createBuildings();
        this.createTrees();
        this.createBank();
        this.createPoliceStation();
        this.createHospital();

    }

    createGround() {

        const ground = new THREE.Mesh(

            new THREE.PlaneGeometry(1000,1000),

            new THREE.MeshStandardMaterial({
                color:0x4CAF50
            })

        );

        ground.rotation.x = -Math.PI/2;

        ground.receiveShadow = true;

        this.scene.add(ground);

    }

    createRoads(){

        const roadMat = new THREE.MeshStandardMaterial({
            color:0x303030
        });

        for(let i=-400;i<=400;i+=80){

            const road1 = new THREE.Mesh(

                new THREE.BoxGeometry(20,0.2,1000),

                roadMat

            );

            road1.position.set(i,0.1,0);

            this.scene.add(road1);

        }

        for(let i=-400;i<=400;i+=80){

            const road2 = new THREE.Mesh(

                new THREE.BoxGeometry(1000,0.2,20),

                roadMat

            );

            road2.position.set(0,0.1,i);

            this.scene.add(road2);

        }

    }

    createBuildings(){

        for(let i=0;i<200;i++){

            const h = 20 + Math.random()*80;

            const building = new THREE.Mesh(

                new THREE.BoxGeometry(20,h,20),

                new THREE.MeshStandardMaterial({

                    color:Math.random()*0xffffff

                })

            );

            building.position.x = Math.random()*900-450;

            building.position.z = Math.random()*900-450;

            building.position.y = h/2;

            this.scene.add(building);

            this.objects.push(building);

        }

    }

    createTrees(){

        for(let i=0;i<150;i++){

            const tree = new THREE.Group();

            const trunk = new THREE.Mesh(

                new THREE.CylinderGeometry(1,1,6),

                new THREE.MeshStandardMaterial({
                    color:0x8B4513
                })

            );

            trunk.position.y = 3;

            tree.add(trunk);

            const leaves = new THREE.Mesh(

                new THREE.SphereGeometry(4),

                new THREE.MeshStandardMaterial({
                    color:0x228B22
                })

            );

            leaves.position.y = 8;

            tree.add(leaves);

            tree.position.set(

                Math.random()*900-450,

                0,

                Math.random()*900-450

            );

            this.scene.add(tree);

        }

    }

    createBank(){

        const bank = new THREE.Mesh(

            new THREE.BoxGeometry(40,25,30),

            new THREE.MeshStandardMaterial({
                color:0xCCCCCC
            })

        );

        bank.position.set(120,12.5,100);

        bank.name = "BANK";

        this.scene.add(bank);

    }

    createPoliceStation(){

        const police = new THREE.Mesh(

            new THREE.BoxGeometry(35,20,35),

            new THREE.MeshStandardMaterial({
                color:0x3366ff
            })

        );

        police.position.set(-120,10,-100);

        police.name="POLICE";

        this.scene.add(police);

    }

    createHospital(){

        const hospital = new THREE.Mesh(

            new THREE.BoxGeometry(40,18,40),

            new THREE.MeshStandardMaterial({
                color:0xffffff
            })

        );

        hospital.position.set(180,9,-180);

        hospital.name="HOSPITAL";

        this.scene.add(hospital);

    }

    update(delta){

    }

}
