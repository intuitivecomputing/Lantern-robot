// The monograph's back matter: file cells and the citation row, shared by
// Lantern's home page and each variant's (/dofu).

import { useState, type MouseEvent } from "react";
import { Label } from "./layout";

interface FileCellProps {
    /** Without one, the cell is marked as coming soon. */
    href: string | null;
    title: string;
    meta: string;
    download?: boolean;
    /** Set for a page on this site, opened in place. */
    onClick?: (e: MouseEvent) => void;
}

export function FileCell({ href, title, meta, download, onClick }: FileCellProps) {
    const body = (
        <span>
            <span className="block text-xl">{title}</span>
            <span className="block font-mono text-xs text-label">{href ? meta : `${meta} · coming soon`}</span>
        </span>
    );
    const cell = "flex min-w-0 grow basis-[260px] justify-between gap-3 bg-sheet p-6";

    if (!href) {
        return <div className={`${cell} text-label`}>{body}</div>;
    }

    const external = !download && !onClick;
    return (
        <a
            href={href}
            onClick={onClick}
            download={download || undefined}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`${cell} text-ink no-underline hover:bg-chrome hover:text-ink`}
        >
            {body}
            <span aria-hidden="true" className="font-mono">
                {download ? "↓" : onClick ? "→" : "↗"}
            </span>
        </a>
    );
}

/** The last appendix: the paper's BibTeX with a copy button. */
export function CitationRow({ letter, bibtex }: { letter: string; bibtex: string }) {
    const [copied, setCopied] = useState(false);
    const id = `appendix-${letter}`;

    const copy = () => {
        navigator.clipboard?.writeText(bibtex).then(
            () => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
            },
            () => setCopied(false)
        );
    };

    return (
        <section id={id} className="flex scroll-mt-6 flex-wrap gap-px" aria-labelledby={`${id}-title`}>
            <div className="grow basis-60 bg-sheet px-6 py-8 md:px-7">
                <Label>{letter}</Label>
                <h2 id={`${id}-title`} className="mt-1 text-[34px] leading-tight font-normal">
                    Citation
                </h2>
                <button
                    type="button"
                    onClick={copy}
                    className="mt-5 min-h-11 cursor-pointer border border-ink bg-sheet px-4 font-mono text-[13px] text-ink hover:bg-chrome"
                >
                    {copied ? "copied" : "copy bibtex"}
                </button>
            </div>
            <div className="min-w-0 grow-[999] basis-[600px] overflow-x-auto bg-sheet px-6 py-8 md:px-10">
                <pre className="m-0 font-mono text-[13px] leading-relaxed text-ink">{bibtex}</pre>
            </div>
        </section>
    );
}
