import GameLoop from "./GameLoop.js"
import ConfigLoader from "./ConfigLoader.js"

import RenderSystem from "../systems/RenderSystem.js"
import InputSystem from "../systems/InputSystem.js"
import SceneManager from "../systems/SceneManager.js"

export default class Engine{

constructor(configPath){

this.configPath = configPath

this.canvas = document.getElementById("gameCanvas")
this.ctx = this.canvas.getContext("2d")

}

async start(){

this.config = await ConfigLoader.load(this.configPath)

this.sceneManager = new SceneManager(this.config)

this.renderSystem = new RenderSystem(this.ctx,this.sceneManager)

this.inputSystem = new InputSystem()

this.loop = new GameLoop(this.update.bind(this))

this.loop.start()

}

update(){

this.inputSystem.update()

this.sceneManager.update()

this.renderSystem.render()

}

}