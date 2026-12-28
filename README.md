<!--
The README.md file is a compiled document. No edits should be made directly to this file.

README.md is created by running `npm run build:docs`.

This file is generated based on a template fetched from
`https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/README.md`
and copied to `./componentDocs/README.md` each time the docs are compiled.

The following sections are editable by making changes to the following files:

| SECTION                | DESCRIPTION                                       | FILE LOCATION                       |
|------------------------|---------------------------------------------------|-------------------------------------|
| Description            | Description of the component                      | `./docs/partials/description.md`    |
| Use cases              | Examples for when to use this component           | `./docs/partials/useCases.md`       |
| Additional information | For use to add any component specific information | `./docs/partials/readmeAddlInfo.md` |
| Component example code | HTML sample code of the components use            | `./apiExamples/basic.html`          |
-->

# Sidenav

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/description.md) -->
<!-- The below content is automatically added from ./docs/partials/description.md -->
`<auro-sidenav>` is an [HTML custom element](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements) that lets people move between pages, or between sections of one page, from a navigation list at the side of a page.
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/readmeAddlInfo.md) -->
<!-- The below content is automatically added from ./docs/partials/readmeAddlInfo.md -->
Importing `auro-sidenav` also registers `auro-sidenavitem` and `auro-sidenavsection`. You need `auro-sidenav` and `auro-sidenavitem` to build the navigation, and add `auro-sidenavsection` to group links.

Use `auro-sidenavitem`, an extension of `auro-hyperlink`, for each link, and set `href` and `target` as you would on a link. Use `auro-sidenavsection`, an extension of `auro-accordion`, to group links under a trigger.

The following example shows all three together.
<!-- AURO-GENERATED-CONTENT:END -->

## Use cases

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/useCases.md) -->
<!-- The below content is automatically added from ./docs/partials/useCases.md -->
Use `<auro-sidenav>` when people need to:

* Move between sections of a long page.
* Move between related pages, such as the pages of a policy or help center.
<!-- AURO-GENERATED-CONTENT:END -->

## Install

<!-- AURO-GENERATED-CONTENT:START (REMOTE:url=https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/partials/usage/componentInstall.md) -->
[![Build Status](https://img.shields.io/github/actions/workflow/status/AlaskaAirlines/auro-sidenav/release.yml?style=for-the-badge)](https://github.com/AlaskaAirlines/auro-sidenav/actions/workflows/release.yml)
[![See it on NPM!](https://img.shields.io/npm/v/@aurodesignsystem/auro-sidenav?style=for-the-badge&color=orange)](https://www.npmjs.com/package/@aurodesignsystem/auro-sidenav)
[![License](https://img.shields.io/npm/l/@aurodesignsystem/auro-sidenav?color=blue&style=for-the-badge)](https://www.apache.org/licenses/LICENSE-2.0)
![ESM supported](https://img.shields.io/badge/ESM-compatible-FFE900?style=for-the-badge)

<pre class="language-shell"><code class="language-shell">$ npm i @aurodesignsystem/auro-sidenav</code></pre>

<!-- AURO-GENERATED-CONTENT:END -->

### Define dependency in project

<!-- AURO-GENERATED-CONTENT:START (REMOTE:url=https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/partials/usage/componentImportDescription.md) -->
Import the component in each project that uses `<auro-sidenav>`.

<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (REMOTE:url=https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/partials/usage/componentImport.md) -->

<pre class="language-js"><code class="language-js">import "@aurodesignsystem/auro-sidenav";</code></pre>

<!-- AURO-GENERATED-CONTENT:END -->

### Use CDN

<!-- AURO-GENERATED-CONTENT:START (REMOTE:url=https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/partials/usage/bundleInstallDescription.md) -->
If your project can't process JS assets, use the pre-processed assets. Legacy browsers, such as IE11, aren't supported.

<pre class="language-html"><code class="language-html">&lt;script type="module" src="https://cdn.jsdelivr.net/npm/@aurodesignsystem/auro-sidenav@latest/+esm"&gt;&lt;/script&gt;</code></pre>

<!-- AURO-GENERATED-CONTENT:END -->

## Basic example

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./apiExamples/basic.html -->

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

## Custom component registration for version management

Every Auro component has two key parts: the <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes">class</a> and the custom element definition.
The class defines the component’s behavior, while the custom element registers it under a specific name so it can be used in HTML.

Installing the component as described in the Install section imports the class and registers the component globally for you.

However, if you need to load multiple versions of the same component on a single page (for example, when two projects depend on different versions), register the class manually under a custom element name to avoid conflicts.

To do this, import only the component class and call the `register(name)` method with a unique name:

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/customRegistration.md) -->
<!-- The below content is automatically added from ./docs/partials/customRegistration.md -->

<pre class="language-js"><code class="language-js">// Import the class only
import { AuroSideNav, AuroSideNavItem, AuroSideNavSection } from '@aurodesignsystem/auro-sidenav/class';
&#10;// Register with a custom name if desired
AuroSideNav.register('custom-sidenav');
AuroSideNavItem.register('custom-sidenavitem');
AuroSideNavSection.register('custom-sidenavsection');</code></pre>

These calls create `<custom-sidenav>`, `<custom-sidenavitem>`, and `<custom-sidenavsection>`, which can sit on the same page as `<auro-sidenav>`, `<auro-sidenavitem>`, and `<auro-sidenavsection>`. A renamed item doesn't currently become selected when someone clicks it or presses Enter on it. The sidenav only selects `auro-sidenavitem` elements.
<!-- AURO-GENERATED-CONTENT:END -->
<div class="exampleWrapper exampleWrapper--flex">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./apiExamples/custom.html) -->
<!-- The below content is automatically added from ./apiExamples/custom.html -->
<custom-sidenav static>
<span slot="heading">Alaska Airlines History</span>
<custom-sidenavitem href="https://www.alaskaair.com/content/about-us/history">Historical overview</custom-sidenavitem>
<custom-sidenavitem href="https://www.alaskaair.com/content/about-us/history/history-by-decade">History by decade</custom-sidenavitem>
<custom-sidenavitem href="https://www.alaskaair.com/content/about-us/history/pioneers">Alaska Airlines pioneers</custom-sidenavitem>
</custom-sidenav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./apiExamples/custom.html) -->
<!-- The below code snippet is automatically added from ./apiExamples/custom.html -->

<pre class="language-html"><code class="language-html">&lt;custom-sidenav static&gt;
  &lt;span slot="heading"&gt;Alaska Airlines History&lt;/span&gt;
  &lt;custom-sidenavitem href="https://www.alaskaair.com/content/about-us/history"&gt;Historical overview&lt;/custom-sidenavitem&gt;
  &lt;custom-sidenavitem href="https://www.alaskaair.com/content/about-us/history/history-by-decade"&gt;History by decade&lt;/custom-sidenavitem&gt;
  &lt;custom-sidenavitem href="https://www.alaskaair.com/content/about-us/history/pioneers"&gt;Alaska Airlines pioneers&lt;/custom-sidenavitem&gt;
&lt;/custom-sidenav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
