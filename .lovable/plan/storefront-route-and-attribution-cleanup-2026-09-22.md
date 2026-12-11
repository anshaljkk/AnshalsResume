# Storefront route and attribution cleanup

## Scope

- Keep only the core storefront experience: Home, Shop, Product, Cart, Demo, and the existing setup/reset flows.
- Remove the About, Contact, Size Guide, and Terms pages from the router and delete their source files.
- Remove About and Contact from desktop folder tabs and About from the mobile menu, preserving cart badges and the remaining navigation behavior.
- Simplify the footer so it contains only real storefront/demo destinations; remove placeholder links for Careers, FAQ, Shipping, Returns, Privacy, Cookies, and all links to deleted pages.
- Replace “Designed and built by Pivotal Design Studio” with a “Built with Lovable” link to `https://lovable.dev`.
- Remove product-detail links and copy that depend on the deleted Size Guide, Terms, and fabricated delivery/returns policies.
- Search the active source again for stale references to removed routes and Pivotal Design Studio.

## Verification

- Confirm each removed path falls through to the existing not-found page.
- Verify desktop and mobile navigation still expose Home, Shop, and Cart correctly.
- Verify product pages and the footer contain no broken links or fabricated policy references.
- Check the home, shop, product, cart, and demo experiences at desktop and mobile widths.
- Run the project’s existing checks after the cleanup.

## Technical details

- Update route imports and declarations in the React router.
- Update the shared desktop tabs, mobile menu, footer, and product-detail accordion content.
- Delete only the four confirmed dead page files; retain the catch-all not-found route and internal demo/setup utilities.
