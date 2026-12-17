import { BUILD_GUIDE_PDF_URL, VIDEOS } from "../data/project";
import {
    BUILD_GUIDE_PAGES,
    BUILD_GUIDE_PDF_SIZE,
    BUILD_GUIDE_STEPS,
    buildGuidePageImage,
    buildGuideSections,
} from "../data/buildGuide";
import { DriveVideo } from "./DriveVideo";
import { GuideReader } from "./GuideReader";
import { Container, HairlineGrid, Label } from "./layout";

export function BuildGuidePage() {
    return (
        <main>
            <Container className="pt-6">
                <HairlineGrid as="section">
                    <div className="flex grow basis-60 flex-col bg-sheet px-6 py-8 md:px-7">
                        <Label>04 · making</Label>
                        <h1 className="mt-1 text-[clamp(40px,5vw,56px)] leading-none font-light tracking-[-0.02em]">
                            Build guide
                        </h1>
                        <p className="mt-4 max-w-sm text-toned">
                            The illustrated, step-by-step assembly of Lantern, from printed parts to a breathing robot.
                        </p>
                        <p className="mt-auto pt-8 font-mono text-[13px] leading-relaxed">
                            <a href={BUILD_GUIDE_PDF_URL} download>
                                build-guide.pdf ↓
                            </a>
                            <br />
                            <span className="text-label">
                                {BUILD_GUIDE_PAGES} pages · {BUILD_GUIDE_STEPS} steps · {BUILD_GUIDE_PDF_SIZE}
                            </span>
                        </p>
                    </div>
                    <div className="min-w-0 grow-[999] basis-[600px] bg-ink">
                        <DriveVideo id={VIDEOS.buildTutorial.id} title={VIDEOS.buildTutorial.title} className="block aspect-video w-full" />
                    </div>
                </HairlineGrid>
            </Container>

            <GuideReader sections={buildGuideSections} pageCount={BUILD_GUIDE_PAGES} pageImage={buildGuidePageImage} />
        </main>
    );
}
