// Copyright (c) 2026 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

/* eslint-disable lit/binding-positions, lit/no-invalid-html */

import { AuroAccordion } from "@aurodesignsystem/auro-accordion/class";
import { AuroDependencyVersioning } from "@aurodesignsystem/auro-library/scripts/runtime/dependencyTagVersioning.mjs";

import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";
// If using litElement base class
import { LitElement } from "lit";
import { html } from "lit/static-html.js";
import accordionVersion from "./accordionVersion.js";
import colorCss from "./styles/color.scss";
import styleCss from "./styles/style.scss";
import tokensCss from "./styles/tokens.scss";

/**
 * A navigation list for the side of a page that links to other pages or to sections of the same page.
 *
 * Key capabilities:
 *
 * - **Collapses by default**: Without `static`, the heading becomes a button that expands and collapses the links.
 * - **Stays open**: Add `static` to keep the links visible at all times.
 * - **Groups links**: Place `auro-sidenavsection` elements inside to group `auro-sidenavitem` links under a trigger.
 *
 * Example:
 *
 * ```html
 * <auro-sidenav static>
 *   <span slot="heading">Pet travel policies</span>
 *   <auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
 * </auro-sidenav>
 * ```
 *
 * @summary A side navigation list that can collapse into an accordion and group links into sections.
 * @customElement auro-sidenav
 *
 * @cssprop --ds-auro-sidenav-text-color - Color of the sidenav text.
 *
 * @csspart accordion-root - The `auro-accordion` element that wraps the heading and the links, rendered unless `static` is set. {@relevantWhen !static}
 *
 * @slot - The navigation links and sections, built with `auro-sidenavitem` and `auro-sidenavsection` elements. {@category ui}
 * @slot ariaLabel - Text that screen readers announce as the name of the navigation, such as "History of Alaska Airlines". Defaults to "Main". {@category a11y}
 * @slot heading - The heading shown above the links. When the sidenav isn't `static`, it's also the button that expands and collapses the links. {@category ui}
 */

// build the component class
export class AuroSideNav extends LitElement {
  constructor() {
    super();

    const versioning = new AuroDependencyVersioning();

    /**
     * @private
     */
    this.accordionTag = versioning.generateTag(
      "auro-accordion",
      accordionVersion,
      AuroAccordion,
    );

    /**
     * @private
     */
    this.runtimeUtils = new AuroLibraryRuntimeUtils();
  }

