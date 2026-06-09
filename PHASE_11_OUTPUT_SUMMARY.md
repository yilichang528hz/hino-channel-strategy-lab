# Static Illustration Enhancement Summary

Completed updates:

- Created semantic JPG illustrations for the homepage, seven chapter covers, and the download preview.
- Created detailed English image prompts in `prompts/` for every static illustration.
- Updated `app.js`, `data/toc.js`, all `chapters/ch-XX.js`, and registries so web pages reference `images/<semantic-name>.jpg`.
- Updated `registries/imageAssetRegistry.json` with fileName, path, altZh, altEn, altJa, promptPath, phaseName, moduleId, conversionStatus, and usedInFiles for every static image.
- Preserved the public-facing rule: no internal build status, no prompt path, no image slot or pending label appears in the front-end reader.

Brand-safety rule: all generated illustrations use generic commercial vehicles and abstract service/data/governance motifs only; no Toyota, HINO, Hotai, official logo, identifiable plate, customer information, or official endorsement impression is used.
