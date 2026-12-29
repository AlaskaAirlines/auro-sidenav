# auro-sidenav

A navigation list for the side of a page that links to other pages or to sections of the same page.

Key capabilities:

- **Collapses by default**: Without `static`, the heading becomes a button that expands and collapses the links.
- **Stays open**: Add `static` to keep the links visible at all times.
- **Groups links**: Place `auro-sidenavsection` elements inside to group `auro-sidenavitem` links under a trigger.

Example:

```html
<auro-sidenav static>
  <span slot="heading">Pet travel policies</span>
  <auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
</auro-sidenav>
```

### Properties and attributes

| Properties | Attributes | Modifiers | Type    | Default | Category | Description                                                                                                                     |
| ---------- | ---------- | --------- | ------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------- |
| static     | static     |           | boolean |         | behavior | Keeps the sidenav open so it can't be collapsed. Without it, the heading becomes a button that expands and collapses the links. |

### Methods

| Name     | Parameters                                                    | Return | Description                                              |
| -------- | ------------------------------------------------------------- | ------ | -------------------------------------------------------- |
| register | `name` (string) - The tag name to register the element under. |        | Registers the element with the browser under a tag name. |

### Slots

| Name      | Category | Description                                                                                                                    |
| --------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| (default) | ui       | The navigation links and sections, built with `auro-sidenavitem` and `auro-sidenavsection` elements.                           |
| heading   | ui       | The heading shown above the links. When the sidenav isn't `static`, it's also the button that expands and collapses the links. |
| ariaLabel | a11y     | Text that screen readers announce as the name of the navigation, such as "History of Alaska Airlines". Defaults to "Main".     |

### CSS shadow parts

| Name           | Relevant when | Description                                                                                         |
| -------------- | ------------- | --------------------------------------------------------------------------------------------------- |
| accordion-root | `!static`     | The `auro-accordion` element that wraps the heading and the links, rendered unless `static` is set. |

### CSS custom properties

| Name                         | Description                |
| ---------------------------- | -------------------------- |
| --ds-auro-sidenav-text-color | Color of the sidenav text. |

# auro-sidenavitem

A navigation link for use inside `auro-sidenav`, built on `auro-hyperlink`.

Key capabilities:

- **Links to a page**: Set `href` and `target` as you would on a link.
- **Marks the current item**: Add `selected` to show the item as the current one.
- **Styles itself by level**: Inside `auro-sidenav`, the sidenav sets each item's tier, so nested items are styled as children.

Example:

```html
<auro-sidenav static>
  <auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
</auro-sidenav>
```

### Properties and attributes

