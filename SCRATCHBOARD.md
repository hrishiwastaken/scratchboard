# Scratchboard visual preview

This branch is for the separate scratchboard repository only. Never merge it
into the clinic repository: it removes the real API, staff authentication,
scheduled jobs and database integration.

All staff panels are open and use fictional sample data. Changes made through
forms are not saved, bookings are simulated, and no emails, payments or
calendar operations are performed. Do not enter real client or account data.

To bring a visual change into the clinic repository, port or cherry-pick only
the reviewed production-safe change; never merge this preview-only branch.
The Netlify build does not require database credentials or run data scripts.
