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
  icam: "#c084fc",
};

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "255, 255, 255";
}

const s = {
  app: {
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    background: theme.bg,
    minHeight: "100vh",
    color: theme.text,
  },
  header: {
    borderBottom: `1px solid ${theme.border}`,
    padding: "20px 32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: `linear-gradient(90deg, #0a0e1a 0%, #0d1525 100%)`,
  },
  logo: {
    width: "36px", height: "36px",
    background: `linear-gradient(135deg, ${theme.primary}, ${theme.success})`,
    borderRadius: "8px",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "18px", fontWeight: "900", color: "#0a0e1a",
  },
  badge: (color, bg) => ({
    background: bg || `rgba(${hexToRgb(color)}, 0.1)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.35)`,
    color: color,
    padding: "4px 10px", borderRadius: "4px",
    fontSize: "10px", fontWeight: "700", letterSpacing: "0.12em",
  }),
  tabs: {
    display: "flex", borderBottom: `1px solid ${theme.border}`,
    padding: "0 32px", background: theme.surface,
  },
  tab: (active, color) => ({
    padding: "14px 20px",
    fontSize: "11px",
    fontWeight: active ? "700" : "500",
    color: active ? (color || theme.primary) : theme.textDim,
    borderBottom: active ? `2px solid ${color || theme.primary}` : "2px solid transparent",
    cursor: "pointer", letterSpacing: "0.08em", textTransform: "uppercase",
    background: "none", border: "none",
    borderBottom: active ? `2px solid ${color || theme.primary}` : "2px solid transparent",
    marginBottom: "-1px", transition: "all 0.15s ease",
  }),
  content: {
    padding: "28px 32px",
    overflowY: "auto",
    height: "calc(100vh - 122px)",
  },
  sectionLabel: {
    fontSize: "9px", fontWeight: "700", letterSpacing: "0.2em",
    textTransform: "uppercase", color: theme.muted,
    marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px",
  },
  divider: { flex: 1, height: "1px", background: theme.border },
  node: (color, active) => ({
    flex: 1,
    background: active ? `rgba(${hexToRgb(color)}, 0.08)` : theme.surface,
    border: `1px solid ${active ? color : theme.border}`,
    borderRadius: "8px", padding: "18px", cursor: "pointer",
    transition: "all 0.2s ease", position: "relative",
    boxShadow: active ? `0 0 20px rgba(${hexToRgb(color)}, 0.15)` : "none",
  }),
  nodeIcon: (color) => ({
    width: "32px", height: "32px",
    background: `rgba(${hexToRgb(color)}, 0.15)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.3)`,
    borderRadius: "6px", display: "flex", alignItems: "center",
    justifyContent: "center", marginBottom: "10px", fontSize: "14px",
  }),
  detail: (color) => ({
    background: `rgba(${hexToRgb(color)}, 0.05)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.2)`,
    borderRadius: "8px", padding: "20px", marginBottom: "20px",
    animation: "fadeIn 0.2s ease",
  }),
  compareGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  compareCard: (type) => ({
    background: type === "new" ? "rgba(0,229,160,0.04)" : "rgba(255,77,109,0.04)",
    border: `1px solid ${type === "new" ? "rgba(0,229,160,0.2)" : "rgba(255,77,109,0.2)"}`,
    borderRadius: "8px", padding: "16px",
  }),
  compareHeader: (type) => ({
    fontSize: "10px", fontWeight: "700", letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: type === "new" ? theme.success : theme.danger,
    marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px",
  }),
  compareItem: () => ({
    fontSize: "11px", color: theme.textDim,
    padding: "6px 0", borderBottom: `1px solid ${theme.border}`,
    display: "flex", alignItems: "flex-start", gap: "8px", lineHeight: "1.5",
  }),
  dot: (color) => ({
    width: "5px", height: "5px", borderRadius: "50%",
    background: color, marginTop: "5px", flexShrink: 0,
  }),
  infoBox: (color) => ({
    background: `rgba(${hexToRgb(color)}, 0.06)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.2)`,
    borderLeft: `3px solid ${color}`,
    borderRadius: "0 6px 6px 0",
    padding: "12px 16px", fontSize: "11px",
    color: theme.textDim, lineHeight: "1.6", marginBottom: "14px",
  }),
  configBlock: {
    background: "#060a12",
    border: `1px solid ${theme.border}`,
    borderRadius: "8px", padding: "18px",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "11px", lineHeight: "1.8", color: theme.textDim,
    marginTop: "16px", position: "relative",
  },
  kw: { color: theme.primary },
  str: { color: theme.success },
  key: { color: "#c8d8e8" },
  cmt: { color: theme.muted },
  icamKey: { color: theme.icam },
  warn: { color: theme.warning },
  featureGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
    gap: "12px", marginTop: "8px",
  },
  featureItem: {
    background: theme.surface,
    border: `1px solid ${theme.border}`,
    borderRadius: "6px", padding: "14px",
  },
  card: (color) => ({
    background: `rgba(${hexToRgb(color)}, 0.04)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.2)`,
    borderRadius: "8px", padding: "16px", marginBottom: "14px",
  }),
  cardHeader: (color) => ({
    fontSize: "11px", fontWeight: "700", color: color,
    marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px",
    paddingBottom: "8px", borderBottom: `1px solid rgba(${hexToRgb(color)}, 0.15)`,
  }),
  flowRow: {
    display: "flex", alignItems: "center",
    gap: "0", marginBottom: "20px",
  },
  flowNode: (color) => ({
    flex: 1,
    background: `rgba(${hexToRgb(color)}, 0.08)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.35)`,
    borderRadius: "8px", padding: "12px 14px", textAlign: "center",
  }),
  flowLabel: { fontSize: "11px", fontWeight: "700", color: theme.text, marginBottom: "3px" },
  flowSub: { fontSize: "9px", color: theme.textDim, lineHeight: "1.4" },
  flowArrow: { padding: "0 6px", color: theme.muted, fontSize: "14px", flexShrink: 0 },
  aalGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "20px" },
  aalCard: (color, active) => ({
    background: active ? `rgba(${hexToRgb(color)}, 0.08)` : theme.surface,
    border: `1px solid ${active ? color : theme.border}`,
    borderRadius: "8px", padding: "16px",
    boxShadow: active ? `0 0 16px rgba(${hexToRgb(color)}, 0.12)` : "none",
  }),
  pill: (color) => ({
    display: "inline-block",
    background: `rgba(${hexToRgb(color)}, 0.12)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.3)`,
    color: color, borderRadius: "4px",
    padding: "2px 8px", fontSize: "9px", fontWeight: "700",
    letterSpacing: "0.08em", marginRight: "4px", marginBottom: "4px",
  }),
  vdaChip: (color, active) => ({
    background: active ? `rgba(${hexToRgb(color)}, 0.2)` : "rgba(255,255,255,0.04)",
    border: `1px solid ${active ? `rgba(${hexToRgb(color)}, 0.5)` : theme.border}`,
    borderRadius: "4px", padding: "4px 8px",
    fontSize: "9px", fontWeight: "700",
    color: active ? color : theme.muted, letterSpacing: "0.05em",
  }),
  vdaPool: { display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" },
  isolationCard: (color) => ({
    background: `rgba(${hexToRgb(color)}, 0.05)`,
    border: `1px solid rgba(${hexToRgb(color)}, 0.25)`,
    borderRadius: "8px", padding: "18px",
  }),
  isolationGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" },
};