| Properties | Attributes | Modifiers | Type    | Default | Category | Description                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------- | ---------- | --------- | ------- | ------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| href       | href       |           | string  |         | behavior | Sets the address the link goes to, such as `/trips` or `https://www.alaskaair.com` (the link's `href`). Without a usable `href`, a standard or `nav` link without a `role` shows its content as plain text, and a `cta` link renders as a button.<br><br>Security: a `javascript:`, `data:`, or `vbscript:` address could run code, so the link drops it, but don't pass untrusted input as `href`.                   |
| target     | target     |           | string  |         | behavior | Sets where the linked page opens, such as `_blank` for a new tab or `_self` for the current tab (the link's `target`). When the link has a usable `href`, `_blank` also adds an icon after the content: a new-window icon for links to the same site, or an external-link icon for other sites. Links count as another site unless the hostname matches exactly, so `www.` and other subdomains count as other sites. |
|            | selected   |           | boolean |         |          | Marks the item as the current one, shown with a colored left border and colored text. Inside `auro-sidenav`, clicking an item or pressing Enter on it moves `selected` to that item, unless the item has an `href`.                                                                                                                                                                                                   |

### Methods

| Name     | Parameters                                                    | Return | Description                                              |
| -------- | ------------------------------------------------------------- | ------ | -------------------------------------------------------- |
| register | `name` (string) - The tag name to register the element under. |        | Registers the element with the browser under a tag name. |

### Slots

| Name      | Category | Description                                         |
| --------- | -------- | --------------------------------------------------- |
| (default) | ui       | The link's visible content: text, an icon, or both. |

### CSS shadow parts

| Name       | Description                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------- |
| link       | The inner `<a>` element, rendered when the link has a usable `href` or a `role`, unless `type` is `cta`.              |
| targetIcon | The new-window or external-link icon shown after the content when `target="_blank"` and the link has a usable `href`. |

### CSS custom properties

| Name                                                    | Relevant when    | Description                                                                              |
| ------------------------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------- |
| --ds-auro-sidenavitem-border-bottom-color               |                  | Color of the border below each link.                                                     |
| --ds-auro-sidenavitem-border-left-color                 |                  | Color of the left border on the selected link.                                           |
| --ds-auro-sidenavitem-icon-color                        |                  | Color of icons in a link.                                                                |
| --ds-auro-hyperlink-default-color-default               | `type !== 'cta'` | Text color of the link in its default state on light backgrounds.                        |
| --ds-auro-hyperlink-default-color-inverse               | `type !== 'cta'` | Text color of the link in its default state on dark backgrounds.                         |
| --ds-auro-hyperlink-default-container-color-default     | `type !== 'cta'` | Background color of the link in its default state on light backgrounds.                  |
| --ds-auro-hyperlink-default-container-color-inverse     | `type !== 'cta'` | Background color of the link in its default state on dark backgrounds.                   |
| --ds-auro-hyperlink-default-outline-color-default       | `type !== 'cta'` | Outline color of the link in its default state on light backgrounds.                     |
| --ds-auro-hyperlink-default-outline-color-inverse       | `type !== 'cta'` | Outline color of the link in its default state on dark backgrounds.                      |
| --ds-auro-hyperlink-default-border-color-default        | `type !== 'cta'` | Border color of the link in its default state on light backgrounds.                      |
| --ds-auro-hyperlink-default-border-color-inverse        | `type !== 'cta'` | Border color of the link in its default state on dark backgrounds.                       |
| --ds-auro-hyperlink-visited-color-default               | `type !== 'cta'` | Text color of the link after it has been visited on light backgrounds.                   |
| --ds-auro-hyperlink-visited-color-inverse               | `type !== 'cta'` | Text color of the link after it has been visited on dark backgrounds.                    |
| --ds-auro-hyperlink-visited-container-color-default     | `type !== 'cta'` | Background color of the link after it has been visited on light backgrounds.             |
| --ds-auro-hyperlink-visited-container-color-inverse     | `type !== 'cta'` | Background color of the link after it has been visited on dark backgrounds.              |
| --ds-auro-hyperlink-visited-outline-color-default       | `type !== 'cta'` | Outline color of the link after it has been visited on light backgrounds.                |
| --ds-auro-hyperlink-visited-outline-color-inverse       | `type !== 'cta'` | Outline color of the link after it has been visited on dark backgrounds.                 |
| --ds-auro-hyperlink-visited-border-color-default        | `type !== 'cta'` | Border color of the link after it has been visited on light backgrounds.                 |
| --ds-auro-hyperlink-visited-border-color-inverse        | `type !== 'cta'` | Border color of the link after it has been visited on dark backgrounds.                  |
| --ds-auro-hyperlink-focus-color-default                 | `type !== 'cta'` | Text color of the link when it has keyboard focus on light backgrounds.                  |
| --ds-auro-hyperlink-focus-color-inverse                 | `type !== 'cta'` | Text color of the link when it has keyboard focus on dark backgrounds.                   |
| --ds-auro-hyperlink-focus-container-color-default       | `type !== 'cta'` | Background color of the link when it has keyboard focus on light backgrounds.            |
| --ds-auro-hyperlink-focus-container-color-inverse       | `type !== 'cta'` | Background color of the link when it has keyboard focus on dark backgrounds.             |
| --ds-auro-hyperlink-focus-outline-color-default         | `type !== 'cta'` | Outline color of the link when it has keyboard focus on light backgrounds.               |
| --ds-auro-hyperlink-focus-outline-color-inverse         | `type !== 'cta'` | Outline color of the link when it has keyboard focus on dark backgrounds.                |
| --ds-auro-hyperlink-focus-border-color-default          | `type !== 'cta'` | Border color of the link when it has keyboard focus on light backgrounds.                |
| --ds-auro-hyperlink-focus-border-color-inverse          | `type !== 'cta'` | Border color of the link when it has keyboard focus on dark backgrounds.                 |
| --ds-auro-hyperlink-hover-color-default                 | `type !== 'cta'` | Text color of the link when you hover over it on light backgrounds.                      |
| --ds-auro-hyperlink-hover-color-inverse                 | `type !== 'cta'` | Text color of the link when you hover over it on dark backgrounds.                       |
| --ds-auro-hyperlink-hover-container-color-default       | `type !== 'cta'` | Background color of the link when you hover over it on light backgrounds.                |
| --ds-auro-hyperlink-hover-container-color-inverse       | `type !== 'cta'` | Background color of the link when you hover over it on dark backgrounds.                 |
| --ds-auro-hyperlink-hover-outline-color-default         | `type !== 'cta'` | Outline color of the link when you hover over it on light backgrounds.                   |
| --ds-auro-hyperlink-hover-outline-color-inverse         | `type !== 'cta'` | Outline color of the link when you hover over it on dark backgrounds.                    |
| --ds-auro-hyperlink-hover-border-color-default          | `type !== 'cta'` | Border color of the link when you hover over it on light backgrounds.                    |
| --ds-auro-hyperlink-hover-border-color-inverse          | `type !== 'cta'` | Border color of the link when you hover over it on dark backgrounds.                     |
| --ds-auro-hyperlink-nav-default-color-default           | `type !== 'cta'` | Text color of the navigation link in its default state on light backgrounds.             |
| --ds-auro-hyperlink-nav-default-color-inverse           | `type !== 'cta'` | Text color of the navigation link in its default state on dark backgrounds.              |
| --ds-auro-hyperlink-nav-default-container-color-default | `type !== 'cta'` | Background color of the navigation link in its default state on light backgrounds.       |
| --ds-auro-hyperlink-nav-default-container-color-inverse | `type !== 'cta'` | Background color of the navigation link in its default state on dark backgrounds.        |
| --ds-auro-hyperlink-nav-default-outline-color-default   | `type !== 'cta'` | Outline color of the navigation link in its default state on light backgrounds.          |
| --ds-auro-hyperlink-nav-default-outline-color-inverse   | `type !== 'cta'` | Outline color of the navigation link in its default state on dark backgrounds.           |
| --ds-auro-hyperlink-nav-default-border-color-default    | `type !== 'cta'` | Border color of the navigation link in its default state on light backgrounds.           |
| --ds-auro-hyperlink-nav-default-border-color-inverse    | `type !== 'cta'` | Border color of the navigation link in its default state on dark backgrounds.            |
| --ds-auro-hyperlink-nav-visited-color-default           | `type !== 'cta'` | Text color of the navigation link after it has been visited on light backgrounds.        |
| --ds-auro-hyperlink-nav-visited-color-inverse           | `type !== 'cta'` | Text color of the navigation link after it has been visited on dark backgrounds.         |
| --ds-auro-hyperlink-nav-visited-container-color-default | `type !== 'cta'` | Background color of the navigation link after it has been visited on light backgrounds.  |
| --ds-auro-hyperlink-nav-visited-container-color-inverse | `type !== 'cta'` | Background color of the navigation link after it has been visited on dark backgrounds.   |
| --ds-auro-hyperlink-nav-visited-outline-color-default   | `type !== 'cta'` | Outline color of the navigation link after it has been visited on light backgrounds.     |
| --ds-auro-hyperlink-nav-visited-outline-color-inverse   | `type !== 'cta'` | Outline color of the navigation link after it has been visited on dark backgrounds.      |
| --ds-auro-hyperlink-nav-visited-border-color-default    | `type !== 'cta'` | Border color of the navigation link after it has been visited on light backgrounds.      |
| --ds-auro-hyperlink-nav-visited-border-color-inverse    | `type !== 'cta'` | Border color of the navigation link after it has been visited on dark backgrounds.       |
| --ds-auro-hyperlink-nav-focus-color-default             | `type !== 'cta'` | Text color of the navigation link when it has keyboard focus on light backgrounds.       |
| --ds-auro-hyperlink-nav-focus-color-inverse             | `type !== 'cta'` | Text color of the navigation link when it has keyboard focus on dark backgrounds.        |
| --ds-auro-hyperlink-nav-focus-container-color-default   | `type !== 'cta'` | Background color of the navigation link when it has keyboard focus on light backgrounds. |
| --ds-auro-hyperlink-nav-focus-container-color-inverse   | `type !== 'cta'` | Background color of the navigation link when it has keyboard focus on dark backgrounds.  |
| --ds-auro-hyperlink-nav-focus-outline-color-default     | `type !== 'cta'` | Outline color of the navigation link when it has keyboard focus on light backgrounds.    |
| --ds-auro-hyperlink-nav-focus-outline-color-inverse     | `type !== 'cta'` | Outline color of the navigation link when it has keyboard focus on dark backgrounds.     |
| --ds-auro-hyperlink-nav-focus-border-color-default      | `type !== 'cta'` | Border color of the navigation link when it has keyboard focus on light backgrounds.     |
| --ds-auro-hyperlink-nav-focus-border-color-inverse      | `type !== 'cta'` | Border color of the navigation link when it has keyboard focus on dark backgrounds.      |
| --ds-auro-hyperlink-nav-hover-color-default             | `type !== 'cta'` | Text color of the navigation link when you hover over it on light backgrounds.           |
| --ds-auro-hyperlink-nav-hover-color-inverse             | `type !== 'cta'` | Text color of the navigation link when you hover over it on dark backgrounds.            |
| --ds-auro-hyperlink-nav-hover-container-color-default   | `type !== 'cta'` | Background color of the navigation link when you hover over it on light backgrounds.     |
| --ds-auro-hyperlink-nav-hover-container-color-inverse   | `type !== 'cta'` | Background color of the navigation link when you hover over it on dark backgrounds.      |
| --ds-auro-hyperlink-nav-hover-outline-color-default     | `type !== 'cta'` | Outline color of the navigation link when you hover over it on light backgrounds.        |
| --ds-auro-hyperlink-nav-hover-outline-color-inverse     | `type !== 'cta'` | Outline color of the navigation link when you hover over it on dark backgrounds.         |
| --ds-auro-hyperlink-nav-hover-border-color-default      | `type !== 'cta'` | Border color of the navigation link when you hover over it on light backgrounds.         |
| --ds-auro-hyperlink-nav-hover-border-color-inverse      | `type !== 'cta'` | Border color of the navigation link when you hover over it on dark backgrounds.          |

# auro-sidenavsection

A group of links in `auro-sidenav` that expands and collapses, built on `auro-accordion`.

Key capabilities:

- **Groups links**: Put `auro-sidenavitem` elements in the default slot and the section's heading in the `trigger` slot.
- **Expands and collapses**: Activating the trigger shows or hides the links.
- **Fills its container**: The section always fills the width of its container.
- **Shows a chevron in the sidenav**: Inside `auro-sidenav`, each section gets a chevron automatically.

Example:

```html
<auro-sidenav static>
  <auro-sidenavsection>
    <span slot="trigger">FAQ</span>
    <auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
  </auro-sidenavsection>
</auro-sidenav>
```

### Methods

| Name     | Parameters                                                    | Return | Description                                                                                                                                       |
| -------- | ------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| focus    | None                                                          |        | Moves keyboard focus to the accordion's trigger (the header that expands/collapses the accordion).                                                |
| register | `name` (string) - The tag name to register the element under. |        | Registers the element with the browser under a tag name.                                                                                          |
| toggle   | None                                                          |        | Expands the accordion if it's collapsed, or collapses it if it's expanded, and fires `toggleExpanded`. Works even when the accordion is disabled. |

### Events

| Name           | Description                                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| toggleExpanded | Fires when someone expands or collapses the accordion, or when `toggle()` is called. Doesn't fire when `expanded` is set directly. `detail.expanded` holds the new state. |

### Slots

| Name      | Category | Description                                                                                                                                     |
| --------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| (default) | ui       | The content revealed when the accordion expands.                                                                                                |
| trigger   | ui       | The text or content shown in the trigger, such as a short heading. Use presentational content only, because the trigger is a native `<button>`. |

### CSS shadow parts

| Name           | Description                                                            |
| -------------- | ---------------------------------------------------------------------- |
| accordion      | The wrapper around the trigger and the content.                        |
| chevron        | The chevron icon in the trigger. Doesn't exist when `chevron="none"`.  |
| content        | The container that holds the expanded content.                         |
| contentWrapper | The inner container around the expanded content that sets its padding. |
| trigger        | The button that expands and collapses the accordion.                   |
| triggerSlot    | The element that holds the content slotted into `trigger`.             |

### CSS custom properties

| Name                                                    | Description                                                                                       |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| --ds-auro-sidenavsection-border-color                   | Color of the border below each section.                                                           |
| --ds-auro-sidenavsection-icon-color                     | Color of the chevron icon in a section's trigger.                                                 |
| --ds-auro-sidenavsection-text-color                     | Color of the text in a section's trigger.                                                         |
| --ds-auro-sidenavsection-trigger-background-hover-color | Background color of a section's trigger when you hover over it.                                   |
| --ds-auro-sidenavsection-trigger-border-color           | Color of the border around a section's trigger, including when it has keyboard focus.             |
| --ds-auro-accordion-content-border-color                | Color of the left border beside the expanded content. Applies only when `emphasis` is set.        |
| --ds-auro-accordion-group-border-color                  | Color of the divider below each accordion in a group. Applies only inside `auro-accordion-group`. |
| --ds-auro-accordion-trigger-border-color                | Color of the trigger's border, including the ring shown when the trigger has keyboard focus.      |
| --ds-auro-accordion-trigger-color                       | Color of the trigger text.                                                                        |
| --ds-auro-accordion-trigger-icon-color                  | Color of the chevron icon.                                                                        |