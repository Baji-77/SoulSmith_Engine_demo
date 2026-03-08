export default class RenderSystem{

constructor(ctx,sceneManager){

this.ctx = ctx
this.scene = sceneManager

this.bg = new Image()
this.bg.src = this.scene.background

this.playerImg = new Image()
this.playerImg.src = this.scene.player.sprite

}

render(){

this.ctx.clearRect(0,0,800,500)

this.ctx.drawImage(this.bg,0,0,800,500)

this.ctx.drawImage(
this.playerImg,
this.scene.player.x,
this.scene.player.y,
100,
200
)

}

}