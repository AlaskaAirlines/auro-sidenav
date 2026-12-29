// Copyright (c) 2026 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

import { AuroAccordion } from "@aurodesignsystem/auro-accordion/class";
import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";
import colorSectionsCss from "./styles/color-sections.scss";
import styleSectionsCss from "./styles/style-sections.scss";
import tokensCss from "./styles/tokens.scss";

/**
 * A group of links in `auro-sidenav` that expands and collapses, built on `auro-accordion`.
 *
 * Key capabilities:
 *
 * - **Groups links**: Put `auro-sidenavitem` elements in the default slot and the section's heading in the `trigger` slot.
 * - **Expands and collapses**: Activating the trigger shows or hides the links.
 * - **Fills its container**: The section always fills the width of its container.
 * - **Shows a chevron in the sidenav**: Inside `auro-sidenav`, each section gets a chevron automatically.
 *
 * Example:
 *
 * ```html
 * <auro-sidenav static>
 *   <auro-sidenavsection>
 *     <span slot="trigger">FAQ</span>
 *     <auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
 *   </auro-sidenavsection>
 * </auro-sidenav>
 * ```
 *
 * @summary An expandable group of links for `auro-sidenav`, built on `auro-accordion`.
 *
 * @cssprop --ds-auro-sidenavsection-border-color - Color of the border below each section.
 * @cssprop --ds-auro-sidenavsection-icon-color - Color of the chevron icon in a section's trigger.
 * @cssprop --ds-auro-sidenavsection-text-color - Color of the text in a section's trigger.
 * @cssprop --ds-auro-sidenavsection-trigger-background-hover-color - Background color of a section's trigger when you hover over it.
 * @cssprop --ds-auro-sidenavsection-trigger-border-color - Color of the border around a section's trigger, including when it has keyboard focus.
 *
 * @customElement auro-sidenavsection
 *
 * Force a list of inherited auro-accordion properties to be hidden from the generated documentation.
 * @forcePrivate {'alignRight', 'alignright', 'chevron', 'disabled', 'emphasis', 'expandUp', 'expandup', 'expanded', 'grouped', 'variant'}
 */
export class AuroSideNavSection extends AuroAccordion {
  static get styles() {
    const styles = AuroAccordion.styles;
    return [...styles, styleSectionsCss, colorSectionsCss, tokensCss];
  }

  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-sidenavsection"] - The tag name to register the element under.
   *
   * @example
   * AuroSideNavSection.register("custom-sidenavsection"); // Registers the element as <custom-sidenavsection>.
   */
  static register(name = "auro-sidenavsection") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(
      name,
      AuroSideNavSection,
    );
  }
}
