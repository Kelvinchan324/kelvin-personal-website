# Kelvin Chan — Personal Website

A responsive personal portfolio focused on ARGUS, robotics research and engineering education. The visual system defaults to dark mode with red, light blue and black; visitors can optionally select light mode. The opening pairs Kelvin's photograph with his biography. The same photograph replaces the personal monogram in navigation and the favicon. The ARGUS cockpit composition now appears in Selected Work.

## Preview

Run `node scripts/serve.mjs`, then open the printed localhost address. The committed `dist/` folder is ready to serve without installing dependencies. Deploy its contents to any static host.

## Editing

- `dist/index.html`: profile, projects, experience and contact links.
- `dist/assets/site.css`: responsive layout and visual design.
- `dist/assets/site.js`: ARGUS media tabs, theme selection, mobile navigation and journey media viewers.
- `content/journey.json`: the editable source for all eight expandable journey entries and their attachments.
- `dist/assets/`: selected images, a video, CAD references and a GLB concept model.

After changing `content/journey.json`, run `node scripts/build-journey.mjs` and commit both the source and the generated `dist/index.html` and `dist/assets/journey-data.js`.

Each entry supports `image`, `video`, `website`, `model`, `files` and `notes` artifacts. Add local assets beneath `dist/assets/` and use paths relative to `dist/`. Native SolidWorks files are offered as downloads. For an interactive 3D preview, export a GLB and use a `model` artifact with a poster image. Website previews load only when requested; sites that prohibit framing retain an external link.

## Interaction and accessibility

Native details/summary controls keep work descriptions usable without JavaScript. Media tabs support arrow keys and Home/End; themes are remembered only after a visitor makes a choice. Video pauses when its panel closes or another tab is selected. Animations respect reduced-motion settings. The 3D viewer is loaded only when a model is selected, with an image/download fallback if it cannot render.

## Content provenance

Prepared on 4 October 2026 from the supplied A.T Matrix Studio website source, its archived Kelvin profile photograph, the ARGUS collaboration overview, and Athenaestus OS README and architecture notes. The live studio URL could not be retrieved during initial research, so the local website source was used. Experience dates reflect that supplied profile and should be kept current by the owner.

The ongoing HKU RoboCPS Lab Research Assistant role appears first in the journey. Its scope is based on the official RoboCPS Lab profile and the owner’s local wheelchair sensing, onboard-computing mount, mobile-platform lift and manipulation design materials.

ARGUS imagery is labelled as a cockpit concept or archived demonstration. ARGUS remains a research prototype; cross-platform control is not presented as commercially validated. Athenaestus OS was removed from the portfolio at the owner's request.

The ARGUS native CAD references come from the supplied collaboration repository's cockpit/cad folder. The model shown under the studio entry is the supplied robot-puppy V0.1 packaging and styling draft; it is explicitly not production-ready or print-ready. The HKU exhibition image and related dual-arm video come from the studio's website assets. Entries without verified role-specific files use work summaries derived from the supplied profile; no research papers, datasets, institution-owned CAD or student work have been invented or attached.

The owner has not supplied additional role-specific links or CAD files yet. Add them to the appropriate record in `content/journey.json` when ready.

Contact links lead to the existing studio contact page. No form, analytics, trackers, API credentials, personal databases or private research documents are included. Google Fonts is optional; system font fallbacks are provided. No software or asset redistribution license has been assigned.

## Third-party component

The interactive GLB viewer uses Google's model-viewer 4.1.0, vendored in `dist/assets/vendor/` under the Apache License 2.0. Its license is included alongside the component. Documentation: https://modelviewer.dev/. That component's license does not grant rights to this portfolio's original content or assets.

## Latest presentation updates

The journey uses a vertical timeline with synchronized Expand all / Collapse all controls. ARGUS scope and integration status were checked against the current GitHub repository README on 4 October 2026: the cockpit is one component of the multi-robot telepresence and control project, Robot-AR has a software prototype, and the remaining platforms are at earlier integration stages. The white studio tile uses the supplied original black logo JPG. The header GitHub and LinkedIn icons link to the owner’s profiles.

The studio journey now retains only an external “Open Full website” button in its supporting-work area; its previous media tabs and embedded website option have been removed.

The HKU Roboarm Contest card uses the official 2026/27 contest logo from the linked HKU Active Learning website. Credit for designing the competition rules and creating the game-rules introduction video was supplied directly by Kelvin.

The studio website now uses the same website tab and branded card layout as the HKU Roboarm Contest, with its logo, external website button and optional embedded preview.

