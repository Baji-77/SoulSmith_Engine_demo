export default class GameLoop{

constructor(update){

this.update = update

}

start(){

const loop = ()=>{

this.update()

requestAnimationFrame(loop)

}

requestAnimationFrame(loop)

}

}