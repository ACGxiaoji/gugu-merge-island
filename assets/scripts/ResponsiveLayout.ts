export interface ScreenArea {
    x: number;
    y: number;
    width: number;
    height: number;
}

export const CAMP_UI_LIFT = 64;

export function calculateResponsiveLayout(width: number, height: number, safeArea: ScreenArea) {
    const left = Math.max(0, Math.min(width, safeArea.x));
    const bottom = Math.max(0, Math.min(height, safeArea.y));
    const right = Math.max(left + 1, Math.min(width, safeArea.x + safeArea.width));
    const top = Math.max(bottom + 1, Math.min(height, safeArea.y + safeArea.height));
    const scale = Math.min(1, (right - left) / 720, (top - bottom) / 1280);
    const centerX = (left + right - width) / 2;
    const centerY = (bottom + top - height) / 2;
    const extraHeight = Math.max(0, (top - bottom) / scale - 1280);
    return {
        width,
        height,
        scale,
        centerX,
        centerY,
        topOffset: top - height / 2 - 640 * scale,
        bottomOffset: bottom - height / 2 + 640 * scale,
        campOffset: bottom - height / 2 + (640 + CAMP_UI_LIFT) * scale,
        extraHeight,
        battlefieldScale: 1 + extraHeight / 570,
        battlefieldCenterY: 220,
        battleGroundY: 135 - extraHeight / 2 + 200 * extraHeight / 570,
        backdropScale: Math.max(width / 720, height / 1280),
    };
}
