# Columbus School

The bilingual site runs in the browser with plain HTML, CSS and JavaScript. Node builds a static bundle. There is no package installation, database or CMS login.

## Run and demo

1. In the repository root, run `node build.mjs` using a modern Node installation. Development checks used Node 26.
2. Open `dist/index.html#day` or serve `dist/` with a static server. For a quick edit cycle, open the root `index.html`, refresh after editing, and rebuild before testing the printable curriculum.
3. Select a class and scroll from arrival through collection. The heading and class buttons stay below the navigation while the active block and photo change. Scroll back up to reverse. Switching classes while pinned starts the new timetable at arrival.
4. Test both languages, phone and desktop widths, and the transitions between navy and cream sections. Run `node verify.mjs` on Windows for the browser suite.

## Architecture

| Layer | Files and responsibilities |
|---|---|
| Entry and navigation | `index.html` loads local fonts, styles and deferred scripts in dependency order. `app.js` owns the URL hash, page state, language, menu, keyboard and route rendering. Keep the script order when adding modules. |
| School data | `school.js` is the school catalogue. `content.js` maps it to routes, bilingual labels and structured editorial data. `english.js` holds longer English translations. |
| Views | `components.js` renders the page sections, shared controls and footer. `booking.js` renders the support page and validates the email draft. `footer-controls.js` handles contact disclosures. |
| Interaction | `scene.js` draws the river, boat and harbour. `timetable.js` measures the available space, maps native scroll progress to a row and photo, and disconnects listeners when a view changes. Very short screens use the full list. |
| Header | Edit page links in `catalogue` and the four dropdown photos in `navigationPhotos` in `content.js`. Store new photos in `assets/` with a `hero-` prefix and a centred subject. Desktop crops are taller than mobile crops. Edit the two admission actions in `navigation()` in `app.js` and the layout in `navigation.css`. |
| Selection and form controls | `selection.js` measures the active button and supports arrow keys, Home and End. Use `.choices` with one `aria-pressed="true"` button per group. Call `alignSelection(track)` after a choice changes and `bindSelections()` after replacing controls. `selection.css` sets the shared motion timing. Edit `campus-controls.css` and `selectors.css` for individual layouts. `form-motion.css` handles disclosures, focus and desktop pickers. Touch devices retain native pickers. Reduced motion skips the slide. |
| Styling | `style.css` defines brand tokens, typography and the footer. `scene.css` handles the illustrated landscape. `flow.css` controls sections, responsive layout and the timetable. |
| Delivery | `build.mjs` runs `print.mjs` to create both curriculum editions and copies the public files to `dist/`. `vercel.json` selects the build command and output directory. |

## Where to store updates

| Material | Location and handling |
|---|---|
| Approved school information, fees, dates, posts and schedule changes | Commit the relevant catalogue and translation files together. The editing table below gives the exact keys. Use Git history for previous versions. |
| Public photos, illustrations, partner marks and fonts | Put optimized, approved files in `assets/`. Prefer lowercase hyphenated names. Add bilingual descriptions where used and include new file patterns in the `build.mjs` allowlist. Keep font licences with the fonts. |
| Brand masters and reference material | Keep source art and guidelines in local `design/`, and incoming copy, wireframes and dated reference exports in local `reference_content/`. Both folders are ignored. Archive originals in the school's restricted shared storage so other editors can retrieve them. |
| Generated files | `dist/`, `syllabus-vi.html`, `syllabus-en.html` and root ZIPs are local outputs. Rebuild them from source. Keep screenshots and reports in `evidence/` and browser profiles in `.taste-skill/`. These are excluded from Git. |

Anything included in the site scripts is public even if a view hides it. Keep private records, consent forms and credentials outside the site.

## Change a timetable

1. In `school.js`, find the class under `chuong-trinh` → `tabs[5].schedule.classes`. Edit the ordered `rows` pairs containing the time range and source activity label.
2. In `content.js`, the exact source label is the key in `activities`. Each value contains the Vietnamese label, English label and scene key. For example, the arrival entry uses `["Đón trẻ","Arrival","arrival"]`.
3. The scene key selects a photo and icon in `dayScenes`. The arrival pair `["banner3","le-tan"]` loads `assets/hero-banner3.webp` and `assets/le-tan.png`. The care illustration uses `care.jpg`. Describe new photos in `dayPhotos` and update the build allowlist. Choose different images for consecutive blocks. The current photos illustrate school life and are reused across classes.
4. Rebuild and check `#day` plus the river destination for the class. Keep the order of the six classes aligned with the river stops.

## Assign teachers to campuses

