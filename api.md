<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/api.md) -->
<!-- The below content is automatically added from ./../docs/api.md -->

# auro-sidenav

The `auro-sidenav` element provides users a way to create navigational interfaces on the left-hand
side of a page to navigate to separate pages or different sections within the same page.

### Properties and attributes

| Properties | Attributes | Modifiers | Type    | Default | Description                                                                    |
| ---------- | ---------- | --------- | ------- | ------- | ------------------------------------------------------------------------------ |
| static     | static     |           | boolean |         | When applied, the sidenav will expand to an open state and can't be collapsed. |

### Methods

| Name     | Parameters                                                           | Return | Description                                       |
| -------- | -------------------------------------------------------------------- | ------ | ------------------------------------------------- |
| register | `name` (string) - The name of the element that you want to register. |        | This will register this element with the browser. |

### Slots

| Name      | Description                                                                                         |
| --------- | --------------------------------------------------------------------------------------------------- |
| (default) | Default slot of the sidenav. Please construct using `auro-sidenavitems` and `auro-sidenavsections`. |
| ariaLabel | Defines what to use as the `aria-label` of the sidenav.                                             |
| heading   | Defines what to use as the header of the sidenav.                                                   |

# auro-sidenavitem

The `auro-sidenavitem` element can be used to create a link within the `auro-sidenav`.

### Properties and attributes

