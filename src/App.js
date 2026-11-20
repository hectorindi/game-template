window.pixi = require("pixi.js");

import Titan from "titan";
import Hyperion from "hyperion";
import Ymir from "ymir";
import Game from "./Game.js";
import { GameMain } from "./GameMain.js";

Titan.Core.initializeExt(
    {
        web: "./json/config.json$(ver)",
        tablet: "./json/config.json$(ver)",
        ipad: "./json/config.json$(ver)",
        mobile: "./json/config.json$(ver)",
    },
    [Titan, Hyperion, Ymir, Game],
    function () {
        let game = new GameMain();
        game.startup(game.load, Titan.Core.engine.content.mainload, true);
    }
);
