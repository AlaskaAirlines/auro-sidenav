<!--
 THIS PAGE'S CONTENT SHOULD BE KEPT MINIMAL.
 ONLY ADD EXAMPLES THAT ARE TRULY NECESSARY FOR THE INDEX PAGE. THE BASIC EXAMPLE IS USUALLY ENOUGH.
 ALL OTHER EXAMPLES SHOULD GO IN docs/pages/examples.md.
-->

# Sidenav

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/partials/description.md) -->
<!-- The below content is automatically added from ./../docs/partials/description.md -->
`<auro-sidenav>` is an [HTML custom element](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements) that lets people move between pages, or between sections of one page, from a navigation list at the side of a page.
<!-- AURO-GENERATED-CONTENT:END -->

## Use cases

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/partials/useCases.md) -->
<!-- The below content is automatically added from ./../docs/partials/useCases.md -->
Use `<auro-sidenav>` when people need to:

* Move between sections of a long page.
* Move between related pages, such as the pages of a policy or help center.
<!-- AURO-GENERATED-CONTENT:END -->

## Additional information

<!-- AURO-GENERATED-CONTENT:START (FILE:src=../docs/partials/readmeAddlInfo.md) -->
<!-- The below content is automatically added from ../docs/partials/readmeAddlInfo.md -->
Importing `auro-sidenav` also registers `auro-sidenavitem` and `auro-sidenavsection`. You need `auro-sidenav` and `auro-sidenavitem` to build the navigation, and add `auro-sidenavsection` to group links.

Use `auro-sidenavitem`, an extension of `auro-hyperlink`, for each link, and set `href` and `target` as you would on a link. Use `auro-sidenavsection`, an extension of `auro-accordion`, to group links under a trigger.

The following example shows all three together.
<!-- AURO-GENERATED-CONTENT:END -->

## Setup

<!-- AURO-GENERATED-CONTENT:START (FILE:src=../docs/partials/setup.md) -->
<!-- The below content is automatically added from ../docs/partials/setup.md -->
By default, `auro-sidenav` collapses into an accordion. Add the `static` attribute to keep it open. The following
script adds and removes `static` as the window resizes. To see it work, resize the window with the **Responsive**
example in view.

_This code example is a wrapper around the native `window.matchMedia`. Though `auro-sidenav` functions in SSR, this specific 
function has a dependency on the browser environment._

<pre class="language-javascript"><code class="language-javascript">// This design token variable can be whatever/from wherever you want
const DESIGN_TOKEN_VARIABLE = '--ds-grid-breakpoint-md';
const breakpointPx = getComputedStyle(document.documentElement).getPropertyValue(DESIGN_TOKEN_VARIABLE)
const mediaQueryString = `(min-width: ${breakpointPx})`
const windowMediaMatcher = window.matchMedia(mediaQueryString);
&#10;const toggleSidenavCollapse = (e) =&gt; {
  // ! CHANGE THIS ID TO TARGET YOUR DESIRED ELEMENT!
  const auroSidenavExample = document.getElementById("collapsible-example")
&#10;  // onload does not include a match, manually specify it
  if (e.matches === undefined) {
    e.matches = window.innerWidth &gt;= Number(breakpointPx.replace("px", ""))
  }
&#10;  if (e.matches) {
    auroSidenavExample?.setAttribute('static', '')
  } else {
    auroSidenavExample?.removeAttribute('static')
  }
};
&#10;windowMediaMatcher.onchange = toggleSidenavCollapse;
window.onload = toggleSidenavCollapse;</code></pre>

**Note:** When you use the script outside React or another framework, place the script tag below the sidenav in your HTML.

<pre class="language-html"><code class="language-html">&lt;body&gt;
  &lt;auro-sidenav id="my-sidenav"&gt;...&lt;/auro-sidenav&gt;
  &lt;!-- somewhere below your sidenav... --&gt;
  &lt;script&gt;
    // script from above code block
  &lt;/script&gt;
&lt;/body&gt;</code></pre>

You can also use a media query helper, such as `useMediaQuery` from React MUI.

<pre class="language-javascript"><code class="language-javascript">import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
&#10;export default function ResponsiveSidenav() {
  const DESIGN_TOKEN_VARIABLE = '--ds-grid-breakpoint-md';
  const breakpointPx = getComputedStyle(document.documentElement).getPropertyValue(DESIGN_TOKEN_VARIABLE)
  const isMediumScreen = useMediaQuery(`(min-width: ${breakpointPx})`);
&#10;  return (
    &lt;auro-sidenav static={isMediumScreen}&gt;
      &lt;span slot="heading"&gt;Pet travel policies&lt;/span&gt;
      &lt;auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets"&gt;Pet travel overview&lt;/auro-sidenavitem&gt;
    &lt;/auro-sidenav&gt;
  );
}</code></pre>

**Note:** In React 18, `static={false}` still turns `static` on, because React 18 sets props on custom elements as attributes and any `static` attribute counts. Use `static={isMediumScreen || undefined}` there. React 19 handles `false` correctly.
<!-- AURO-GENERATED-CONTENT:END -->

## Examples

### Basic

The following example shows a heading, links, a collapsible section, and links that open in a new tab.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/basic.html) -->
<!-- The below content is automatically added from ../apiExamples/basic.html -->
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
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/basic.html -->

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
