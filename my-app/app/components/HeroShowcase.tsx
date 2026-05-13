import { IconImage, IconFolder, IconHeart, IconSearch, IconTag } from "./Icons";

const tiles = [
  { label: "IMG_2401", tone: "var(--tone-1)", span: "tall" },
  { label: "IMG_2402", tone: "var(--tone-2)", span: "" },
  { label: "IMG_2403", tone: "var(--tone-3)", span: "" },
  { label: "IMG_2404", tone: "var(--tone-4)", span: "wide" },
  { label: "IMG_2405", tone: "var(--tone-5)", span: "" },
  { label: "IMG_2406", tone: "var(--tone-6)", span: "" },
  { label: "IMG_2407", tone: "var(--tone-1)", span: "" },
  { label: "IMG_2408", tone: "var(--tone-3)", span: "" },
];

type SideItemProps = {
  icon: React.ReactNode;
  label: string;
  count: string;
  active?: boolean;
};

function SideItem({ icon, label, count, active }: SideItemProps) {
  return (
    <div className={`side-item${active ? " active" : ""}`}>
      <span className="side-icon">{icon}</span>
      <span>{label}</span>
      <span className="side-count">{count}</span>
    </div>
  );
}

export default function HeroShowcase() {
  return (
    <div className="showcase">
      <div className="showcase-window">
        <div className="window-bar">
          <div className="window-dots">
            <span /><span /><span />
          </div>
          <div className="window-url">my.gallery / 2026 spring</div>
          <div className="window-tools">
            <IconSearch size={14} />
          </div>
        </div>

        <div className="showcase-body">
          <aside className="showcase-side">
            <div className="side-section">
              <div className="side-label">컬렉션</div>
              <SideItem icon={<IconImage />} label="모든 사진" count="1,284" active />
              <SideItem icon={<IconHeart />} label="즐겨찾기" count="48" />
              <SideItem icon={<IconFolder />} label="여행" count="312" />
              <SideItem icon={<IconFolder />} label="음식 기록" count="167" />
              <SideItem icon={<IconFolder />} label="작업물" count="89" />
            </div>
            <div className="side-section">
              <div className="side-label">태그</div>
              <div className="side-tags">
                {["#봄", "#필름", "#카페", "#동네", "#책상"].map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </aside>

          <div className="showcase-main">
            <div className="showcase-toolbar">
              <h3>2026 봄 · 산책</h3>
              <div className="toolbar-right">
                <span className="chip">42장</span>
                <span className="chip ghost">최근순</span>
              </div>
            </div>
            <div className="tile-grid">
              {tiles.map((t, i) => (
                <div
                  key={i}
                  className={`tile${t.span ? ` ${t.span}` : ""}`}
                  style={{ background: t.tone }}
                >
                  <div className="tile-shape">
                    <span className="tile-stripes" />
                    <span className="tile-mono">{t.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="float card-tag">
        <IconTag size={14} />
        <div>
          <div className="float-label">자동 태깅</div>
          <div className="float-sub">#필름 #봄 #산책</div>
        </div>
      </div>
      <div className="float card-stat">
        <div className="stat-num">1,284</div>
        <div className="stat-label">저장된 이미지</div>
      </div>
    </div>
  );
}