The switch below the teaching team heading at `#team` filters the staff portraits. Its selection also carries into the campus explorer and enquiry form. The current four-person Sun Ancora and three-person D’Capitale groups are provisional demo assignments. Confirm these with the school before public use.

Staff stay in one row. When the portraits exceed the available width, visitors can swipe, use the arrow buttons or focus the row and press the left and right arrow keys. Switching campuses returns to the first teacher.

To move a teacher, update `campusId` on their record in `school.js` under `gioi-thieu`, tab 4. Use `0` for Sun Ancora or `1` for D’Capitale, following the order in `school.campuses`. Keep records in the same order so the English roles remain aligned. Rebuild and check both options in both languages.

The side panel uses shared certifications from the school safety policy. For individual qualifications, add a `credentials` array of Vietnamese and English text pairs to the teacher’s record in `school.js`. Supply only confirmed qualifications. The individual list replaces the schoolwide list.

## Replace a teaching team illustration

The seven illustrated portraits are fictional stand-ins. For each approved staff photo, save a square, web-optimized image in `assets/`, for example `assets/team-vananh.webp`. Keep the face near the upper centre. The build accepts lowercase filenames starting with `team-` and ending in WebP, JPG, JPEG, PNG or SVG.

Find the teacher's `slotId` in `school.js` under `gioi-thieu`, tab 4. Add a `portrait` property to that record with the filename alone, for example `portrait: "team-vananh.webp"`. Keep the slot ID unchanged. Without this property, the portrait defaults to the matching `assets/<slotId>.svg` illustration. Keep the role translation in `english.js` at the same index as the Vietnamese record.

Run `node build.mjs` and check `dist/index.html#team` in both languages. Commit the new photo and the changed catalogue together.

## Publish through Git and Vercel

Use the repository root as the Vercel project root and `main` as the production branch. The checked-in configuration builds with `node build.mjs` and serves `dist`. For edits, create a branch, review the changes, commit the source and push the branch. Check the deployment URL in Vercel before merging to `main`.

```sh
git switch -c update/school-day
node build.mjs
node verify.mjs
git status --short
git add school.js content.js
git diff --cached
git commit -m "Update the school day"
git push -u origin update/school-day
```

Adjust the staged paths to include all changed translations, scripts and approved assets. After merging, match the deployed commit to `main` and open `/#day` on the project's domain. If the deployment fails, review the build log and check filename case and asset inclusion. Revert a faulty release with a new Git revert commit.


## Site map

| Hash | Content | Implementation |
|---|---|---|
| #home | River journey, credentials and partners, reasons, school story, day, team, board, gallery | components.js, story.js, scene.js, album.js |
| #co-so | Campus explorer, syllabus, clubs, milestones, meals, kitchens, health | components.js, galleries.js, clubs.js, dining-art.js, print.mjs |
| #tuyen-sinh | Admissions steps, regulations, fees, discounts | components.js |
| #ho-tro | Calendar, trial or visit request, parent handbook and FAQ | booking.js |
| #bai-viet/N | Eight original articles, zero-based index | app.js, components.js |

The router, header, locale preference, mobile disclosure behavior and keyboard handlers live in app.js. The section IDs and old hash map are in content.js. Keep old article positions and hashes stable. Every page blends its final section into the same illustrated shoreline. The homepage boat sails into the sea above the navy footer. On the standalone curriculum pages the shoreline is visible on screen and hidden in print. The shared footer has a blank Zalo URL. Only fill zaloUrl in content.js when the school supplies the destination. Facebook opens a school search until there is a verified account.

## Section colours

The site uses one fixed palette. The navy header and footer frame each page. In `components.js`, `darkChapters` assigns navy to the opening and closing sections, partners, team, news and gallery. The homepage hero and individual news articles also use navy. The other sections inherit the cream reading surface or pale sky tint.

Keep the IDs in `riverPlan` aligned with the section functions. The bends interpolate between the neighbouring water colours in `scene.js`. The sky transitions use CSS gradients in `flow.css`. Keep all text on the solid ends of those gradients. Verify the day timetable, sticky enrolment steps and the transition into the lighthouse after layout changes.

## Editing the content

Use trusted editorial inputs. These modules are local JavaScript, with text interpolated into HTML. Sanitize untrusted content before any CMS ingestion. Keep both language editions aligned. Run the build and visual tests after changes.

