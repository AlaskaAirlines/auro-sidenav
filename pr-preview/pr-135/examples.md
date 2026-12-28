## Basic

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-sidenav static>
<span slot="heading">Pet travel policies</span>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/pets-in-cabin">Pets in cabin</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/pets-in-baggage-compartment">Pets in baggage compartment</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-hawaii">Traveling to Hawaii</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-international" target="_blank">International travel with pets</auro-sidenavitem>
<auro-sidenavsection>
<span slot="trigger">FAQ</span>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa#safe-to-fly">Is it safe to fly with my pet?</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa#certain-breeds-prohibited">Why are certain breeds prohibited from flying in the cargo compartment?</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa#dog-info" target="_blank">Dogs</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa#cat-info" target="_blank">Cats</auro-sidenavitem>
</auro-sidenavsection>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
  &lt;span slot="heading"&gt;Pet travel policies&lt;/span&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets"&gt;Pet travel overview&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/pets-in-cabin"&gt;Pets in cabin&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/pets-in-baggage-compartment"&gt;Pets in baggage compartment&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-hawaii"&gt;Traveling to Hawaii&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-international" target="_blank"&gt;International travel with pets&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavsection&gt;
    &lt;span slot="trigger"&gt;FAQ&lt;/span&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa#safe-to-fly"&gt;Is it safe to fly with my pet?&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa#certain-breeds-prohibited"&gt;Why are certain breeds prohibited from flying in the cargo compartment?&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa#dog-info" target="_blank"&gt;Dogs&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa#cat-info" target="_blank"&gt;Cats&lt;/auro-sidenavitem&gt;
  &lt;/auro-sidenavsection&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Sidenav item

The `<auro-sidenavitem>` element is an [extension](https://lit.dev/docs/components/defining/) of `<auro-hyperlink>`. Use the `href` and `target` attributes, described in the [auro-hyperlink API](https://auro.alaskaair.com/components/auro/hyperlink/api), to set where an item links to and where it opens. The sidenav styles its items itself, and the other `auro-hyperlink` options, such as `variant` and `size`, are hidden from the API table.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/sidenavitem.html) -->
<!-- The below content is automatically added from ../apiExamples/sidenavitem.html -->
<auro-sidenav static>
<span slot="heading">Airlines</span>
<auro-sidenavitem href="https://www.alaskaair.com/" target="_blank">Alaska Airlines</auro-sidenavitem>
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
  &lt;auro-sidenavitem href="https://www.alaskaair.com/" target="_blank"&gt;Alaska Airlines&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.aa.com/" target="_blank"&gt;American Airlines&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.britishairways.com/" target="_blank"&gt;British Airways&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.jal.co.jp/" target="_blank"&gt;Japan Airlines&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Sidenav section

The `<auro-sidenav>` element uses `<auro-sidenavsection>` elements to create sections and levels in the navigation. An `<auro-sidenavsection>` extends `<auro-accordion>`. Put its heading in the `trigger` slot and its `<auro-sidenavitem>` links in the default slot. The sidenav sets up each section's chevron and layout, and styles nested `<auro-sidenavitem>` links as tiers.

For more options, see the [auro-accordion documentation](https://auro.alaskaair.com/components/auro/accordion/api).

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/sidenavsection.html) -->
<!-- The below content is automatically added from ../apiExamples/sidenavsection.html -->
<auro-sidenav static>
<span slot="heading">Helpful links</span>
<auro-sidenavsection>
<span slot="trigger">Reservations</span>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/accessible-services/airport-accessibility">Airport accessibility</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/booking/reservation-lookup">Find a reservation</auro-sidenavitem>
</auro-sidenavsection>
<auro-sidenavsection>
<span slot="trigger">Hotels, cars, and rides</span>
<auro-sidenavitem target="_blank" href="https://www.alaskaair.com/hotels/user/reservations">Hotel reservations</auro-sidenavitem>
<auro-sidenavitem target="_blank" href="https://www.alaskaair.com/car-rental/manage">Car reservations</auro-sidenavitem>
</auro-sidenavsection>
<auro-sidenavsection>
<span slot="trigger">Animals</span>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Booking pet travel</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa">Pet travel FAQ</auro-sidenavitem>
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
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/accessible-services/airport-accessibility"&gt;Airport accessibility&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/booking/reservation-lookup"&gt;Find a reservation&lt;/auro-sidenavitem&gt;
  &lt;/auro-sidenavsection&gt;
  &lt;auro-sidenavsection&gt;
    &lt;span slot="trigger"&gt;Hotels, cars, and rides&lt;/span&gt;
    &lt;auro-sidenavitem target="_blank" href="https://www.alaskaair.com/hotels/user/reservations"&gt;Hotel reservations&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem target="_blank" href="https://www.alaskaair.com/car-rental/manage"&gt;Car reservations&lt;/auro-sidenavitem&gt;
  &lt;/auro-sidenavsection&gt;
  &lt;auro-sidenavsection&gt;
    &lt;span slot="trigger"&gt;Animals&lt;/span&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets"&gt;Booking pet travel&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/banfield-qa"&gt;Pet travel FAQ&lt;/auro-sidenavitem&gt;
  &lt;/auro-sidenavsection&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Property and attribute examples

### Selected

Add `selected` to an `<auro-sidenavitem>` to mark it as the current item. When someone clicks an item or presses Enter on it, the sidenav moves `selected` to that item, unless the item has an `href`.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/selected.html) -->
<!-- The below content is automatically added from ../apiExamples/selected.html -->
<auro-sidenav static>
<span slot="heading">Favorite in-flight meal</span>
<auro-sidenavitem>Signature Fruit and Cheese Platter</auro-sidenavitem>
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
  &lt;span slot="heading"&gt;Favorite in-flight meal&lt;/span&gt;
  &lt;auro-sidenavitem&gt;Signature Fruit and Cheese Platter&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem selected&gt;The Jetsetter's Jam Sandwich&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem&gt;Northwest Deli Picnic Pack&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem&gt;Mediterranean Tapas Picnic Pack&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem&gt;Kid's Choice Picnic Pack&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Static

