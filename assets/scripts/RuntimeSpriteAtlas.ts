import {
    LIFECYCLE_UI_ATLAS_SPECS as UI_ATLAS_SPECS,
    LIFECYCLE_UI_FRAME_INDEX as UI_FRAME_INDEX,
    LifecycleUiAtlasSpec,
    LifecycleUiFrameRef,
} from './LifecycleUiAtlas';
import { BATTLE_ANIMATION_ATLAS_SPECS, BATTLE_ANIMATION_FRAME_INDEX } from './BattleAnimationAtlas';
import { DOG_CHICKEN_ATLAS_SPECS, DOG_CHICKEN_FRAME_INDEX } from './DogChickenAnimationAtlas';
import { AGE2_HIDDEN_ATLAS_SPECS, AGE2_HIDDEN_FRAME_INDEX } from './Age2HiddenAnimationAtlas';

export const LIFECYCLE_UI_ATLAS_SPECS: Record<string, LifecycleUiAtlasSpec> = {
    ...UI_ATLAS_SPECS,
    ...BATTLE_ANIMATION_ATLAS_SPECS,
    ...DOG_CHICKEN_ATLAS_SPECS,
    ...AGE2_HIDDEN_ATLAS_SPECS,
};

export const LIFECYCLE_UI_FRAME_INDEX: Record<string, LifecycleUiFrameRef> = {
    ...UI_FRAME_INDEX,
    ...BATTLE_ANIMATION_FRAME_INDEX,
    ...DOG_CHICKEN_FRAME_INDEX,
    ...AGE2_HIDDEN_FRAME_INDEX,
};
