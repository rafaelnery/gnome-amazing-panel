import Gio from "gi://Gio";
import { ICON, IconList } from "../types/icons";

/**
 * A singleton class that manages and caches icon instances for efficient icon loading and retrieval.
 *
 * The IconManager follows the singleton pattern to ensure a single instance manages all icons
 * throughout the application lifecycle. It loads SVG icons from the extension's assets directory
 * and caches them in memory to avoid repeated file system operations.
 *
 * Icons are loaded from SVG files following the naming convention: `{name}-symbolic.svg`
 * and are stored in a static map for fast retrieval using ICON enum values as keys.
 *
 * @example
 * ```typescript
 * // Initialize the icon manager with extension path
 * const iconManager = IconManager.mount('/path/to/extension');
 *
 * // Retrieve a cached icon
 * const icon = IconManager.get(ICON.SOME_ICON);
 * ```
 */
export default class IconManager {
  private static instance: IconManager;
  /**
   * A static map that caches icon instances to avoid repeated icon creation.
   * Maps ICON enum values to their corresponding Gio.Icon objects for efficient icon lookup and reuse.
   *
   * @static
   * @type {Map<ICON, Gio.Icon>}
   */
  private iconMap = new Map<ICON, Gio.Icon>();

  /**
   * Private constructor for the Icons class that initializes the icon map.
   *
   * Iterates through all predefined icon names and creates GIcon instances
   * from SVG files located in the extension's assets/icons directory.
   * Each icon file is expected to follow the naming pattern: `{name}-symbolic.svg`
   *
   * @param extPath - The absolute path to the extension directory
   * @private
   */
  private constructor(extPath: string) {
    for (const name of IconList) {
      const icon = Gio.icon_new_for_string(
        `${extPath}/assets/icons/${name}-symbolic.svg`
      );
      this.iconMap.set(name, icon);
    }
  }

  /**
   * Retrieves an icon from the icon map by its name.
   *
   * @param name - The name of the icon to retrieve from the ICON enum
   * @returns The icon associated with the given name, or undefined if not found
   */
  static get(name: ICON): Gio.Icon {
    return this.instance!.iconMap.get(name)!;
  }

  /**
   * Creates or retrieves the singleton instance of IconManager.
   *
   * @param extensionPath - The file system path to the extension directory
   * @returns The singleton IconManager instance
   */
  public static mount(extensionPath: string): IconManager {
    if (!IconManager.instance) {
      IconManager.instance = new IconManager(extensionPath);
    }

    return IconManager.instance;
  }
}