Add `static` to keep the sidenav open at all times. Without it, the heading becomes a button that expands and collapses the links. To switch between the two as the window resizes, see Setup on the component landing page.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/static.html) -->
<!-- The below content is automatically added from ../apiExamples/static.html -->
<auro-sidenav static>
<span slot="heading">Side navigation that stays open</span>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/pets-in-cabin">Pets in cabin</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/pets-in-baggage-compartment">Pets in baggage compartment</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-hawaii">Traveling to Hawaii</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-international" target="_blank">International travel with pets</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/static.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/static.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
    &lt;span slot="heading"&gt;Side navigation that stays open&lt;/span&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets"&gt;Pet travel overview&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/pets-in-cabin"&gt;Pets in cabin&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-with-pets/pets-in-baggage-compartment"&gt;Pets in baggage compartment&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-hawaii"&gt;Traveling to Hawaii&lt;/auro-sidenavitem&gt;
    &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/policies/pets-traveling-international" target="_blank"&gt;International travel with pets&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Slot examples

### Aria label

Use the `ariaLabel` slot to name the navigation for screen reader users, such as "History of Alaska Airlines". Without it, the sidenav is named "Main". Don't set `aria-label` on the element, because the sidenav replaces it.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/aria-label.html) -->
<!-- The below content is automatically added from ../apiExamples/aria-label.html -->
<auro-sidenav static>
<span slot="ariaLabel">History of Alaska Airlines</span>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history">Historical overview</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/history-by-decade">History by decade</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/pioneers">Alaska Airlines pioneers</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/aria-label.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/aria-label.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
  &lt;span slot="ariaLabel"&gt;History of Alaska Airlines&lt;/span&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history"&gt;Historical overview&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/history-by-decade"&gt;History by decade&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/pioneers"&gt;Alaska Airlines pioneers&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Heading

The `heading` slot holds the heading shown above the links. When the sidenav isn't `static`, it's also the button that expands and collapses the links.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/heading.html) -->
<!-- The below content is automatically added from ../apiExamples/heading.html -->
<auro-sidenav static>
<span slot="heading">History of Alaska Airlines</span>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history">Historical overview</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/history-by-decade">History by decade</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/pioneers">Alaska Airlines pioneers</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/heading.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/heading.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav static&gt;
  &lt;span slot="heading"&gt;History of Alaska Airlines&lt;/span&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history"&gt;Historical overview&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/history-by-decade"&gt;History by decade&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/pioneers"&gt;Alaska Airlines pioneers&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Common usage patterns

### Responsive

The following example adds `static` when the window is wide enough and removes it when the window is narrower, using the script from Setup.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/responsive.html) -->
<!-- The below content is automatically added from ./../apiExamples/responsive.html -->
<auro-sidenav id="collapsible-example">
<span slot="heading">Responsive sidenav</span>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history">Historical overview</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/history-by-decade">History by decade</auro-sidenavitem>
<auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/pioneers">Alaska Airlines pioneers</auro-sidenavitem>
</auro-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/responsive.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/responsive.html -->

<pre class="language-html"><code class="language-html">&lt;auro-sidenav id="collapsible-example"&gt;
  &lt;span slot="heading"&gt;Responsive sidenav&lt;/span&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history"&gt;Historical overview&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/history-by-decade"&gt;History by decade&lt;/auro-sidenavitem&gt;
  &lt;auro-sidenavitem href="https://www.alaskaair.com/content/about-us/history/pioneers"&gt;Alaska Airlines pioneers&lt;/auro-sidenavitem&gt;
&lt;/auro-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Restyle with CSS custom properties

Restyle the component by changing the values of the following tokens.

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
