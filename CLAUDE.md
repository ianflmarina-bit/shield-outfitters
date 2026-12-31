# Shield Outfitters website

Ian owns this repo and the business. Ian is not a programmer: use plain words and do the Git work for them.

## Making a change
1. Get the latest `main` first.
2. Make the change and check it in a browser at phone and desktop width.
3. Get it onto `main`. GitHub Pages publishes from `main`.
4. To undo something, revert the commit.

## How the site is built
Plain HTML, CSS and JavaScript. No build step.
- `index.html` (home), `rates.html`, `contact.html`, and one folder per trip with its own `index.html`: `caddy-lake-tunnels/` (the most popular trip, featured on the home page), `walleye/`, `northern-pike/`, `bass/`, `crappie/`, `lake-trout/`, `backcountry/`.
- The header, menu and footer are copied into every page. Change them in all ten.
- Links are relative and leave out `.html`, so the site works at the github.io address and at shieldoutfitters.com. Trip pages use `../`.
- To try it on a computer, run `npx http-server`.
- `home.html`, `work.html`, `new-page.html` and `353628916383/` forward old Squarespace addresses. Keep them.
- `sitemap.xml` lists the pages for Google. Add new pages there.
- `img/`: photos, numbered. Shrink new ones to about 1800 px or less.
- Prices are in `rates.html` (also its description), the home page ("From $475") `caddy-lake-tunnels/` ($475) and `backcountry/` ($900). Change them together.

## Only when Ian says so
- Pointing shieldoutfitters.com at this site, or any other domain change.
- Changing prices, trips or contact details.

## Never put in this repo
Customer details, passwords, keys or private business numbers. The repo may be public, and so is its history.
