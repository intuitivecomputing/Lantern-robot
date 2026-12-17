import type { MouseEvent } from "react";
import {
    DOFU_ACTIVITIES,
    DOFU_AFFILIATIONS,
    DOFU_AUTHORS,
    DOFU_BIBTEX,
    DOFU_CODE_SIZE,
    DOFU_CODE_URL,
    DOFU_DOI,
    DOFU_FILES,
    DOFU_NAME,
    DOFU_PAPER_TITLE,
    DOFU_PAPER_URL,
    DOFU_PRICE_USD,
    DOFU_SUPPLEMENT_URL,
    DOFU_VENUE_PLACE,
    DOFU_VENUE_SHORT,
    DOFU_VIDEO,
} from "../data/dofu";
import { buildGuidePageAnchor } from "../data/buildGuide";
import { DOFU_GUIDE_PAGES, DOFU_GUIDE_STEPS, dofuGuidePageImage } from "../data/dofuBuildGuide";
import { pathForPage, withBase, type Page } from "../routes";
import { CitationRow, FileCell } from "../components/Appendix";
import { DriveVideo } from "../components/DriveVideo";
import { Caption, ChapterRow, Container, ExternalLink, HairlineGrid, Label } from "../components/layout";

interface DofuHomePageProps {
    onPageChange: (page: Page, anchor?: string) => void;
}

/** What Dofu changes from Lantern's base build (its bill of materials, not the optional add-ons). */
const changes = [
    { part: "controller", lantern: "raspberry pi pico", dofu: "raspberry pi zero 2 w" },
    { part: "haptics", lantern: "one vibration motor", dofu: "nine, in three rows" },
    { part: "sound", lantern: "—", dofu: "speaker, amplifier, microphone" },
    { part: "sensing", lantern: "—", dofu: "radar, imu, current sensor, clock" },
    { part: "input", lantern: "—", dofu: "a button on top" },
    { part: "power", lantern: "7 v adapter", dofu: "12 v, 3 a supply" },
    { part: "cover", lantern: "knit", dofu: "wool" },
];

/** The four-phase session, in the paper's words (Fig. 3). */
const phases = [
    { name: "Anchoring", text: "Gentle vibration and spoken prompts bring attention to the body and the room." },
    { name: "Deep breaths", text: "Dofu expands and contracts to pace three slow, deep breaths." },
    { name: "Cyclic breathing", text: "About seven minutes of natural breathing with soft music. Prompts bring a wandering mind back." },
    { name: "Closing", text: "Three more deep breaths and soothing vibration, then a slow return to the room." },
];

/** Pages of the build guide shown as plates; each links to its page in the guide. */
const plates = [
    { page: 10, figure: "Plate I.", detail: "step 7 · the upper idler", alt: "Build guide step 7: two bearings fitted into the upper idler pulley, mounted beneath the top cap" },
    { page: 15, figure: "Plate II.", detail: "step 12 · the top housing", alt: "Build guide step 12: the three top cap layers in an exploded view, with the controller and button" },
    { page: 19, figure: "Plate III.", detail: "step 16 · nine haptic positions", alt: "Build guide step 16: the inner sleeve unwrapped, with three columns of three marks for the haptic motors" },
];

