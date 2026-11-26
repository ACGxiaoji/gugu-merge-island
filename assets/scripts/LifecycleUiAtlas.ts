export type LifecycleUiPhase = 'shared' | 'loading' | 'start' | 'battle' | 'hex' | 'result';

export interface LifecycleUiAtlasSpec {
    lifecycle: LifecycleUiPhase;
    mapPath: string;
}

export interface LifecycleUiFrameRef {
    atlasId: string;
}

export const LIFECYCLE_UI_ATLAS_SPECS: Record<string, LifecycleUiAtlasSpec> = {
    "ui_lifecycle_battle_0": {
        "lifecycle": "battle",
        "mapPath": "art/atlas/ui_lifecycle_battle_0_map"
    },
    "ui_lifecycle_battle_1": {
        "lifecycle": "battle",
        "mapPath": "art/atlas/ui_lifecycle_battle_1_map"
    },
    "ui_lifecycle_battle_2": {
        "lifecycle": "battle",
        "mapPath": "art/atlas/ui_lifecycle_battle_2_map"
    },
    "ui_lifecycle_hex_0": {
        "lifecycle": "hex",
        "mapPath": "art/atlas/ui_lifecycle_hex_0_map"
    },
    "ui_lifecycle_hex_1": {
        "lifecycle": "hex",
        "mapPath": "art/atlas/ui_lifecycle_hex_1_map"
    },
    "ui_lifecycle_hex_2": {
        "lifecycle": "hex",
        "mapPath": "art/atlas/ui_lifecycle_hex_2_map"
    },
    "ui_lifecycle_hex_3": {
        "lifecycle": "hex",
        "mapPath": "art/atlas/ui_lifecycle_hex_3_map"
    },
    "ui_lifecycle_loading_0": {
        "lifecycle": "loading",
        "mapPath": "art/atlas/ui_lifecycle_loading_0_map"
    },
    "ui_lifecycle_result_0": {
        "lifecycle": "result",
        "mapPath": "art/atlas/ui_lifecycle_result_0_map"
    },
    "ui_lifecycle_shared_0": {
        "lifecycle": "shared",
        "mapPath": "art/atlas/ui_lifecycle_shared_0_map"
    },
    "ui_lifecycle_shared_1": {
        "lifecycle": "shared",
        "mapPath": "art/atlas/ui_lifecycle_shared_1_map"
    },
    "ui_lifecycle_start_0": {
        "lifecycle": "start",
        "mapPath": "art/atlas/ui_lifecycle_start_0_map"
    }
};

