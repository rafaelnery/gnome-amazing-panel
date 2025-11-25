/**
 * Icon enumeration for GNOME Shell extension icons.
 *
 * This enum defines all available icon names that can be used throughout the extension.
 * Each enum value corresponds to an SVG file in the assets/icons/ directory following
 * the naming pattern: `{name}-symbolic.svg`
 *
 * @example
 * ```typescript
 * import { ICON } from '../types/icons';
 *
 * const iconName = ICON.SMILE; // "smile"
 * ```
 */
export enum ICON {
  SMILE = "smile",
  STAR = "star"
}

/**
 * A collection of icon definitions.
 *
 * @remarks
 * This type represents an array of ICON objects, typically used for managing
 * multiple icon configurations or definitions within the application.
 */
export type ICONS = ICON[];

/**
 * An array containing all available icon values from the ICON enumeration.
 * This list can be used for iteration, validation, or providing a complete set of available icons.
 *
 * @example
 * ```typescript
 * // Iterate through all available icons
 * IconList.forEach(icon => console.log(icon));
 *
 * // Check if an icon exists
 * const isValidIcon = IconList.includes(someIcon);
 * ```
 */
export const IconList = Object.values(ICON);