export function DofuHomePage({ onPageChange }: DofuHomePageProps) {
    const go = (page: Page, anchor?: string) => (e: MouseEvent) => {
        e.preventDefault();
        onPageChange(page, anchor);
    };

    return (
        <main>
            <Container className="pt-6">
                <HairlineGrid as="section">
                    <div className="flex min-w-0 grow-[3] basis-[540px] flex-col bg-sheet px-6 pt-14 pb-10 md:px-12 md:pt-18">
                        <Label className="mb-10">
                            {DOFU_VENUE_SHORT.toLowerCase()} · {DOFU_VENUE_PLACE.toLowerCase()} ·{" "}
                            <a href={pathForPage("home")} onClick={go("home")} className="whitespace-nowrap">
                                a lantern variant
                            </a>
                        </Label>
                        <h1 className="text-[clamp(56px,6.5vw,88px)] leading-[0.95] font-light tracking-[-0.03em]">{DOFU_NAME}</h1>
                        <p className="mt-3.5 text-[clamp(26px,3vw,40px)] leading-tight font-light italic">{DOFU_PAPER_TITLE}</p>
                        <p className="mt-12 text-xl">
                            {DOFU_AUTHORS.map((author, i) => (
                                <span key={author.name}>
                                    <span className="whitespace-nowrap">
                                        {author.name}
                                        <sup>{author.affiliations.join(",")}</sup>
                                    </span>
                                    {i < DOFU_AUTHORS.length - 1 && ", "}
                                </span>
                            ))}
                        </p>
                        <Label small className="mt-1">
                            {DOFU_AFFILIATIONS.map((affiliation, i) => `${i + 1} ${affiliation.toLowerCase()}`).join(" · ")}
                        </Label>
                        <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-3 pt-10 font-mono text-sm">
                            <a
                                href={DOFU_PAPER_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center bg-ink px-5 text-white no-underline hover:bg-toned hover:text-white"
                            >
                                read the paper ↗
                            </a>
                            <a href={pathForPage("dofu-build-guide")} onClick={go("dofu-build-guide")} className="inline-flex min-h-12 items-center">
                                build one →
                            </a>
                        </div>
                    </div>
                    <figure className="m-0 flex min-w-0 grow-[2] basis-[420px] flex-col bg-shell-lilac">
                        <img
                            src={withBase("/dofu/images/dofu-home.webp")}
                            alt="Dofu, a lilac wool-covered robot, held in an older adult's hands in her lap at home"
                            width={1400}
                            height={880}
                            className="block min-h-[440px] w-full grow object-cover object-[47%_50%]"
                        />
                        <figcaption className="flex justify-between gap-3 bg-sheet px-4.5 py-3 font-mono text-xs">
                            <span>lantern / dofu, at home</span>
                            <span className="whitespace-nowrap text-label">fig. 0</span>
                        </figcaption>
                    </figure>
                </HairlineGrid>
            </Container>

            <section aria-labelledby="build-band-title" className="mt-6 bg-ink text-on-dark">
                <Container className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 py-16">
                    <h2 id="build-band-title" className="text-[clamp(40px,5.5vw,72px)] leading-[1.02] font-light tracking-[-0.02em]">
                        Ten minutes,
                        <br />
                        four phases.
                    </h2>
                    <div>
                        <p className="font-dot text-[clamp(72px,9vw,112px)] leading-[0.9]">{DOFU_GUIDE_STEPS}</p>
                        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] text-on-dark-label">
                            <span>steps</span>
                            <a href={pathForPage("dofu-build-guide")} onClick={go("dofu-build-guide")} className="text-on-dark hover:text-on-dark">
                                build guide →
                            </a>
                            <a href={DOFU_FILES.electronicsGuide.url} download className="text-on-dark hover:text-on-dark">
                                electronics guide ↓
                            </a>
                        </p>
                    </div>
                </Container>
            </section>

            <Container className="pt-6">
                <div className="flex flex-col gap-px border border-hairline bg-hairline">
                    <ChapterRow
                        id="preface"
                        number="01"
                        title="Preface"
                        note={
                            <>
                                {DOFU_VENUE_SHORT.toLowerCase()}, {DOFU_VENUE_PLACE.toLowerCase()}.
                                <br />
                                doi:{" "}
                                <a href={DOFU_PAPER_URL} target="_blank" rel="noopener noreferrer">
                                    {DOFU_DOI}
                                </a>
                            </>
                        }
                    >
                        <p className="max-w-[700px] text-[23px] leading-normal">
                            Dofu is a soft robot that guides a ten-minute breathing meditation with movement, vibration,
                            music, and a spoken voice.
                        </p>
                        <p className="mt-5 max-w-[700px]">
                            We designed it with older adults and clinical mindfulness experts. Then 11 older adults lived with
                            it at home for about four weeks and used it on a median of 83% of days. It costs about $
                            {DOFU_PRICE_USD} in parts.
                        </p>
                    </ChapterRow>

                    <ChapterRow
                        id="from-lantern"
                        number="02"
                        title="From Lantern"
                        note={
                            <>
                                the same 25 kg servo, gt2 belt, and slitted petg shell.
                                <br />
                                <a href={pathForPage("home")} onClick={go("home")}>
                                    lantern →
                                </a>
                            </>
                        }
                    >
                        <p className="max-w-[700px]">
                            Dofu began as Lantern with vibration motors under its fabric. Over the design phases it gained a
                            speaker and spoken guidance, a wool cover, a radar, and a button on top. A battery was tried and
                            removed.
                        </p>
                        <figure className="m-0 mt-8 border border-hairline bg-sheet p-4">
                            <img
                                src={withBase("/dofu/images/dofu-prototypes.webp")}
                                alt="Line drawings of four prototypes in exploded view, from Lantern's base build to the deployed Dofu, each adding parts: vibration motors, sensor boards, a battery, then a power jack and button"
                                width={3200}
                                height={678}
                                loading="lazy"
                                className="block h-auto w-full"
                            />
                            <Caption figure="Fig. 1.">four prototypes, from lantern's base build (left) to the deployed dofu (right)</Caption>
                        </figure>
                        <table className="mt-6 w-full border-collapse font-mono text-xs">
                            <thead>
                                <tr className="text-left text-label">
                                    <th className="w-[22%] border-b border-hairline py-2 pr-4 font-normal" />
                                    <th className="border-b border-hairline py-2 pr-4 font-normal">lantern, base build</th>
                                    <th className="border-b border-hairline py-2 font-normal text-ink">dofu</th>
                                </tr>
                            </thead>
                            <tbody>
                                {changes.map((row) => (
                                    <tr key={row.part}>
                                        <td className="border-b border-rule py-2 pr-4 text-label">{row.part}</td>
                                        <td className="border-b border-rule py-2 pr-4 text-label">{row.lantern}</td>
                                        <td className="border-b border-rule py-2">{row.dofu}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </ChapterRow>

                    <ChapterRow id="session" number="03" title="The session" note="a gong marks each phase.">
                        <HairlineGrid>
                            {phases.map((phase, i) => (
                                <div key={phase.name} className="min-w-0 grow basis-[180px] bg-sheet p-5">
                                    <p className="font-dot text-[40px] leading-none">{i + 1}</p>
                                    <p className="mt-4 text-xl">{phase.name}</p>
                                    <p className="mt-1 text-base leading-snug text-toned">{phase.text}</p>
                                </div>
                            ))}
                        </HairlineGrid>
                        <p className="mt-8 max-w-[700px]">
                            Between sessions, Dofu offers micro-meditations: a gong and three slow breaths. It offers one an
                            hour when its radar senses someone nearby, and at a time each person chooses.
                        </p>
                        <figure className="m-0 mt-8 border border-hairline bg-sheet">
                            <DriveVideo id={DOFU_VIDEO.id} title={DOFU_VIDEO.title} lazy className="block aspect-video w-full bg-ink" />
                            <figcaption className="border-t border-hairline px-3.5 py-2.5 text-base">
                                <span className="italic">Fig. 2.</span>{" "}
                                <span className="font-mono text-xs text-label">a full session at home · 10 min</span>
                            </figcaption>
                        </figure>
                    </ChapterRow>

                    <ChapterRow
                        id="making"
                        number="04"
                        title="Making"
                        note={
                            <>
                                <a href={pathForPage("dofu-build-guide")} onClick={go("dofu-build-guide")}>
                                    open the build guide →
                                </a>
                                <br />
                                <a href={DOFU_FILES.buildGuide.url} download>
                                    build-guide.pdf ↓
                                </a>
                                <br />
                                <a href={DOFU_FILES.electronicsGuide.url} download>
                                    electronics-guide.pdf ↓
                                </a>
                                <br />
                                {DOFU_GUIDE_PAGES} pages · {DOFU_GUIDE_STEPS} steps
                            </>
                        }
                    >
                        <p className="max-w-[700px]">
                            The build guide covers the mechanical assembly, from the servo mount to the wool cover, and starts
                            from tested electronics. The electronics guide covers power, wiring, the sensors, and the haptic
                            array.
                        </p>
                        <HairlineGrid className="mt-8">
                            {plates.map((plate) => {
                                const anchor = buildGuidePageAnchor(plate.page);
                                return (
                                    <figure key={plate.figure} className="m-0 min-w-0 grow basis-[220px] bg-sheet p-3">
                                        <a
                                            href={`${pathForPage("dofu-build-guide")}#${anchor}`}
                                            onClick={go("dofu-build-guide", anchor)}
                                            className="group relative block"
                                        >
                                            <img
                                                src={dofuGuidePageImage(plate.page)}
                                                alt={plate.alt}
                                                loading="lazy"
                                                className="block aspect-video w-full object-cover"
                                            />
                                            <span className="absolute inset-0 flex items-center justify-center bg-ink/75 font-mono text-[13px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                                                go to build guide →
                                            </span>
                                        </a>
                                        <Caption figure={plate.figure}>
                                            {plate.detail} · <span className="whitespace-nowrap">p. {plate.page}</span>
                                        </Caption>
                                    </figure>
                                );
                            })}
                        </HairlineGrid>
                    </ChapterRow>

                    <section id="appendix-a" className="flex scroll-mt-6 flex-wrap gap-px" aria-labelledby="appendix-a-title">
                        <div className="grow basis-60 bg-sheet px-6 py-8 md:px-7">
                            <Label>a</Label>
                            <h2 id="appendix-a-title" className="mt-1 text-[34px] leading-tight font-normal">
                                Files
                            </h2>
                        </div>
                        <div className="flex min-w-0 grow-[999] basis-[600px] flex-wrap gap-px">
                            <FileCell
                                href={DOFU_FILES.buildGuide.url}
                                title="Build guide"
                                meta={`pdf · ${DOFU_GUIDE_PAGES} pages · ${DOFU_FILES.buildGuide.size}`}
                                download
                            />
                            <FileCell
                                href={DOFU_FILES.electronicsGuide.url}
                                title="Electronics guide"
                                meta={`pdf · wiring and haptics · ${DOFU_FILES.electronicsGuide.size}`}
                                download
                            />
                            <FileCell
                                href={DOFU_FILES.printFiles.url}
                                title="3D print files"
                                meta={`stl and step · ${DOFU_FILES.printFiles.count} parts · ${DOFU_FILES.printFiles.size}`}
                                download
                            />
                            <FileCell href={DOFU_FILES.partsList.url} title="Parts list" meta="xlsx · with vendor links" download />
                            <FileCell href={DOFU_CODE_URL} title="Code" meta={`python · raspberry pi · ${DOFU_CODE_SIZE}`} />
                            <FileCell href={DOFU_FILES.piSetup.url} title="Pi audio setup" meta="txt · for the electronics guide" download />
                        </div>
                    </section>

                    <ChapterRow
                        id="appendix-b"
                        number="b"
                        title="Study materials"
                        note={<ExternalLink href={DOFU_SUPPLEMENT_URL}>the paper's supplementary folder</ExternalLink>}
                    >
                        <HairlineGrid>
                            <FileCell
                                href={DOFU_FILES.onboardingGuide.url}
                                title="Onboarding guide"
                                meta={`pdf · given to participants · ${DOFU_FILES.onboardingGuide.size}`}
                                download
                            />
                            <FileCell href={DOFU_FILES.prototypes.url} title="Prototype drawings" meta="pdf · fig. 1" download />
                        </HairlineGrid>
                        <HairlineGrid className="mt-6">
                            {DOFU_ACTIVITIES.map((activity) => (
                                <figure key={activity.name} className="m-0 min-w-0 grow basis-[200px] bg-sheet p-3">
                                    <a href={activity.image} target="_blank" rel="noopener noreferrer" className="block">
                                        <img src={activity.image} alt={activity.alt} loading="lazy" className="block aspect-[4/3] w-full bg-chrome object-contain" />
                                    </a>
                                    <figcaption className="mt-2 font-mono text-xs text-label">{activity.name}</figcaption>
                                </figure>
                            ))}
                        </HairlineGrid>
                    </ChapterRow>

                    <CitationRow letter="c" bibtex={DOFU_BIBTEX} />
                </div>
            </Container>
        </main>
    );
}
