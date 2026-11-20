import Ymir from "ymir";
import Titan from "titan";
import { FEAT_OFF_REEL, FEAT_REEL_POST_WIN, FEAT_REEL_PRE_WIN, FEAT_REEL_SPIN } from "ymir/src/features/sg-feature-manager";

export class GAMEGameInterface extends Ymir.SGGameInterface {

    featureTypeMap = {
        "Reels": FEAT_REEL_SPIN,
        "bigBooty": FEAT_REEL_PRE_WIN,
        "chestAward": FEAT_REEL_PRE_WIN,
        "giantChestFreespins": FEAT_OFF_REEL,
        "largeChests": FEAT_OFF_REEL,
        "wheel": FEAT_REEL_POST_WIN
    }

    constructor(wsURL) {
        super(wsURL);
    
        this.wildCashLocked = null;
        this.krakenFeatureFinished = false;
        this.freespinsFinished = false;
        this.freespinTypeFeatures = ["giantChestFreespins"];
        this.setChestSymbolId();
    }

    createEventHandlers() {
        return [
            new Ymir.EventHandlers.SGButtonInteractionHandler(this),
            new Ymir.EventHandlers.SGSpinCompleteHandler(this),
            new Ymir.EventHandlers.SGWinsDisplayedHandler(this),
            new Ymir.EventHandlers.SGWinAnimCompleteHandler(this),
            new Ymir.EventHandlers.SGBettingChangeHandler(this),
            new Ymir.EventHandlers.SGIntroCompleteHandler(this),
            new Ymir.EventHandlers.SGRealityCheckCompleteHandler(this),
            new Ymir.EventHandlers.SGStartAutoplayHandler(this),
            new Ymir.EventHandlers.SGAutoplayCheckResponseHandler(this)
        ];
    }

    initResponse(event) {
        this.reel6 = Titan.Core.engine.stageManager.getObjectById("reel6");        

        this.modifyResponse(event.game.view.model, true);
        super.initResponse(event);
    }

    startResponse(event) {
        this.modifyResponse(event.game.view.model);
        
        this.wildCashLocked = null;

        Titan.Core.engine.schedule(new Titan.Event.Event("playLogoAnim"));
        Titan.Core.engine.schedule(new Titan.Event.Event("newGameCycleStart"));

        super.startResponse(event);
    }

    updateResponse(event) {
        this.modifyResponse(event.game.view.model);
        super.updateResponse(event);
    }

    modifyResponse(model, resume = false) {
        this.handleWildCash(model);
        this.handleLockedChest(model, resume);
        this.removeInactiveFeatures(model);
        this.applyFeatureProperties(model);
        this.handleWheel(model);
        this.renameFeatures(model);
    }

    // This is likely the only method you might want to keep from `modifyResponse`, the rest are very specific to Kraken
    applyFeatureProperties(model) {
        for (const featureId in model.features) {
            const feature = model.features[featureId];
            feature.pt = this.featureTypeMap[featureId];
            feature.tw = model.tw;
            feature.currentWin = model.tw;
        }
    }

    handleWheel(model) {
        const {wheel} = model.features;
        if (!wheel) {
            return;
        }

        wheel.pt = wheel.wheelIndex > -1 ? FEAT_REEL_PRE_WIN : FEAT_REEL_POST_WIN;
        if (wheel.status.includes("complete") && model.allowedEvent === "end") {
            model.bets[0].wins = [];
        }
    }

    handleWildCash(model) {
        const {largeChests, chestAward, giantChestFreespins} = model.features;

        if (!giantChestFreespins) {
            return;
        }

        giantChestFreespins.currentWin = model.tw;

        if (largeChests && giantChestFreespins.locked && !largeChests.locked) {
            largeChests.locked = giantChestFreespins.locked;
        }

        if (!giantChestFreespins.status.includes("complete")) {
            giantChestFreespins.currentWin -= giantChestFreespins.win / 100;
            return;
        }

        chestAward.freespinsTotalWin = model.tw;

        model.bets[0].wins = [];
        this.addLockedChest(model);
        this.activateWildCashAward(model, giantChestFreespins, chestAward, largeChests);

        delete model.features.largeChests;

        let totalWildCash = 0;
        for (let index = 0; index < chestAward.chestWins.length; index++) {
            totalWildCash += chestAward.chestWins[index].mult * model.ts;                    
        }

        giantChestFreespins.currentWin -= totalWildCash;

        chestAward.status = ["complete"];
        chestAward.noOfFreeSpins = model.features.giantChestFreespins.freeSpinsAwarded;

        Titan.Core.engine.schedule(new Titan.Event.Event("stopWinLineDisplay"));
    }

