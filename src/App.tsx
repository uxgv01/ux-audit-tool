import { useState } from "react";
import { BG, TEXT1 } from "./lib/theme";
import { RegistryProvider } from "./context/RegistryContext";
import { SideNav } from "./components/SideNav";
import { Dashboard } from "./pages/Dashboard";
import { AuditPage } from "./pages/AuditPage";
import { ResultsPage } from "./pages/ResultsPage";
import { InsightsPage } from "./pages/InsightsPage";
import { UXRulesPage } from "./pages/UXRulesPage";
import { ChecklistPage } from "./pages/ChecklistPage";
import { CXPage } from "./pages/CXPage";
import { UIAssetPage } from "./pages/UIAssetPage";
import { UIRulesPage } from "./pages/UIRulesPage";
import { PatternPage } from "./pages/PatternPage";
import { RegistryPage } from "./pages/RegistryPage";
import type { AuditResult, Page, Scope } from "./lib/types";

function isAuditPage(
  p: Page,
): p is "audit-brand" | "audit-separate" | "audit-usability" {
  return p === "audit-brand" || p === "audit-separate" || p === "audit-usability";
}

function auditScope(
  p: "audit-brand" | "audit-separate" | "audit-usability",
): Scope {
  return p.replace("audit-", "") as Scope;
}

function Router({
  page,
  setPage,
  archive,
  setArchive,
}: {
  page: Page;
  setPage: (p: Page) => void;
  archive: AuditResult[];
  setArchive: React.Dispatch<React.SetStateAction<AuditResult[]>>;
}) {
  if (page === "dashboard") return <Dashboard onNav={setPage} />;
  if (isAuditPage(page))
    return (
      <AuditPage
        archive={archive}
        onAddResult={(r) => setArchive((prev) => [...prev, r])}
        onNav={setPage}
        serviceType={auditScope(page)}
      />
    );
  if (page === "results") return <ResultsPage archive={archive} onNav={setPage} />;
  if (page === "insights") return <InsightsPage />;
  if (page === "qarules") return <UXRulesPage />;
  if (page === "checklist") return <ChecklistPage />;
  if (page === "cx-expect") return <CXPage />;
  if (page === "components") return <UIAssetPage />;
  if (page === "uirules") return <UIRulesPage />;
  if (page === "pattern") return <PatternPage />;
  if (page === "registry") return <RegistryPage />;
  return null;
}

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [archive, setArchive] = useState<AuditResult[]>([]);

  return (
    <RegistryProvider>
      <div
        style={{
          display: "flex",
          height: "100vh",
          fontFamily: "'Pretendard',-apple-system,sans-serif",
          background: BG,
          color: TEXT1,
        }}
      >
        <SideNav active={page} onNav={setPage} />
        <div style={{ flex: 1, overflowY: "auto" }}>
          <Router
            page={page}
            setPage={setPage}
            archive={archive}
            setArchive={setArchive}
          />
        </div>
      </div>
    </RegistryProvider>
  );
}
