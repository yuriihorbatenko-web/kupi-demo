# Big3 manual seller navigation: local demo QA

Mac Chromium mobile viewport 390×844, offline local fixture using the existing bundled catalog. The two screenshots are the Russian manual-navigation cards; they show neither live price nor live availability. A product link opens only after a click. General links do not confirm a product, price, opening hours, or store inventory. Makro membership/VAT and Rohlík delivery address requirements are explicit.

Manual entries: nine official public navigation links to Tesco, Makro and Rohlík. Sugar: 8 matching/general links; pork feet: 7. Existing product results, data, store attribution, references, favorites and navigation stay separate. Unknown, negated, mixed, stale or failed searches clear the manual panel. No scraping, live retailer requests, checkout, or automated navigation.

Automated tests: node --test tests/manual-checks.test.cjs (3 pass). Independent actual browser verification: 235 assertions RU/UK/CS, plus 53 targeted checks. 0 external requests attempted, 0 JS errors, 0 unwanted pop-ups/HTTP errors. Existing store data and reports.html unchanged.