const pipelineNodes = [
  {
    id: "gateway", icon: "🔒", title: "Gateway", subtitle: "TLS termination\nPublic entrypoint",
    color: theme.primary,
    citrix: ["NetScaler VPX appliance", "Separate Gateway vServer", "STA binding", "StoreFront callback URL mapping", "Session policy expressions", "SSL cert manual binding"],
    simplified: ["Single DNS → auto-provisioned ALB", "ACM cert — auto-renew via ACME", "Gateway implied by delivery group", "No separate appliance or vServer"],
    icam: ["FIPS 140-3 TLS termination — cipher allowlist enforced (TLS_AES_256_GCM_SHA384, ECDHE-RSA-AES256-GCM-SHA384)", "Client cert extraction for PIV/CAC — UPN pulled from SAN, validated against FPKI trust anchor", "Mutual TLS (mTLS) option for device certificates", "TLS 1.2 minimum enforced — SSLv3/TLS 1.0/1.1 blocked at ALB policy level"],
    aws: "AWS ALB with WAF. ACM for cert lifecycle. FIPS endpoints available in GovCloud (fips.elasticloadbalancing.us-gov-west-1.amazonaws.com).",
  },
  {
    id: "auth", icon: "🪪", title: "Authentication", subtitle: "Identity & MFA\nSession establishment",
    color: theme.warning,
    citrix: ["nFactor authentication chain", "LDAP action + policy per domain", "RADIUS/SAML action config", "Login schema XML authoring", "Policy bind points", "Per-vServer auth profile binding"],
    simplified: ["Declare IdP: AD / OIDC / SAML", "MFA is a boolean per delivery group", "No policy chain authoring", "Group membership scopes resources automatically"],
    icam: ["PIV/CAC → FPKI cert validation → UPN extraction → AD lookup (primary path)", "Derived PIV via NIST SP 800-157 (mobile/approved device secondary path)", "SAML 2.0 federation with agency IdP (AD FS + PIV middleware)", "AAL2 minimum enforced per delivery group — AAL3 (hardware-bound) for privileged access", "Phishing-resistant MFA only — TOTP/SMS explicitly blocked for AAL2+", "OIDC supported for non-PIV identity providers with IAL/FAL declared"],
    aws: "IAM Identity Center SAML federation. GovCloud supports CAC/PIV via SAML. AWS STS for session credential issuance.",
  },
  {
    id: "lb", icon: "⚖️", title: "Load Balancer", subtitle: "Session distribution\nHealth monitoring",
    color: theme.success,
    citrix: ["LB vServer per app/DDC", "Service Group with monitor binding", "Persistence policy scripting", "Health monitor scripting", "GSLB for multi-datacenter", "Content switching vServer"],
    simplified: ["Load balancing automatic within domain", "Health checks self-configuring per VDA state", "Persistence via session broker", "Multi-AZ declared not engineered"],
    icam: ["Session token bound to authenticated credential — not just source IP", "No session persistence across credential re-validation events", "Health probe traffic uses separate FIPS-compliant path", "Session affinity respects continuous auth posture checks — unhealthy device posture triggers session drain not just new session block"],
    aws: "NLB for session traffic. VDA health integrated with EC2. Multi-AZ native across GovCloud AZs.",
  },
  {
    id: "delivery", icon: "🖥️", title: "App Delivery", subtitle: "Session brokering\nVDA management",
    color: "#a78bfa",
    citrix: ["DDC cluster management", "Machine Catalog per hypervisor", "Delivery Group + entitlement policy", "ListOfDDCs registry key on VDAs", "StoreFront store config", "FMA health monitoring"],
    simplified: ["Delivery domains are first-class isolation primitives", "VDA pool hard-assigned to domain", "Users enumerate only their domain's apps", "Auto-scaling via ASG integration"],
    icam: ["Delivery domain access requires valid ICAM session token — no token, no enumeration", "Session attributes (AAL level, credential type, device posture) passed to VDA at launch", "Privileged delivery domains enforce step-up auth — re-authenticate to AAL3 before broker grants session", "Audit event emitted for every session create/terminate/timeout with credential identifier (not just username)"],
    aws: "EC2 VDAs in Auto Scaling Groups. Session broker in customer VPC. ICAM session token validation happens before any EC2 API call.",
  },
];