export const LIFECYCLE_UI_FRAME_INDEX: Record<string, LifecycleUiFrameRef> = {
    "art/ui/ui_component_question_mark": {
        "atlasId": "ui_lifecycle_battle_0"
    },
    "art/ui/ui_button_pause": {
        "atlasId": "ui_lifecycle_battle_1"
    },
    "art/ui/ui_button_text_evolve": {
        "atlasId": "ui_lifecycle_battle_1"
    },
    "art/ui/ui_button_text_deploy": {
        "atlasId": "ui_lifecycle_battle_1"
    },
    "art/ui/ui_button_text_restart": {
        "atlasId": "ui_lifecycle_battle_1"
    },
    "art/ui/ui_button_text_hatch": {
        "atlasId": "ui_lifecycle_battle_1"
    },
    "art/ui/ui_button_text_rehatch": {
        "atlasId": "ui_lifecycle_battle_1"
    },
    "art/ui/ui_button_restart": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_button_deploy": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_button_evolve": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_button_hatch": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_chick_card_frame": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age1_tribal_era_badge": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age3_rainbow_component_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age3_cheese_component_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age2_charcoal_skewer_component_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age3_fries_food_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age2_honey_hammer_component_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age2_grill_era_badge": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age1_feed_bag_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age3_fastfood_stove_era_badge": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age2_hug_pepper_component_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age1_special_stone_hammer_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age2_grilled_corn_food_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_minimap_player_base_marker": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_minimap_unit_marker": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age1_special_fire_seed_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_empty_deploy_marker": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age2_coal_dump_component_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_minimap_frontline_marker": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_minimap_enemy_base_marker": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age3_delivery_component_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_resume_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_deploy_cooldown_gate_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_age1_special_horn_crown_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_pause_icon": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_chick_deploy_slot": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_chick_button_food": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_chick_progress_track": {
        "atlasId": "ui_lifecycle_battle_2"
    },
    "art/ui/ui_hex_refresh_chip": {
        "atlasId": "ui_lifecycle_hex_0"
    },
    "art/ui/ui_hex_blue_white_porcelain_shatter_f4": {
        "atlasId": "ui_lifecycle_hex_1"
    },
    "art/ui/ui_hex_blue_white_porcelain_shatter_f3": {
        "atlasId": "ui_lifecycle_hex_1"
    },
    "art/ui/ui_hex_blue_white_porcelain_shatter_f2": {
        "atlasId": "ui_lifecycle_hex_1"
    },
    "art/ui/ui_hex_blue_white_porcelain_shatter_f1": {
        "atlasId": "ui_lifecycle_hex_1"
    },
    "art/ui/ui_hex_stone_trough_shatter_f3": {
        "atlasId": "ui_lifecycle_hex_1"
    },
    "art/ui/ui_hex_stone_trough_shatter_f1": {
        "atlasId": "ui_lifecycle_hex_1"
    },
    "art/ui/ui_hex_stone_trough_shatter_f2": {
        "atlasId": "ui_lifecycle_hex_2"
    },
    "art/ui/ui_hex_iron_lunchbox_crumple_f1": {
        "atlasId": "ui_lifecycle_hex_2"
    },
    "art/ui/ui_hex_iron_lunchbox_crumple_f2": {
        "atlasId": "ui_lifecycle_hex_2"
    },
    "art/ui/ui_hex_refresh_chip_shatter_f3": {
        "atlasId": "ui_lifecycle_hex_2"
    },
    "art/ui/ui_hex_refresh_chip_shatter_f2": {
        "atlasId": "ui_lifecycle_hex_2"
    },
    "art/ui/ui_hex_refresh_chip_shatter_f4": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_refresh_chip_shatter_f1": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_stone_trough_shatter_f4": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_iron_lunchbox_crumple_f3": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_iron_lunchbox_crumple_f4": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_blue_white_porcelain_dish_frame": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_stone_trough_frame": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_vintage_iron_lunchbox_frame": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_refresh_chip_fragment_f1": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_refresh_chip_fragment_f3": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_refresh_chip_fragment_f5": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_refresh_chip_fragment_f4": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_refresh_chip_fragment_f7": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_refresh_chip_fragment_f2": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_hex_refresh_chip_fragment_f6": {
        "atlasId": "ui_lifecycle_hex_3"
    },
    "art/ui/ui_loading_hatch_done": {
        "atlasId": "ui_lifecycle_loading_0"
    },
    "art/ui/ui_result_victory_badge": {
        "atlasId": "ui_lifecycle_result_0"
    },
    "art/ui/ui_result_defeat_badge": {
        "atlasId": "ui_lifecycle_result_0"
    },
    "art/ui/ui_hex_economy_feed_scoop": {
        "atlasId": "ui_lifecycle_shared_0"
    },
    "art/ui/ui_loading_track_filled": {
        "atlasId": "ui_lifecycle_shared_0"
    },
    "art/ui/ui_loading_track_empty": {
        "atlasId": "ui_lifecycle_shared_0"
    },
    "art/ui/ui_popup_panel_wood_chick": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_settings_age1_stone_gear": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_settings_age2_ember_gear": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_settings_age3_kraft_gear": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_button_generic": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_hex_random_chicken_icon": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_hex_bombing_chicken_icon": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_hex_hatch_egg_icon": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_kitchen_small_stove": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_hex_quickened_chick_icon": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_hex_active_skill_icon": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_hex_special_mixed_icon": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_loading_egg": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_hex_chicken_light_icon": {
        "atlasId": "ui_lifecycle_shared_1"
    },
    "art/ui/ui_collection_book_icon": {
        "atlasId": "ui_lifecycle_start_0"
    },
    "art/ui/ui_start_cookie_pressed": {
        "atlasId": "ui_lifecycle_start_0"
    },
    "art/ui/ui_start_cookie_normal": {
        "atlasId": "ui_lifecycle_start_0"
    }
};

export const LIFECYCLE_UI_SKIPPED_LARGE_ASSETS = [
    "ui_battle_info_board.png",
    "ui_battle_info_board_underlay.png",
    "ui_common_warm_kitchen_bg.png",
    "ui_game_scene_backdrop.png",
    "ui_game_scene_backdrop_age1.png",
    "ui_game_scene_backdrop_age2.png",
    "ui_hex_battle_food_combat_icon.png",
    "ui_hex_choice_hint.png",
    "ui_hex_choice_title.png",
    "ui_loading_egg_track.png",
    "ui_result_speech_bubble.png",
    "ui_start_chick_orbit.png",
    "ui_start_foodtown_bubble.png",
    "ui_start_title.png",
    "ui_title_cover_foodtown_background.png",
    "ui_title_cover_foodtown_subject.png"
] as const;
