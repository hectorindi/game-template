import * as PIXI from "pixi.js";
import GameCore, { Utils } from "game-core";
import GameMain from "./GameMain";

// 1. Globals & logger setup before engine init
(window as any).pixi = PIXI;
Utils.Logger.configure({ method: "console" });

// 2. Attach anything to GameCore / engine before initialization if needed
const urlVariables = {};
const classDefs: Record<string, any> = {
  GameMain,
};

const configPaths = {
  web: "./json/config.json$(ver)",
  tablet: "./json/config.json$(ver)",
  ipad: "./json/config.json$(ver)",
  mobile: "./json/config.json$(ver)",
};

// 3. Initialize engine, then start the game once default content finishes loading
GameCore.initializeEngine(
  configPaths,
  urlVariables,
  classDefs,
  null, // or a canvas element if you have one ready
  () => {
    const game = new GameMain();
    game.startup(game.load, GameCore.engine?.content?.mainload, true);
  }
);