import { useCallback, useEffect, useState } from "react";
import { BillOfMaterialPage } from "./components/BillOfMaterialPage";
import { BuildGuidePage } from "./components/BuildGuidePage";
import { CollectiveBar } from "./components/CollectiveBar";
import { HomePage } from "./components/HomePage";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { DOFU_PAPER_URL, DOFU_SUPPLEMENT_URL } from "./data/dofu";
import { PAPER_TITLE } from "./data/project";
import { DofuBuildGuidePage } from "./dofu/DofuBuildGuidePage";
import { DofuHeader } from "./dofu/DofuHeader";
import { DofuHomePage } from "./dofu/DofuHomePage";
import { isDofuPage, pageForPath, pathForPage, type Page } from "./routes";

const PAGE_TITLES: Record<Page, string> = {
  home: PAPER_TITLE,
  "build-guide": "Build guide — Lantern",
  bom: "Bill of materials — Lantern",
  dofu: "Dofu: a mindfulness robot built on Lantern",
  "dofu-build-guide": "Build guide — Dofu",
};

const DOFU_FOOTER_LINKS = [
  { href: DOFU_PAPER_URL, label: "paper" },
  { href: DOFU_SUPPLEMENT_URL, label: "supplementary materials" },
];

export default function App() {
  const [activePage, setActivePage] = useState<Page>(() =>
    pageForPath(window.location.pathname)
  );

  // Keep the URL in sync so every page is directly linkable and the
  // browser's back/forward buttons work. `anchor` deep-links into a page
  // (e.g. a build guide page); the page itself scrolls to it on mount.
  const handlePageChange = useCallback((page: Page, anchor?: string) => {
    setActivePage(page);
    const url = pathForPage(page) + (anchor ? `#${anchor}` : "");
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, "", url);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(pageForPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Normalize aliases (/bom, trailing slashes) to the canonical path.
  useEffect(() => {
    const path = pathForPage(activePage);
    if (window.location.pathname !== path) {
      window.history.replaceState({}, "", path);
    }
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const dofu = isDofuPage(activePage);

  return (
    <div className="min-h-screen bg-chrome font-serif text-ink">
      {dofu ? (
        <>
          <CollectiveBar variant={{ name: "dofu", parentHref: pathForPage("home") }} />
          <DofuHeader activePage={activePage} onPageChange={handlePageChange} />
        </>
      ) : (
        <>
          <CollectiveBar />
          <SiteHeader activePage={activePage} onPageChange={handlePageChange} />
        </>
      )}
      {activePage === "home" ? (
        <HomePage onPageChange={handlePageChange} />
      ) : activePage === "build-guide" ? (
        <BuildGuidePage />
      ) : activePage === "bom" ? (
        <BillOfMaterialPage />
      ) : activePage === "dofu" ? (
        <DofuHomePage onPageChange={handlePageChange} />
      ) : (
        <DofuBuildGuidePage />
      )}
      {dofu ? <SiteFooter links={DOFU_FOOTER_LINKS} /> : <SiteFooter />}
    </div>
  );
}
