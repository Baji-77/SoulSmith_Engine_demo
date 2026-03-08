export default class InputSystem{

constructor(){

this.keys = {}

window.addEventListener("keydown",(e)=>{

this.keys[e.key] = true

})

window.addEventListener("keyup",(e)=>{

this.keys[e.key] = false

})

}

update(){

}

}