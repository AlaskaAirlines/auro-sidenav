```js
// Import the class only
import { AuroSideNav, AuroSideNavItem, AuroSideNavSection } from '@aurodesignsystem/auro-sidenav/class';

// Register with a custom name if desired
AuroSideNav.register('custom-sidenav');
AuroSideNavItem.register('custom-sidenavitem');
AuroSideNavSection.register('custom-sidenavsection');
```

These calls create `<custom-sidenav>`, `<custom-sidenavitem>`, and `<custom-sidenavsection>`, which can sit on the same page as `<auro-sidenav>`, `<auro-sidenavitem>`, and `<auro-sidenavsection>`. A renamed item doesn't currently become selected when someone clicks it or presses Enter on it. The sidenav only selects `auro-sidenavitem` elements.