  static get properties() {
    return {

      /**
       * Keeps the sidenav open so it can't be collapsed. Without it, the heading becomes a button that expands and collapses the links.
       * @category behavior
       */
      static: {
        type: Boolean,
        reflect: true,
      },
    };
  }

  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-sidenav"] - The tag name to register the element under.
   *
   * @example
   * AuroSideNav.register("custom-sidenav"); // Registers the element as <custom-sidenav>.
   */
  static register(name = "auro-sidenav") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroSideNav);
  }

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute("role", "navigation");
    this.classList.add("body-lg");
  }

  static get styles() {
    return [styleCss, colorCss, tokensCss];
  }

  /**
   * Updates the tier of each `auro-sidenavitem` after the first render and when the slotted content changes.
   * @private
   */
  handleSlotChange() {
    /**
     * Recursively sets the tier of each `auro-sidenavitem` inside a node.
     * @param {Element} node - The element whose children to update.
     * @param {number} depth - The level of `node` in the sidenav, where the sidenav itself is 0.
     * @private
     */
    function handleSlotChangeHelper(node, depth) {
      for (const element of node.children) {
        if (element.tagName.includes("ITEM")) {
          element.setAttribute("tier", depth);
          if (depth > 0) {
            element.classList.add("body-default");
          } else {
            element.classList.add("body-lg");
          }
          if (!element.hasAttribute("href")) {
            element.setAttribute("role", "button");
          }
        } else if (element.tagName.includes("SECTION")) {
          element.setAttribute("chevron", true);
          element.setAttribute("fluid", true);
          handleSlotChangeHelper(element, depth + 1);
        }
      }
    }

    handleSlotChangeHelper(this, 0);
    this.initItems();
  }

  /**
   * Marks the clicked `auro-sidenavitem` as selected when it has no `href`.
   * @param {MouseEvent} event - The mousedown event.
   * @private
   */
  handleMouseDown(event) {
    const item = event.target;

    if (item.tagName.toLowerCase() !== "auro-sidenavitem") {
      return;
    }

    if (item.hasAttribute("href")) {
      return;
    }

    this.selectItem(item);
  }

  /**
   * Called when a key is pressed in the sidenav. Marks the focused `auro-sidenavitem` as selected when Enter is pressed and the item has no `href`.
   * @private
   * @param {KeyboardEvent} event - The keydown event from the browser.
   */
  handleKeyDown(event) {
    const item = event.target;

    // With Enter event, update selected item
    switch (event.key) {
      case "Enter":
        if (item.tagName.toLowerCase() !== "auro-sidenavitem") {
          return;
        }
        if (item.hasAttribute("href")) {
          return;
        }
        this.selectItem(item);
        break;
      default:
        break;
    }
  }

  /**
   * Finds the `auro-sidenavitem` elements in the sidenav and stores them for selection. This must re-run whenever slotted items change.
   * @private
   */
  initItems() {
    this.items = Array.from(
      this.querySelectorAll("auro-sidenavitem, [auro-sidenavitem]"),
    );
  }

  /**
   * Updates the items so that only the given item is selected.
   * @private
   * @param {Element} selectedItem - The item to select.
   */
  selectItem(selectedItem) {
    for (const item of this.items) {
      item.removeAttribute("selected");
    }
    selectedItem.setAttribute("selected", "");
  }

  firstUpdated() {
    // Add the tag name as an attribute if it is different than the component name
    this.runtimeUtils.handleComponentTagRename(this, "auro-sidenav");

    this.setAttribute("aria-label", this.runtimeUtils.getSlotText(this, "ariaLabel") || "Main");

    this.handleSlotChange();
    this.addEventListener("keydown", this.handleKeyDown);
    this.addEventListener("mousedown", this.handleMouseDown);
  }

  /**
   * Called after the component updates. When the sidenav isn't `static`, it listens for nested sections expanding and resizes the collapsed sidenav to fit. See [Lit `updated`](https://lit.dev/docs/components/lifecycle/#updated).
   * @param {Map<string | number | symbol, unknown>} changedProperties - A map of the changed properties and their previous values.
   * @returns {Promise<void>} The promise that resolves when the update is complete.
   * @override
   */
  async updated(changedProperties) {
    super.updated(changedProperties);
    await this.updateComplete;

    if (!this.static) {
      const sidenavMobileAccordion =
        this.shadowRoot.getElementById("accordion");
      if (sidenavMobileAccordion) {
        // #accordionContent is the farthest down we can drill in the DOM to still catch all nested accordion events
        const sidenavMobileAccordionContent =
          sidenavMobileAccordion.shadowRoot.querySelector(
            "div.componentWrapper > #accordionContent",
          );

        // Catch all nested accordion expansion events
        if (!sidenavMobileAccordionContent) {
          return;
        }
        sidenavMobileAccordionContent.addEventListener(
          "toggleExpanded",
          (event) => {
            const nestedAccordionElement = event.target;
            const nestedAccordionContent =
              nestedAccordionElement.shadowRoot.querySelector(
                "div.componentWrapper > #accordionContent",
              );

            // Set height to auto to allow expansion/contraction
            sidenavMobileAccordionContent.style.height = "auto";

            const onTransitionEnd = () => {
              // Transition is over, now update sidenav "root" accordion with correct height
              sidenavMobileAccordion.handleContentSlotChanges();
              // Make listener clean itself up
              nestedAccordionContent.removeEventListener(
                "transitionend",
                onTransitionEnd,
              );
            };

            nestedAccordionContent.addEventListener(
              "transitionend",
              onTransitionEnd,
            );
          },
        );
      }
    }
  }

  // function that renders the HTML and CSS into  the scope of the component
  render() {
    const sidebarContent = html`
      <span><slot class="heading-2xs" name="heading"></slot></span>
      <slot @slotchange="${this.handleSlotChange}"></slot>
    `;
    const sidebarContentCollapsable = html`
      <${this.accordionTag} id="accordion" part="accordion-root" chevron="none">
        <span slot="trigger"><slot class="heading-2xs" name="heading"></slot></span>
        <!-- Listen for inner accordions -->
        <slot @slotchange="${this.handleSlotChange}"></slot>
      </${this.accordionTag}>
    `;

    return html`
      <!-- Hidden slot for aria-label -->
      <slot name="ariaLabel" hidden @slotchange=${this.requestUpdate}></slot>

      ${this.static ? sidebarContent : sidebarContentCollapsable}
    `;
  }
}