| Properties | Attributes | Modifiers | Type   | Default | Category | Description                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------- | ---------- | --------- | ------ | ------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| href       | href       |           | string |         | behavior | Sets the address the link goes to, such as `/trips` or `https://www.alaskaair.com` (the link's `href`). Without a usable `href`, a standard or `nav` link without a `role` shows its content as plain text, and a `cta` link renders as a button.<br><br>Security: a `javascript:`, `data:`, or `vbscript:` address could run code, so the link drops it, but don't pass untrusted input as `href`.                   |
| target     | target     |           | string |         | behavior | Sets where the linked page opens, such as `_blank` for a new tab or `_self` for the current tab (the link's `target`). When the link has a usable `href`, `_blank` also adds an icon after the content: a new-window icon for links to the same site, or an external-link icon for other sites. Links count as another site unless the hostname matches exactly, so `www.` and other subdomains count as other sites. |

### Methods

| Name     | Parameters                                                           | Return | Description                                       |
| -------- | -------------------------------------------------------------------- | ------ | ------------------------------------------------- |
| register | `name` (string) - The name of the element that you want to register. |        | This will register this element with the browser. |

### Slots

| Name      | Description                                         |
| --------- | --------------------------------------------------- |
| (default) | The link's visible content: text, an icon, or both. |

### CSS shadow parts

| Name       | Description                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------- |
| link       | The inner `<a>` element, rendered when the link has a usable `href` or a `role`, unless `type` is `cta`.              |
| targetIcon | The new-window or external-link icon shown after the content when `target="_blank"` and the link has a usable `href`. |

### CSS custom properties

| Name                                                    | Relevant when    | Description                                                                              |
| ------------------------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------- |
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

The `auro-sidenavsection` element can be used to create an accordion of `auro-sidenavitems` within the `auro-sidenav`.

### Properties and attributes

| Properties | Attributes | Modifiers | Type    | Default | Description                                                         |
| ---------- | ---------- | --------- | ------- | ------- | ------------------------------------------------------------------- |
| expandUp   | expandup   |           | boolean |         | Reveals the expanded content above the trigger instead of below it. |
|            | alignright |           | boolean |         | Aligns the trigger to the right edge of the accordion's container.  |

### Methods

| Name     | Parameters                                                           | Return | Description                                                                                                                                       |
| -------- | -------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| focus    | None                                                                 |        | Moves keyboard focus to the accordion's trigger (the header that expands/collapses the accordion).                                                |
| register | `name` (string) - The name of the element that you want to register. |        | This will register this element with the browser.                                                                                                 |
| toggle   | None                                                                 |        | Expands the accordion if it's collapsed, or collapses it if it's expanded, and fires `toggleExpanded`. Works even when the accordion is disabled. |

### Events

| Name           | Description                                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| toggleExpanded | Fires when someone expands or collapses the accordion, or when `toggle()` is called. Doesn't fire when `expanded` is set directly. `detail.expanded` holds the new state. |

### Slots

| Name      | Description                                                                                                                                     |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| (default) | The content revealed when the accordion expands.                                                                                                |
| trigger   | The text or content shown in the trigger, such as a short heading. Use presentational content only, because the trigger is a native `<button>`. |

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

| Name                                     | Description                                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| --ds-auro-accordion-content-border-color | Color of the left border beside the expanded content. Applies only when `emphasis` is set.        |
| --ds-auro-accordion-group-border-color   | Color of the divider below each accordion in a group. Applies only inside `auro-accordion-group`. |
| --ds-auro-accordion-trigger-border-color | Color of the trigger's border, including the ring shown when the trigger has keyboard focus.      |
| --ds-auro-accordion-trigger-color        | Color of the trigger text.                                                                        |
| --ds-auro-accordion-trigger-icon-color   | Color of the chevron icon.                                                                        |
<!-- AURO-GENERATED-CONTENT:END -->

## Sidenav Item

The `<auro-sidenavitem>` element is an [extension](https://lit.dev/docs/components/defining/) of `<auro-hyperlink>` element. All of the [auro-hyperlink API](https://auro.alaskaair.com/components/auro/hyperlink/api) are therefore exposed through the `auro-sidenavitem`.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/sidenavitem.html) -->
<!-- The below content is automatically added from ../apiExamples/sidenavitem.html -->
<auro-sidenav static>
<span slot="heading">Airlines</span>
<auro-sidenavitem href="/" target="_blank">Alaska Airlines</auro-sidenavitem>
<auro-sidenavitem href="https://www.aa.com/" target="_blank">American Airlines</auro-sidenavitem>
<auro-sidenavitem href="https://www.britishairways.com/" target="_blank">British Airways</auro-sidenavitem>
<auro-sidenavitem href="https://www.jal.co.jp/" target="_blank">Japan Airlines</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/sidenavitem.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/sidenavitem.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
  &lt;span slot="heading"&gt;Airlines&lt;/span&gt;
  &lt;auro-sidenavitem href="/" target="_blank"&gt;Alaska Airlines&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.aa.com/" target="_blank"&gt;American Airlines&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.britishairways.com/" target="_blank"&gt;British Airways&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.jal.co.jp/" target="_blank"&gt;Japan Airlines&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Sidenav Section

The `<auro-sidenav>` element uses `<auro-sidenavsection>` elements to create sections and layers in the navigation. The `<auro-sidenavsection>` element is an extension of the `<auro-accordion>` element, you will need to supply a `trigger` slot for its children as well as the `<auro-sidenavitem>` elements. The `<auro-sidenav>` element will automatically apply the `chevron` and `fluid` attributes to the `<auro-sidenavsection>` elements.

The `<auro-sidenavitem>` elements will automatically be styled as tiered children in the `<auro-sidenav>` element.

Please [refer to the auro-accordion documentation](https://auro.alaskaair.com/components/auro/accordion/api) if you wish to use any of its additional attributes or functionality.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/sidenavsection.html) -->
<!-- The below content is automatically added from ../apiExamples/sidenavsection.html -->
<auro-sidenav static>
<span slot="heading">Helpful links</span>
<auro-sidenavsection>
<span slot="trigger">Reservations</span>
<auro-sidenavitem href="/content/travel-info/accessible-services/airport-accessibility">Is it safe to fly with my pet?</auro-sidenavitem>
<auro-sidenavitem href="/booking/reservation-lookup">Why are certain breeds prohibited from flying in the cargo compartment?</auro-sidenavitem>
</auro-sidenavsection>
<auro-sidenavsection>
<span slot="trigger">Hotels, cars, and rides</span>
<auro-sidenavitem target="_blank" href="https://www.alaskaair.com/hotels/user/reservations">Hotel reservations</auro-sidenavitem>
<auro-sidenavitem target="_blank" href="https://www.alaskaair.com/car-rental/manage">Car reservations</auro-sidenavitem>
</auro-sidenavsection>
<auro-sidenavsection>
<span slot="trigger">Animals</span>
<auro-sidenavitem href="/content/travel-info/pets">Booking pet travel</auro-sidenavitem>
<auro-sidenavitem href="/content/travel-info/policies/pets-traveling-with-pets/banfield-qa">Pet travel FAQ</auro-sidenavitem>
</auro-sidenavsection>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/sidenavsection.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/sidenavsection.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
  &lt;span slot="heading"&gt;Helpful links&lt;/span&gt;
  &lt;auro-sidenavsection&gt;
    &lt;span slot="trigger"&gt;Reservations&lt;/span&gt;
    &lt;auro-sidenavitem href="/content/travel-info/accessible-services/airport-accessibility"&gt;Is it safe to fly with my pet?&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="/booking/reservation-lookup"&gt;Why are certain breeds prohibited from flying in the cargo compartment?&lt;/auro-sidenavitem&gt;
  &lt;/auro-sidenavsection&gt;
  &lt;auro-sidenavsection&gt;
    &lt;span slot="trigger"&gt;Hotels, cars, and rides&lt;/span&gt;
    &lt;auro-sidenavitem target="_blank" href="https://www.alaskaair.com/hotels/user/reservations"&gt;Hotel reservations&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem target="_blank" href="https://www.alaskaair.com/car-rental/manage"&gt;Car reservations&lt;/auro-sidenavitem&gt;
  &lt;/auro-sidenavsection&gt;
  &lt;auro-sidenavsection&gt;
    &lt;span slot="trigger"&gt;Animals&lt;/span&gt;
    &lt;auro-sidenavitem href="/content/travel-info/pets"&gt;Booking pet travel&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="/content/travel-info/policies/pets-traveling-with-pets/banfield-qa"&gt;Pet travel FAQ&lt;/auro-sidenavitem&gt;
  &lt;/auro-sidenavsection&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Property & Attribute Examples

### Selected

The `<auro-sidenav>` element supports using the `selected` attribute on `<auro-sidenavitem>` element to designate an item as active.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/selected.html) -->
<!-- The below content is automatically added from ../apiExamples/selected.html -->
<auro-sidenav static>
<span slot="heading">Favorite In-Flight Meal</span>
<auro-sidenavitem>Signature Fruit & Cheese Platter</auro-sidenavitem>
<auro-sidenavitem selected>The Jetsetter's Jam Sandwich</auro-sidenavitem>
<auro-sidenavitem>Northwest Deli Picnic Pack</auro-sidenavitem>
<auro-sidenavitem>Mediterranean Tapas Picnic Pack</auro-sidenavitem>
<auro-sidenavitem>Kid's Choice Picnic Pack</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/selected.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/selected.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
  &lt;span slot="heading"&gt;Favorite In-Flight Meal&lt;/span&gt;
  &lt;auro-sidenavitem&gt;Signature Fruit &amp; Cheese Platter&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem selected&gt;The Jetsetter's Jam Sandwich&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem&gt;Northwest Deli Picnic Pack&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem&gt;Mediterranean Tapas Picnic Pack&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem&gt;Kid's Choice Picnic Pack&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Static

The `<auro-sidenav>` element uses the attribute `static` to toggle on/off accordion functionality with the navigation header. This can be both static and dynamic. Look at the "Set Up" section on the component landing page for more information on dynamic usage.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/static.html) -->
<!-- The below content is automatically added from ../apiExamples/static.html -->
<auro-sidenav static>
<span slot="heading">Collapsible side navigation (click to toggle)</span>
<auro-sidenavitem href="/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
<auro-sidenavitem href="/content/travel-info/policies/pets-traveling-with-pets/pets-in-cabin">Pets in cabin</auro-sidenavitem>
<auro-sidenavitem href="/content/travel-info/policies/pets-traveling-with-pets/pets-in-baggage-compartment">Pets in baggage compartment</auro-sidenavitem>
<auro-sidenavitem href="/content/travel-info/policies/pets-traveling-hawaii">Traveling to Hawaii</auro-sidenavitem>
<auro-sidenavitem href="/content/travel-info/policies/pets-traveling-international" target="_blank">International travel with pets</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/static.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/static.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
    &lt;span slot="heading"&gt;Collapsible side navigation (click to toggle)&lt;/span&gt;
    &lt;auro-sidenavitem href="/content/travel-info/pets"&gt;Pet travel overview&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="/content/travel-info/policies/pets-traveling-with-pets/pets-in-cabin"&gt;Pets in cabin&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="/content/travel-info/policies/pets-traveling-with-pets/pets-in-baggage-compartment"&gt;Pets in baggage compartment&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="/content/travel-info/policies/pets-traveling-hawaii"&gt;Traveling to Hawaii&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="/content/travel-info/policies/pets-traveling-international" target="_blank"&gt;International travel with pets&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Slot Examples

### Aria Label

The `ariaLabel` slot defines what to use as the aria-label of the sidenav.

**Note:** Do not use the `aria-label` attribute on the `auro-sidenav` element itself. This will be ignored in favor of the `ariaLabel` slot.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/aria-label.html) -->
<!-- The below content is automatically added from ../apiExamples/aria-label.html -->
<auro-sidenav static>
<span slot="ariaLabel">History of Alaska Airlines</span>
<auro-sidenavitem href="/content/about-us/history">Historical overview</auro-sidenavitem>
<auro-sidenavitem href="/content/about-us/history/history-by-decade">History by decade</auro-sidenavitem>
<auro-sidenavitem href="/content/about-us/history/pioneers">Alaska Airlines pioneers</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/aria-label.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/aria-label.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
  &lt;span slot="ariaLabel"&gt;History of Alaska Airlines&lt;/span&gt;
  &lt;auro-sidenavitem href="/content/about-us/history"&gt;Historical overview&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="/content/about-us/history/history-by-decade"&gt;History by decade&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="/content/about-us/history/pioneers"&gt;Alaska Airlines pioneers&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Heading

The `heading` slot defines what to use as the header of the sidenav.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/heading.html) -->
<!-- The below content is automatically added from ../apiExamples/heading.html -->
<auro-sidenav static>
<span slot="heading">History of Alaska Airlines</span>
<auro-sidenavitem href="/content/about-us/history">Historical overview</auro-sidenavitem>
<auro-sidenavitem href="/content/about-us/history/history-by-decade">History by decade</auro-sidenavitem>
<auro-sidenavitem href="/content/about-us/history/pioneers">Alaska Airlines pioneers</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/heading.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/heading.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
  &lt;span slot="heading"&gt;History of Alaska Airlines&lt;/span&gt;
  &lt;auro-sidenavitem href="/content/about-us/history"&gt;Historical overview&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="/content/about-us/history/history-by-decade"&gt;History by decade&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="/content/about-us/history/pioneers"&gt;Alaska Airlines pioneers&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## CSS Shadow Part Examples