    handleLockedChest(model, resume) {
        const {features} = model;

        if (!this.giantChestActive(model)) {
            return;
        }
    
        this.testAddFeature(model, resume);
        this.addLockedChest(model);
    }

    removeInactiveFeatures(model) {
        const {features} = model;

        const newFeatures = {};
        for (const key in features) {
            if (features[key].status.includes("inactive")) {
                continue;
            }

            newFeatures[key] = features[key];
            if (features[key].features) {
                this.removeInactiveFeatures(features[key]);
            }
        }

        model.features = newFeatures;
    }

    renameFeatures(model) {
        const {features} = model;

        const renamedFeatures = {};
        const featuresToRename = {
            "chestAward": "ACashAward",
            "largeChests": "BLargeChests"
        }

        for (const key in features) {
            const renameTo = featuresToRename[key] ?? key;
            renamedFeatures[renameTo] = features[key];
        }

        model.features = renamedFeatures;
    }

    startResume() {
        const {model} = this.game.view;

        if (model.features.bigBooty) {
            Titan.Engine.schedule(new Titan.Event.Event("inKrakenFeature"));            
        }

        super.startResume();
    }

    start() {
        const {engine} = Titan.Core;
        const {Event} = Titan.Event;

        super.start();

        engine.schedule(new Event("removeWildCashAwardChests"));
        engine.schedule(new Event("disableSymbolPopup"));
        engine.schedule(new Event("closeButtonPopup"));        
        engine.schedule(new Event("displaySpinMessage"));
    }

    end() {
        if (this.game.view.model.features.bigBooty) {
            this.krakenFeatureFinished = true;
        }
        if (this.game.view.model.features.giantChestFreespins) {
            this.freespinsFinished = true;
        }

        super.end();
    }

    endResponse(event) {
        let reels = event.game.view.model.features.Reels.reels;
        reels.forEach((reel, REEL_INDEX) => {
            reel.si.forEach((symbolId, SYMBOL_INDEX) => {
                if (symbolId === 60) {
                    event.game.view.model.features.Reels.reels[REEL_INDEX].si[SYMBOL_INDEX] = 71;
                }
                if (this.wildCashLocked !== null) {
                    if (this.wildCashLocked[REEL_INDEX][SYMBOL_INDEX] !== "None") {
                        event.game.view.model.features.Reels.reels[REEL_INDEX].si[SYMBOL_INDEX] = 71;
                    }                    
                }
            })
        })

        if (this.skippingCycle === false && this.isAutoplaying === false && event.game.view.model.tw === 0 && this.krakenFeatureFinished === false && this.freespinsFinished === false) {
            Titan.Core.engine.schedule(new Titan.Event.Event("idleMessage"));
        }

        if (this.krakenFeatureFinished) {
            Titan.Core.engine.schedule(new Titan.Event.Event("featureCompleteMessage"));
        }

        if (this.freespinsFinished) {
            Titan.Core.engine.schedule(new Titan.Event.Event("freespinsCompleteMessage"));
        }

        this.krakenFeatureFinished = false;
        this.freespinsFinished = false;

        let endResponsePopupGridEvent = new Titan.Event.Event("endResponsePopupGrid");
        endResponsePopupGridEvent.game = event.game;
        Titan.Core.engine.schedule(endResponsePopupGridEvent);

        let showBB = new Titan.Event.Event("showFeatureButton");
        showBB.featureButtonId = "buyBonusOpenButton";
        Titan.Core.engine.schedule(showBB);
        Titan.Core.engine.schedule(new Titan.Event.Event("enableSymbolPopup"));
        Titan.Core.engine.schedule(new Titan.Event.Event("resetGameFeatures"));

        super.endResponse(event);
    }

    onUpdateResponseComplete(event, model) {
        const shouldSpin = this.shouldSpinOnUpdate(model);
        if (shouldSpin) {
            this.canSkipSpinCycle = false;
            this.spinReels(model);
        } else {
            Titan.Core.engine.schedule(new Titan.Event.Event("spinComplete"));
        }
    }

    shouldSpinOnUpdate(model) {
        return this.giantChestActive(model);
    }

    giantChestActive(model) {
        const {Reels, giantChestFreespins} = model.features;
        return giantChestFreespins && Reels && giantChestFreespins.freeSpinsAvailable !== giantChestFreespins.freeSpinsAwarded;
    }

