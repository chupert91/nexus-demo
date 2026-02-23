import { useState } from "react";

/* ─── PALETTE — matches arch-diagram-abac ────────────────────── */
const T = {
  bg:       "#07090c",
  paper:    "#0c1018",
  surface:  "#101520",
  border:   "#18222e",
  borderHi: "#1e2e3e",
  text:     "#dde6ee",
  textDim:  "#7a96aa",
  muted:    "#3a5468",
  win:      "#3a7a60",
  lose:     "#7a3840",
  warn:     "#7a6038",
  intel:    "#406888",
  abac:     "#6858a0",
  citrix:   "#7a5030",
  nexus:    "#4080a8",
  govcloud: "#6a5030",
  deploy:   "#3a6878",
};

const rgb = hex => {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1],16)},${parseInt(r[2],16)},${parseInt(r[3],16)}` : "180,192,208";
};
const a = (hex, op) => `rgba(${rgb(hex)},${op})`;

const Tag = ({ color, children }) => (
  <span style={{
    display: "inline-block", background: a(color, 0.1),
    border: `1px solid ${a(color, 0.3)}`, color: a(color, 0.9),
    borderRadius: "2px", padding: "1px 6px", fontSize: "9.6px",
    fontWeight: "700", letterSpacing: "0.14em", marginRight: "6px",
  }}>{children}</span>
);

const SectionHead = ({ children, color = T.textDim, right }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", paddingBottom: "9px", borderBottom: `1px solid ${T.border}` }}>
    <span style={{ fontSize: "9.6px", fontWeight: "700", letterSpacing: "0.22em", textTransform: "uppercase", color }}>{children}</span>
    <div style={{ flex: 1 }} />
    {right && <span style={{ fontSize: "9.6px", color: T.textDim }}>{right}</span>}
  </div>
);

const InfoBox = ({ color = T.intel, children }) => (
  <div style={{
    background: a(color, 0.06), border: `1px solid ${a(color, 0.2)}`,
    borderLeft: `2px solid ${a(color, 0.6)}`, padding: "11px 15px",
    fontSize: "12px", color: T.text, lineHeight: "1.7", marginBottom: "16px",
    borderRadius: "0 4px 4px 0",
  }}>{children}</div>
);

const WIN_THEMES = [
  { title: "ABAC-Native Architecture", color: T.abac, sub: "No other app delivery platform is built around ABAC. Citrix does groups + policy expressions. Nexus evaluates every session against live identity attributes via a standards-based PDP. For federal customers heading into 2026, this is a procurement requirement they cannot check any other way." },
  { title: "No Cloud Callout — Air-Gap Ready", color: T.win, sub: "Citrix LAS requires daily cloud phone-home by April 15, 2026. Air-gapped and restricted-connectivity environments cannot comply. Nexus runs entirely inside the customer's VPC — no license server, no cloud dependency, no grace period countdown. Fully operational in C2S and SC2S." },
  { title: "Blue / Green Deployments", color: T.deploy, sub: "Citrix has no safe path to zero-downtime policy or application updates — changes go live immediately across the entire shared site DB. Nexus supports blue/green deployments natively: a new delivery domain version runs in parallel, traffic shifts gradually via weighted ALB rules, and rollback is a single config change with no user disruption. Policy updates, VDA image changes, and platform upgrades all use the same model." },
  { title: "Continuous Authorization", color: T.intel, sub: "Citrix evaluates access once at login. Nexus re-evaluates every session at configurable intervals against live attributes. Clearance suspension at 14:30 terminates the active session by 14:32 — not at 17:00 when the user logs off. This is the behavioral definition OMB M-22-09 and DoD ZT Target Level require." },
  { title: "Policy-as-Code", color: T.warn, sub: "Every access decision flows from a git-reviewed, unit-tested Rego policy with a full audit log. Citrix policy lives in a GUI with no version history, no test suite, and no forensic decision record. When an auditor asks why a user had access at 14:23 on March 15th, Nexus produces a timestamped attribute snapshot. Citrix produces a group membership query." },
  { title: "AWS-Native — No Appliance", color: T.nexus, sub: "Citrix committed $1.65B to Azure in April 2024. AWS GovCloud customers are structurally under-invested. Nexus is built on ALB, ACM, ASG, ECS, and Amazon DCV — containerized, pipeline-deployed, no appliance firmware, no NetScaler CVE triage. Any AWS-literate engineer can operate it." },
  { title: "Zero-Cost Session Protocol", color: T.intel, sub: "Amazon DCV is the AWS-owned session protocol behind AppStream 2.0 — free on EC2 with no per-user license. PIV/Smart Card passthrough native. HTML5 clientless browser access. REST API for programmatic session lifecycle management. Fully inside the FedRAMP boundary by definition." },
  { title: "Hard Isolation by Design", color: T.govcloud, sub: "Citrix site DB is shared — isolation is layered policies, not architecture. Nexus delivery domains are hard-isolated at the data layer. Finance VDAs cannot be enumerated by Engineering brokers. No configuration error can bridge the boundary. Each domain is independently deployable, upgradeable, and rollback-capable." },
];

const DISCOVERY = [
  { q: "How are you handling the LAS migration by April 2026?", why: "Opens the licensing pain. Many haven't planned for it. Air-gapped customers are in a compliance bind they may not have surfaced yet.", followup: "Do any of your environments have restricted internet access or operate air-gapped?", trap: "LAS COMPLIANCE" },
  { q: "What's your current process when an employee is terminated or a clearance is suspended?", why: "Exposes the session persistence gap. Answer is usually 'we wait for AD sync' or 'we terminate manually.' Neither satisfies ZT continuous evaluation requirements.", followup: "How long does it currently take for that change to affect an active session?", trap: "CONTINUOUS EVAL" },
  { q: "How do you audit who had access to a sensitive app and why they had access on a specific date?", why: "RBAC systems answer 'who was in the group' — not why the group had access. ABAC produces a full attribute snapshot per decision. Auditors want the latter.", followup: "If an auditor asked you to prove least-privilege was enforced at 14:23 on March 15th, what would you show them?", trap: "AUDIT GAP" },
  { q: "How do you push a policy change or VDA update today without risking a production outage?", why: "Citrix has no blue/green deployment model. Changes go live immediately across the shared site. Most shops either freeze changes or accept the risk.", followup: "What's your rollback procedure if a policy change causes unintended session terminations?", trap: "DEPLOYMENT RISK" },
  { q: "Walk me through how you separate two user groups from reaching each other's VDA pools today.", why: "Citrix's site DB is shared. True separation requires DDC zones + Delivery Groups + NetScaler session policies + firewall rules. Most shops have incomplete separation.", followup: "If I misconfigured one of those layers, would the other layers catch it?", trap: "ISOLATION THEATER" },
  { q: "How many NetScaler/Citrix specialists does it take to make a policy change today?", why: "Surfaces operational complexity. Most mid-size shops have 1-2 people who actually understand the config. Single point of failure, no code review, no test suite.", followup: "What happens to that institutional knowledge when that person leaves?", trap: "KEY-PERSON RISK" },
  { q: "Have you received any CVE notifications for NetScaler in the past 12 months, and how did you handle them?", why: "CitrixBleed and the continuous CVE stream are fresh wounds. Patch application risks triggering unintended LAS migration.", followup: "Did any of those patches cause unexpected behavior in your environment?", trap: "CVE BURDEN" },
  { q: "How does your current solution fit into your Zero Trust architecture roadmap?", why: "OMB M-22-09 and DoD ZT Strategy require dynamic, attribute-based authorization. Creates an opening for the full ABAC conversation.", followup: "Has Citrix shown you a concrete roadmap for ABAC / continuous authorization with a contractual ship date?", trap: "ZT STRATEGY GAP" },
];

const OBJECTIONS = [
  { obj: "\"We've invested heavily in Citrix. Ripping it out isn't realistic.\"", response: "We're not asking you to rip it out. Nexus co-exists with Citrix. Run legacy apps on Citrix where you have to — use Nexus for new workloads, M&A integrations, and anything that needs ABAC compliance. Most deals start as a wedge on a single greenfield workload.", color: T.intel, tag: "CO-EXIST" },
  { obj: "\"We don't have the resources to run a new platform.\"", response: "Your contractor already manages this. One YAML config file per delivery domain. No NetScaler specialist required — any AWS-literate engineer can operate it. No appliance firmware to patch. Blue/green deployments mean updates never require a maintenance window. The resource ask is lower than Citrix, not higher.", color: T.win, tag: "OPERABILITY" },
  { obj: "\"Citrix has been around for 30 years. We trust the brand.\"", response: "The company that sold you Citrix no longer exists in the same form. Broadcom acquired it, replaced phone support with a mandatory AI chatbot, laid off 25%+ of the workforce, committed $1.65B to Azure, and is forcing a licensing migration that breaks air-gapped environments.", color: T.warn, tag: "BRAND DECAY" },
  { obj: "\"We're already doing MFA — we handle identity separately.\"", response: "MFA at the door isn't continuous authorization. If an employee's clearance is suspended at 2pm, does their active session terminate? ICAM posture isn't a login-time checkbox — it's a continuous evaluation loop. That's the behavioral requirement OMB M-22-09 and DoD ZT Target Level mandate.", color: T.abac, tag: "ZT SCOPE" },
  { obj: "\"We're not sure ABAC is mature enough for our environment.\"", response: "OPA is CNCF graduated and runs in production at scale across IC and DoD. AWS Verified Permissions is FedRAMP authorized in GovCloud. The individual components are mature and battle-tested. What hasn't existed until now is an app delivery platform that wires them together as first-class architecture.", color: T.nexus, tag: "MATURITY" },
  { obj: "\"What happens to our Citrix licenses if we move?\"", response: "Your Citrix licenses are becoming a liability regardless. LAS by April 2026 is mandatory. Perpetual licenses don't migrate. The question isn't whether your Citrix relationship is changing — it's whether you control the terms or Broadcom does.", color: T.lose, tag: "LICENSE" },
  { obj: "\"We need FedRAMP authorization before we can even evaluate this.\"", response: "Nexus runs entirely on FedRAMP-authorized services — ALB, ACM, ECS, S3, AWS Verified Permissions, Amazon DCV. The infrastructure boundary is already authorized. We engage your ATO team to map our component architecture to your existing boundary documentation.", color: T.govcloud, tag: "FEDRAMP" },
  { obj: "\"How do we update the platform without risking a production outage?\"", response: "Blue/green deployment is the default model. The new version runs in parallel. Traffic shifts gradually via weighted ALB rules. If anything is wrong, rollback is a single config change. No maintenance window. No user disruption. Citrix has no equivalent path.", color: T.deploy, tag: "BLUE/GREEN" },
];

const LANDMINES = [
  { citrix: "\"We have ABAC support via SmartAccess policies.\"", nexus: "SmartAccess evaluates session policy at connection time against a handful of endpoint attributes. It is not ABAC by NIST 800-162 definition — no PDP, no PIP, no continuous evaluation, no policy audit log. Ask them to show you where the Rego or Cedar policy is stored and what the per-decision audit record looks like.", color: T.abac },
  { citrix: "\"Our cloud-connected licensing doesn't apply to your air-gapped environment.\"", nexus: "LAS requires daily cloud connectivity with a 30-day grace period at shortest configuration. There is no perpetual-license path post-April 2026. Ask them to provide this in writing with your specific license SKUs explicitly listed and signed by someone with contractual authority.", color: T.lose },
  { citrix: "\"We have a roadmap for continuous authorization.\"", nexus: "Ask for it in writing with a committed ship date and contractual performance obligation. Ask specifically: what version, what date, and what happens to your contract if it slips? Verbal roadmap promises from a Broadcom-owned company deserve documented commitments.", color: T.warn },
  { citrix: "\"We support zero-downtime updates.\"", nexus: "Citrix rolling updates cycle DDC nodes — they don't deploy policy or VDA image changes in isolation. Ask them to describe exactly how they roll back a VDA image change that causes application breakage across 300 active sessions without user disruption. Then ask for a demo.", color: T.deploy },
  { citrix: "\"NetScaler gives you more fine-grained control.\"", nexus: "Fine-grained control without guardrails is how you get CitrixBleed exposure and self-inflicted outages. Ask how you roll back a NetScaler policy change with a full audit trail. Ask what the test suite for their current configuration looks like.", color: T.intel },
  { citrix: "\"We're investing heavily in our AWS partnership.\"", nexus: "They signed a $1.65B 8-year commitment to Azure in April 2024. AWS GovCloud is not where their development investment is going. Ask who their AWS GovCloud product manager is and what the GovCloud-specific roadmap looks like for the next 18 months.", color: T.citrix },
];

const QUALIFIERS = [
  { q: "AWS GovCloud or commercial AWS environment?",               weight: "HIGH", good: "GovCloud / AWS",               bad: "On-prem / Azure / OCI" },
  { q: "Any .gov, DoD, IC, or cleared contractor relationship?",   weight: "HIGH", good: "Yes",                           bad: "No federal exposure" },
  { q: "Affected by Citrix LAS mandate (perpetual licenses)?",     weight: "HIGH", good: "Yes — especially perpetual",    bad: "Already on subscription" },
  { q: "Air-gapped or restricted connectivity environments?",      weight: "HIGH", good: "Yes",                           bad: "No air-gap requirements" },
  { q: "Active ZT or ICAM program underway?",                      weight: "MED",  good: "Yes, OMB M-22-09 / DoD",        bad: "No ZT program" },
  { q: "Frustration with Citrix support post-acquisition?",        weight: "MED",  good: "Yes — chatbot, slow escalation", bad: "Happy with support" },
  { q: "New workload / greenfield deployment in next 12 months?",  weight: "MED",  good: "Yes",                           bad: "No new workloads planned" },
  { q: "Managed by IT contractor or MSP?",                         weight: "MED",  good: "Yes",                           bad: "Direct customer, dedicated Citrix team" },
];

const PROOF = [
  { source: "NIST SP 800-162",          claim: "Defines ABAC as the successor authorization model for complex access environments. Citrix has no ABAC implementation by this definition — no PDP, no PIP, no continuous evaluation loop." },
  { source: "DoD ZT Strategy (2022)",   claim: "Target Level explicitly requires dynamic attribute-based authorization. RBAC named as insufficient for ZT. Compliance deadline is 2027." },
  { source: "OMB M-22-09 (2022)",       claim: "'Never trust, always verify' requires per-request authorization evaluation — not login-time group checks. Already in effect for all federal agencies." },
  { source: "Citrix LAS Mandate",       claim: "File-based licensing EOL confirmed September 2025. Mandatory LAS migration deadline: April 15, 2026. Air-gapped environments: 30-day grace period only. Perpetual licenses go unlicensed on upgrade." },
  { source: "Citrix Azure Deal",        claim: "$1.65B / 8-year Azure commitment signed April 2024. AWS GovCloud customers are structurally underserved by Citrix product investment." },
  { source: "Citrix Support Change",    claim: "June 2025: all phone support replaced with mandatory AI chatbot first contact. Two rounds of post-acquisition layoffs totaling 25%+ of workforce." },
  { source: "IC Policy 501D",           claim: "Intelligence Community ABAC framework — ABAC already mandated across IC agencies. Citrix cannot satisfy this requirement structurally." },
  { source: "OPA / CNCF",              claim: "Open Policy Agent is CNCF graduated. Deployed at scale in federal environments. AWS Verified Permissions is FedRAMP authorized in GovCloud." },
  { source: "Amazon DCV",              claim: "AWS-owned session protocol powering AppStream 2.0. Zero additional cost on EC2. PIV/Smart Card passthrough native. Entirely inside the FedRAMP boundary by definition." },
];

export default function Battlecard() {
  const [tab, setTab]           = useState("win");
  const [openDisc, setOpenDisc] = useState(null);
  const [openObj, setOpenObj]   = useState(null);
  const [openLM, setOpenLM]     = useState(null);

  const tabs = [
    { id: "win",   label: "Win Themes" },
    { id: "disc",  label: "Discovery" },
    { id: "obj",   label: "Objections" },
    { id: "land",  label: "Landmines" },
    { id: "qual",  label: "Qualify" },
    { id: "proof", label: "Proof Points" },
  ];

  return (
    <div style={{ fontFamily: "'Courier New', Courier, monospace", background: T.bg, minHeight: "100vh", color: T.text }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: ${T.bg}; }
        ::-webkit-scrollbar-thumb { background: ${T.muted}; border-radius: 2px; }
        button { transition: all 0.12s ease; cursor: pointer; }
        .row-hover:hover { background: ${a(T.intel, 0.04)} !important; }
      `}</style>

      <div style={{ background: T.paper, borderBottom: `1px solid ${T.border}`, padding: "15px 26px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: "9.6px", letterSpacing: "0.28em", color: T.textDim, marginBottom: "5px" }}>COMPETITIVE INTELLIGENCE · INTERNAL USE ONLY</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
            <span style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "0.05em", color: T.text }}>NEXUS</span>
            <span style={{ fontSize: "13.2px", color: T.muted }}>vs</span>
            <span style={{ fontSize: "24px", fontWeight: "800", color: a(T.citrix, 0.85) }}>CITRIX</span>
            <span style={{ fontSize: "13.2px", color: T.textDim }}> / NetScaler</span>
          </div>
          <div style={{ display: "flex", gap: "6px", marginTop: "7px", flexWrap: "wrap" }}>
            {["ABAC vs RBAC", "LAS MIGRATION", "BLUE/GREEN DEPLOY", "GOVCLOUD DISPLACEMENT", "ZT MANDATE"].map(t => (
              <Tag key={t} color={T.textDim}>{t}</Tag>
            ))}
          </div>
        </div>
        <div style={{ background: a(T.win, 0.08), border: `1px solid ${a(T.win, 0.3)}`, borderRadius: "3px", padding: "10px 16px", textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: "9.6px", color: T.textDim, letterSpacing: "0.15em", marginBottom: "3px" }}>WIN PROBABILITY</div>
          <div style={{ fontSize: "26.4px", fontWeight: "800", color: a(T.win, 0.9), lineHeight: 1 }}>HIGH</div>
          <div style={{ fontSize: "9.6px", color: T.textDim, marginTop: "3px" }}>Federal / GovCloud accounts</div>
        </div>
      </div>

      <div style={{ display: "flex", borderBottom: `1px solid ${T.border}`, background: T.paper, overflowX: "auto" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "10px 16px", fontSize: "9.6px", fontWeight: tab === t.id ? "700" : "400",
            letterSpacing: "0.14em", textTransform: "uppercase",
            color: tab === t.id ? T.text : T.textDim,
            background: "none", border: "none",
            borderBottom: tab === t.id ? `2px solid ${a(T.nexus, 0.7)}` : "2px solid transparent",
            marginBottom: "-1px", whiteSpace: "nowrap", flexShrink: 0,
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "22px 26px", overflowY: "auto", height: "calc(100vh - 130px)" }}>

        {tab === "win" && (
          <div style={{ animation: "fadeIn 0.2s ease" }}>
            <SectionHead color={a(T.nexus, 0.8)} right={`${WIN_THEMES.length} differentiated positions`}>Win Themes</SectionHead>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "10px", marginBottom: "16px" }}>
              {WIN_THEMES.map((w, i) => (
                <div key={i} style={{
                  background: a(w.color, 0.05), border: `1px solid ${a(w.color, 0.2)}`,
                  borderTop: `2px solid ${a(w.color, 0.55)}`, borderRadius: "3px", padding: "14px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: a(w.color, 0.7), flexShrink: 0 }} />
                    <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", color: a(w.color, 0.9), textTransform: "uppercase" }}>{w.title}</div>
                  </div>
                  <div style={{ fontSize: "11.5px", color: T.text, lineHeight: "1.7" }}>{w.sub}</div>
                </div>
              ))}
            </div>
            <InfoBox color={T.deploy}>
              <strong style={{ color: T.text }}>Blue/Green as a structural differentiator:</strong> Citrix's shared site DB makes parallel deployment impossible — changes are live or not deployed. Nexus delivery domains are independently versioned, so every update — policy change, VDA image, platform upgrade — follows the same safe parallel-deploy-then-shift pattern. Zero maintenance windows. Single-command rollback.
            </InfoBox>
          </div>
        )}

        {tab === "disc" && (
          <div style={{ animation: "fadeIn 0.2s ease" }}>
            <SectionHead color={a(T.intel, 0.8)} right="Ask in order — each opens the next">Eight Discovery Questions That Set Traps</SectionHead>
            <InfoBox color={T.intel}><strong style={{ color: T.text }}>Goal:</strong> Get the prospect to articulate their own pain in their own words. Don't diagnose — just ask. The follow-up question is the trap.</InfoBox>
            {DISCOVERY.map((d, i) => (
              <div key={i} className="row-hover" onClick={() => setOpenDisc(openDisc === i ? null : i)}
                style={{ background: openDisc === i ? a(T.intel, 0.06) : T.paper, border: `1px solid ${openDisc === i ? a(T.intel, 0.3) : T.border}`, borderRadius: "3px", padding: "12px 14px", marginBottom: "7px", cursor: "pointer", transition: "all 0.13s ease" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <div style={{ width: "20px", height: "20px", borderRadius: "2px", background: a(T.intel, 0.12), border: `1px solid ${a(T.intel, 0.28)}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10.8px", fontWeight: "700", color: a(T.intel, 0.8), flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: T.text, lineHeight: "1.5", marginBottom: "4px" }}>{d.q}</div>
                    <Tag color={T.intel}>{d.trap}</Tag>
                  </div>
                  <div style={{ color: T.muted, fontSize: "12px", flexShrink: 0 }}>{openDisc === i ? "▲" : "▼"}</div>
                </div>
                {openDisc === i && (
                  <div style={{ marginTop: "13px", paddingTop: "13px", borderTop: `1px solid ${T.border}`, animation: "fadeIn 0.15s ease" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "13px" }}>
                      <div>
                        <div style={{ fontSize: "9.6px", fontWeight: "700", letterSpacing: "0.18em", color: T.textDim, marginBottom: "5px" }}>WHY THIS QUESTION</div>
                        <div style={{ fontSize: "10.8px", color: T.text, lineHeight: "1.65" }}>{d.why}</div>
                      </div>
                      <div style={{ background: a(T.intel, 0.05), border: `1px solid ${a(T.intel, 0.15)}`, borderRadius: "3px", padding: "11px" }}>
                        <div style={{ fontSize: "9.6px", fontWeight: "700", letterSpacing: "0.18em", color: a(T.intel, 0.7), marginBottom: "5px" }}>FOLLOW-UP / THE TRAP</div>
                        <div style={{ fontSize: "10.8px", color: T.text, lineHeight: "1.65", fontStyle: "italic" }}>"{d.followup}"</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "obj" && (
          <div style={{ animation: "fadeIn 0.2s ease" }}>
            <SectionHead color={a(T.warn, 0.8)} right="Click to expand response">Eight Objections + Responses</SectionHead>
            {OBJECTIONS.map((o, i) => (
              <div key={i} className="row-hover" onClick={() => setOpenObj(openObj === i ? null : i)}
                style={{ background: openObj === i ? a(o.color, 0.06) : T.paper, border: `1px solid ${openObj === i ? a(o.color, 0.3) : T.border}`, borderRadius: "3px", padding: "12px 14px", marginBottom: "7px", cursor: "pointer", transition: "all 0.13s ease" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <Tag color={o.color}>{o.tag}</Tag>
                  <div style={{ flex: 1, fontSize: "12px", fontWeight: "600", color: T.text, fontStyle: "italic" }}>{o.obj}</div>
                  <div style={{ color: T.muted, fontSize: "12px", flexShrink: 0 }}>{openObj === i ? "▲" : "▼"}</div>
                </div>
                {openObj === i && (
                  <div style={{ marginTop: "13px", paddingTop: "13px", borderTop: `1px solid ${T.border}`, animation: "fadeIn 0.15s ease" }}>
                    <div style={{ borderLeft: `2px solid ${a(o.color, 0.5)}`, paddingLeft: "13px", fontSize: "12px", color: T.text, lineHeight: "1.7" }}>{o.response}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "land" && (
          <div style={{ animation: "fadeIn 0.2s ease" }}>
            <SectionHead color={a(T.lose, 0.7)} right="Citrix will say these — here is the counter">Six Citrix Landmines</SectionHead>
            <InfoBox color={T.lose}><strong style={{ color: T.text }}>Landmines</strong> are technically-plausible Citrix claims that sound good but collapse under scrutiny. The response to every landmine: ask them to put it in writing with contractual specificity.</InfoBox>
            {LANDMINES.map((lm, i) => (
              <div key={i} className="row-hover" onClick={() => setOpenLM(openLM === i ? null : i)}
                style={{ background: openLM === i ? a(lm.color, 0.06) : T.paper, border: `1px solid ${openLM === i ? a(lm.color, 0.3) : T.border}`, borderRadius: "3px", padding: "12px 14px", marginBottom: "7px", cursor: "pointer", transition: "all 0.13s ease" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <span style={{ color: a(T.citrix, 0.7), fontSize: "15.6px", flexShrink: 0 }}>⚠</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "9.6px", fontWeight: "700", letterSpacing: "0.15em", color: a(T.citrix, 0.7), marginBottom: "4px" }}>CITRIX SAYS</div>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: T.text, fontStyle: "italic" }}>{lm.citrix}</div>
                  </div>
                  <div style={{ color: T.muted, fontSize: "12px", flexShrink: 0 }}>{openLM === i ? "▲" : "▼"}</div>
                </div>
                {openLM === i && (
                  <div style={{ marginTop: "13px", paddingTop: "13px", borderTop: `1px solid ${T.border}`, animation: "fadeIn 0.15s ease" }}>
                    <div style={{ fontSize: "9.6px", fontWeight: "700", letterSpacing: "0.15em", color: a(lm.color, 0.7), marginBottom: "7px" }}>YOUR COUNTER</div>
                    <div style={{ borderLeft: `2px solid ${a(lm.color, 0.5)}`, paddingLeft: "13px", fontSize: "12px", color: T.text, lineHeight: "1.7" }}>{lm.nexus}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "qual" && (
          <div style={{ animation: "fadeIn 0.2s ease" }}>
            <SectionHead color={a(T.win, 0.8)} right="Score 4+ HIGH signals = strong opportunity">Deal Qualification Checklist</SectionHead>
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: "3px", overflow: "hidden", marginBottom: "13px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "2.5fr 0.7fr 1fr 1fr", background: T.paper, padding: "9px 14px", fontSize: "9.6px", fontWeight: "700", letterSpacing: "0.18em", color: T.muted }}>
                <div>QUALIFIER</div><div>WEIGHT</div>
                <div style={{ color: a(T.win, 0.7) }}>GOOD SIGNAL</div>
                <div style={{ color: a(T.lose, 0.7) }}>WEAK SIGNAL</div>
              </div>
              {QUALIFIERS.map((q, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "2.5fr 0.7fr 1fr 1fr", padding: "9px 14px", borderTop: `1px solid ${T.border}`, fontSize: "10.8px", gap: "10px" }}>
                  <div style={{ color: T.text }}>{q.q}</div>
                  <div><Tag color={q.weight === "HIGH" ? T.lose : T.warn}>{q.weight}</Tag></div>
                  <div style={{ color: a(T.win, 0.8) }}>{q.good}</div>
                  <div style={{ color: T.text }}>{q.bad}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "14px" }}>
              {[
                { score: "6–8 signals", verdict: "PURSUE AGGRESSIVELY", color: T.win,     desc: "Strong ICP match. Likely active pain. Engage contractor contact immediately. Lead with ABAC + LAS compliance blocker." },
                { score: "3–5 signals", verdict: "QUALIFY FURTHER",     color: T.warn,    desc: "Potential fit. Focus discovery on LAS migration timeline and ZT roadmap. Look for greenfield workload as wedge." },
                { score: "0–2 signals", verdict: "LOW PRIORITY",        color: T.textDim, desc: "Commercial-only, Azure shop, no federal exposure. Park and monitor. Re-engage on LAS deadline news." },
              ].map((v, i) => (
                <div key={i} style={{ background: a(v.color, 0.05), border: `1px solid ${a(v.color, 0.18)}`, borderRadius: "3px", padding: "13px" }}>
                  <div style={{ fontSize: "9.6px", color: a(v.color, 0.7), fontWeight: "700", letterSpacing: "0.12em", marginBottom: "3px" }}>{v.score}</div>
                  <div style={{ fontSize: "13.2px", fontWeight: "700", color: a(v.color, 0.85), marginBottom: "7px" }}>{v.verdict}</div>
                  <div style={{ fontSize: "10.8px", color: T.text, lineHeight: "1.6" }}>{v.desc}</div>
                </div>
              ))}
            </div>
            <InfoBox color={T.intel}><strong style={{ color: T.text }}>Recommended first motion:</strong> Don't propose a forklift replacement. Propose a co-existence wedge — a single new workload or greenfield project on Nexus while legacy Citrix stays running. Win rate is higher on greenfield. Once Nexus is in the environment, expansion is natural.</InfoBox>
          </div>
        )}

        {tab === "proof" && (
          <div style={{ animation: "fadeIn 0.2s ease" }}>
            <SectionHead color={a(T.abac, 0.7)} right="Cite these in conversations and written proposals">Federal Mandate Proof Points</SectionHead>
            <InfoBox color={T.abac}>These are <strong style={{ color: T.text }}>documented mandates, public filings, and confirmed events</strong> — not positioning claims. Each one creates a structural requirement Citrix cannot meet.</InfoBox>
            {PROOF.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: `1px solid ${T.border}` }}>
                <div style={{ background: a(T.abac, 0.08), border: `1px solid ${a(T.abac, 0.22)}`, borderRadius: "2px", padding: "5px 10px", fontSize: "9.6px", fontWeight: "700", color: a(T.abac, 0.8), textAlign: "center", flexShrink: 0, minWidth: "140px", alignSelf: "flex-start", lineHeight: "1.4" }}>{p.source}</div>
                <div style={{ fontSize: "12px", color: T.text, lineHeight: "1.65", alignSelf: "center" }}>{p.claim}</div>
              </div>
            ))}
            <div style={{ marginTop: "20px" }}>
              <SectionHead color={a(T.citrix, 0.7)}>Key Dates — Put on Calendar</SectionHead>
              {[
                { date: "April 15, 2026",    event: "Citrix file-based licensing EOL — mandatory LAS. Perpetual licenses go unlicensed on upgrade.", color: T.lose },
                { date: "2027",              event: "DoD ZT Strategy Target Level compliance deadline — ABAC required.", color: T.warn },
                { date: "Now",               event: "OMB M-22-09 already in effect — dynamic authorization required for all federal agencies.", color: T.intel },
                { date: "June 2025 (passed)",event: "Citrix replaced all phone support with mandatory AI chatbot first contact.", color: T.textDim },
                { date: "April 2024 (past)", event: "Citrix signed $1.65B / 8-year Azure commitment. GovCloud investment deprioritized.", color: T.textDim },
              ].map((ev, i) => (
                <div key={i} style={{ display: "flex", gap: "14px", padding: "9px 0", borderBottom: `1px solid ${T.border}`, alignItems: "flex-start" }}>
                  <div style={{ background: a(ev.color, 0.08), border: `1px solid ${a(ev.color, 0.28)}`, borderRadius: "2px", padding: "4px 10px", fontSize: "9.6px", fontWeight: "700", color: a(ev.color, 0.8), flexShrink: 0, minWidth: "130px", textAlign: "center" }}>{ev.date}</div>
                  <div style={{ fontSize: "10.8px", color: T.text, lineHeight: "1.6" }}>{ev.event}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: T.paper, borderTop: `1px solid ${T.border}`, padding: "7px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: "9.6px", color: T.muted, letterSpacing: "0.12em" }}>NEXUS DELIVERY · COMPETITIVE INTELLIGENCE · FEDERAL &amp; GOVCLOUD</div>
        <div style={{ display: "flex", gap: "10px" }}>
          {[
            { label: "LAS EOL", val: "Apr 15, 2026", color: T.lose },
            { label: "DoD ZT",  val: "2027",          color: T.warn },
            { label: "M-22-09", val: "In Effect",     color: T.win  },
          ].map(item => (
            <div key={item.label} style={{ background: a(item.color, 0.07), border: `1px solid ${a(item.color, 0.22)}`, borderRadius: "2px", padding: "3px 10px", display: "flex", gap: "8px", alignItems: "center" }}>
              <span style={{ fontSize: "9.6px", color: T.textDim, letterSpacing: "0.1em" }}>{item.label}</span>
              <span style={{ fontSize: "9.6px", fontWeight: "700", color: a(item.color, 0.85) }}>{item.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}