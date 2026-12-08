import * as PIXI from "pixi.js";
import GameCore, { Utils } from "game-core";
import { GameMain } from "./GameMain";

(window as any).pixi = PIXI;
Utils.Logger.configure({ method: "console" });

const configPaths = {
  web: "./json/config.json$(ver)",
  tablet: "./json/config.json$(ver)",
  ipad: "./json/config.json$(ver)",
  mobile: "./json/config.json$(ver)",
};

const urlVariables: Record<string, any> = {};
const classDefs: Record<string, any> = {};

function setupBeforeGame(engine: any) {
  // Attach or configure game-specific things on `engine` here
  // right before `GameMain` is created and started.
  // Example:
  // engine.customService = ...;
}

GameCore.initializeEngine(
  configPaths,
  urlVariables,
  classDefs,
  null,
  () => {
    setupBeforeGame(GameCore.engine);

    const game: GameMain = new GameMain();
    game.startup(game.load, GameCore.engine?.content?.mainload, true, null);
  }
);