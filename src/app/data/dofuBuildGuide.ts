// Dofu's build guide: sections mapped to page ranges of the PDF. The guide
// numbers steps 1–20; the sections group them for navigation.

import { withBase } from "../routes";
import type { BuildGuideSection } from "./buildGuide";

export const dofuGuideSections: BuildGuideSection[] = [
    { id: "start", label: "Start", startPage: 1, endPage: 3 },
    { id: "drive", label: "Steps 1–7 · drive", startPage: 4, endPage: 10 },
    { id: "top", label: "Steps 8–12 · top", startPage: 11, endPage: 15 },
    { id: "shell", label: "Steps 13–18 · shell and haptics", startPage: 16, endPage: 21 },
    { id: "finish", label: "Steps 19–20 · finish", startPage: 22, endPage: 23 },
    { id: "notes", label: "Notes", startPage: 24, endPage: 26 },
];

export const DOFU_GUIDE_PAGES = 26;

export const DOFU_GUIDE_STEPS = 20;

export const dofuGuidePageImage = (pageNum: number) => withBase(`/dofu/images/build-guide/page-${pageNum}.webp`);
