import { useState } from "react";
import ArchDiagram from "./pages/ArchDiagram";
import ArchDiagramABAC from "./pages/ArchDiagramABAC";
import ArchDiagramICAM from "./pages/ArchDiagramICAM";
import Battlecard from "./pages/Battlecard";

const NAV = [
  {
    group: "Architecture",
    items: [
      { id: "arch",      label: "Platform Overview",    sub: "Full system architecture",         icon: "⬡" },
      { id: "abac",      label: "ABAC / Zero Trust",    sub: "Policy & access control layer",    icon: "⬡" },
      { id: "icam",      label: "ICAM Integration",     sub: "Identity & credential mgmt",       icon: "⬡" },
    ],
  },
  {
    group: "Commercial",
    items: [
      { id: "battlecard", label: "Nexus vs. Citrix",    sub: "Competitive battlecard",           icon: "⬡" },
    ],
  },
];

const PAGES = {
  arch:       ArchDiagram,
  abac:       ArchDiagramABAC,
  icam:       ArchDiagramICAM,
  battlecard: Battlecard,
};

const S = {
  bg:       "#07090c",
  sidebar:  "#0c1018",
  border:   "#18222e",
  text:     "#dde6ee",
  textDim:  "#7a96aa",
  muted:    "#3a5468",
  primary:  "#4080a8",
  active:   "#101a24",
  hover:    "#0e1620",
};

export default function App() {
  const [active, setActive] = useState("arch");
  const [collapsed, setCollapsed] = useState(false);

  const Page = PAGES[active];

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: S.bg,
      fontFamily: "'Inter', 'system-ui', sans-serif",
    }}>

      {/* ── SIDEBAR ── */}
      <aside style={{
        width: collapsed ? 56 : 240,
        minWidth: collapsed ? 56 : 240,
        background: S.sidebar,
        borderRight: `1px solid ${S.border}`,
        display: "flex",
        flexDirection: "column",
        transition: "width 0.2s ease, min-width 0.2s ease",
        overflow: "hidden",
        zIndex: 10,
      }}>

        {/* Logo row */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          padding: collapsed ? "18px 0" : "18px 16px",
          borderBottom: `1px solid ${S.border}`,
          gap: 8,
        }}>
          {!collapsed && (
            <div>
              <div style={{ color: S.text, fontWeight: 700, fontSize: 15, letterSpacing: "0.04em" }}>NEXUS</div>
              <div style={{ color: S.muted, fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase" }}>Platform Docs</div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(c => !c)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: S.textDim, fontSize: 16, padding: 4, lineHeight: 1,
              flexShrink: 0,
            }}
            title={collapsed ? "Expand" : "Collapse"}
          >
            {collapsed ? "›" : "‹"}
          </button>
        </div>

        {/* Nav groups */}
        <nav style={{ flex: 1, overflowY: "auto", padding: "12px 0" }}>
          {NAV.map(group => (
            <div key={group.group} style={{ marginBottom: 8 }}>
              {!collapsed && (
                <div style={{
                  color: S.muted,
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "6px 16px 4px",
                }}>
                  {group.group}
                </div>
              )}
              {group.items.map(item => {
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActive(item.id)}
                    title={collapsed ? item.label : undefined}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: collapsed ? "10px 0" : "9px 16px",
                      justifyContent: collapsed ? "center" : "flex-start",
                      background: isActive ? S.active : "transparent",
                      borderLeft: isActive ? `2px solid ${S.primary}` : "2px solid transparent",
                      border: "none",
                      borderLeft: isActive ? `2px solid ${S.primary}` : "2px solid transparent",
                      cursor: "pointer",
                      transition: "background 0.15s",
                      textAlign: "left",
                    }}
                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = S.hover; }}
                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                  >
                    <span style={{
                      color: isActive ? S.primary : S.textDim,
                      fontSize: 18,
                      lineHeight: 1,
                      flexShrink: 0,
                    }}>
                      {item.icon}
                    </span>
                    {!collapsed && (
                      <div>
                        <div style={{
                          color: isActive ? S.text : S.textDim,
                          fontSize: 13,
                          fontWeight: isActive ? 600 : 400,
                          lineHeight: 1.3,
                        }}>
                          {item.label}
                        </div>
                        <div style={{
                          color: S.muted,
                          fontSize: 11,
                          lineHeight: 1.3,
                          marginTop: 1,
                        }}>
                          {item.sub}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div style={{
            padding: "12px 16px",
            borderTop: `1px solid ${S.border}`,
            color: S.muted,
            fontSize: 11,
          }}>
            Internal working document
          </div>
        )}
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main style={{
        flex: 1,
        overflow: "auto",
        background: S.bg,
        minWidth: 0,
      }}>
        <Page />
      </main>

    </div>
  );
}