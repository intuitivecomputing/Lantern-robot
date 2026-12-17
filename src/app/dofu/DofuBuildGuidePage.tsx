import { DOFU_FILES } from "../data/dofu";
import { DOFU_GUIDE_PAGES, DOFU_GUIDE_STEPS, dofuGuidePageImage, dofuGuideSections } from "../data/dofuBuildGuide";
import { withBase } from "../routes";
import { GuideReader } from "../components/GuideReader";
import { Container, HairlineGrid, Label } from "../components/layout";

export function DofuBuildGuidePage() {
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
                            The mechanical assembly of Dofu, from the servo mount to the wool cover. Wire and test the
                            electronics first, with the electronics guide.
                        </p>
                        <p className="mt-auto pt-8 font-mono text-[13px] leading-relaxed">
                            <a href={DOFU_FILES.buildGuide.url} download>
                                build-guide.pdf ↓
                            </a>
                            <br />
                            <a href={DOFU_FILES.electronicsGuide.url} download>
                                electronics-guide.pdf ↓
                            </a>
                            <br />
                            <span className="text-label">
                                {DOFU_GUIDE_PAGES} pages · {DOFU_GUIDE_STEPS} steps · {DOFU_FILES.buildGuide.size}
                            </span>
                        </p>
                    </div>
                    <div className="flex min-h-[360px] min-w-0 grow-[999] basis-[600px] items-center justify-center bg-shell-lilac px-6 py-8">
                        <img
                            src={withBase("/dofu/images/dofu-exploded.webp")}
                            alt="Dofu in exploded view: three lilac top cap layers with boards, the slitted grey shell, and the servo drive in the orange base"
                            width={494}
                            height={1872}
                            className="block h-[440px] max-h-full w-auto"
                        />
                    </div>
                </HairlineGrid>
            </Container>

            <GuideReader sections={dofuGuideSections} pageCount={DOFU_GUIDE_PAGES} pageImage={dofuGuidePageImage} />
        </main>
    );
}
