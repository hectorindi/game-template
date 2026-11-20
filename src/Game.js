import { GameMain } from "./GameMain";
import { GAMEGatewayContents } from "./gateways/GAMEGatewayContents";
import { GAMEBonusIntro } from "./gateways/GAMEBonusIntro";
import { FreespinOutro } from "./gateways/FreespinOutro";
import { GAMEGameIntroManager } from "./intro/GAMEGameIntroManager";
import { GAMEReelManager } from "./reels/GAMEReelManager";
import { GAMESymbol } from "./reels/GAMESymbol";
import { GAMESymbolBackground } from "./reels/GAMESymbolBackground";
import { GAMEBaseReel } from "./reels/GAMEBaseReel";
import { GAMEBigWinCoreManager } from "./wins/GAMEBigWinCoreManager";
import { GAMEBigWinObject } from "./wins/GAMEBigWinObject";
import { GAMEWinManager } from "./wins/GAMEWinManager";

import { GAMEFreeSpins } from "./features/freespins/GAMEFreeSpins";
import { GAMEFeatureManager } from "./features/managers/GAMEFeatureManager";

import { AnnounceWheelSymbols } from "./features/AnnounceWheelSymbols";
import { ChestsBGOverlay } from "./features/ChestsBGOverlay";
import { ChestsOverlay } from "./features/ChestsOverlay";
import { GAMEGiantReel } from "./features/GAMEGiantReel";
import { GAMEGiantSymbol } from "./features/GAMEGiantSymbol";
import { GAMEKrakenTrail } from "./features/GAMEKrakenTrail";
import { GAMEWheel } from "./features/GAMEWheel";
import { GAMEWheelSegments } from "./features/GAMEWheelSegments";
import { ReleaseTheKraken } from "./features/ReleaseTheKraken";
import { Tentacles } from "./features/Tentacles";
import { WildCashAward } from "./features/WildCashAward";

const exported = () => {
    return {
        name: "__IGX_NAME__",
        version: "__IGX_VERSION__",
        GameMain,
        GAMEGameIntroManager,
        GAMEReelManager,
        GAMESymbol,
        GAMESymbolBackground,
        GAMEBaseReel,
        GAMEBigWinCoreManager,
        GAMEBigWinObject,
        GAMEWinManager,
        
        GAMEGatewayContents,
        GAMEBonusIntro,
        FreespinOutro,
    
        GAMEFreeSpins,
        GAMEFeatureManager,
        // Game-specific features, likely not required in most games
        AnnounceWheelSymbols,
        ChestsBGOverlay,
        ChestsOverlay,
        GAMEGiantReel,
        GAMEGiantSymbol,
        GAMEKrakenTrail,
        GAMEWheel,
        GAMEWheelSegments,
        ReleaseTheKraken,
        Tentacles,
        WildCashAward,
    };
};

export default exported();
