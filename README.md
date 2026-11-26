# Dragon Companion

A browser-based Dragon Traveler catalogue and personal roster planner.

## Run locally

From the project directory, run `python -m http.server 8000` and open http://localhost:8000. The site uses static files and requires no build step.

## Player saves

The app automatically saves rosters, formations, progress, resources and notes in the current browser profile for this website. Anyone sharing that browser profile can access the same save. Export a backup before clearing browser data or switching devices. Importing a backup asks before replacing the current save. Older backups are supported, and previous catalogue hide settings are ignored.

## Maintain the catalogue

Edit the character list in `data/characters.js` and stats, factions and skills in `data/profiles.js`. Portrait references and effects are in the same directory. Keep each character's numeric ID stable. To retire a Luminary, remove its character record. On the next visit the planner drops references to retired IDs when loading a save. Back up player data before retiring records you may want to restore.

The public app has no server write endpoint. Publish catalogue changes through the owner's GitHub account. Keep repository write access and deployment credentials limited to that account. The public site needs only the index, scripts, data and assets directories (including index.html at its root).

## Credits

Unofficial fan companion. GameTree character artwork is loaded from Dragon Companion. Profiles include source links where available.