<!-- Add all CSS Shadow Part examples here, remove section if none exist -->

## Common Usage Patterns & Functional Examples

### Responsive

The following example is a responsive sidenav that will trigger the `static` attribute on window resize.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/responsive.html) -->
<!-- The below content is automatically added from ./../apiExamples/responsive.html -->
<auro-sidenav id="collapsible-example">
<span slot="heading">Responsive Sidenav</span>
<auro-sidenavitem href="/content/about-us/history">Historical overview</auro-sidenavitem>
<auro-sidenavitem href="/content/about-us/history/history-by-decade">History by decade</auro-sidenavitem>
<auro-sidenavitem href="/content/about-us/history/pioneers">Alaska Airlines pioneers</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/responsive.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/responsive.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav id="collapsible-example"&gt;
  &lt;span slot="heading"&gt;Responsive Sidenav&lt;/span&gt;
  &lt;auro-sidenavitem href="/content/about-us/history"&gt;Historical overview&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="/content/about-us/history/history-by-decade"&gt;History by decade&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="/content/about-us/history/pioneers"&gt;Alaska Airlines pioneers&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Restyle Component with CSS Variables

The component may be restyled by changing the values of the following token(s).

<!-- Remove section if component does not have any component specific tokens -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../src/styles/tokens.scss) -->
<!-- The below code snippet is automatically added from ./../src/styles/tokens.scss -->

<pre class="language-scss"><code class="language-scss">@use "@aurodesignsystem/design-tokens/dist/themes/alaska/SCSSVariables--alaska" as v;
&#10;:host {
  --ds-auro-sidenav-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-sidenavitem-border-bottom-color: var(--ds-basic-color-border-divider, #{v.$ds-basic-color-border-divider});
  --ds-auro-sidenavitem-border-left-color: var(--ds-advanced-color-state-selected, #{v.$ds-advanced-color-state-selected});
  --ds-auro-sidenavitem-icon-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-sidenavsection-border-color: var(--ds-basic-color-border-divider, #{v.$ds-basic-color-border-divider});
  --ds-auro-sidenavsection-icon-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});;
  --ds-auro-sidenavsection-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-sidenavsection-trigger-background-hover-color: var(--ds-advanced-color-state-background-hover, #{v.$ds-advanced-color-state-background-hover});
  --ds-auro-sidenavsection-trigger-border-color: transparent;
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
