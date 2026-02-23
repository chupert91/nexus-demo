import { useState } from "react";

const theme = {
  bg: "#0a0e1a",
  surface: "#111827",
  surfaceHover: "#1a2236",
  border: "#1e2d45",
  borderAccent: "#2a4a6b",
  primary: "#00d4ff",
  primaryDim: "#0099bb",
  success: "#00e5a0",
  successDim: "#00a87a",
  warning: "#ffb800",
  danger: "#ff4d6d",
  dangerDim: "#cc2244",
  muted: "#4a5a7a",
  text: "#e2e8f0",
  textDim: "#8899aa",
  govcloud: "#ff9500",
};

const styles = {
  app: {
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
    background: theme.bg,
    minHeight: "100vh",
    color: theme.text,
    padding: "0",
    overflow: "hidden",
  },
  header: {
    borderBottom: `1px solid ${theme.border}`,
    padding: "20px 32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: `linear-gradient(90deg, #0a0e1a 0%, #0d1525 100%)`,
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  logo: {
    width: "36px",
    height: "36px",
    background: `linear-gradient(135deg, ${theme.primary}, ${theme.success})`,
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: "900",
    color: "#0a0e1a",
  },
  productName: {
    fontSize: "15px",
    fontWeight: "700",
    color: theme.text,
    letterSpacing: "0.05em",
  },
  productTag: {
    fontSize: "10px",
    color: theme.primary,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    marginTop: "2px",
  },
  badge: {
    background: "rgba(255,149,0,0.12)",
    border: `1px solid rgba(255,149,0,0.35)`,
    color: theme.govcloud,
    padding: "4px 10px",
    borderRadius: "4px",
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "0.12em",
  },
  tabs: {
    display: "flex",
    gap: "0",
    borderBottom: `1px solid ${theme.border}`,
    padding: "0 32px",
    background: theme.surface,
  },
  tab: (active) => ({
    padding: "14px 22px",
    fontSize: "11px",
    fontWeight: active ? "700" : "500",
    color: active ? theme.primary : theme.textDim,
    borderBottom: active ? `2px solid ${theme.primary}` : "2px solid transparent",
    cursor: "pointer",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    transition: "all 0.15s ease",
    background: "none",
    border: "none",
    borderBottom: active ? `2px solid ${theme.primary}` : "2px solid transparent",
    marginBottom: "-1px",
  }),
  content: {
    padding: "28px 32px",
    overflowY: "auto",
    height: "calc(100vh - 120px)",
  },
  sectionLabel: {
    fontSize: "9px",
    fontWeight: "700",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: theme.muted,
    marginBottom: "16px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  divider: {
    flex: 1,
    height: "1px",
    background: theme.border,
  },
  pipelineRow: {
    display: "flex",
    alignItems: "stretch",
    gap: "0",
    marginBottom: "32px",
    position: "relative",
  },
  node: (color, active) => ({
    flex: 1,
    background: active ? `rgba(${hexToRgb(color)}, 0.08)` : theme.surface,
    border: `1px solid ${active ? color : theme.border}`,
    borderRadius: "8px",
    padding: "18px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    position: "relative",
    boxShadow: active ? `0 0 20px rgba(${hexToRgb(color)}, 0.15)` : "none",
  }),
  nodeIcon: (color) => ({
    width: "32px",
    height: "32px",
    background: `rgba(${hexToRgb(color)}, 0.15)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.3)`,
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "10px",
    fontSize: "14px",
  }),
  nodeTitle: {
    fontSize: "12px",
    fontWeight: "700",
    color: theme.text,
    marginBottom: "4px",
  },
  nodeSubtitle: {
    fontSize: "10px",
    color: theme.textDim,
    lineHeight: "1.5",
  },
  arrow: {
    display: "flex",
    alignItems: "center",
    padding: "0 8px",
    color: theme.muted,
    fontSize: "16px",
    flexShrink: 0,
  },
  detailPanel: (color) => ({
    background: `rgba(${hexToRgb(color)}, 0.05)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.2)`,
    borderRadius: "8px",
    padding: "20px",
    marginBottom: "20px",
    animation: "fadeIn 0.2s ease",
  }),
  detailTitle: (color) => ({
    fontSize: "12px",
    fontWeight: "700",
    color: color,
    marginBottom: "14px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  }),
  compareGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  compareCard: (type) => ({
    background: type === "new" ? "rgba(0,229,160,0.04)" : "rgba(255,77,109,0.04)",
    border: `1px solid ${type === "new" ? "rgba(0,229,160,0.2)" : "rgba(255,77,109,0.2)"}`,
    borderRadius: "8px",
    padding: "16px",
  }),
  compareHeader: (type) => ({
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: type === "new" ? theme.success : theme.danger,
    marginBottom: "12px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  }),
  compareItem: (type) => ({
    fontSize: "11px",
    color: theme.textDim,
    padding: "6px 0",
    borderBottom: `1px solid ${theme.border}`,
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    lineHeight: "1.5",
  }),
  dot: (color) => ({
    width: "5px",
    height: "5px",
    borderRadius: "50%",
    background: color,
    marginTop: "5px",
    flexShrink: 0,
  }),
  isolationGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "24px",
  },
  isolationCard: (color) => ({
    background: `rgba(${hexToRgb(color)}, 0.05)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.25)`,
    borderRadius: "8px",
    padding: "18px",
  }),
  groupHeader: (color) => ({
    fontSize: "12px",
    fontWeight: "700",
    color: color,
    marginBottom: "14px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    borderBottom: `1px solid rgba(${hexToRgb(color)}, 0.2)`,
    paddingBottom: "10px",
  }),
  vdaPool: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginTop: "10px",
  },
  vdaChip: (color, active) => ({
    background: active ? `rgba(${hexToRgb(color)}, 0.2)` : "rgba(255,255,255,0.04)",
    border: `1px solid ${active ? `rgba(${hexToRgb(color)}, 0.5)` : theme.border}`,
    borderRadius: "4px",
    padding: "4px 8px",
    fontSize: "9px",
    fontWeight: "700",
    color: active ? color : theme.muted,
    letterSpacing: "0.05em",
  }),
  configBlock: {
    background: "#060a12",
    border: `1px solid ${theme.border}`,
    borderRadius: "8px",
    padding: "18px",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "11px",
    lineHeight: "1.8",
    color: theme.textDim,
    marginTop: "16px",
    position: "relative",
  },
  configLabel: {
    position: "absolute",
    top: "10px",
    right: "12px",
    fontSize: "9px",
    color: theme.muted,
    letterSpacing: "0.1em",
  },
  kw: { color: theme.primary },
  str: { color: theme.success },
  key: { color: "#c8d8e8" },
  comment: { color: theme.muted },
  awsSection: {
    background: "rgba(255,153,0,0.04)",
    border: `1px solid rgba(255,153,0,0.15)`,
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "24px",
    position: "relative",
  },
  awsLabel: {
    position: "absolute",
    top: "-10px",
    left: "16px",
    background: theme.bg,
    padding: "0 8px",
    fontSize: "9px",
    fontWeight: "700",
    color: theme.govcloud,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
  },
  featureList: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "12px",
    marginTop: "8px",
  },
  featureItem: {
    background: theme.surface,
    border: `1px solid ${theme.border}`,
    borderRadius: "6px",
    padding: "14px",
  },
  featureIcon: {
    fontSize: "18px",
    marginBottom: "8px",
  },
  featureTitle: {
    fontSize: "11px",
    fontWeight: "700",
    color: theme.text,
    marginBottom: "4px",
  },
  featureDesc: {
    fontSize: "10px",
    color: theme.textDim,
    lineHeight: "1.5",
  },
  infoBox: (color) => ({
    background: `rgba(${hexToRgb(color)}, 0.06)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.2)`,
    borderLeft: `3px solid ${color}`,
    borderRadius: "0 6px 6px 0",
    padding: "12px 16px",
    fontSize: "11px",
    color: theme.textDim,
    lineHeight: "1.6",
    marginBottom: "14px",
  }),
};

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "255, 255, 255";
}

const pipelineNodes = [
  {
    id: "gateway",
    icon: "🔒",
    title: "Gateway",
    subtitle: "TLS termination\nPublic entrypoint",
    color: theme.primary,
    citrix: [
      "NetScaler VPX appliance (virtual or hardware)",
      "Separate Gateway vServer configuration",
      "STA (Secure Ticket Authority) binding",
      "StoreFront callback URL mapping",
      "Session policy expression authoring",
      "SSL cert manual binding per vServer",
    ],
    simplified: [
      "Single DNS record → auto-provisioned ALB/NLB",
      "ACM certificate — auto-renew via ACME",
      "Gateway config is implied by delivery group",
      "No separate appliance or vServer to manage",
    ],
    aws: "AWS ALB with WAF integration. ACM for cert lifecycle. Route 53 health checks. Works identically in GovCloud.",
  },
  {
    id: "auth",
    icon: "🪪",
    title: "Authentication",
    subtitle: "Identity & MFA\nSession establishment",
    color: theme.warning,
    citrix: [
      "nFactor authentication policy chain",
      "LDAP action + policy per AD domain",
      "RADIUS/SAML action configuration",
      "Login schema XML authoring",
      "Policy bind points (REQUEST, AAA_REQ)",
      "Per-vServer authentication profile binding",
    ],
    simplified: [
      "Declare identity provider: AD / OIDC / SAML",
      "MFA requirement is a boolean per delivery group",
      "No policy chain authoring required",
      "Group membership automatically scopes resources",
    ],
    aws: "Integrates with AWS IAM Identity Center, Cognito, or direct OIDC/SAML. GovCloud supports CAC/PIV via SAML federation.",
  },
  {
    id: "lb",
    icon: "⚖️",
    title: "Load Balancer",
    subtitle: "Session distribution\nHealth monitoring",
    color: theme.success,
    citrix: [
      "LB vServer per application/DDC",
      "Service Group with monitor binding",
      "Persistence policy (sourceIP / cookieInsert)",
      "Health monitor scripting (HTTP-ECV, PING)",
      "GSLB configuration for multi-datacenter",
      "Content switching vServer if multi-app",
    ],
    simplified: [
      "Load balancing is automatic within delivery group",
      "Health checks are self-configuring per VDA state",
      "Persistence handled by session broker — no manual config",
      "Multi-AZ distribution declared, not engineered",
    ],
    aws: "Backed by NLB for session traffic. VDA health integrated with EC2 instance health. Multi-AZ native.",
  },
  {
    id: "delivery",
    icon: "🖥️",
    title: "App Delivery",
    subtitle: "Session brokering\nVDA management",
    color: "#a78bfa",
    citrix: [
      "DDC (Delivery Controller) cluster management",
      "Machine Catalog creation per hypervisor",
      "Delivery Group with entitlement policy",
      "ListOfDDCs registry key on each VDA",
      "StoreFront store + receiver config",
      "FMA (Flux Management Agent) health",
    ],
    simplified: [
      "Delivery domains are first-class isolation primitives",
      "VDA pool assigned to domain — not registry hints",
      "Users enumerate only their delivery domain's apps",
      "Auto-scaling built in via ASG integration",
    ],
    aws: "VDAs run as EC2 instances in Auto Scaling Groups. Session broker is a managed control plane — no DDC cluster to patch.",
  },
];

const vdaGroups = {
  citrix: {
    problem: "All 4 DDCs share one Site DB. ListOfDDCs registry keys are registration hints, not isolation. Any DDC can broker any VDA. Separation requires Delivery Group policy layering, NetScaler session policies, and possibly Zones — none of which create hard boundaries.",
    ddcs: ["DDC-01", "DDC-02", "DDC-03", "DDC-04"],
    vdas: Array.from({ length: 24 }, (_, i) => `VDA-${String(i + 1).padStart(2, "0")}`),
    shared: true,
  },
  simplified: {
    groups: [
      {
        name: "Finance",
        color: theme.primary,
        ddcs: ["Broker-A"],
        vdas: ["VDA-01", "VDA-02", "VDA-03", "VDA-04", "VDA-05", "VDA-06", "VDA-07", "VDA-08", "VDA-09", "VDA-10", "VDA-11", "VDA-12"],
        apps: ["Excel Viewer", "SAP GUI", "Bloomberg Terminal"],
        auth: "finance-ad-group",
        gateway: "finance.internal.com",
      },
      {
        name: "Engineering",
        color: theme.success,
        ddcs: ["Broker-B"],
        vdas: ["VDA-13", "VDA-14", "VDA-15", "VDA-16", "VDA-17", "VDA-18", "VDA-19", "VDA-20", "VDA-21", "VDA-22", "VDA-23", "VDA-24"],
        apps: ["VS Code", "Docker Desktop", "CAD Tools"],
        auth: "engineering-ad-group",
        gateway: "eng.internal.com",
      },
    ],
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState("pipeline");
  const [activeNode, setActiveNode] = useState(null);
  const [isolationView, setIsolationView] = useState("problem");

  const tabs = [
    { id: "pipeline", label: "Delivery Pipeline" },
    { id: "isolation", label: "Group Isolation" },
    { id: "aws", label: "AWS / GovCloud" },
    { id: "config", label: "Config Model" },
  ];

  return (
    <div style={styles.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } 
        ::-webkit-scrollbar-track { background: #0a0e1a; }
        ::-webkit-scrollbar-thumb { background: #1e2d45; border-radius: 3px; }
        button:hover { opacity: 0.85; }
      `}</style>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>▲</div>
          <div>
            <div style={styles.productName}>NEXUS DELIVERY</div>
            <div style={styles.productTag}>Architecture Concept v0.1</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <div style={styles.badge}>AWS GOVCLOUD READY</div>
          <div style={{ ...styles.badge, background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.25)", color: theme.primary }}>
            CONCEPT DRAFT
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        {tabs.map((t) => (
          <button key={t.id} style={styles.tab(activeTab === t.id)} onClick={() => { setActiveTab(t.id); setActiveNode(null); }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={styles.content}>

        {/* ── PIPELINE TAB ── */}
        {activeTab === "pipeline" && (
          <div>
            <div style={styles.sectionLabel}>
              Simplified Delivery Pipeline
              <div style={styles.divider} />
              <span style={{ color: theme.textDim, fontWeight: "400", textTransform: "none", letterSpacing: "0" }}>
                Click any node to compare vs. Citrix
              </span>
            </div>

            <div style={styles.pipelineRow}>
              {pipelineNodes.map((node, i) => (
                <div key={node.id} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                  <div
                    style={styles.node(node.color, activeNode === node.id)}
                    onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
                  >
                    <div style={styles.nodeIcon(node.color)}>{node.icon}</div>
                    <div style={styles.nodeTitle}>{node.title}</div>
                    <div style={styles.nodeSubtitle}>{node.subtitle}</div>
                    <div style={{
                      position: "absolute", top: "10px", right: "10px",
                      width: "7px", height: "7px", borderRadius: "50%",
                      background: node.color,
                      animation: activeNode === node.id ? "pulse 1.5s infinite" : "none",
                      opacity: activeNode === node.id ? 1 : 0.3,
                    }} />
                  </div>
                  {i < pipelineNodes.length - 1 && (
                    <div style={styles.arrow}>→</div>
                  )}
                </div>
              ))}
            </div>

            {activeNode && (() => {
              const node = pipelineNodes.find(n => n.id === activeNode);
              return (
                <div style={styles.detailPanel(node.color)}>
                  <div style={styles.detailTitle(node.color)}>
                    <span>{node.icon}</span>
                    {node.title} — Configuration Comparison
                  </div>
                  <div style={styles.compareGrid}>
                    <div style={styles.compareCard("bad")}>
                      <div style={styles.compareHeader("bad")}>
                        ✗ &nbsp;Citrix / NetScaler Today
                      </div>
                      {node.citrix.map((item, i) => (
                        <div key={i} style={styles.compareItem("bad")}>
                          <div style={styles.dot(theme.danger)} />
                          {item}
                        </div>
                      ))}
                    </div>
                    <div style={styles.compareCard("new")}>
                      <div style={styles.compareHeader("new")}>
                        ✓ &nbsp;Simplified Model
                      </div>
                      {node.simplified.map((item, i) => (
                        <div key={i} style={styles.compareItem("new")}>
                          <div style={styles.dot(theme.success)} />
                          {item}
                        </div>
                      ))}
                      <div style={{ marginTop: "14px", paddingTop: "12px", borderTop: `1px solid ${theme.border}` }}>
                        <div style={{ fontSize: "9px", fontWeight: "700", letterSpacing: "0.12em", color: theme.govcloud, marginBottom: "6px" }}>
                          ☁ AWS / GOVCLOUD MAPPING
                        </div>
                        <div style={{ fontSize: "10px", color: theme.textDim, lineHeight: "1.6" }}>
                          {node.aws}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {!activeNode && (
              <div style={styles.infoBox(theme.primary)}>
                <strong style={{ color: theme.text }}>Design principle:</strong> Each node in this pipeline is configured once, as part of a single delivery group definition. There is no separate appliance, no cross-system URL matching, and no undocumented dependency between components. Click a node to see the comparison.
              </div>
            )}
          </div>
        )}

        {/* ── ISOLATION TAB ── */}
        {activeTab === "isolation" && (
          <div>
            <div style={styles.sectionLabel}>
              Group Isolation Model
              <div style={styles.divider} />
              <span style={{ color: theme.textDim, fontWeight: "400", textTransform: "none", letterSpacing: "0" }}>
                Your 4 DDC / 24 VDA scenario
              </span>
            </div>

            <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
              {["problem", "solution"].map(v => (
                <button
                  key={v}
                  onClick={() => setIsolationView(v)}
                  style={{
                    padding: "8px 16px",
                    fontSize: "10px",
                    fontWeight: "700",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    background: isolationView === v
                      ? (v === "problem" ? "rgba(255,77,109,0.15)" : "rgba(0,229,160,0.12)")
                      : theme.surface,
                    border: `1px solid ${isolationView === v
                      ? (v === "problem" ? theme.danger : theme.success)
                      : theme.border}`,
                    color: isolationView === v
                      ? (v === "problem" ? theme.danger : theme.success)
                      : theme.textDim,
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  {v === "problem" ? "✗  Citrix Today" : "✓  Simplified Model"}
                </button>
              ))}
            </div>

            {isolationView === "problem" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div style={styles.infoBox(theme.danger)}>
                  <strong style={{ color: theme.text }}>The architectural lie:</strong> The <code style={{ color: theme.warning }}>ListOfDDCs</code> registry key on each VDA looks like isolation. It is not. All 4 DDCs share one Site database. Any DDC can broker any VDA in that site. "Separation" requires stacking Delivery Group policies, NetScaler session policies, possibly Zones, and StoreFront store segregation — none of which create hard boundaries at the data layer.
                </div>

                <div style={{
                  background: "rgba(255,77,109,0.04)",
                  border: `1px solid rgba(255,77,109,0.2)`,
                  borderRadius: "8px",
                  padding: "20px",
                  marginBottom: "16px",
                }}>
                  <div style={{ fontSize: "11px", fontWeight: "700", color: theme.danger, marginBottom: "14px" }}>
                    Shared Site Database — No Hard Isolation
                  </div>
                  <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
                    {vdaGroups.citrix.ddcs.map(d => (
                      <div key={d} style={{
                        background: "rgba(255,77,109,0.08)",
                        border: `1px solid rgba(255,77,109,0.25)`,
                        borderRadius: "6px",
                        padding: "10px 14px",
                        fontSize: "11px",
                        fontWeight: "700",
                        color: theme.danger,
                        textAlign: "center",
                        flex: 1,
                      }}>
                        {d}
                        <div style={{ fontSize: "9px", color: theme.muted, fontWeight: "400", marginTop: "3px" }}>shared DB</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: "9px", color: theme.muted, marginBottom: "8px", letterSpacing: "0.08em" }}>
                    ALL 24 VDAs — accessible by any DDC
                  </div>
                  <div style={styles.vdaPool}>
                    {vdaGroups.citrix.vdas.map(v => (
                      <div key={v} style={styles.vdaChip(theme.muted, false)}>{v}</div>
                    ))}
                  </div>
                  <div style={{ marginTop: "14px", fontSize: "10px", color: theme.textDim, lineHeight: "1.6" }}>
                    <strong style={{ color: theme.warning }}>To attempt group separation today:</strong> Create separate Delivery Groups → write Access Policy filters → configure separate NetScaler session policies per URL path → potentially configure separate StoreFront stores → accept that policy misconfiguration silently exposes resources across groups.
                  </div>
                </div>
              </div>
            )}

            {isolationView === "solution" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div style={styles.infoBox(theme.success)}>
                  <strong style={{ color: theme.text }}>Isolation as a primitive:</strong> Delivery Domains are the fundamental unit of isolation. A VDA is a member of exactly one domain. A user in one domain cannot enumerate, discover, or connect to resources in another — not by policy, but by design. The brokering context is separate, not shared.
                </div>

                <div style={styles.isolationGrid}>
                  {vdaGroups.simplified.groups.map(group => (
                    <div key={group.name} style={styles.isolationCard(group.color)}>
                      <div style={styles.groupHeader(group.color)}>
                        <div style={{
                          width: "8px", height: "8px", borderRadius: "50%",
                          background: group.color, animation: "pulse 2s infinite"
                        }} />
                        {group.name} — Delivery Domain
                      </div>

                      <div style={{ marginBottom: "12px" }}>
                        <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "6px" }}>
                          SESSION BROKER
                        </div>
                        {group.ddcs.map(d => (
                          <div key={d} style={{
                            display: "inline-block",
                            background: `rgba(${hexToRgb(group.color)}, 0.12)`,
                            border: `1px solid rgba(${hexToRgb(group.color)}, 0.3)`,
                            borderRadius: "4px",
                            padding: "4px 10px",
                            fontSize: "10px",
                            fontWeight: "700",
                            color: group.color,
                          }}>{d}</div>
                        ))}
                      </div>

                      <div style={{ marginBottom: "12px" }}>
                        <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "6px" }}>
                          VDA POOL (HARD-ASSIGNED)
                        </div>
                        <div style={styles.vdaPool}>
                          {group.vdas.map(v => (
                            <div key={v} style={styles.vdaChip(group.color, true)}>{v}</div>
                          ))}
                        </div>
                      </div>

                      <div style={{ marginBottom: "12px" }}>
                        <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "6px" }}>
                          PUBLISHED APPS
                        </div>
                        {group.apps.map(a => (
                          <div key={a} style={{
                            fontSize: "10px", color: theme.textDim,
                            padding: "3px 0",
                            display: "flex", alignItems: "center", gap: "6px"
                          }}>
                            <div style={styles.dot(group.color)} />{a}
                          </div>
                        ))}
                      </div>

                      <div style={{
                        borderTop: `1px solid rgba(${hexToRgb(group.color)}, 0.15)`,
                        paddingTop: "10px",
                        display: "flex", gap: "12px",
                      }}>
                        <div>
                          <div style={{ fontSize: "9px", color: theme.muted }}>GATEWAY</div>
                          <div style={{ fontSize: "10px", color: group.color }}>{group.gateway}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: "9px", color: theme.muted }}>AD GROUP</div>
                          <div style={{ fontSize: "10px", color: group.color }}>{group.auth}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={styles.infoBox(theme.warning)}>
                  <strong style={{ color: theme.text }}>What makes this different:</strong> No shared Site DB. No ListOfDDCs hints. No cross-domain enumeration possible. Adding a third user group is one YAML block — not a multi-system configuration exercise across NetScaler, StoreFront, and DDC.
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── AWS TAB ── */}
        {activeTab === "aws" && (
          <div>
            <div style={styles.sectionLabel}>
              AWS & GovCloud Architecture
              <div style={styles.divider} />
            </div>

            <div style={styles.awsSection}>
              <div style={styles.awsLabel}>AWS COMMERCIAL + GOVCLOUD</div>
              <div style={styles.featureList}>
                {[
                  { icon: "🏛️", title: "GovCloud Native", desc: "Architecture maps cleanly to us-gov-west-1 and us-gov-east-1. No Azure dependency. No external licensing phone-home." },
                  { icon: "🔑", title: "IAM Identity Center", desc: "First-class SAML/OIDC federation. CAC/PIV via SAML for federal customers. No nFactor chain authoring." },
                  { icon: "📦", title: "ALB + WAF", desc: "Gateway tier backed by Application Load Balancer with AWS WAF. No NetScaler appliance. BYOG — bring your own rules or use managed rulesets." },
                  { icon: "⚙️", title: "EC2 Auto Scaling", desc: "VDA pools are Auto Scaling Groups. Session broker integrates with EC2 health. Scale-in policies drain sessions before termination." },
                  { icon: "🔧", title: "Terraform Native", desc: "Every delivery domain is a Terraform resource. Config lives in git. Drift detection via state comparison. No GUI-only snowflakes." },
                  { icon: "🛡️", title: "FedRAMP Alignment", desc: "Control plane designed for FedRAMP Moderate boundary. Telemetry stays in-region. No required Citrix Cloud callout." },
                  { icon: "🌐", title: "OCI Secondary", desc: "Oracle Cloud is first-priority secondary target. Oracle EBS / JDE customers moving to OCI have no good native app delivery option." },
                  { icon: "📊", title: "CloudWatch Native", desc: "Session metrics, VDA health, and broker events publish to CloudWatch. Integrates with existing customer observability stacks." },
                  { icon: "🔒", title: "VPC Locked", desc: "Session broker runs inside customer VPC. No traffic leaves to vendor control plane. Air-gap mode available for classified workloads." },
                ].map((f, i) => (
                  <div key={i} style={styles.featureItem}>
                    <div style={styles.featureIcon}>{f.icon}</div>
                    <div style={styles.featureTitle}>{f.title}</div>
                    <div style={styles.featureDesc}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.infoBox(theme.govcloud)}>
              <strong style={{ color: theme.text }}>The Citrix conflict of interest:</strong> Citrix/CSG signed an 8-year, $1.65B commitment to Microsoft Azure in April 2024. Your reps defaulting to Azure discussions isn't incompetence — it's incentive alignment. AWS GovCloud customers are structurally underserved by the incumbent. That is the wedge.
            </div>

            <div style={styles.infoBox(theme.primary)}>
              <strong style={{ color: theme.text }}>GovCloud-specific differentiators:</strong> FedRAMP boundary stays within AWS region. CAC/PIV auth via SAML without external IdP callout. Audit logging to CloudTrail natively. No Citrix Cloud connectivity requirement (the LAS mandate is a compliance blocker for many .gov environments). Session broker deployable in C2S (AWS for IC) with appropriate modifications.
            </div>
          </div>
        )}

        {/* ── CONFIG TAB ── */}
        {activeTab === "config" && (
          <div>
            <div style={styles.sectionLabel}>
              Configuration Model
              <div style={styles.divider} />
              <span style={{ color: theme.textDim, fontWeight: "400", textTransform: "none", letterSpacing: "0" }}>
                Declarative YAML — the only config surface
              </span>
            </div>

            <div style={styles.infoBox(theme.primary)}>
              <strong style={{ color: theme.text }}>Design goal:</strong> A sysadmin with no product-specific training should be able to read a delivery group definition and understand exactly what it does. Every implicit behavior should be traceable to an explicit declaration.
            </div>

            <div style={styles.configBlock}>
              <div style={styles.configLabel}>delivery-group.yaml</div>
              <div><span style={styles.comment}># Finance team delivery group — complete definition</span></div>
              <div><span style={styles.kw}>delivery_group</span><span style={styles.textDim}>:</span></div>
              <div>&nbsp;&nbsp;<span style={styles.key}>name</span><span style={styles.textDim}>:</span> <span style={styles.str}>"Finance Apps"</span></div>
              <div>&nbsp;&nbsp;<span style={styles.key}>domain</span><span style={styles.textDim}>:</span> <span style={styles.str}>"finance"</span> <span style={styles.comment}># isolation boundary</span></div>
              <br />
              <div>&nbsp;&nbsp;<span style={styles.kw}>users</span><span style={styles.textDim}>:</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>source</span><span style={styles.textDim}>:</span> <span style={styles.str}>ad</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>groups</span><span style={styles.textDim}>:</span> <span style={styles.textDim}>[</span><span style={styles.str}>"CN=Finance,OU=Groups,DC=corp"</span><span style={styles.textDim}>]</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>mfa</span><span style={styles.textDim}>:</span> <span style={styles.kw}>required</span></div>
              <br />
              <div>&nbsp;&nbsp;<span style={styles.kw}>gateway</span><span style={styles.textDim}>:</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>url</span><span style={styles.textDim}>:</span> <span style={styles.str}>"finance.apps.corp.com"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>tls_cert</span><span style={styles.textDim}>:</span> <span style={styles.kw}>acm_auto</span> <span style={styles.comment}># auto-renew via ACM</span></div>
              <br />
              <div>&nbsp;&nbsp;<span style={styles.kw}>vda_pool</span><span style={styles.textDim}>:</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>asg_name</span><span style={styles.textDim}>:</span> <span style={styles.str}>"finance-vda-asg"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>min_capacity</span><span style={styles.textDim}>:</span> <span style={styles.warning}>4</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>max_capacity</span><span style={styles.textDim}>:</span> <span style={styles.warning}>12</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>drain_on_scale_in</span><span style={styles.textDim}>:</span> <span style={styles.kw}>true</span></div>
              <br />
              <div>&nbsp;&nbsp;<span style={styles.kw}>apps</span><span style={styles.textDim}>:</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.textDim}>-</span> <span style={styles.key}>name</span><span style={styles.textDim}>:</span> <span style={styles.str}>"SAP GUI"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>path</span><span style={styles.textDim}>:</span> <span style={styles.str}>"C:\\Program Files\\SAP\\sapgui.exe"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.textDim}>-</span> <span style={styles.key}>name</span><span style={styles.textDim}>:</span> <span style={styles.str}>"Bloomberg Terminal"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>path</span><span style={styles.textDim}>:</span> <span style={styles.str}>"C:\\blp\\terminal.exe"</span></div>
              <br />
              <div>&nbsp;&nbsp;<span style={styles.kw}>guardrails</span><span style={styles.textDim}>:</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>prevent_cross_domain_enumeration</span><span style={styles.textDim}>:</span> <span style={styles.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>warn_on_active_session_impact</span><span style={styles.textDim}>:</span> <span style={styles.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>drift_detection</span><span style={styles.textDim}>:</span> <span style={styles.kw}>true</span> <span style={styles.comment}># alert on out-of-band config changes</span></div>
              <br />
              <div>&nbsp;&nbsp;<span style={styles.kw}>aws</span><span style={styles.textDim}>:</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>region</span><span style={styles.textDim}>:</span> <span style={styles.str}>"us-gov-west-1"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>vpc_id</span><span style={styles.textDim}>:</span> <span style={styles.str}>"vpc-0a1b2c3d"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={styles.key}>subnets</span><span style={styles.textDim}>:</span> <span style={styles.textDim}>[</span><span style={styles.str}>"subnet-private-1a"</span><span style={styles.textDim}>, </span><span style={styles.str}>"subnet-private-1b"</span><span style={styles.textDim}>]</span></div>
            </div>

            <div style={{ marginTop: "16px", ...styles.infoBox(theme.success) }}>
              <strong style={{ color: theme.text }}>What this single file implies automatically:</strong> ALB virtual server, ACM cert request and renewal, WAF association, AD LDAP bind and group filter, MFA policy, session broker configuration, VDA pool assignment, app enumeration, CloudWatch metrics, and drift monitoring. No cross-system URL matching. No policy chain authoring. No registry keys.
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
