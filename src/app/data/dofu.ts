// Dofu: a Lantern variant with its own paper, guide, and files, served at
// /dofu on this site. Paper metadata and links live here so each page only
// changes here. Dofu is released under Lantern's licenses (project.ts).
//
// TODO(release): confirm every value marked TODO(release) before going public.

import { withBase } from "../routes";
import type { Author } from "./project";

export const DOFU_NAME = "Dofu";

export const DOFU_PAPER_TITLE = "Robots as Mindfulness Anchors: Learnings from Design and Deployments with Older Adults";

export const DOFU_VENUE_SHORT = "HRI ’27";
export const DOFU_VENUE_PLACE = "Santa Clara, CA";
export const DOFU_YEAR = 2027;

export const DOFU_AUTHORS: Author[] = [
    { name: "Victor Nikhil Antony", affiliations: [1] },
    { name: "Kai-Chieh Liang", affiliations: [1] },
    { name: "Travolta Chiposi-Mudiwa", affiliations: [1] },
    { name: "Esther Caiying Yao", affiliations: [1] },
    { name: "Chien-Ming Huang", affiliations: [1] },
];

export const DOFU_AFFILIATIONS = ["Johns Hopkins University"];

// TODO(release): the DOI resolves once the HRI '27 proceedings are published
// (March 2027). Add an arXiv link here if there is one.
export const DOFU_DOI = "10.1145/3833868.3874504";
export const DOFU_PAPER_URL = `https://doi.org/${DOFU_DOI}`;

/** The paper's supplementary folder (https://tinyurl.com/4ypnx4jk), the source of every file below. */
export const DOFU_SUPPLEMENT_URL = "https://drive.google.com/drive/folders/1-ukBYz9j7EFOA0XkvOUWmJM9vgO6DQDQ";

/** Parts only, as the paper gives it. */
export const DOFU_PRICE_USD = 100;

export const DOFU_FILES = {
    /** The Dec 2026 mechanical guide, exported from "Dofu Robot Build Guide.pptx". */
    buildGuide: { url: withBase("/dofu/downloads/dofu-build-guide.pdf"), size: "3.1 mb" },
    /** The Sept 2026 guide from the supplementary folder: power, wiring, sensors, and haptics. */
    electronicsGuide: { url: withBase("/dofu/downloads/dofu-electronics-guide.pdf"), size: "1.8 mb" },
    /** "Dofu STL Files.zip", repackaged; file names kept (the guide cross-references them). */
    printFiles: { url: withBase("/dofu/downloads/dofu-print-files.zip"), size: "1.5 mb", count: 15 },
    partsList: { url: withBase("/dofu/downloads/dofu-parts-list.xlsx") },
    /** The Google Doc the electronics guide links to, as plain text. */
    piSetup: { url: withBase("/dofu/downloads/dofu-pi-audio-setup.txt") },
    onboardingGuide: { url: withBase("/dofu/downloads/dofu-onboarding-guide.pdf"), size: "0.4 mb" },
    prototypes: { url: withBase("/dofu/downloads/dofu-prototypes.pdf") },
};

// TODO(release): dofu-codebase.zip is 315 MB, mostly WAV audio, too big for
// GitHub Pages or a plain repository. Publish the code on GitHub with the
// audio compressed (or as a release asset) and point here.
export const DOFU_CODE_URL = "https://drive.google.com/file/d/1qzmeqSP89RdT7SsInK8tR6FTg2aQkpMM/view";
export const DOFU_CODE_SIZE = "315 mb";

/** meditation-demo-video.mp4 in the supplementary folder: a session at home, about 10 minutes. */
export const DOFU_VIDEO = { id: "1N60qMsxB6g6QC1lnCUIbRpZH9ZUITqsv", title: "Dofu guiding a meditation session at home" };

/** Sample outputs from the design workshops and the phase 3 diary, in the supplementary folder. */
export const DOFU_ACTIVITIES = [
    { name: "behavior design", image: withBase("/dofu/images/activities/behavior-design-activity.webp"), alt: "Behavior reflection table: five robot behaviors rated for preference, noticeability, and emotional response, all marked amused or amusing" },
    { name: "embodiment design", image: withBase("/dofu/images/activities/embodiment-activity.webp"), alt: "Embodiment design sheet around a drawing of Lantern, with handwritten notes asking for a smooth, soft, warm, egg-shaped body with some weight and no decoration" },
    { name: "like–change–add", image: withBase("/dofu/images/activities/like-change-add-activity.webp"), alt: "Like–change–add sheet: liked the soft background music and the breathing, found the vibration distracting, and wanted louder music, some warmth, and a wearable form" },
    { name: "daily journal", image: withBase("/dofu/images/activities/daily-journal.webp"), alt: "A completed daily diary page: did a session after seeing Dofu, felt better, and wrote: in bedroom, it was quiet, watching clouds out the window, went through session" },
];

export const DOFU_BIBTEX = `@inproceedings{antony${DOFU_YEAR}mindfulness,
  title     = {Robots as Mindfulness Anchors: Learnings from Design and
               Deployments with Older Adults},
  author    = {Antony, Victor Nikhil and Liang, Kai-Chieh and
               Chiposi-Mudiwa, Travolta and Yao, Esther Caiying and
               Huang, Chien-Ming},
  booktitle = {Proceedings of the 2027 ACM/IEEE International Conference on Human-Robot Interaction},
  series    = {HRI '27},
  year      = {${DOFU_YEAR}},
  address   = {Santa Clara, CA, USA},
  publisher = {ACM},
  doi       = {${DOFU_DOI}}
}`;