ARGUS now uses the owner-supplied cockpit image with its background removed, saved as `dist/assets/argus-cockpit-cutout.png`. The built-in image-generation edit used this prompt: “Remove only the white studio background and floor, including white background visible through the frame. Output a clean cutout with genuine transparent alpha for a portfolio website. Preserve the complete black and red cockpit, operator identity and pose, VR headset, all frame rails, leader arms, pedals and feet unchanged. Keep the full subject uncropped and its original perspective and colors. No added objects, text, or background.” The selected-work card was simplified at the owner’s request to current work connecting a cockpit with different robots; media/CAD tabs, the repository link and detailed development-status sections were removed.

The opening portrait cycles between the CERN and owner-supplied graduation photos every five seconds with a one-second fade. Photo selectors and a pause button provide manual control; reduced-motion preferences disable automatic playback by default, and playback suspends while the page is hidden.

DDC Academy includes three owner-supplied photos enhanced using the built-in image tool, saved under `dist/assets/media/ddc-*-enhanced.png`. Prompts requested conservative photographic enhancement/upscaling, preserving identities, poses, equipment, composition and existing writing without inventing details. These are AI-enhanced images, not original camera files. Generated dimensions: circuit lesson 1448×1086 (clarity enhancement only; the tool did not honor the requested larger size), laboratory visit 1825×862, satellite lesson 1719×915. Fine lettering and facial details may differ from the source.

## Awards

Awards and scholarship names are transcribed from the owner’s archived `Chan_Chi_Kit_CV.pdf`, Awards & Achievements section. Robotics results are identified as team awards. Meituan is dated 2025 from the owner’s confirmation; AERC is dated from the supplied event photo. `content/awards.json` records the content; the awards markup is in `dist/index.html`.

The awards presentation now uses a vertical photo timeline with compact text. Photos are copied from the studio website competition archive without alteration. AERC 2025 is dated from the event banner in its photo and the local competition record. The owner confirmed Meituan as the latest 2025 award, so it appears first in that year. Scholarships remain text entries without unrelated photographs. Timeline content is recorded in `content/award-timeline.json`; original award records are retained in `content/awards.json`.

The HKUST Robotics Team journey entry reuses the verified competition archive photographs for Robocon 2021, Robocon 2022, the 2025 Meituan Low-Altitude Economy Challenge and 2025 AERC Manual Drone Racing. These photographs replace the previous Work Notes artifact in that journey entry.

The Hong Kong Observatory journey entry uses three owner-supplied photographs showing nighttime radiation monitoring, a mobile Observatory vehicle and meteorological balloon work. These photographs replace the previous Work Notes artifact in that journey entry.

The CERN journey entry uses two owner-supplied photographs from the 2024 summer research experience: one inside the accelerator infrastructure and one at Jungfraujoch. These photographs replace the previous Work Notes artifact in that journey entry.

The HKUST Physics Department journey entry uses two owner-supplied images of the research apparatus: the assembled laboratory setup and its CAD design. These images replace the previous Work Notes artifact in that journey entry.

HKU DEEPTECH100 appears under 2026 as “ARGUS Project,” with the supporting “Programme experience” detail. Its presentation image is copied without alteration from the studio website competition archive and links back to the full local image.

ARGUS robot introductions are based on the current local ARGUS collaboration README and platform pages: Robot-AR, Aloha Mini, Bimanual Bunker Mini, Open Duck Mini, Pupper V3 and Unitree Go2. The copy describes platform roles and ongoing integration work, without implying that every hardware connection is complete. Content is recorded in `content/argus-robots.json`.

MorphSpine is presented as a second selected-work feature using the private repository's current README and the owner’s concept direction as sources of truth. Its layout now mirrors ARGUS: a large project visual and explanation followed by a carrier gallery. Three owner-supplied concept images illustrate a modular backpack adding extra arms, LiDAR and cameras to a person, quadruped or humanoid. The copy preserves its scope as a 0.1 development draft rather than representing the physical backpack as completed hardware.

Selected Work can be collapsed from its section header and contains current and past portfolio work. ARGUS is Current / Ongoing Work. A compact past-research block presents the owner’s CERN 2024 Summer Student Project Report and HKUST 2025 radiation-monitoring paper, with the verified full PDFs copied from Athenaestus OS. These are described by their source-document types rather than as peer-reviewed journal publications. Future work is placed in the dedicated Next Chapter section near the bottom of the page; its header link leads directly there. MorphSpine is the first Future Work / Concept entry.
