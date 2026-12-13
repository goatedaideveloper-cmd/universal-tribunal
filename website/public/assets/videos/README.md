# Video Assets — UNIVERSAL TRIBUNAL
## Case File: THE UNIVERSE v. EARTH

This folder contains the curated video-asset package for the 24-scene cinematic website.

> **Environment note:** This workspace's outbound network is restricted to GitHub/npm/PyPI hosts, so Pexels CDN binaries could not be downloaded directly here. The full manifest + download scripts are provided so you can pull every asset in one command on any machine with normal internet access.

---

## Quick Start (download all assets)

From this folder:

```bash
# Option A: shell (curl + python3)
bash download.sh

# Option B: Node.js
node download.mjs
```

Assets will be downloaded into the `act-*` folders using the filenames in `manifest.json`.

---

## Folder Structure

```text
website/assets/videos/
  README.md
  manifest.json          # machine-readable source of truth
  download.sh            # curl-based downloader
  download.mjs           # Node.js downloader
  act-1-summons/
  act-2-tribunal/
  act-3-evidence/
  act-4-turning-back/
```

---

## Scene → Asset Map

### ACT I — THE SUMMONS
| Scene | Asset file | Pexels source | Why it fits |
|---|---|---|---|
| 1. Cold Open: Earth, Noisy | `act-1-summons/scene-01-earth-crowd.mp4` | [#26986481 Kelly](https://www.pexels.com/video/people-walking-down-a-busy-street-in-a-city-26986481/) | Ordinary city life in motion — Earth before judgment. |
| 1/4/5. Noise / chaos / Aya city texture | `act-1-summons/scene-01-night-city-bokeh.mp4` | [#17243363 KADO FUETA](https://www.pexels.com/video/a-busy-street-in-the-city-at-night-17243363/) | Blurred night-city bokeh; Karachi/urban mood (portrait). |
| 2/3/15. 03:17 / Summons / False Face | `act-1-summons/scene-02-signal-disruption.mp4` | [#10487953 Milan Matos](https://www.pexels.com/video/disruption-on-screen-10487953/) | Signal rupture / static disruption. |
| 2/3/15/19. Transmission texture | `act-1-summons/scene-03-static-lines.mp4` | [#6041711 Miguel Á. Padriñán](https://www.pexels.com/video/static-lines-on-a-screen-6041711/) | Long static-lines loop for summons & glitch textures. |
| 4/18/21. Chaos / ordinary day / memory | `act-1-summons/scene-04-busy-road-night.mp4` | [#9921096 Evgenij Mikhailov](https://www.pexels.com/video/a-busy-road-in-the-city-at-night-9921096/) | Overload/scale of human systems (portrait). |
| 5/6/24. Aya / Answer / Keep Speaking | `act-1-summons/scene-05-vintage-radio.mp4` | [#11999579 Caleb Minear](https://www.pexels.com/video/tuning-vintage-radio-11999579/) | Radio dial — the core "signal/answer/witness" motif. |
| 6/19. Coastal answer / break | `act-1-summons/scene-06-stormy-sea.mp4` | [#31310225 Gylfi Gylfason](https://www.pexels.com/video/stormy-sea-waves-crashing-on-rocky-shore-31310225/) | Dark coast/sea for the Karachi radio-tower answer. |
| 6/12/20. Dread / tension (alt) | `act-1-summons/scene-06-dark-ocean-waves.mp4` | [#28915823 Diana ✨](https://www.pexels.com/video/dark-ocean-waves-in-high-contrast-motion-28915823/) | High-contrast dark water (portrait overlay). |

### ACT II — THE TRIBUNAL
| Scene | Asset file | Pexels source | Why it fits |
|---|---|---|---|
| 7. Transit: Taken | `act-2-tribunal/scene-07-stars-transit.mp4` | [#9860820 Borys Zaitsev](https://www.pexels.com/video/stars-in-galaxies-9860820/) | Deep-space starfield for the threshold crossing. |
| 8/10. Hall / Court atmosphere | `act-2-tribunal/scene-08-nebula-hall.mp4` | [#34054569 Nicola Narracci](https://www.pexels.com/video/stunning-timelapse-of-a-colorful-nebula-in-space-34054569/) | Cosmic nebula for Hall awe/dread. |
| 7/8/10/11/12. Cosmic void texture | `act-2-tribunal/scene-08-cosmic-void.mp4` | [#5453622 Rostislav Uzunov](https://www.pexels.com/video/a-purple-background-with-a-large-number-of-stars-5453622/) | Abstract cosmic particle field / void loop (also indictment background). |
| 9/23. Earth Underfoot / Verdict | `act-2-tribunal/scene-09-earth-night-space.mp4` | [#854913 Pixabay](https://www.pexels.com/video/view-of-earth-at-night-from-space-854913/) | Earth at night from space — the defendant planet. |
| 9/23. Earth cinematic (alt) | `act-2-tribunal/scene-09-earth-cinematic.mp4` | [#33453196 Adis Resic](https://www.pexels.com/video/cinematic-view-of-earth-from-space-33453196/) | Cinematic Earth angle for alternate cuts. |

### ACT III — THE EVIDENCE
| Scene | Asset file | Pexels source | Why it fits |
|---|---|---|---|
| 13. Exhibit A: The Burning | `act-3-evidence/scene-13-forest-fire-smoke.mp4` | [#29704044 Kelly](https://www.pexels.com/video/aerial-view-of-forest-fire-with-thick-smoke-29704044/) | Aerial wildfire smoke — Count 1: The Burning. |
| 13. The Burning (alt) | `act-3-evidence/scene-13-wildfire-close.mp4` | [#33643178 Kelly](https://www.pexels.com/video/aerial-view-of-wildfire-in-forest-area-33643178/) | Intense wildfire close cut. |
| 14/22. Plastic ocean / Pacific | `act-3-evidence/scene-14-plastic-floating-sea.mp4` | [#27700799 Çağrı KANMAZ](https://www.pexels.com/video/plastics-floating-in-the-sea-27700799/) | Plastic waste on water — Count 2: The Poisoning. |
| 14. The Convenient Bottle | `act-3-evidence/scene-14-plastic-bottle-water.mp4` | [#32203227 Engin Akyurt](https://www.pexels.com/video/floating-plastic-bottle-in-polluted-water-32203227/) | Single bottle in polluted water — the exhibit's literal image. |
| 14. Pollution (alt) | `act-3-evidence/scene-14-garbage-water.mp4` | [#10177347 Engin Akyurt](https://www.pexels.com/video/garbage-floating-in-the-water-10177347/) | Broader garbage/pollution texture. |
| 16/17. Beauty / Quieting calm | `act-3-evidence/scene-16-nature-beauty-river.mp4` | [#6444749 Ambient_Nature_](https://www.pexels.com/video/wide-forest-river-6444749/) | Beautiful calm river — beauty defense / seductive mercy. |
| 17. The Quieting (seductive) | `act-3-evidence/scene-17-peaceful-nature.mp4` | [#4510327 Martina Tomšič](https://www.pexels.com/video/peaceful-nature-4510327/) | Lush peaceful nature — the dangerous "relief" of Quieting. |
| 18/21/22. Ordinary day / turn-backs | `act-3-evidence/scene-18-ordinary-crosswalk.mp4` | [#18511664 eQzit](https://www.pexels.com/video/a-group-of-people-walking-across-a-street-18511664/) | Ordinary people crossing a street — Sera/turn-back human scale. |

### ACT IV — THE TURNING BACK
| Scene | Asset file | Pexels source | Why it fits |
|---|---|---|---|
| 21/22. Two blocks / witness | `act-4-turning-back/scene-21-people-walking-street.mp4` | [#26986481 Kelly](https://www.pexels.com/video/people-walking-down-a-busy-street-in-a-city-26986481/) | Human street motion (reuse of A1-01; download once). |
| 22. Bus ride (São Paulo moment) | `act-4-turning-back/scene-22-bus-ride.mp4` | [#4426194 Alex Pelsh](https://www.pexels.com/video/people-riding-bus-4426194/) | Intimate public commute — turn-back witness context. |
| 22. Bus interior (alt) | `act-4-turning-back/scene-22-bus-interior.mp4` | [#855478 Pixabay](https://www.pexels.com/video/people-inside-a-bus-855478/) | Alternate bus interior cut. |
| 22. Antarctica glacier | `act-4-turning-back/scene-22-antarctica-glacier.mp4` | [#8318616 Mikhail Nilov](https://www.pexels.com/video/view-of-giant-glaciers-at-antarctica-8318616/) | Glacier visual for "it can still be saved". |
| 24. Radio close-up (ending) | `act-4-turning-back/scene-24-vintage-radio-knob.mp4` | [#8090544 Yaroslav Shuraev](https://www.pexels.com/video/a-hand-turning-a-knob-on-an-old-radio-set-8090544/) | Hand on radio knob — "Keep Speaking" final image. |

---

## Coverage Notes (by scene)

- **Scenes with dedicated footage:** 1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24.
- **Scenes primarily UI/typography (video used as texture only):** 3, 10, 11, 12, 15, 19, 20, 23.
- **Intentional reuses:** static/glitch assets cover summons/redaction/break; Earth assets cover underfoot/verdict; radio assets cover Aya/answer/ending; street assets cover ordinary-life/turn-back.
- **Scene 22 symbolic gaps (source during production):** "checkpoint / two enemies share water" and "grandmother teaching a fading word" are best handled with bespoke/location-specific footage or illustrated stills; the current set provides the other four turn-back moments (bus/São Paulo, Antarctica, crosswalk/ordinary street, ocean plastic/Pacific).

## License

All listed videos are sourced from Pexels. Pexels states its content is free to use (see https://www.pexels.com/license/). 
- Attribution is not required by Pexels, but crediting creators is recommended.
- Do not sell unaltered copies, portray identifiable people in a bad light, or imply endorsement.
- Always re-check license/terms before final commercial release.
