import type { MouseEvent } from "react";
import { DOFU_CODE_URL, DOFU_FILES, DOFU_PAPER_URL } from "../data/dofu";
import { pathForPage, type Page } from "../routes";
import { Container, ExternalLink } from "../components/layout";

interface DofuHeaderProps {
    activePage: Page;
    onPageChange: (page: Page) => void;
}

/** Dofu's header: its wordmark sits under Lantern's, like the bar's "lantern / dofu". */
export function DofuHeader({ activePage, onPageChange }: DofuHeaderProps) {
    const go = (page: Page) => (e: MouseEvent) => {
        e.preventDefault();
        onPageChange(page);
    };

    return (
        <header className="border-b border-hairline">
            <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3.5">
                <span className="inline-flex items-baseline gap-3">
                    <span className="font-dot text-[30px] leading-none">
                        <a href={pathForPage("home")} onClick={go("home")} className="text-label no-underline hover:text-ink" aria-label="Lantern, home">
                            lantern
                        </a>
                        <span className="text-label"> / </span>
                        <a href={pathForPage("dofu")} onClick={go("dofu")} className="text-ink no-underline hover:text-ink" aria-label="Dofu, home">
                            dofu
                        </a>
                    </span>
                    <span className="hidden font-mono text-[13px] text-label sm:inline">— a mindfulness robot</span>
                </span>
                <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-[13px]">
                    <a
                        href={pathForPage("dofu-build-guide")}
                        onClick={go("dofu-build-guide")}
                        aria-current={activePage === "dofu-build-guide" ? "page" : undefined}
                        className={
                            activePage === "dofu-build-guide"
                                ? "text-ink underline underline-offset-4"
                                : "text-ink no-underline hover:underline hover:underline-offset-4"
                        }
                    >
                        build guide
                    </a>
                    <a href={DOFU_FILES.printFiles.url} download className="text-link no-underline hover:underline">
                        stl ↓
                    </a>
                    <ExternalLink href={DOFU_CODE_URL} className="text-link no-underline hover:underline">
                        code
                    </ExternalLink>
                    <ExternalLink href={DOFU_PAPER_URL} className="text-link no-underline hover:underline">
                        paper
                    </ExternalLink>
                </nav>
            </Container>
        </header>
    );
}
