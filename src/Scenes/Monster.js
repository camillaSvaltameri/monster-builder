class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;

        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        // body first
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_darkD.png");

        // horn/detail above head
        my.sprite.horn = this.add.sprite(this.bodyX + 10, this.bodyY - 112, "monsterParts", "detail_white_antenna_large.png");

        // arms
        my.sprite.armL = this.add.sprite(this.bodyX + 85, this.bodyY + 30, "monsterParts", "arm_darkB.png");
        my.sprite.armR = this.add.sprite(this.bodyX - 85, this.bodyY + 30, "monsterParts", "arm_darkB.png");
        my.sprite.armR.flipX = true;

        // legs
        my.sprite.legL = this.add.sprite(this.bodyX - 35, this.bodyY + 130, "monsterParts", "leg_blueD.png");
        my.sprite.legL.flipX = true;
        my.sprite.legR = this.add.sprite(this.bodyX + 35, this.bodyY + 130, "monsterParts", "leg_blueD.png");

        // face
        my.sprite.eye = this.add.sprite(this.bodyX, this.bodyY - 35, "monsterParts", "eye_cute_light.png");
        my.sprite.nose = this.add.sprite(this.bodyX, this.bodyY + 20, "monsterParts", "nose_brown.png");

        // mouths
        my.sprite.smile = this.add.sprite(this.bodyX, this.bodyY + 45, "monsterParts", "mouth_closed_happy.png");
        my.sprite.fangs = this.add.sprite(this.bodyX, this.bodyY + 45, "monsterParts", "mouth_closed_fangs.png");

        my.sprite.smile.visible = true;
        my.sprite.fangs.visible = false;
    }


        

    update() {
        let my = this.my;    // create an alias to this.my for readability

        // mouth switching
        if (Phaser.Input.Keyboard.JustDown(this.sKey)) {
            my.sprite.smile.visible = true;
            my.sprite.fangs.visible = false;
        }

        if (Phaser.Input.Keyboard.JustDown(this.fKey)) {
            my.sprite.smile.visible = false;
            my.sprite.fangs.visible = true;
        }

        // movement
        if (this.aKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x -= 2;
            }
        }

        if (this.dKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x += 2;
            }

        }
    }

}