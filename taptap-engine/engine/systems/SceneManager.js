export default class SceneManager{

constructor(config){

this.config = config

this.player = {
x: config.player.startPosition[0],
y: config.player.startPosition[1],
sprite: config.player.sprite
}

this.background = config.scene.background

}

update(){

}

}