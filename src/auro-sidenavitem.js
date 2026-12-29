// Copyright (c) 2026 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

import { AuroHyperlink } from "@aurodesignsystem/auro-hyperlink/class";
import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";
import colorItemsCss from "./styles/color-items.scss";
import styleItemsCss from "./styles/style-items.scss";
import tokensCss from "./styles/tokens.scss";

/**
 * A navigation link for use inside `auro-sidenav`, built on `auro-hyperlink`.
 *
 * Key capabilities:
 *
 * - **Links to a page**: Set `href` and `target` as you would on a link.
 * - **Marks the current item**: Add `selected` to show the item as the current one.
 * - **Styles itself by level**: Inside `auro-sidenav`, the sidenav sets each item's tier, so nested items are styled as children.
 *
 * Example:
 *
 * ```html
 * <auro-sidenav static>
 *   <auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
 * </auro-sidenav>
 * ```
 *
 * @summary A navigation link for `auro-sidenav` with automatic tiers and a selected state.
 *
 * @attr {boolean} selected - Marks the item as the current one, shown with a colored left border and colored text. Inside `auro-sidenav`, clicking an item or pressing Enter on it moves `selected` to that item, unless the item has an `href`.
 *
 * @cssprop --ds-auro-sidenavitem-border-bottom-color - Color of the border below each link.
 * @cssprop --ds-auro-sidenavitem-border-left-color - Color of the left border on the selected link.
 * @cssprop --ds-auro-sidenavitem-icon-color - Color of icons in a link.
 *
 * @customElement auro-sidenavitem
 *
 * Force a list of inherited auro-hyperlink properties to be hidden from the generated documentation.
 * @forcePrivate {'appearance', 'download', 'fluid', 'layout', 'ondark', 'onDark', 'referrerpolicy', 'rel', 'role', 'safeUri', 'size', 'shape', 'type', 'variant'}
 */
export class AuroSideNavItem extends AuroHyperlink {
  static get styles() {
    const styles = AuroHyperlink.styles;
    return [...styles, styleItemsCss, colorItemsCss, tokensCss];
  }

  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-sidenavitem"] - The tag name to register the element under.
   *
   * @example
   * AuroSideNavItem.register("custom-sidenavitem"); // Registers the element as <custom-sidenavitem>.
   */
  static register(name = "auro-sidenavitem") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroSideNavItem);
  }
}
