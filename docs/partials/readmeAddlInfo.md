Importing `auro-sidenav` also registers `auro-sidenavitem` and `auro-sidenavsection`. You need `auro-sidenav` and `auro-sidenavitem` to build the navigation, and add `auro-sidenavsection` to group links.

Use `auro-sidenavitem`, an extension of `auro-hyperlink`, for each link, and set `href` and `target` as you would on a link. Use `auro-sidenavsection`, an extension of `auro-accordion`, to group links under a trigger.

The following example shows all three together.