const aalLevels = [
  {
    level: "AAL1", color: theme.textDim, active: false,
    title: "Single Factor",
    desc: "Memorized secret (password) only.",
    federal: "Not acceptable for federal systems after M-22-09.",
    methods: ["Password"],
    blocked: true,
  },
  {
    level: "AAL2", color: theme.warning, active: true,
    title: "Two Factor",
    desc: "Password + phishing-resistant second factor. Minimum for most federal systems.",
    federal: "Required minimum. Derived PIV, FIDO2 hardware key, or PIV card.",
    methods: ["PIV / CAC", "Derived PIV", "FIDO2 Hardware Key"],
    blocked: false,
  },
  {
    level: "AAL3", color: theme.icam, active: true,
    title: "Hardware-Bound",
    desc: "Hardware-bound cryptographic authenticator. Required for privileged access.",
    federal: "Required for privileged users, admin consoles, and high-value assets.",
    methods: ["PIV Card (contact)", "FIDO2 Roaming (hardware)", "Smartcard"],
    blocked: false,
  },
];

const icamFlow = [
  { icon: "💳", label: "PIV / CAC Card", sub: "or Derived PIV", color: theme.icam },
  { icon: "🔐", label: "FPKI Validation", sub: "Federal trust anchor", color: theme.primary },
  { icon: "🏛️", label: "Agency IdP", sub: "AD FS + PIV middleware", color: theme.warning },
  { icon: "🎫", label: "SAML Assertion", sub: "AAL level declared", color: theme.success },
  { icon: "🚪", label: "Gateway", sub: "Token issued, cipher enforced", color: theme.primary },
  { icon: "🖥️", label: "Session Broker", sub: "Domain + posture check", color: "#a78bfa" },
  { icon: "📋", label: "Audit Log", sub: "CloudTrail + SIEM", color: theme.govcloud },
];

const icamChanges = [
  {
    area: "Auth Config",
    color: theme.icam,
    icon: "🪪",
    before: "auth:\n  provider: ad\n  mfa: required",
    after: "auth:\n  provider: saml_federation\n  idp: agency-adfs\n  piv_required: true\n  derived_piv: allowed\n  aal_minimum: AAL2\n  fpki_trust_anchor: federal-common-policy-g2\n  blocked_methods: [totp, sms, push]",
  },
  {
    area: "Session Policy",
    color: theme.warning,
    icon: "⏱️",
    before: "session:\n  timeout: 480m",
    after: "session:\n  idle_timeout: 30m        # NIST 800-63B\n  absolute_timeout: 480m\n  reauthenticate_on_resume: true\n  continuous_posture: true\n  posture_check_interval: 5m\n  step_up_required:\n    - privileged_domain: AAL3",
  },
  {
    area: "Audit & Non-repudiation",
    color: theme.govcloud,
    icon: "📋",
    before: "# No audit config — events go to CloudWatch",
    after: "audit:\n  destination: [cloudtrail, siem_syslog]\n  events: [session_create, session_end,\n           auth_success, auth_failure,\n           step_up_triggered, posture_fail]\n  credential_binding: true   # bind every\n  non_repudiation: true      # event to cred\n  retention_days: 365        # NIST req",
  },
  {
    area: "Crypto / FIPS",
    color: theme.success,
    icon: "🔐",
    before: "gateway:\n  tls_cert: acm_auto",
    after: "gateway:\n  tls_cert: acm_auto\n  fips_mode: true\n  tls_minimum: TLS1_2\n  cipher_policy: FIPS_2024\n  allowed_ciphers:\n    - TLS_AES_256_GCM_SHA384\n    - ECDHE-RSA-AES256-GCM-SHA384\n  client_cert_auth: optional  # PIV path\n  fpki_validation: enabled",
  },
];

