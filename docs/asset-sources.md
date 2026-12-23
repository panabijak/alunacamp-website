# Asset sources

Every photo on the site comes from Aluna's official asset library
(Google Drive folder **“ALUNA CONTENT”**). This table maps each web-ready file
back to its original, so it can be re-exported or replaced.

All files were processed the same way: auto-rotated, converted to sRGB,
resized (hero 2560px, others 2048px on the long edge), saved as JPEG q78 and
**stripped of all metadata, including GPS location**. Next.js then serves
responsive AVIF/WebP versions automatically.

| Web file                                                     | Size      | Original in Drive                                                                                | Used in                                           |
| ------------------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| `public/assets/aluna/hero/mountain-path-morning.jpg`         | 2560×1920 | `/PHOTOS/IMG_20261118_111553.jpg`                                                                | Homepage hero, Open Graph share image             |
| `public/assets/aluna/hero/sunset-over-the-hills.jpg`         | 2560×1920 | `/Fifth post/Copy of IMG_20261124_183648.jpg`                                                    | Book (closing section)                            |
| `public/assets/aluna/campsite/bell-tent-coconut-grove.jpg`   | 2048×1365 | `/PHOTOS/DSCF2667.JPG`                                                                           | Stay → Luxe Camp card                             |
| `public/assets/aluna/campsite/path-to-the-bell-tent.jpg`     | 2048×1365 | `/PHOTOS/DSCF2666.JPG`                                                                           | Getting here                                      |
| `public/assets/aluna/campsite/tent-pitches-under-palms.jpg`  | 2048×1365 | `/PHOTOS/DSCF2668.JPG`                                                                           | Not used yet (available; was the Basic Camp card) |
| `public/assets/aluna/campsite/palms-and-mountain-view.jpg`   | 2048×1365 | `/PHOTOS/DSCF2654.JPG`                                                                           | Not used yet (available)                          |
| `public/assets/aluna/gallery/orchard-and-hills.jpg`          | 2048×1365 | `/PHOTOS/DSCF2655.JPG`                                                                           | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/shaded-walkways.jpg`            | 2048×1365 | `/PHOTOS/DSCF2669.JPG`                                                                           | Gallery                                           |
| `public/assets/aluna/gallery/open-garden-lawn.jpg`           | 2048×1365 | `/PHOTOS/DSCF2670.JPG`                                                                           | Not used yet (available)                          |
| `public/assets/aluna/gallery/sandy-path-coconut-palms.jpg`   | 2048×1365 | `/PHOTOS/DSCF2672.JPG`                                                                           | 404 page, lightbox                                |
| `public/assets/aluna/gallery/wide-lawn-and-sky.jpg`          | 2048×1365 | `/PHOTOS/DSCF2676.JPG`                                                                           | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/afternoon-shade.jpg`            | 2048×1365 | `/PHOTOS/DSCF2677.JPG`                                                                           | Not used yet (available)                          |
| `public/assets/aluna/gallery/wildflowers.jpg`                | 1536×2048 | `/PHOTOS/IMG_20261118_115337.jpg`                                                                | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/valley-view.jpg`                | 1536×2048 | `/PHOTOS/IMG_20261123_160418.jpg`                                                                | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/valley-and-mountains.jpg`       | 1536×2048 | `/PHOTOS/IMG_20261123_160505.jpg`                                                                | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/palm-fronds-and-hills.jpg`      | 1536×2048 | `/PHOTOS/IMG_20261123_160643.jpg`                                                                | About (tall photo)                                |
| `public/assets/aluna/gallery/hillside-seat-view.jpg`         | 2048×1536 | `/Fifth post/Copy of IMG_20261124_174820.jpg`                                                    | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/friends-taking-in-the-view.jpg` | 1536×2048 | `/Fifth post/Copy of IMG_20261123_160828.jpg`                                                    | Things to do                                      |
| `public/assets/aluna/gallery/dusk-over-the-hills.jpg`        | 2048×1365 | `/PHOTOS/Lenggeng Photos/DSCF2713.JPG`                                                           | Photo band (section transition), lightbox         |
| `public/assets/aluna/gallery/evening-grounds.jpg`            | 2048×1365 | `/PHOTOS/Lenggeng Photos/DSCF2716.JPG`                                                           | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/evening-grill-overlook.jpg`     | 2048×1365 | `/PHOTOS/Lenggeng Photos/DSCF2707.JPG`                                                           | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/night-grill.jpg`                | 2048×1365 | `/PHOTOS/Lenggeng Photos/DSCF2732.JPG`                                                           | Not used yet (available)                          |
| `public/assets/aluna/gallery/night-grounds.jpg`              | 2048×1365 | `/PHOTOS/Lenggeng Photos/DSCF2726.JPG`                                                           | Not used yet (available)                          |
| `public/assets/aluna/gallery/coconuts.jpg`                   | 2048×1365 | `/PHOTOS/Lenggeng Photos/DSCF2699.JPG`                                                           | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/lizard-on-coconut-palm.jpg`     | 1536×2048 | `/PHOTOS/Lenggeng Photos/IMG_20261124_175928.jpg`                                                | About (right photo)                               |
| `public/assets/aluna/gallery/garden-and-palms.jpg`           | 2048×1365 | `/PHOTOS/DSCF2821.JPG`                                                                           | Gallery (lead)                                    |
| `public/assets/aluna/gallery/campsite-cat.jpg`               | 1536×2048 | `/PHOTOS/IMG_20261124_181345.jpg`                                                                | Gallery                                           |
| `public/assets/aluna/gallery/charcoal-flames.jpg`            | 1536×2048 | `/PHOTOS/Lenggeng Photos/IMG_20261124_184450.jpg`                                                | Gallery                                           |
| `public/assets/aluna/gallery/sunset-behind-the-gazebo.jpg`   | 2048×1536 | `/PHOTOS/IMG_20261124_183909.jpg`                                                                | Gallery                                           |
| `public/assets/aluna/gallery/sand-pitch-under-palms.jpg`     | 2048×1365 | `/PHOTOS/DSCF2820.JPG`                                                                           | Stay → Basic Camp card, lightbox                  |
| `public/assets/aluna/gallery/pink-blossoms.jpg`              | 2048×1536 | `/PHOTOS/DSCF2808.JPG` (cropped)                                                                 | Gallery                                           |
| `public/assets/aluna/gallery/sausages-on-the-grill.jpg`      | 2048×1365 | `/PHOTOS/Aluna opening stayover/DSCF2922.JPG`                                                    | Gallery                                           |
| `public/assets/aluna/gallery/butterfly-on-wildflowers.jpg`   | 1536×2048 | `/PHOTOS/IMG_20261118_115202.jpg`                                                                | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/sunlight-through-leaves.jpg`    | 2048×1365 | `/PHOTOS/DSCF2807.JPG`                                                                           | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/steps-through-the-garden.jpg`   | 1365×2048 | `/PHOTOS/DSCF2803.JPG`                                                                           | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/blue-hour-hills.jpg`            | 1536×2048 | `/PHOTOS/Lenggeng Photos/IMG_20261124_184613.jpg`                                                | Gallery (lightbox)                                |
| `public/assets/aluna/gallery/aluna-stone-sign.jpg`           | 2048×1365 | `/PHOTOS/DSCF2793.JPG`                                                                           | Gallery (lightbox)                                |
| `public/assets/aluna/facilities/clubhouse-exterior.jpg`      | 2048×1365 | `/PHOTOS/DSCF2797.JPG`                                                                           | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-lounge.jpg`        | 1365×2048 | `/PHOTOS/Aluna opening stayover/DSCF2946.JPG`                                                    | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-pool-table.jpg`    | 1365×2048 | `/PHOTOS/Aluna opening stayover/DSCF2960.JPG`                                                    | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-dining-tables.jpg` | 1537×2048 | `/PHOTOS/Aluna opening stayover/DSCF2945.JPG` (cropped)                                          | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-washroom.jpg`      | 1152×2048 | `/Clubhouse/IMG_9464.JPG`                                                                        | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-shared-space.jpg`  | 2048×1365 | `/PHOTOS/Aluna opening stayover/DSCF2950.JPG` (cropped)                                          | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-indoor-pool.jpg`   | 1536×1024 | `/Clubhouse/Clubhouse 1.jpeg` (Aluna's edited version of `DSCF2948`: the pool is shown finished) | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-playing-pool.jpg`  | 1365×2048 | `/Clubhouse/DSCF2939.JPG`                                                                        | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-radio.jpg`         | 1536×2048 | `/PHOTOS/DSCF2788.JPG` (cropped)                                                                 | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-terrace.jpg`       | 1536×2048 | `/PHOTOS/DSCF2785.JPG` (cropped)                                                                 | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-sign-at-night.jpg` | 1536×2048 | `/PHOTOS/Aluna opening stayover/DSCF2970.JPG` (cropped)                                          | Clubhouse section                                 |
| `public/assets/aluna/facilities/clubhouse-corner.jpg`        | 1537×2048 | `/PHOTOS/Aluna opening stayover/DSCF2944.JPG` (cropped)                                          | Clubhouse section                                 |

Clubhouse rooms (sent by the owner, in `public/assets/aluna/facilities/`):
`clubhouse-queen-room.jpg` and `clubhouse-queen-single-room.jpg` are **AI-edited**
(Google Flow added the white sheet and pillows) and cropped to 3:4.
`clubhouse-queen-bathroom.jpg` and `clubhouse-queen-single-bathroom.jpg` are unedited.

## Not used (yet)

- **Videos** (`VIDEOS/`, `PHOTOS/Lenggeng Photos/*.MOV`, post clips): phone clips,
  mostly portrait. Not used on the site yet. A short, landscape, stabilised clip
  would make a good optional hero video later (`public/assets/aluna/videos/`).
- **Interiors and construction photos** (`DSCF2656`–`DSCF2665`, `DSCF2733`–`DSCF2735`,
  `IMG_9184`–`IMG_9187`): left out on purpose. They show buildings whose
  purpose hasn't been confirmed, and showing them could imply facilities or
  cabins that aren't open yet.
- **Social graphics** (`First post/`, `Third post/`): text is baked into the
  images. The _First-Time Camping Checklist_ text is rebuilt as accessible
  HTML in `src/content/first-time-checklist.ts`. Its photos are generic stock
  images, not Aluna, so they are not used.