| Content | Where to edit |
|---|---|
| Staff, partners, credentials | school.js, PAGES entry gioi-thieu, tabs 4, 3 and 2 respectively. Roles in english.js. The single #trust strip uses the bilingual descriptions in content.js. The old #partners URL opens #trust. Keep logo assets and the build allowlist in sync. The credential display uses the supplied transparent logo variants. |
| Articles | school.js, tin-tuc, tabs[0].posts. Add the matching English title, category, introduction and body in en.articles. Dates are shared. |
| Timetables and ages | school.js, chuong-trinh tabs 5 and 4, JOURNEY. Add an entry to activities in content.js for each new schedule label. The age groups and class age ranges have different boundaries in the original. |
| Curriculum | school.js, chuong-trinh tabs 0, 1, 2, 3, 6 and en.books in english.js. bookEntry in content.js supplies the interactive and printable versions. Never edit generated syllabus HTML by hand. |
| Campus spaces, photos and nutrition | school.js co-so and suc-khoe, content.js zones and album, english.js meals. The schoolwide space captions are separate from each campus inventory. |
| Tuition | school.js tuyen-sinh tab 1 tableGroups. Numbers are shared. Match row headings and offers in english.js. Policies and conditions are in tabs 0, 3 and 4 plus english.js. |
| Calendar | school.js tuyen-sinh tab 2 calendar.months and events. Each month contains a year, one-based month and marks keyed by day. Mark public and holiday for closures. Event and trip are informational. Update en.events in the same term order. Revise year labels and the browser-test dates for a new academic year. |
| Forms | booking.js and content.js purposes. Change the destination in school.js email. Only the language preference uses local storage. No bookings are saved on a server. |
| Appearance | style.css holds brand tokens, fonts and footer. flow.css holds layout, interaction states and responsive rules. scene.css and scene.js control the river and its landmarks. The footer in components.js uses harbour() in scene.js, with contact menu behavior in footer-controls.js. On pages with a visit invitation, app.js places this same shoreline behind the invitation. Edit #visit in scene.css to adjust the lighthouse and the space around the links. Edit footerGroups in content.js to change the Explore and Admissions links. Each key uses the existing route and bilingual titles. Both campus addresses, phone numbers and maps come from the shared school catalogue. At 680px and below the three groups expand individually. The riverPlan in components.js pairs each homepage section with an optional class crossing. The boat follows the data-voyage SVG paths in scene.js. Keep their document order aligned with the banks and bends. The first stop is in the hero. The six labels and age ranges come from the class schedules in school.js. |

## Why choose Columbus and About Columbus

The four bilingual entries in `reasons` in `content.js` pair with `reasonPhotos` in the same order. Each key must match a school image in `dayPhotos`. The deck in `story.css` spreads into four columns, two columns or a single column according to screen width. Its final layout stays in the page flow so the river and timetable retain their scroll positions.

Edit the overview in `schoolStory` and the illustrated labels in `missionSteps`, `missionOutcome` and `valueSymbols`. The four headings, vision and family promise use the Vietnamese catalogue in `school.js` and `en.values` in `english.js`. The drawings live in `story.js`. Keep the four sections visible without any clicks. `reveals.js` triggers the deck and individual illustrations on entry and skips motion when requested. Keep About immediately before the daily timetable in the navigation and river plan.

## Homepage photographs

Replace the two entries in `homePhotos` in `content.js` with approved photos and Vietnamese and English descriptions. Save landscape images with centred subjects as `assets/home-1.webp` and `assets/home-2.webp`. Use just the filename in each entry. The first photo is the large upper print. The second sits below on the right. Both become the mobile backdrop. Edit the bilingual headline, description and viewing link in `hero()` in `components.js`, and the photo and landscape positions in `scene.css`. Rebuild with `node build.mjs`.

## Meals

The weekday buttons at `#meals` use Monday through Friday order. Update the menu in `school.js` under `suc-khoe` and the corresponding `en.meals` rows in `english.js`. In `content.js`, each `menuHighlights` entry lists four illustration keys in meal order and a featured raw ingredient. The reference weight, energy and nutrient amounts come from the [FDA produce charts](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/nutrition-information-raw-fruits-vegetables-and-fish). These figures describe only the stated raw weight. Whole-meal totals would require portion and recipe data from the school.

## School photo album

`album.js` lists the pictures in `albumPhotos` in reading order. The grid at `#gallery` shows 20 on desktop, with four pages of five up to 760px. Opening a picture lets visitors browse the entire album. `album.css` controls row heights, columns and the mobile layout.

Use a key from `dayPhotos` in `content.js` for an existing school image. To replace just one slot, use a tuple such as `['album-art-day.webp', 'Giờ mỹ thuật', 'Art class', '50% 45%']`. Save the file in `assets/`. The last value sets the crop position and is optional. The order matters for the first mobile page.