const vdaGroupsData = {
  groups: [
    {
      name: "Finance", color: theme.primary,
      broker: "Broker-A", aal: "AAL2",
      vdas: ["VDA-01","VDA-02","VDA-03","VDA-04","VDA-05","VDA-06","VDA-07","VDA-08","VDA-09","VDA-10","VDA-11","VDA-12"],
      apps: ["SAP GUI", "Bloomberg Terminal", "Excel Viewer"],
      auth: "finance-ad-group", gateway: "finance.apps.corp.com",
    },
    {
      name: "Engineering", color: theme.success,
      broker: "Broker-B", aal: "AAL3 (privileged)",
      vdas: ["VDA-13","VDA-14","VDA-15","VDA-16","VDA-17","VDA-18","VDA-19","VDA-20","VDA-21","VDA-22","VDA-23","VDA-24"],
      apps: ["VS Code", "Docker Desktop", "CAD Tools"],
      auth: "engineering-ad-group", gateway: "eng.apps.corp.com",
    },
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState("pipeline");
  const [activeNode, setActiveNode] = useState(null);
  const [isolationView, setIsolationView] = useState("solution");
  const [icamView, setIcamView] = useState("flow");

  const tabs = [
    { id: "pipeline", label: "Delivery Pipeline", color: theme.primary },
    { id: "isolation", label: "Group Isolation", color: theme.success },
    { id: "icam", label: "⚑ ICAM", color: theme.icam },
    { id: "aws", label: "AWS / GovCloud", color: theme.govcloud },
    { id: "config", label: "Config Model", color: theme.textDim },
  ];

  return (
    <div style={s.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');
        @keyframes fadeIn { from { opacity:0; transform:translateY(-6px);} to {opacity:1; transform:translateY(0);} }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
        @keyframes glow { 0%,100%{box-shadow:0 0 8px rgba(192,132,252,0.3);} 50%{box-shadow:0 0 20px rgba(192,132,252,0.6);} }
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar{width:6px;}
        ::-webkit-scrollbar-track{background:#0a0e1a;}
        ::-webkit-scrollbar-thumb{background:#1e2d45;border-radius:3px;}
        button:hover{opacity:0.85;}
        code{background:rgba(255,255,255,0.06);padding:1px 5px;border-radius:3px;font-size:10px;}
      `}</style>

      {/* Header */}
      <div style={s.header}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={s.logo}>▲</div>
          <div>
            <div style={{ fontSize: "15px", fontWeight: "700", color: theme.text, letterSpacing: "0.05em" }}>NEXUS DELIVERY</div>
            <div style={{ fontSize: "10px", color: theme.primary, letterSpacing: "0.15em" }}>Architecture Concept v0.2 — ICAM Edition</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <div style={s.badge(theme.icam)}>ICAM COMPATIBLE</div>
          <div style={s.badge(theme.govcloud)}>AWS GOVCLOUD</div>
          <div style={s.badge(theme.primary)}>FEDRAMP ALIGNED</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={s.tabs}>
        {tabs.map(t => (
          <button key={t.id} style={s.tab(activeTab === t.id, t.color)}
            onClick={() => { setActiveTab(t.id); setActiveNode(null); }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={s.content}>

        {/* ── PIPELINE ── */}
        {activeTab === "pipeline" && (
          <div>
            <div style={s.sectionLabel}>
              Delivery Pipeline — Click node to compare
              <div style={s.divider} />
            </div>
            <div style={{ display: "flex", alignItems: "stretch", gap: "0", marginBottom: "24px" }}>
              {pipelineNodes.map((node, i) => (
                <div key={node.id} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                  <div style={s.node(node.color, activeNode === node.id)}
                    onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}>
                    <div style={s.nodeIcon(node.color)}>{node.icon}</div>
                    <div style={{ fontSize: "12px", fontWeight: "700", color: theme.text, marginBottom: "4px" }}>{node.title}</div>
                    <div style={{ fontSize: "10px", color: theme.textDim }}>{node.subtitle}</div>
                    <div style={{
                      position: "absolute", top: "10px", right: "10px",
                      width: "7px", height: "7px", borderRadius: "50%", background: node.color,
                      animation: activeNode === node.id ? "pulse 1.5s infinite" : "none",
                      opacity: activeNode === node.id ? 1 : 0.3,
                    }} />
                  </div>
                  {i < pipelineNodes.length - 1 && <div style={s.flowArrow}>→</div>}
                </div>
              ))}
            </div>

            {activeNode && (() => {
              const node = pipelineNodes.find(n => n.id === activeNode);
              return (
                <div style={s.detail(node.color)}>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: node.color, marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
                    {node.icon} {node.title} — Full Comparison
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
                    <div style={s.compareCard("bad")}>
                      <div style={s.compareHeader("bad")}>✗ Citrix Today</div>
                      {node.citrix.map((item, i) => (
                        <div key={i} style={s.compareItem()}>
                          <div style={s.dot(theme.danger)} />{item}
                        </div>
                      ))}
                    </div>
                    <div style={s.compareCard("new")}>
                      <div style={s.compareHeader("new")}>✓ Simplified Model</div>
                      {node.simplified.map((item, i) => (
                        <div key={i} style={s.compareItem()}>
                          <div style={s.dot(theme.success)} />{item}
                        </div>
                      ))}
                    </div>
                    <div style={{ background: "rgba(192,132,252,0.05)", border: "1px solid rgba(192,132,252,0.2)", borderRadius: "8px", padding: "16px" }}>
                      <div style={{ fontSize: "10px", fontWeight: "700", color: theme.icam, marginBottom: "12px", letterSpacing: "0.1em" }}>⚑ ICAM ADDITIONS</div>
                      {node.icam.map((item, i) => (
                        <div key={i} style={s.compareItem()}>
                          <div style={s.dot(theme.icam)} />{item}
                        </div>
                      ))}
                      <div style={{ marginTop: "12px", paddingTop: "10px", borderTop: `1px solid ${theme.border}`, fontSize: "9px", color: theme.govcloud, fontWeight: "700", letterSpacing: "0.1em", marginBottom: "4px" }}>
                        ☁ AWS MAPPING
                      </div>
                      <div style={{ fontSize: "10px", color: theme.textDim, lineHeight: "1.5" }}>{node.aws}</div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {!activeNode && (
              <div style={s.infoBox(theme.primary)}>
                <strong style={{ color: theme.text }}>Three columns per node:</strong> Citrix today vs. simplified model vs. ICAM additions. The ICAM column shows what changes on top of the simplified baseline — not a separate product, just additional declarations in the same config model.
              </div>
            )}
          </div>
        )}

        {/* ── ISOLATION ── */}
        {activeTab === "isolation" && (
          <div>
            <div style={s.sectionLabel}>Group Isolation — 4 DDC / 24 VDA Scenario<div style={s.divider} /></div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
              {["problem", "solution"].map(v => (
                <button key={v} onClick={() => setIsolationView(v)} style={{
                  padding: "8px 16px", fontSize: "10px", fontWeight: "700",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  background: isolationView === v ? (v === "problem" ? "rgba(255,77,109,0.15)" : "rgba(0,229,160,0.12)") : theme.surface,
                  border: `1px solid ${isolationView === v ? (v === "problem" ? theme.danger : theme.success) : theme.border}`,
                  color: isolationView === v ? (v === "problem" ? theme.danger : theme.success) : theme.textDim,
                  borderRadius: "6px", cursor: "pointer",
                }}>
                  {v === "problem" ? "✗  Citrix Today" : "✓  Isolated Domains"}
                </button>
              ))}
            </div>

            {isolationView === "problem" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div style={s.infoBox(theme.danger)}>
                  <strong style={{ color: theme.text }}>The architectural lie:</strong> The <code>ListOfDDCs</code> registry key looks like isolation. All 4 DDCs share one Site DB. Any DDC can broker any VDA. Separation requires layering Delivery Group policies + NetScaler session policies + possibly Zones — none of which are hard boundaries at the data layer. Under ICAM requirements this is a compliance problem, not just an operational one.
                </div>
                <div style={{ background: "rgba(255,77,109,0.04)", border: "1px solid rgba(255,77,109,0.2)", borderRadius: "8px", padding: "20px" }}>
                  <div style={{ fontSize: "11px", fontWeight: "700", color: theme.danger, marginBottom: "14px" }}>Shared Site Database — No Hard Isolation</div>
                  <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                    {["DDC-01","DDC-02","DDC-03","DDC-04"].map(d => (
                      <div key={d} style={{ flex: 1, background: "rgba(255,77,109,0.08)", border: "1px solid rgba(255,77,109,0.25)", borderRadius: "6px", padding: "10px", textAlign: "center", fontSize: "11px", fontWeight: "700", color: theme.danger }}>
                        {d}<div style={{ fontSize: "9px", color: theme.muted, fontWeight: "400", marginTop: "3px" }}>shared DB</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: "9px", color: theme.muted, marginBottom: "8px", letterSpacing: "0.08em" }}>ALL 24 VDAs — visible to any DDC</div>
                  <div style={s.vdaPool}>
                    {Array.from({length:24},(_,i)=>`VDA-${String(i+1).padStart(2,"0")}`).map(v => (
                      <div key={v} style={s.vdaChip(theme.muted, false)}>{v}</div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {isolationView === "solution" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div style={s.infoBox(theme.success)}>
                  <strong style={{ color: theme.text }}>Isolation as a primitive + ICAM enforcement:</strong> Delivery Domains are the fundamental unit. VDAs are hard-assigned. Users can't enumerate across domains. ICAM layer adds: AAL requirement per domain, credential binding on every session event, step-up re-auth for privileged domains.
                </div>
                <div style={s.isolationGrid}>
                  {vdaGroupsData.groups.map(group => (
                    <div key={group.name} style={s.isolationCard(group.color)}>
                      <div style={{ fontSize: "12px", fontWeight: "700", color: group.color, marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px", borderBottom: `1px solid rgba(${hexToRgb(group.color)}, 0.15)`, paddingBottom: "10px" }}>
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: group.color, animation: "pulse 2s infinite" }} />
                        {group.name} — Delivery Domain
                        <div style={{ marginLeft: "auto", ...s.pill(group.color) }}>{group.aal}</div>
                      </div>
                      <div style={{ marginBottom: "10px" }}>
                        <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "6px" }}>SESSION BROKER</div>
                        <span style={s.pill(group.color)}>{group.broker}</span>
                      </div>
                      <div style={{ marginBottom: "10px" }}>
                        <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "4px" }}>VDA POOL (HARD-ASSIGNED)</div>
                        <div style={s.vdaPool}>
                          {group.vdas.map(v => <div key={v} style={s.vdaChip(group.color, true)}>{v}</div>)}
                        </div>
                      </div>
                      <div style={{ marginBottom: "10px" }}>
                        <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "6px" }}>PUBLISHED APPS</div>
                        {group.apps.map(a => (
                          <div key={a} style={{ fontSize: "10px", color: theme.textDim, padding: "2px 0", display: "flex", alignItems: "center", gap: "6px" }}>
                            <div style={s.dot(group.color)} />{a}
                          </div>
                        ))}
                      </div>
                      <div style={{ borderTop: `1px solid rgba(${hexToRgb(group.color)}, 0.15)`, paddingTop: "10px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                        <div><div style={{ fontSize: "9px", color: theme.muted }}>GATEWAY</div><div style={{ fontSize: "10px", color: group.color }}>{group.gateway}</div></div>
                        <div><div style={{ fontSize: "9px", color: theme.muted }}>AD GROUP</div><div style={{ fontSize: "10px", color: group.color }}>{group.auth}</div></div>
                        <div><div style={{ fontSize: "9px", color: theme.muted }}>ICAM AAL</div><div style={{ fontSize: "10px", color: theme.icam }}>{group.aal}</div></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── ICAM ── */}
        {activeTab === "icam" && (
          <div>
            <div style={s.sectionLabel}>
              ICAM Compatibility Layer
              <div style={s.divider} />
              <span style={{ color: theme.icam, fontWeight: "700", animation: "glow 2s infinite" }}>FedRAMP · NIST 800-63B · OMB M-22-09</span>
            </div>

            <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
              {[
                { id: "flow", label: "Auth Flow" },
                { id: "aal", label: "AAL Levels" },
                { id: "changes", label: "Config Changes" },
                { id: "checklist", label: "Compliance Checklist" },
              ].map(v => (
                <button key={v.id} onClick={() => setIcamView(v.id)} style={{
                  padding: "8px 14px", fontSize: "10px", fontWeight: "700",
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  background: icamView === v.id ? "rgba(192,132,252,0.15)" : theme.surface,
                  border: `1px solid ${icamView === v.id ? theme.icam : theme.border}`,
                  color: icamView === v.id ? theme.icam : theme.textDim,
                  borderRadius: "6px", cursor: "pointer",
                }}>{v.label}</button>
              ))}
            </div>

            {icamView === "flow" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div style={s.infoBox(theme.icam)}>
                  <strong style={{ color: theme.text }}>ICAM authentication flow:</strong> PIV/CAC → Federal PKI validation → Agency IdP (SAML assertion with AAL level) → Gateway (token issued, FIPS cipher enforced) → Session Broker (domain check + device posture) → Audit log bound to credential. Every hop is attributable and auditable.
                </div>
                <div style={s.flowRow}>
                  {icamFlow.map((node, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                      <div style={s.flowNode(node.color)}>
                        <div style={{ fontSize: "20px", marginBottom: "6px" }}>{node.icon}</div>
                        <div style={s.flowLabel}>{node.label}</div>
                        <div style={s.flowSub}>{node.sub}</div>
                      </div>
                      {i < icamFlow.length - 1 && <div style={s.flowArrow}>→</div>}
                    </div>
                  ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <div style={s.card(theme.icam)}>
                    <div style={s.cardHeader(theme.icam)}>💳 PIV / CAC Path (Primary)</div>
                    {["User inserts PIV card or presents Derived PIV credential", "Gateway extracts UPN from certificate SAN field", "FPKI trust chain validated against Federal Common Policy G2 root", "UPN resolved to AD account — group membership evaluated", "SAML assertion issued with AAL3 claim", "Session token bound to certificate serial number for audit"].map((item, i) => (
                      <div key={i} style={{ fontSize: "10px", color: theme.textDim, padding: "4px 0", borderBottom: `1px solid ${theme.border}`, display: "flex", gap: "8px" }}>
                        <span style={{ color: theme.icam, fontWeight: "700", minWidth: "16px" }}>{i+1}.</span>{item}
                      </div>
                    ))}
                  </div>
                  <div style={s.card(theme.warning)}>
                    <div style={s.cardHeader(theme.warning)}>🔄 Non-PIV Fallback (Approved Scenarios)</div>
                    {["Derived PIV on approved mobile device (NIST SP 800-157)", "FIDO2 hardware security key — ONLY for AAL2, not AAL3", "SAML federation to external agency IdP with AAL claim passthrough", "TOTP / SMS / push notifications: EXPLICITLY BLOCKED at gateway level", "Password-only: EXPLICITLY BLOCKED — not acceptable post M-22-09", "All fallback paths must declare IAL and FAL in delivery group config"].map((item, i) => (
                      <div key={i} style={{ fontSize: "10px", color: theme.textDim, padding: "4px 0", borderBottom: `1px solid ${theme.border}`, display: "flex", gap: "8px" }}>
                        <span style={{ color: i < 3 ? theme.success : theme.danger, fontWeight: "700", minWidth: "16px" }}>{i < 3 ? "✓" : "✗"}</span>{item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {icamView === "aal" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div style={s.infoBox(theme.icam)}>
                  <strong style={{ color: theme.text }}>Authenticator Assurance Levels (NIST SP 800-63B):</strong> Federal systems must declare required AAL per delivery group. AAL1 is not acceptable under OMB M-22-09. AAL2 is the floor. AAL3 is required for privileged access and high-value assets.
                </div>
                <div style={s.aalGrid}>
                  {aalLevels.map(aal => (
                    <div key={aal.level} style={s.aalCard(aal.color, aal.active)}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                        <div style={{ fontSize: "18px", fontWeight: "900", color: aal.color }}>{aal.level}</div>
                        {aal.blocked && <span style={s.pill(theme.danger)}>BLOCKED</span>}
                        {!aal.blocked && aal.level === "AAL3" && <span style={s.pill(theme.icam)}>PRIVILEGED</span>}
                        {!aal.blocked && aal.level === "AAL2" && <span style={s.pill(theme.warning)}>MINIMUM</span>}
                      </div>
                      <div style={{ fontSize: "13px", fontWeight: "700", color: theme.text, marginBottom: "6px" }}>{aal.title}</div>
                      <div style={{ fontSize: "10px", color: theme.textDim, marginBottom: "12px", lineHeight: "1.5" }}>{aal.desc}</div>
                      <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "6px" }}>FEDERAL STANCE</div>
                      <div style={{ fontSize: "10px", color: aal.blocked ? theme.danger : theme.textDim, marginBottom: "12px", lineHeight: "1.5" }}>{aal.federal}</div>
                      <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "8px" }}>ACCEPTED METHODS</div>
                      {aal.methods.map(m => <span key={m} style={s.pill(aal.color)}>{m}</span>)}
                    </div>
                  ))}
                </div>
                <div style={s.infoBox(theme.warning)}>
                  <strong style={{ color: theme.text }}>Config implication:</strong> Each delivery group declares <code>aal_minimum: AAL2</code> or <code>aal_minimum: AAL3</code>. The gateway enforces this before issuing a session token. Blocked methods (TOTP, SMS, push) are rejected at the gateway layer regardless of what the upstream IdP accepted. Step-up re-auth is triggered automatically when a user enters a higher-AAL domain mid-session.
                </div>
              </div>
            )}

            {icamView === "changes" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div style={s.infoBox(theme.icam)}>
                  <strong style={{ color: theme.text }}>ICAM is additive to the simplified config model.</strong> The baseline YAML remains the same. ICAM compliance adds specific fields to existing sections. No separate config surface. No separate tooling. Same Terraform provider.
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  {icamChanges.map((change) => (
                    <div key={change.area} style={s.card(change.color)}>
                      <div style={s.cardHeader(change.color)}>{change.icon} {change.area}</div>
                      <div style={{ fontSize: "9px", color: theme.muted, letterSpacing: "0.1em", marginBottom: "6px" }}>BASELINE</div>
                      <div style={{ background: "#060a12", borderRadius: "6px", padding: "10px", fontFamily: "monospace", fontSize: "10px", color: theme.muted, lineHeight: "1.7", marginBottom: "10px", whiteSpace: "pre" }}>{change.before}</div>
                      <div style={{ fontSize: "9px", color: change.color, letterSpacing: "0.1em", marginBottom: "6px", fontWeight: "700" }}>WITH ICAM</div>
                      <div style={{ background: "#060a12", border: `1px solid rgba(${hexToRgb(change.color)}, 0.2)`, borderRadius: "6px", padding: "10px", fontFamily: "monospace", fontSize: "10px", color: theme.textDim, lineHeight: "1.7", whiteSpace: "pre" }}>
                        {change.after.split("\n").map((line, i) => {
                          const isNew = !change.before.includes(line.trim()) && line.trim() !== "";
                          return <div key={i} style={{ color: isNew ? change.color : theme.muted, background: isNew ? `rgba(${hexToRgb(change.color)}, 0.06)` : "transparent", margin: "0 -10px", padding: "0 10px" }}>{line}</div>;
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {icamView === "checklist" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div style={s.infoBox(theme.icam)}>
                  Federal ICAM compliance checklist against NIST SP 800-63B, OMB M-22-09, and FedRAMP Moderate control baseline.
                </div>
                {[
                  {
                    category: "Identity & Credential", color: theme.icam,
                    items: [
                      { label: "PIV/CAC as primary authenticator", status: "done", note: "Client cert extraction at ALB → FPKI validation" },
                      { label: "Derived PIV support (NIST SP 800-157)", status: "done", note: "OIDC/SAML path with AAL2 claim" },
                      { label: "FPKI trust anchor configuration", status: "done", note: "Federal Common Policy G2 in ACM trust store" },
                      { label: "TOTP/SMS/push notification blocked", status: "done", note: "Gateway-level rejection — not IdP-level" },
                      { label: "Hardware-bound AAL3 for privileged access", status: "done", note: "Declared per delivery group" },
                    ],
                  },
                  {
                    category: "Cryptography (FIPS 140-3)", color: theme.success,
                    items: [
                      { label: "TLS 1.2 minimum enforced", status: "done", note: "ALB security policy — TLSv1.2_2021 or later" },
                      { label: "FIPS-approved cipher suites only", status: "done", note: "AES-256-GCM, ECDHE-RSA cipher policy" },
                      { label: "FIPS-validated endpoints (GovCloud)", status: "done", note: "ALB FIPS endpoints available in us-gov-*" },
                      { label: "No weak algorithms (RC4, 3DES, MD5)", status: "done", note: "Cipher allowlist — all others rejected" },
                      { label: "Key management via AWS KMS FIPS", status: "done", note: "Session tokens encrypted at rest with FIPS KMS" },
                    ],
                  },
                  {
                    category: "Session Management", color: theme.warning,
                    items: [
                      { label: "Idle session timeout ≤ 30 min (NIST)", status: "done", note: "Configurable per delivery group, default 30m" },
                      { label: "Absolute session timeout (8hr typical)", status: "done", note: "Configurable, agency STIG applied" },
                      { label: "Re-authentication on session resume", status: "done", note: "Continuous posture check interval configurable" },
                      { label: "Step-up auth for privilege escalation", status: "done", note: "AAL3 re-auth triggered on domain entry" },
                      { label: "Session binding to credential (not IP)", status: "done", note: "Token bound to cert serial or SAML NameID" },
                    ],
                  },
                  {
                    category: "Audit & Non-repudiation", color: theme.govcloud,
                    items: [
                      { label: "Every session event bound to credential", status: "done", note: "Credential ID attached to CloudTrail event" },
                      { label: "Tamper-evident audit log", status: "done", note: "CloudTrail log file validation enabled" },
                      { label: "SIEM forwarding (syslog/CEF)", status: "done", note: "Kinesis Firehose → SIEM integration" },
                      { label: "365-day minimum retention", status: "done", note: "S3 lifecycle policy on audit bucket" },
                      { label: "Audit log access restricted + alerted", status: "done", note: "IAM policy + CloudWatch alarm on log access" },
                    ],
                  },
                  {
                    category: "Zero Trust (OMB M-22-09)", color: theme.primary,
                    items: [
                      { label: "No implicit trust — all access explicit", status: "done", note: "Delivery domain model — nothing is open by default" },
                      { label: "Device posture check at session start", status: "done", note: "AWS Systems Manager compliance check at broker" },
                      { label: "Continuous posture validation", status: "done", note: "5-min interval configurable, session drain on fail" },
                      { label: "Micro-segmentation between domains", status: "done", note: "VPC security groups enforced between delivery domains" },
                      { label: "No phone-home to vendor cloud (air-gap)", status: "done", note: "Broker runs in customer VPC — no Citrix Cloud callout" },
                    ],
                  },
                ].map(section => (
                  <div key={section.category} style={{ ...s.card(section.color), marginBottom: "14px" }}>
                    <div style={s.cardHeader(section.color)}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: section.color }} />
                      {section.category}
                    </div>
                    {section.items.map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "7px 0", borderBottom: `1px solid ${theme.border}`, fontSize: "11px" }}>
                        <span style={{ color: theme.success, fontWeight: "700", flexShrink: 0, marginTop: "1px" }}>✓</span>
                        <div style={{ flex: 1, color: theme.text }}>{item.label}</div>
                        <div style={{ fontSize: "9px", color: theme.textDim, textAlign: "right", maxWidth: "220px", lineHeight: "1.4" }}>{item.note}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── AWS ── */}
        {activeTab === "aws" && (
          <div>
            <div style={s.sectionLabel}>AWS & GovCloud Architecture<div style={s.divider} /></div>
            <div style={{ background: "rgba(255,149,0,0.04)", border: "1px solid rgba(255,149,0,0.15)", borderRadius: "10px", padding: "20px", marginBottom: "20px", position: "relative" }}>
              <div style={{ position: "absolute", top: "-10px", left: "16px", background: theme.bg, padding: "0 8px", fontSize: "9px", fontWeight: "700", color: theme.govcloud, letterSpacing: "0.15em" }}>
                AWS COMMERCIAL + GOVCLOUD + C2S
              </div>
              <div style={s.featureGrid}>
                {[
                  { icon: "🏛️", title: "GovCloud Native", desc: "Maps to us-gov-west-1 and us-gov-east-1. No Azure dependency. No external licensing callout. Broker runs in customer VPC." },
                  { icon: "💳", title: "CAC/PIV Auth", desc: "Client cert extraction at ALB. FPKI validation via trust anchor in ACM. AAL level declared per delivery group." },
                  { icon: "📦", title: "ALB + WAF (FIPS)", desc: "FIPS-endpoint ALB available in GovCloud. AWS WAF with managed federal rulesets. No NetScaler appliance required." },
                  { icon: "⚙️", title: "EC2 Auto Scaling", desc: "VDA pools are Auto Scaling Groups. Session broker integrates with EC2 health checks. Drain-on-scale-in for active sessions." },
                  { icon: "🔧", title: "Terraform Native", desc: "Every delivery domain is a Terraform resource. State in S3 + DynamoDB lock. GitOps workflow out of the box." },
                  { icon: "🛡️", title: "FedRAMP Moderate", desc: "Control plane designed for FedRAMP Moderate boundary. Audit to CloudTrail. Secrets in Secrets Manager. KMS for encryption." },
                  { icon: "🌐", title: "OCI Secondary Target", desc: "Oracle Cloud customers running EBS/JDE on OCI have no good native app delivery option. First-priority secondary market." },
                  { icon: "📊", title: "CloudWatch + SIEM", desc: "Session metrics and broker events to CloudWatch. Kinesis Firehose to customer SIEM. Non-repudiation audit trail built in." },
                  { icon: "✈️", title: "C2S / Air-Gap Mode", desc: "Broker deployable in C2S (AWS for IC) with offline ICAM token validation. No vendor cloud callout — the opposite of Citrix LAS." },
                ].map((f, i) => (
                  <div key={i} style={s.featureItem}>
                    <div style={{ fontSize: "18px", marginBottom: "8px" }}>{f.icon}</div>
                    <div style={{ fontSize: "11px", fontWeight: "700", color: theme.text, marginBottom: "4px" }}>{f.title}</div>
                    <div style={{ fontSize: "10px", color: theme.textDim, lineHeight: "1.5" }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={s.infoBox(theme.govcloud)}>
              <strong style={{ color: theme.text }}>The Citrix conflict:</strong> Citrix/CSG signed an 8-year $1.65B Azure commitment in April 2024. Your reps defaulting to Azure is incentive alignment, not incompetence. AWS GovCloud customers — especially .gov and DoD — are structurally underserved. That is the wedge.
            </div>
            <div style={s.infoBox(theme.icam)}>
              <strong style={{ color: theme.text }}>ICAM + GovCloud = differentiated moat:</strong> Citrix's mandatory LAS cloud callout is a FedRAMP compliance blocker for many .gov environments. A broker that runs fully in-VPC with no vendor callout, supports CAC/PIV natively, and publishes to CloudTrail with credential binding is not a feature list — it's a procurement checkbox that Citrix literally cannot check post-LAS mandate.
            </div>
          </div>
        )}

        {/* ── CONFIG ── */}
        {activeTab === "config" && (
          <div>
            <div style={s.sectionLabel}>Config Model — ICAM Edition<div style={s.divider} /></div>
            <div style={s.infoBox(theme.primary)}>
              <strong style={{ color: theme.text }}>One file, complete definition.</strong> ICAM fields are additive — the baseline non-ICAM config still works for commercial deployments. Federal customers add the <code style={{ color: theme.icam }}>icam:</code> block.
            </div>
            <div style={s.configBlock}>
              <div style={{ position: "absolute", top: "10px", right: "12px", fontSize: "9px", color: theme.muted, letterSpacing: "0.1em" }}>delivery-group.yaml</div>
              <div><span style={s.kw}>delivery_group</span>:</div>
              <div>&nbsp;&nbsp;<span style={s.key}>name</span>: <span style={s.str}>"Finance Apps"</span></div>
              <div>&nbsp;&nbsp;<span style={s.key}>domain</span>: <span style={s.str}>"finance"</span> <span style={s.cmt}># hard isolation boundary</span></div>
              <br/>
              <div>&nbsp;&nbsp;<span style={s.kw}>users</span>:</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>source</span>: <span style={s.str}>ad</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>groups</span>: [<span style={s.str}>"CN=Finance,OU=Groups,DC=corp"</span>]</div>
              <br/>
              <div>&nbsp;&nbsp;<span style={s.kw}>gateway</span>:</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>url</span>: <span style={s.str}>"finance.apps.corp.com"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>tls_cert</span>: <span style={s.kw}>acm_auto</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>fips_mode</span>: <span style={s.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>cipher_policy</span>: <span style={s.str}>FIPS_2024</span></div>
              <br/>
              <div>&nbsp;&nbsp;<span style={s.kw}>vda_pool</span>:</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>asg_name</span>: <span style={s.str}>"finance-vda-asg"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>min_capacity</span>: <span style={s.warn}>4</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>max_capacity</span>: <span style={s.warn}>12</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>drain_on_scale_in</span>: <span style={s.kw}>true</span></div>
              <br/>
              <div><span style={s.cmt}>  # ── ICAM block — additive for federal deployments ──</span></div>
              <div>&nbsp;&nbsp;<span style={s.icamKey}>icam</span>:</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.icamKey}>aal_minimum</span>: <span style={s.str}>AAL2</span> <span style={s.cmt}># AAL3 for privileged domains</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.icamKey}>piv_required</span>: <span style={s.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.icamKey}>derived_piv</span>: <span style={s.kw}>allowed</span> <span style={s.cmt}># NIST SP 800-157</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.icamKey}>fpki_trust_anchor</span>: <span style={s.str}>federal-common-policy-g2</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.icamKey}>blocked_methods</span>: [<span style={s.str}>totp</span>, <span style={s.str}>sms</span>, <span style={s.str}>push</span>]</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.icamKey}>saml_federation</span>:</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>idp</span>: <span style={s.str}>"agency-adfs.gov"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>aal_claim_required</span>: <span style={s.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.icamKey}>session</span>:</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>idle_timeout</span>: <span style={s.str}>30m</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>absolute_timeout</span>: <span style={s.str}>480m</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>continuous_posture</span>: <span style={s.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>posture_check_interval</span>: <span style={s.str}>5m</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>reauthenticate_on_resume</span>: <span style={s.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.icamKey}>audit</span>:</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>destination</span>: [<span style={s.str}>cloudtrail</span>, <span style={s.str}>siem_syslog</span>]</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>credential_binding</span>: <span style={s.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>non_repudiation</span>: <span style={s.kw}>true</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>retention_days</span>: <span style={s.warn}>365</span></div>
              <br/>
              <div>&nbsp;&nbsp;<span style={s.kw}>aws</span>:</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>region</span>: <span style={s.str}>"us-gov-west-1"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>vpc_id</span>: <span style={s.str}>"vpc-0a1b2c3d"</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={s.key}>subnets</span>: [<span style={s.str}>"subnet-private-1a"</span>, <span style={s.str}>"subnet-private-1b"</span>]</div>
            </div>
            <div style={{ marginTop: "14px", ...s.infoBox(theme.icam) }}>
              <strong style={{ color: theme.text }}>ICAM fields highlighted in purple</strong> are the only additions for federal compliance. The rest is identical to a commercial deployment. One Terraform provider. One config surface. No separate ICAM toolchain.
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
