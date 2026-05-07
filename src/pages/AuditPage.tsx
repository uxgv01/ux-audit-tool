import {
  useCallback,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
} from "react";
import {
  BG,
  BORDER,
  BRAND,
  BRAND_HIGH,
  BRAND_LOW,
  SURFACE,
  TEXT1,
  TEXT2,
  TEXT3,
} from "../lib/theme";
import { MODELS, runAudit } from "../lib/engine";
import { useRegistry } from "../context/RegistryContext";
import { ResultPopup } from "../components/ResultPopup";
import type { AuditResult, Page, Scope } from "../lib/types";

type InputType = "image" | "figma" | "url";

interface AuditPageProps {
  archive: AuditResult[];
  onAddResult: (r: AuditResult) => void;
  onNav: (page: Page) => void;
  serviceType: Scope;
}

interface ServiceMeta {
  title: string;
  desc?: string;
  color: string;
}

const SERVICE_META: Record<Scope, ServiceMeta> = {
  brand: {
    title: "브랜드 서비스 검수",
    desc: "UX/UI Rules 전체 적용",
    color: BRAND,
  },
  separate: {
    title: "연계 서비스 검수",
    desc: "U+디자인 시스템 적용",
    color: "#7C3AED",
  },
  usability: {
    title: "외부 서비스 검증",
    desc: "통상적/학술적 UX룰",
    color: "#059669",
  },
};

const inputTabs: { id: InputType; label: string }[] = [
  { id: "figma", label: "◆ Figma" },
  { id: "image", label: "🖼 이미지" },
  { id: "url", label: "🔗 URL" },
];

