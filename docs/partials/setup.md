By default, `auro-sidenav` collapses into an accordion. Add the `static` attribute to keep it open. The following
script adds and removes `static` as the window resizes. To see it work, resize the window with the **Responsive**
example in view.

_This code example is a wrapper around the native `window.matchMedia`. Though `auro-sidenav` functions in SSR, this specific 
function has a dependency on the browser environment._

```javascript
// This design token variable can be whatever/from wherever you want
const DESIGN_TOKEN_VARIABLE = '--ds-grid-breakpoint-md';
const breakpointPx = getComputedStyle(document.documentElement).getPropertyValue(DESIGN_TOKEN_VARIABLE)
const mediaQueryString = `(min-width: ${breakpointPx})`
const windowMediaMatcher = window.matchMedia(mediaQueryString);

const toggleSidenavCollapse = (e) => {
  // ! CHANGE THIS ID TO TARGET YOUR DESIRED ELEMENT!
  const auroSidenavExample = document.getElementById("collapsible-example")

  // onload does not include a match, manually specify it
  if (e.matches === undefined) {
    e.matches = window.innerWidth >= Number(breakpointPx.replace("px", ""))
  }

  if (e.matches) {
    auroSidenavExample?.setAttribute('static', '')
  } else {
    auroSidenavExample?.removeAttribute('static')
  }
};

windowMediaMatcher.onchange = toggleSidenavCollapse;
window.onload = toggleSidenavCollapse;
```

**Note:** When you use the script outside React or another framework, place the script tag below the sidenav in your HTML.

```html
<body>
  <auro-sidenav id="my-sidenav">...</auro-sidenav>
  <!-- somewhere below your sidenav... -->
  <script>
    // script from above code block
  </script>
</body>
```

You can also use a media query helper, such as `useMediaQuery` from React MUI.

```javascript
import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function ResponsiveSidenav() {
  const DESIGN_TOKEN_VARIABLE = '--ds-grid-breakpoint-md';
  const breakpointPx = getComputedStyle(document.documentElement).getPropertyValue(DESIGN_TOKEN_VARIABLE)
  const isMediumScreen = useMediaQuery(`(min-width: ${breakpointPx})`);

  return (
    <auro-sidenav static={isMediumScreen}>
      <span slot="heading">Pet travel policies</span>
      <auro-sidenavitem href="https://www.alaskaair.com/content/travel-info/pets">Pet travel overview</auro-sidenavitem>
    </auro-sidenav>
  );
}
```

**Note:** In React 18, `static={false}` still turns `static` on, because React 18 sets props on custom elements as attributes and any `static` attribute counts. Use `static={isMediumScreen || undefined}` there. React 19 handles `false` correctly.