    testAddFeature(model, resume) {
        const {Reels, largeChests} = model.features;

        if (Reels) {
            const {reels} = Reels;
            reels.forEach((reel, ri) => {
                reel.si.forEach((symbolId, si) => {
                    if (symbolId === 60) {
                        reels[ri].si[si] = 71;
                    }
                })
            })
        }

        if (!largeChests || ((!largeChests.chests || largeChests.chests.length === 0) && !largeChests.anticipate)) {
            Titan.Core.engine.schedule(new Titan.Event.Event("hideGiantReels"));
            return;
        }

        const giantReels = [
            {abv: [60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60], si: [60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60], blw:[60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60], id: 5}
        ]

        const showGiantReels = new Titan.Event.Event("showGiantReels");
        showGiantReels.resume = resume;
        Titan.Core.engine.schedule(showGiantReels);

        let updateBelowSymbols = true;
        for (let i = 0; i < largeChests.chests.length; i++ ) {
            let currentChest = largeChests.chests[i];
            giantReels.forEach(reel => {
                let chestSymbolId = this.getChestSymbolId(currentChest.w,currentChest.h);
                if (currentChest.y < 0) {
                    let y = Math.abs(currentChest.y);
                    y = y - 1;
                    reel.abv[currentChest.x + (y * 5)] = chestSymbolId;
                } else {
                    reel.si[currentChest.x + (currentChest.y * 5)] = chestSymbolId;
                }
            });

            if (!this.checkToUpdateGiantBelow(currentChest) && updateBelowSymbols) {
                updateBelowSymbols = false;
            }
        }

        if (updateBelowSymbols) {
            let belowGiantReels = this.reel6.pickSpinSymbols();
            belowGiantReels.forEach((reel, ri) => {
                reel.reverse();
                reel.forEach((symbolId, si) => {
                    if (symbolId > 0) {
                        giantReels[0].blw[ri + (si * 5)] = symbolId + 60;
                    }
                });
            });
        }

        if (model.features["giantChestFreespins"].freeSpinsAvailable === 0) {
            largeChests.status = ["complete"];
        } else {
            largeChests.status = ["active"];
        }
        model.features.largeChests = largeChests;
        model.features.chestAward.chests = largeChests.chests;

        giantReels.forEach(giantReel => {
            model.features.Reels.reels.push(giantReel);
        });
    }

    setChestSymbolId() {
        this.symbolMap = new Map();
        this.symbolMap.set(this.getKey(1, 1), 61);
        this.symbolMap.set(this.getKey(2, 2), 62);
        this.symbolMap.set(this.getKey(2, 3), 63);
        this.symbolMap.set(this.getKey(3, 2), 64);
        this.symbolMap.set(this.getKey(3, 3), 65);
        this.symbolMap.set(this.getKey(4, 3), 66);
        this.symbolMap.set(this.getKey(5, 3), 67);
    }

    checkToUpdateGiantBelow(currentChest) {
        if ((currentChest.y >= 1 && currentChest.h === 3) || (currentChest.y >= 2 && currentChest.h === 2)) {
            return false;
        }
        return true;
    }

    getChestSymbolId(width,height) {
        return this.symbolMap.get(this.getKey(width,height));
    }

    getKey(width, height) {
        return `${width}x${height}`;
    }

    addLockedChest(model) {
        const {giantChestFreespins} = model.features;
        if (!giantChestFreespins.locked) {
            return;
        }

        if (!model.features.largeChests) {
            model.features.largeChests = {};
        }

        const {largeChests} = model.features;

        largeChests.locked = giantChestFreespins.locked;
        largeChests.chestWins = model.features.chestAward.chestWins || [];
        largeChests.status = [giantChestFreespins.freeSpinsAvailable === 0 && giantChestFreespins.status.includes("complete") ? "complete" : "update"];
    }

    activateWildCashAward(model, wildCashFeature, wildCashAward, chestsFeature) {
        const {giantChestFreespins, chestAward, largeChests} = model.features;

        if (!chestAward) {
            return;
        }

        if (chestAward.chestWins && chestAward.chestWins.length > 0) {
            chestAward.locked = giantChestFreespins.locked;
            chestAward.tw = model.tw;
            chestAward.noOfFreeSpins = giantChestFreespins.freeSpinsAwarded;
            chestAward.freespinsTotalWin = giantChestFreespins.tw;
            chestAward.status = ["update"];
        }

        if (giantChestFreespins.locked) {
            this.wildCashLocked = wildCashFeature.locked;
        }
    }
}
