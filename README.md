Mila Brown · Sites

All websites and tools of Mila Brown, wellness and business mentor (Ayurveda, Vedic astrology, sound healing, Kundalini yoga, retreats, circles). Static pages hosted on GitHub Pages, with a Supabase back end for the portal.

Sites and repositories
Code	Site	Repository	Main files
MB-MAIN	milabrown.pro	milabrown-main	index.html, mila-logo.svg
MB-LINKS	milabrown.pro/links	milabrown-main	links/index.html, links/hero.mp4, links/peacock-feather.webp
MB-SHOP	milabrown.pro/shop	milabrown-main	shop/index.html (uses shop-core.js from the portal)
MB-SG	milabrown.pro/sacredgeometry	milabrown-main	sacredgeometry/index.html
MB-VA	milabrown.pro/vedicastrology	milabrown-main	vedicastrology/index.html, vedic.js, planets.js
MB-AY	milabrown.pro/ayurveda	milabrown-main	ayurveda/
MB-KY	milabrown.pro/kundaliniyoga	milabrown-main	kundaliniyoga/
MB-RET	retreat.milabrown.pro	milabrown.pro	"I AM" Retreat, English and /rus
MB-PORT	portal.milabrown.pro	milabrown-portal	index.html, sanctuary.css, common.js, mb-book.js, shop-core.js
MB-PADM	portal.milabrown.pro/admin	milabrown-portal	admin/index.html

Serenity Moon (women's circle brand) lives in separate repositories: SerenityEVENTS (serenitymoonevents.com) and serenitychallenge21 (marathon and participant platform).

Style
Colours: indigo #5b4b88, lagoon #336575, aqua #57a7ac, mauve #ab9fa7, mist #f1eef0, stone #d8d7d9, cream #faf2dd, ink #2e2840, gold #c9a15a.
Fonts: Cormorant Garamond (headings) and Jost (text).
Plain HTML, CSS and a little JavaScript. No build step.
How it works
Hosting: GitHub Pages from the main branch. Changes go live about 1–2 minutes after a commit.
Portal and admin: Supabase (database, logins, private files). Edge functions live in supabase/functions of milabrown-portal and deploy on push to main.
Booking: Mindbody appointment widget; API booking is being connected through the mindbody edge function.
Email: sent from mila@milabrown.pro through the portal admin.
Shop: products are created in Mindbody or as Stripe payment links, then added in the admin Shop tab.
Working on the sites
Edit the page file in the right repository (every site has its own index.html, so check the repository name before committing).
Commit to main.
Open the live page, add ?v=2 to the address (or hard refresh) to skip the cache.

Images and videos are added through Add file → Upload files on GitHub. Keep them small: the links page video is about 36 KB.

Notes
Private client pages and the admin are not linked from the public pages and are hidden from search engines.
Passwords, API keys and tokens are never stored in these repositories. They live in the Supabase secrets.
Updating the main menu or footer? Add new public pages to the links page (links/index.html) too.

© Mila Brown