The 11 photos listed in `activityPhotos` are illustrative placeholders from Pexels. The gallery flags these filenames and the enlarged viewer identifies them individually. Replace references to these keys with school-approved files in both the album and the campus lists before release. The placeholder label disappears from each gallery once all its photos have been replaced.

The source photos are [blocks](https://www.pexels.com/photo/colorful-wooden-toys-in-a-box-6692949/), [books](https://www.pexels.com/photo/colorful-children-s-books-on-library-shelf-34708262/), [slide](https://www.pexels.com/photo/close-up-of-a-colorful-slide-in-a-playground-12918718/), [paint](https://www.pexels.com/photo/palette-with-multi-colors-paints-and-brushes-6925021/), [music](https://www.pexels.com/photo/multi-colored-xylophone-6743155/), [garden](https://www.pexels.com/photo/close-up-shot-of-a-person-touching-a-growing-sprout-7457518/), [lunch](https://www.pexels.com/photo/healthy-lunchbox-with-fruits-and-vege-5852329/), [pool](https://www.pexels.com/photo/swimming-gears-on-poolside-8028412/), [pencils](https://www.pexels.com/photo/creative-painting-school-colorful-2280913/), [rings](https://www.pexels.com/photo/colorful-toy-pyramid-of-rings-11996113/), [craft](https://www.pexels.com/photo/a-kid-s-hands-using-scissors-6966384/).

## Campus and kitchen galleries

In `galleries.js`, `gallerySets.campus` and `gallerySets.kitchen` have Sun Ancora first and D’Capitale second. The two sections share campus selection. Changing rooms updates only the campus photos and description.

1. Save approved photos in `assets/` with lowercase names such as `gallery-ancora-library-1.webp` or `kitchen-capitale-prep.webp`.
2. For each campus, edit the six entries for each room inside `roomPhotos(...)`. The room keys match the icon identifiers in `zones` in `content.js`. The existing school photos and sample activities are shared demo material. Each of the 16 combinations can have six independent images. Use the same tuple format as the album. For example, replace the first entry for `thu-vien` with `['gallery-ancora-library-1.webp','Thư viện Sun Ancora','Sun Ancora library']`.
3. For the kitchen, edit the six entries for each campus. The second kitchen entry can also use the matching `kitchenPhotos` filename in `content.js`. A null value there uses the illustration from `dining-art.js`.
4. Rebuild and check both campuses at `#campuses` and `#kitchen`. Grids show four to six images depending on available width. Opening a tile gives access to all six using buttons or arrow keys. Escape closes the viewer and returns focus.

## Clubs and scroll animation

Keep `clubImages` in `clubs.js` in the same order as the titles and descriptions from `bookEntry(2)`. Use `assets/club-*.svg` for illustrations or `assets/club-*.webp` for approved photos. The display order shuffles on page load and remains stable through language switches. In `clubs.css` the floating motion pauses while a tile is open, hovered or focused.

`reveals.js` watches images and selected SVG layers in the main content and footer, including new items after a campus or menu change. Add selectors for new illustration layers to `targets`. In `reveals.css`, set `--arrival-x`, `--arrival-y` and `--arrival-delay` to adjust movement. Each element moves once on entering the viewport. Reduced motion leaves the artwork in place.

## Checks

Run `node verify.mjs` after building. The harness uses Node 26, Chrome installed in the Windows Program Files location, and a local temporary browser profile. It writes JPEG captures and results.json to evidence. It decodes the bundled artwork, scrolls through each page and checks all three galleries, room selectors, viewing link, keyboard controls, club entries and reduced motion. It tests the 2026–27 calendar using January 2027 as a future fixture. The mail handler is intercepted in the test page and no email is sent. The project has no configured package manager, lint script or TypeScript project.

## Before public release

* Request official staff portraits and individual qualifications. The classroom photography is general and does not identify the named staff.
* Confirm the school’s credential scope, tuition, offer conditions and 2026–27 calendar. Content comes from the supplied wireframe. The term list and date marks differ for some outings. Keep these independent until reconciled.
* Verify Sun Ancora. The admissions and facility listings use 0335 247 123, while a contact block gives 0335 247 124. Current campus links use 123.
* The source policy files are Vietnamese. English pages include editorial summaries and downloads of the originals. English editorial text is condensed in several sections. Have staff approve translations before publication.
* No live availability, application processing or email delivery service was supplied. A visit or trial request opens a draft in the visitor’s email application. Sending the email and receiving confirmation from the school are separate steps. No payment or authentication code was located in the landing app.
* The logo, crest and fonts come from the companion registration portal. The footer illustration uses layered SVG in scene.js and day and night colors in style.css. Additional school images, iconography and information come from the supplied design pack and website wireframe. Font licences are in assets.