export function AuditPage({
  archive,
  onAddResult,
  onNav,
  serviceType,
}: AuditPageProps) {
  const { reg } = useRegistry();
  const ac = reg.getRuleCount(serviceType);
  const svc = SERVICE_META[serviceType] || { title: "검수", color: BRAND };

  const [inputType, setInputType] = useState<InputType>("image");
  const [screenName, setScreenName] = useState("");
  const [figmaUrl, setFigmaUrl] = useState("");
  const [urlValue, setUrlValue] = useState("");
  const [modelKey, setModelKey] = useState("claude-opus-4-6");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageForApi, setImageForApi] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [popup, setPopup] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFile = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setImagePreview(dataUrl);
      const img = new Image();
      img.onload = () => {
        let { width: w, height: h } = img;
        if (w > 2000 || h > 2000) {
          const s = Math.min(2000 / w, 2000 / h);
          w = Math.round(w * s);
          h = Math.round(h * s);
        }
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        c.getContext("2d")?.drawImage(img, 0, 0, w, h);
        setImageForApi(c.toDataURL("image/jpeg", 0.85));
      };
      img.src = dataUrl;
    };
    r.readAsDataURL(f);
  }, []);

  const doAudit = async () => {
    setLoading(true);
    setError(null);
    const msgs = ["룰셋 로드...", "AI 분석 중...", "스코어링..."];
    let mi = 0;
    setLoadingMsg(msgs[0]);
    const iv = setInterval(() => {
      mi = Math.min(mi + 1, msgs.length - 1);
      setLoadingMsg(msgs[mi]);
    }, 4000);
    try {
      const mode = inputType === "figma" ? "figma" : inputType === "url" ? "url" : "image";
      const res = await runAudit(reg, screenName || "화면", {
        mode,
        image: imageForApi,
        figmaUrl,
        pageUrl: urlValue,
        serviceType,
        modelKey,
      });
      clearInterval(iv);
      res.input = { type: inputType, screenName, imagePreview, serviceType };
      res.id = Date.now();
      onAddResult(res);
      setPopup(res);
    } catch (err) {
      clearInterval(iv);
      setError(err instanceof Error ? err.message : String(err));
    }
    setLoading(false);
  };

  const canRun =
    !!screenName.trim() &&
    (inputType === "image"
      ? !!imagePreview
      : inputType === "url"
        ? !!urlValue.trim()
        : !!figmaUrl.trim());

  const inputStyle: CSSProperties = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: 8,
    border: `1px solid ${BORDER}`,
    fontSize: 13,
    fontFamily: "inherit",
    boxSizing: "border-box",
    background: BG,
  };

  return (
    <div style={{ padding: "36px 44px", maxWidth: 1140, overflowY: "auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div>
          <h1
            style={{ fontSize: 22, fontWeight: 700, color: TEXT1, margin: "0 0 4px" }}
          >
            {svc.title}
          </h1>
          <p style={{ color: TEXT3, margin: 0, fontSize: 13 }}>
            {svc.desc} · {ac}개
          </p>
        </div>
        <button
          onClick={() => onNav("results")}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            border: `1px solid ${BORDER}`,
            background: SURFACE,
            fontSize: 12,
            cursor: "pointer",
            fontFamily: "inherit",
            color: TEXT2,
            height: "fit-content",
          }}
        >
          📋 결과{" "}
          {archive.length > 0 && (
            <span
              style={{
                background: BRAND,
                color: "#fff",
                fontSize: 10,
                fontWeight: 700,
                padding: "1px 6px",
                borderRadius: 10,
                marginLeft: 4,
              }}
            >
              {archive.length}
            </span>
          )}
        </button>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>
        {inputTabs.map((it) => (
          <button
            key={it.id}
            onClick={() => setInputType(it.id)}
            style={{
              padding: "9px 18px",
              borderRadius: 8,
              border: `1.5px solid ${inputType === it.id ? BRAND : BORDER}`,
              background: inputType === it.id ? BRAND_LOW : SURFACE,
              color: inputType === it.id ? BRAND_HIGH : TEXT2,
              fontSize: 12.5,
              fontWeight: inputType === it.id ? 600 : 500,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {it.label}
          </button>
        ))}
      </div>

      <div
        style={{
          background: SURFACE,
          border: `1px solid ${BORDER}`,
          borderRadius: 12,
          padding: 24,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div>
            <label
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: TEXT2,
                display: "block",
                marginBottom: 6,
              }}
            >
              AI 모델
            </label>
            <select
              value={modelKey}
              onChange={(e) => setModelKey(e.target.value)}
              style={{
                width: "100%",
                padding: "9px 12px",
                borderRadius: 8,
                border: `1px solid ${BORDER}`,
                fontSize: 13,
                fontFamily: "inherit",
              }}
            >
              {Object.entries(MODELS).map(([k, m]) => (
                <option key={k} value={k}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: TEXT2,
                display: "block",
                marginBottom: 6,
              }}
            >
              화면명
            </label>
            <input
              value={screenName}
              onChange={(e) => setScreenName(e.target.value)}
              placeholder="예: 요금제 리스트"
              style={{
                width: "100%",
                padding: "9px 12px",
                borderRadius: 8,
                border: `1px solid ${BORDER}`,
                fontSize: 13,
                fontFamily: "inherit",
                boxSizing: "border-box",
                background: BG,
              }}
            />
          </div>
        </div>

        {inputType === "image" && (
          <div
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${imagePreview ? "#059669" : BORDER}`,
              borderRadius: 10,
              padding: imagePreview ? 12 : 36,
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            {imagePreview ? (
              <img
                src={imagePreview}
                style={{ maxWidth: "100%", maxHeight: 280, borderRadius: 8 }}
                alt=""
              />
            ) : (
              <div style={{ color: TEXT3, fontSize: 13 }}>📁 이미지 업로드</div>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFile}
            />
          </div>
        )}
        {inputType === "figma" && (
          <input
            value={figmaUrl}
            onChange={(e) => setFigmaUrl(e.target.value)}
            placeholder="https://www.figma.com/design/..."
            style={inputStyle}
          />
        )}
        {inputType === "url" && (
          <input
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            placeholder="https://..."
            style={inputStyle}
          />
        )}

        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <button
            onClick={doAudit}
            disabled={loading || !canRun}
            style={{
              padding: "11px 28px",
              borderRadius: 8,
              border: "none",
              background:
                loading || !canRun
                  ? "#D1D5DB"
                  : `linear-gradient(135deg,${BRAND},${BRAND_HIGH})`,
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              cursor: loading || !canRun ? "default" : "pointer",
              fontFamily: "inherit",
            }}
          >
            {loading ? loadingMsg : "▶ Audit 실행"}
          </button>
        </div>

        {error && (
          <div
            style={{
              marginTop: 12,
              padding: "12px 16px",
              borderRadius: 8,
              background: "#FEF2F2",
              fontSize: 12,
              color: "#DC2626",
            }}
          >
            ⚠ {error}
          </div>
        )}
        {loading && (
          <div style={{ marginTop: 16, textAlign: "center", padding: 20 }}>
            <div
              style={{
                width: 40,
                height: 40,
                border: "3px solid #E5E7EB",
                borderTopColor: BRAND,
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                margin: "0 auto 12px",
              }}
            />
            <div style={{ fontSize: 13, fontWeight: 600, color: TEXT1 }}>
              {loadingMsg}
            </div>
          </div>
        )}
      </div>

      {popup && <ResultPopup result={popup} onClose={() => setPopup(null)} />}
      <style>{`@keyframes spin{to{transform:rotate(360deg);}}`}</style>
    </div>
  );
}
