import St from "gi://St?version=14";
import { Extension } from "resource:///org/gnome/shell/extensions/extension.js";
import * as Main from "resource:///org/gnome/shell/ui/main.js";
import * as PanelMenu from "resource:///org/gnome/shell/ui/panelMenu.js";
import IconManager from "./lib/icon-manager";
import { ICON } from "./types/icons";

export default class ExampleExtension extends Extension {
  private _indicator: PanelMenu.Button | undefined;
  private _currentIcon = 0;
  private _icons = [ICON.SMILE, ICON.STAR];

  public enable() {
    IconManager.mount(this.path);

    this._indicator = new PanelMenu.Button(0.0, "example", false);

    const icon = new St.Icon({
      gicon: IconManager.get(this._icons[this._currentIcon]),
      style_class: "system-status-icon",
    });
    this._indicator.add_child(icon);

    // Add click handler to cycle through icons
    this._indicator.connect('button-press-event', () => {
      this._currentIcon = (this._currentIcon + 1) % this._icons.length;
      icon.gicon = IconManager.get(this._icons[this._currentIcon]);
    });

    Main.panel.addToStatusArea(this.uuid, this._indicator);
  }

  public disable() {
    if (!this._indicator) return;

    this._indicator.destroy();
    this._indicator = undefined;
  }
}
