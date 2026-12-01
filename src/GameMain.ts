const GAME_VER = 1.0;
const SERVER_VER = 1.1;
import {Slot} from "slot";


export class GameMain extends Slot {
    
    constructor()
    {
        super();
        // this.gameInterface = null;
        // this.freespinEndGameCycleDelay = 500; // ms

        // this.addInitializer(GameMain.prototype.initialize);
        // this.addFormatter(GameMain.prototype.format);
    }

    initialize()
    {
        // const ENGINE = Titan.Core.engine;

        // this.audioController = new Hyperion.AudioController();

        // let wsURL = ENGINE.content.getProperty("wsURL");

        // if (wsURL === null)
        // {
        //     Logger.error("failed to locate wsURL property in content configuration");

        //     return;
        // }

        // this.gameInterface = new GAMEGameInterface(wsURL);
        // this.gameInterface.serverInterface.setVersionNumbers(GAME_VER, SERVER_VER);
    }

    format(object) 
    {
        // if (object.freespinEndGameCycleDelay !== undefined) {
        //     this.freespinEndGameCycleDelay = object.freespinEndGameCycleDelay;
        // }
    }

    startup(loadFunc, object, loadSounds, onComplete)
    {
        // Overriding Hyperion.Hyperion.startup so sounds load correctly when
        // loadSounds is true.
        // const ENGINE = Titan.Core.engine;

        // let loadAudio = false;
        // let loadDelay = ENGINE.content.getProperty("preLoadDelay")

        // if (onComplete === undefined || onComplete === null)
        // {
        //     onComplete = this.loadComplete;
        // }

        // if (loadSounds === null || loadSounds === undefined)
        // {
        //     loadSounds = true;
        // }

        // if (loadDelay === null || loadDelay === undefined)
        // {
        //     loadDelay = 1;
        // }

        // this.processURLVariables();

        // let timer = new Titan.Utils.Timer(loadDelay, 1);

        // timer.addEventListener("complete", () => {
        //     let ev = new Titan.Event.Event("preLoadFinished");
        //     ENGINE.schedule(ev);
        //     loadAudio = true;
        //     if (Titan.Utils.Device.isHTML5AudioSupported() === true)
        //     {
        //         if (Titan.Utils.Device.isMobile() === true || Titan.Utils.Device.isTablet() === true)
        //         {
        //             loadAudio = loadSounds;
        //         }
        //     }
        //     else
        //     {
        //         loadAudio = false;
        //     }
        //     loadFunc(loadAudio, object, onComplete);
        // });

        // timer.start();
    }
}