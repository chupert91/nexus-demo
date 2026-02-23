import { useState } from "react";

/* ─── MUTED PROFESSIONAL PALETTE ─────────────────────────── */
const C = {
  bg:       "#07090c",
  surface:  "#0c1018",
  surface2: "#101520",
  border:   "#18222e",
  borderHi: "#1e2e3e",
  text:     "#dde6ee",
  textDim:  "#7a96aa",
  muted:    "#3a5468",

  // All muted / desaturated — no neons
  primary:  "#4080a8",   // slate blue
  success:  "#3a7a60",   // muted teal-green
  warning:  "#7a6038",   // muted amber
  danger:   "#7a3840",   // muted rose
  abac:     "#6858a0",   // muted violet
  govcloud: "#6a5030",   // muted bronze
  opa:      "#386858",   // muted sage
  radiant:  "#485888",   // muted indigo
  icam:     "#486078",   // muted slate-teal
};

const rgb = hex => {
  const r=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r?`${parseInt(r[1],16)},${parseInt(r[2],16)},${parseInt(r[3],16)}`:"180,190,200";
};
const alpha = (hex,a) => `rgba(${rgb(hex)},${a})`;

const InfoBox = ({color=C.primary, children}) => (
  <div style={{
    background:alpha(color,0.07), border:`1px solid ${alpha(color,0.22)}`,
    borderLeft:`2px solid ${alpha(color,0.6)}`,
    padding:"11px 15px", fontSize:"12px", color:C.textDim,
    lineHeight:"1.7", marginBottom:"14px", borderRadius:"0 4px 4px 0",
  }}>{children}</div>
);

const Card = ({color=C.primary, title, icon, children, style={}}) => (
  <div style={{
    background:alpha(color,0.05), border:`1px solid ${alpha(color,0.2)}`,
    borderRadius:"6px", padding:"15px", marginBottom:"14px", ...style,
  }}>
    {title && (
      <div style={{
        fontSize:"12px", fontWeight:"700", color:alpha(color,0.9),
        marginBottom:"11px", display:"flex", alignItems:"center", gap:"7px",
        paddingBottom:"9px", borderBottom:`1px solid ${alpha(color,0.12)}`,
        letterSpacing:"0.04em",
      }}>{title}</div>
    )}
    {children}
  </div>
);

const SectionLabel = ({children, right}) => (
  <div style={{
    fontSize:"9.6px", fontWeight:"700", letterSpacing:"0.22em",
    textTransform:"uppercase", color:C.textDim,
    marginBottom:"16px", display:"flex", alignItems:"center", gap:"10px",
  }}>
    {children}
    <div style={{flex:1,height:"1px",background:C.border}}/>
    {right && <span style={{color:C.muted,fontWeight:"400",textTransform:"none",letterSpacing:"0",fontSize:"10.8px"}}>{right}</span>}
  </div>
);

const Tag = ({color=C.primary, children}) => (
  <span style={{
    display:"inline-block", background:alpha(color,0.1),
    border:`1px solid ${alpha(color,0.28)}`, color:alpha(color,0.9),
    borderRadius:"2px", padding:"1px 6px",
    fontSize:"9.6px", fontWeight:"700", letterSpacing:"0.12em",
    marginRight:"5px", marginBottom:"4px",
  }}>{children}</span>
);

/* ─── ABAC COMPONENT DATA ─────────────────────────────────── */
const abacComponents = [
  {
    id:"pip", label:"PIP", name:"Policy Information Point",
    icon:"", color:C.radiant,
    vendor:"Radiant Logic RadiantOne",
    desc:"Aggregates identity attributes from disparate sources — AD forests, LDAP, HR systems, PKI databases, clearance systems — into a unified virtual directory. Answers 'who is this user and what do they have?'",
    attributes:["clearance_level: SECRET","citizenship: US","job_code: FIN-ANALYST-3","piv_issued: 2024-01-15","employment_status: ACTIVE","org_unit: FINANCE-OPS","device_compliant: true","last_training: 2024-11-01"],
    sources:["Active Directory (multiple forests)","LDAP directories","HR / HRIS systems","PIV / PKI database","Clearance adjudication system","Device posture (SSM Compliance)"],
  },
  {
    id:"pdp", label:"PDP", name:"Policy Decision Point",
    icon:"", color:C.opa,
    vendor:"OPA (Open Policy Agent) · AWS Verified Permissions",
    desc:"Evaluates policies against the attribute set retrieved from the PIP. Returns permit / deny / indeterminate. Stateless, auditable, version-controlled. Called by the PEP on every access request and on every continuous evaluation cycle.",
    attributes:["Evaluates Rego policies (OPA) or Cedar (AVP)","Returns: permit | deny | indeterminate","Includes obligation: step-up, notify, log","Stateless — no session state in PDP","Called at session start AND continuously"],
    sources:["Policy repository (Git-backed)","Attribute set from PIP","Resource attributes","Environment context (time, network, location)"],
  },
  {
    id:"pep", label:"PEP", name:"Policy Enforcement Point",
    icon:"", color:C.primary,
    vendor:"Nexus Gateway · Session Broker",
    desc:"Your gateway and session broker are the enforcement points. Every access request — session creation, app launch, continuous evaluation tick — passes through the PEP. The PEP calls the PDP, receives a decision, and acts on it. No permit from PDP = no session.",
    attributes:["Gateway intercepts every request","Calls PDP before session token issued","Enforces obligations (step-up, drain, terminate)","Continuous eval loop every N minutes","Re-calls PDP on attribute change event"],
    sources:["Session create requests","App launch requests","Continuous posture ticks","Attribute change webhooks from PIP","Device posture events from SSM"],
  },
  {
    id:"pap", label:"PAP", name:"Policy Administration Point",
    icon:"", color:C.warning,
    vendor:"Git-backed Policy Store · CI/CD Pipeline",
    desc:"Where policies are authored, reviewed, tested, and deployed. Policies live in source control. Changes go through PR review. OPA's conftest enables policy unit testing before deployment. This is a category Citrix doesn't have — no policy-as-code, no audit trail on policy changes.",
    attributes:["Policies in Git — full audit trail","PR-gated policy changes","conftest for policy unit tests","Automated policy impact analysis","Policy version rollback in 30 seconds"],
    sources:["Git repository (policies as Rego/Cedar)","CI/CD pipeline (GitHub Actions / CodePipeline)","Policy test suite","Impact analysis engine","Deployment approval workflow"],
  },
];

const abacVsRbac = [
  {aspect:"Access Decision", rbac:"Is user in role X?", abac:"Does user have clearance≥SECRET AND job_code matches AND piv_valid AND device_compliant?"},
  {aspect:"Role Count", rbac:"Thousands of roles for complex agencies", abac:"Composable attribute policies — no role explosion"},
  {aspect:"Change Propagation", rbac:"Update role membership → wait for sync", abac:"Attribute changes propagate immediately"},
  {aspect:"Audit Trail", rbac:"Who was in what role (coarse)", abac:"Every decision with full attribute snapshot (forensic)"},
  {aspect:"Mid-Session Revocation", rbac:"Session persists until timeout", abac:"Attribute change → immediate policy re-evaluation → terminate"},
  {aspect:"Policy Authoring", rbac:"GUI group membership + policy expressions", abac:"Code-reviewed Rego/Cedar — testable, versioned, auditable"},
  {aspect:"Least Privilege", rbac:"Approximated via fine-grained roles", abac:"Native — policy expresses exact required attributes"},
  {aspect:"Cross-Agency Federation", rbac:"Requires role mapping agreements", abac:"Attribute passthrough — no role translation needed"},
];

const continuousEvalScenarios = [
  {trigger:"Clearance suspended", color:C.danger, action:"Immediate session termination — all delivery domains", time:"< 30 seconds"},
  {trigger:"Employment status → INACTIVE", color:C.danger, action:"Immediate session termination + revoke session token", time:"< 30 seconds"},
  {trigger:"Device falls out of posture", color:C.warning, action:"Step-down: read-only mode or graceful drain depending on policy", time:"< 5 minutes"},
  {trigger:"PIV certificate expired", color:C.danger, action:"Session terminated — re-authenticate with valid PIV required", time:"At next eval tick"},
  {trigger:"Time-of-day policy expires", color:C.warning, action:"Graceful drain — no new sessions, existing sessions warned", time:"At boundary"},
  {trigger:"Training certification lapsed", color:C.warning, action:"App-level restriction — specific apps removed from enumeration", time:"< 5 minutes"},
  {trigger:"User moves to new org unit", color:C.success, action:"New attributes evaluated — may gain or lose access automatically", time:"< 5 minutes"},
  {trigger:"Clearance upgraded", color:C.success, action:"New delivery domains become available at next session", time:"< 5 minutes"},
];

const policyExamples = [
  {
    name:"Finance App Access",
    color:C.primary,
    policy:`package nexus.finance_apps

# Permit if ALL conditions met
default allow = false

allow {
  # Identity attributes from RadiantOne PIP
  input.subject.clearance_level == "SECRET"
  input.subject.citizenship == "US"
  input.subject.employment_status == "ACTIVE"

  # Job code matches finance pattern
  regex.match("^FIN-", input.subject.job_code)

  # PIV credential valid within 12 months
  days_since_issued := time.now_ns() - input.subject.piv_issued_ns
  days_since_issued < (365 * 24 * 60 * 60 * 1000000000)

  # Device posture compliant (SSM)
  input.environment.device_compliant == true

  # Business hours only (ET)
  hour := time.clock([time.now_ns(), "America/New_York"])[0]
  hour >= 7
  hour <= 19
}

# Step-up obligation if clearance is TS
obligation["step_up_aal3"] {
  input.subject.clearance_level == "TOP SECRET"
}`,
  },
  {
    name:"Privileged Admin Access",
    color:C.abac,
    policy:`package nexus.privileged_admin

default allow = false

allow {
  # Must have TS/SCI clearance
  input.subject.clearance_level == "TS_SCI"

  # Must be in privileged admin group
  "PRIV-ADMIN" == input.subject.groups[_]

  # Hardware-bound PIV only (AAL3) — no derived PIV
  input.subject.authenticator_type == "PIV_CONTACT"

  # Must have completed privileged user training
  days_since_training := (time.now_ns() - input.subject.priv_training_ns)
  days_since_training < (90 * 24 * 60 * 60 * 1000000000)

  # Require dual approval for production access
  input.environment.approval_token != null
  valid_approval_token(input.environment.approval_token)
}

valid_approval_token(token) {
  token.approver != input.subject.upn  # cannot self-approve
  token.expires_ns > time.now_ns()
  token.resource == input.resource.domain
}`,
  },
];

const yamlLines = [
  {indent:0, tokens:[{t:"kw",v:"delivery_group"},{t:"p",v:":"}]},
  {indent:1, tokens:[{t:"k",v:"name"},{t:"p",v:": "},{t:"s",v:'"Finance Apps"'}]},
  {indent:1, tokens:[{t:"k",v:"domain"},{t:"p",v:": "},{t:"s",v:'"finance"'},{t:"c",v:"  # hard isolation boundary"}]},
  {indent:0, tokens:[]},
  {indent:1, tokens:[{t:"kw",v:"gateway"},{t:"p",v:":"}]},
  {indent:2, tokens:[{t:"k",v:"url"},{t:"p",v:": "},{t:"s",v:'"finance.apps.agency.gov"'}]},
  {indent:2, tokens:[{t:"k",v:"tls_cert"},{t:"p",v:": "},{t:"kw",v:"acm_auto"}]},
  {indent:2, tokens:[{t:"k",v:"fips_mode"},{t:"p",v:": "},{t:"kw",v:"true"}]},
  {indent:0, tokens:[]},
  {indent:1, tokens:[{t:"kw",v:"vda_pool"},{t:"p",v:":"}]},
  {indent:2, tokens:[{t:"k",v:"asg_name"},{t:"p",v:": "},{t:"s",v:'"finance-vda-asg"'}]},
  {indent:2, tokens:[{t:"k",v:"min_capacity"},{t:"p",v:": "},{t:"n",v:"4"}]},
  {indent:2, tokens:[{t:"k",v:"drain_on_scale_in"},{t:"p",v:": "},{t:"kw",v:"true"}]},
  {indent:0, tokens:[]},
  {indent:1, tokens:[{t:"c",v:"# ── ABAC block ─────────────────────────────────────"}]},
  {indent:1, tokens:[{t:"ab",v:"authorization"},{t:"p",v:":"}]},
  {indent:2, tokens:[{t:"ab",v:"model"},{t:"p",v:": "},{t:"s",v:"abac"},{t:"c",v:"  # replaces rbac"}]},
  {indent:0, tokens:[]},
  {indent:2, tokens:[{t:"ab",v:"pip"},{t:"p",v:":"}]},
  {indent:3, tokens:[{t:"k",v:"provider"},{t:"p",v:": "},{t:"s",v:"radiant_logic"}]},
  {indent:3, tokens:[{t:"k",v:"host"},{t:"p",v:": "},{t:"s",v:'"radiantone.agency.gov:636"'}]},
  {indent:3, tokens:[{t:"k",v:"tls"},{t:"p",v:": "},{t:"kw",v:"true"}]},
  {indent:3, tokens:[{t:"k",v:"attributes"},{t:"p",v:":"}]},
  {indent:4, tokens:[{t:"p",v:"- "},{t:"s",v:"clearance_level"}]},
  {indent:4, tokens:[{t:"p",v:"- "},{t:"s",v:"citizenship"}]},
  {indent:4, tokens:[{t:"p",v:"- "},{t:"s",v:"employment_status"}]},
  {indent:4, tokens:[{t:"p",v:"- "},{t:"s",v:"piv_issued"}]},
  {indent:0, tokens:[]},
  {indent:2, tokens:[{t:"ab",v:"pdp"},{t:"p",v:":"}]},
  {indent:3, tokens:[{t:"k",v:"engine"},{t:"p",v:": "},{t:"s",v:"opa"},{t:"c",v:"  # or aws_verified_permissions"}]},
  {indent:3, tokens:[{t:"k",v:"policy_bundle"},{t:"p",v:": "},{t:"s",v:'"s3://policy-store/finance/v2.3.1"'}]},
  {indent:3, tokens:[{t:"k",v:"decision_timeout_ms"},{t:"p",v:": "},{t:"n",v:"200"}]},
  {indent:0, tokens:[]},
  {indent:2, tokens:[{t:"ab",v:"continuous_evaluation"},{t:"p",v:":"}]},
  {indent:3, tokens:[{t:"k",v:"enabled"},{t:"p",v:": "},{t:"kw",v:"true"}]},
  {indent:3, tokens:[{t:"k",v:"interval"},{t:"p",v:": "},{t:"s",v:"5m"}]},
  {indent:3, tokens:[{t:"k",v:"on_deny"},{t:"p",v:": "},{t:"s",v:"terminate"},{t:"c",v:"  # or: drain | step_down"}]},
  {indent:3, tokens:[{t:"k",v:"attribute_watch"},{t:"p",v:":"}]},
  {indent:4, tokens:[{t:"p",v:"- "},{t:"k",v:"attribute"},{t:"p",v:": "},{t:"s",v:"employment_status"}]},
  {indent:5, tokens:[{t:"k",v:"on_change"},{t:"p",v:": "},{t:"s",v:"terminate"}]},
  {indent:4, tokens:[{t:"p",v:"- "},{t:"k",v:"attribute"},{t:"p",v:": "},{t:"s",v:"clearance_level"}]},
  {indent:5, tokens:[{t:"k",v:"on_change"},{t:"p",v:": "},{t:"s",v:"re_evaluate"}]},
  {indent:0, tokens:[]},
  {indent:2, tokens:[{t:"ab",v:"audit"},{t:"p",v:":"}]},
  {indent:3, tokens:[{t:"k",v:"log_decision"},{t:"p",v:": "},{t:"kw",v:"true"}]},
  {indent:3, tokens:[{t:"k",v:"log_attributes"},{t:"p",v:": "},{t:"kw",v:"true"},{t:"c",v:"  # full snapshot per decision"}]},
  {indent:3, tokens:[{t:"k",v:"destination"},{t:"p",v:": ["},{t:"s",v:"cloudtrail"},{t:"p",v:", "},{t:"s",v:"siem_cef"},{t:"p",v:"]"}]},
  {indent:0, tokens:[]},
  {indent:1, tokens:[{t:"kw",v:"aws"},{t:"p",v:":"}]},
  {indent:2, tokens:[{t:"k",v:"region"},{t:"p",v:": "},{t:"s",v:'"us-gov-west-1"'}]},
  {indent:2, tokens:[{t:"k",v:"vpc_id"},{t:"p",v:": "},{t:"s",v:'"vpc-0a1b2c3d"'}]},
];

function YamlBlock({lines}) {
  const colors = {kw:C.primary, k:"#8aa0b8", s:C.success, c:C.muted, n:C.warning, ab:C.abac, p:C.textDim};
  const indentStr = n => Array(n*2+1).join(" ");
  return (
    <div style={{background:"#040608",border:`1px solid ${C.border}`,borderRadius:"6px",padding:"16px",fontFamily:"monospace",fontSize:"12.6px",lineHeight:"1.8",overflowX:"auto"}}>
      {lines.map((line,i)=>(
        <div key={i} style={{whiteSpace:"pre"}}>
          <span>{indentStr(line.indent)}</span>
          {line.tokens.map((tok,j)=>(
            <span key={j} style={{color:colors[tok.t]||C.textDim}}>{tok.v}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("pipeline");
  const [abacSub, setAbacSub] = useState("architecture");
  const [activeComp, setActiveComp] = useState("pip");
  const [policyIdx, setPolicyIdx] = useState(0);

  const tabs = [
    {id:"pipeline", label:"Pipeline"},
    {id:"abac",     label:"ABAC Engine"},
    {id:"policy",   label:"Policy Model"},
    {id:"continuous",label:"Continuous Eval"},
    {id:"config",   label:"Config Model"},
    {id:"aws",      label:"AWS / GovCloud"},
  ];

  const abacSubs = [
    {id:"architecture",label:"Architecture"},
    {id:"vsrbac",      label:"ABAC vs RBAC"},
    {id:"radiant",     label:"Radiant Logic"},
  ];

  return (
    <div style={{fontFamily:"'Courier New',Courier,monospace",background:C.bg,minHeight:"100vh",color:C.text}}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;}
        @keyframes fadeIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
        ::-webkit-scrollbar{width:4px;height:4px;}
        ::-webkit-scrollbar-track{background:${C.bg};}
        ::-webkit-scrollbar-thumb{background:${C.muted};border-radius:2px;}
        button{transition:all 0.12s ease;}
      `}</style>

      {/* Header */}
      <div style={{borderBottom:`1px solid ${C.border}`,padding:"16px 26px",display:"flex",alignItems:"center",justifyContent:"space-between",background:C.surface}}>
        <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
          <div style={{width:"32px",height:"32px",background:alpha(C.abac,0.15),border:`1px solid ${alpha(C.abac,0.35)}`,borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px"}}></div>
          <div>
            <div style={{fontSize:"15.6px",fontWeight:"700",letterSpacing:"0.08em",color:C.text}}>NEXUS DELIVERY</div>
            <div style={{fontSize:"9.6px",color:C.textDim,letterSpacing:"0.2em"}}>ABAC-NATIVE ARCHITECTURE · AWS GOVCLOUD</div>
          </div>
        </div>
        <div style={{display:"flex",gap:"7px"}}>
          {["ABAC NATIVE","OPA / AVP","RADIANT LOGIC","FEDRAMP"].map(b=>(
            <span key={b} style={{background:alpha(C.primary,0.08),border:`1px solid ${alpha(C.primary,0.22)}`,color:alpha(C.primary,0.8),padding:"3px 9px",borderRadius:"2px",fontSize:"9.6px",fontWeight:"700",letterSpacing:"0.12em"}}>{b}</span>
          ))}
        </div>
      </div>

      {/* Tabs — scrollable so all 6 always visible */}
      <div style={{display:"flex",borderBottom:`1px solid ${C.border}`,background:C.surface,overflowX:"auto",flexShrink:0}}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{
            padding:"11px 18px",fontSize:"10.8px",fontWeight:tab===t.id?"700":"400",
            color:tab===t.id?C.text:C.textDim,
            background:"none",border:"none",cursor:"pointer",
            borderBottom:tab===t.id?`2px solid ${alpha(C.primary,0.7)}`:"2px solid transparent",
            marginBottom:"-1px",letterSpacing:"0.12em",textTransform:"uppercase",
            whiteSpace:"nowrap",flexShrink:0,
          }}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{padding:"22px 26px",overflowY:"auto",height:"calc(100vh - 112px)"}}>

        {/* ── PIPELINE ── */}
        {tab==="pipeline" && (
          <div style={{animation:"fadeIn 0.2s ease"}}>
            <SectionLabel right="PEP sits at gateway and broker — both call PDP before acting">Delivery Pipeline with ABAC Enforcement Points</SectionLabel>
            <InfoBox color={C.primary}>
              <strong style={{color:C.text}}>Every arrow in this pipeline now passes through an ABAC decision.</strong> The gateway (PEP) calls the PDP before issuing a session token. The session broker (PEP) calls the PDP before brokering an app launch. The continuous evaluation loop calls the PDP every N minutes regardless of any user action.
            </InfoBox>
            <div style={{display:"flex",gap:"0",marginBottom:"20px",alignItems:"stretch"}}>
              {[
                {label:"User + PIV",sub:"Identity\npresented",color:C.icam},
                {label:"PIP",sub:"RadiantOne\nAttributes",color:C.radiant},
                {label:"PDP",sub:"OPA / AVP\nPolicy eval",color:C.opa},
                {label:"PEP",sub:"ABAC enforced\nDCV token issued",color:C.primary},
                {label:"DCV Gateway",sub:"Token validated\nRoute to VDA",color:C.abac},
                {label:"DCV Session",sub:"Pixel stream\nto client",color:C.success},
                {label:"Audit Log",sub:"Full attribute\nsnapshot",color:C.govcloud},
              ].map((n,i,arr)=>(
                <div key={i} style={{display:"flex",alignItems:"center",flex:1}}>
                  <div style={{flex:1,background:alpha(n.color,0.07),border:`1px solid ${alpha(n.color,0.25)}`,borderRadius:"6px",padding:"13px 6px",textAlign:"center"}}>
                    <div style={{fontSize:"12px",fontWeight:"700",color:C.text,marginBottom:"3px"}}>{n.label}</div>
                    <div style={{fontSize:"9.6px",color:C.textDim,lineHeight:"1.5",whiteSpace:"pre"}}>{n.sub}</div>
                  </div>
                  {i<arr.length-1&&<div style={{padding:"0 3px",color:C.muted,fontSize:"13.2px",flexShrink:0}}>→</div>}
                </div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
              <Card color={C.abac} title="What Changed vs. RBAC Model" icon="">
                {[["Group check replaced","PDP policy evaluation at every access point"],["Static authorization","Dynamic attribute evaluation — real-time"],["Login-time only","Continuous: re-evaluated every N minutes"],["AD group membership","Multi-source attributes via RadiantOne PIP"],["GUI policy config","Git-backed Rego/Cedar — code-reviewed"],["No mid-session revoke","Attribute change → immediate re-evaluation"],].map(([before,after],i)=>(
                  <div key={i} style={{display:"flex",gap:"10px",padding:"5px 0",borderBottom:`1px solid ${C.border}`,fontSize:"10.8px"}}>
                    <div style={{flex:1,color:C.muted,textDecoration:"line-through"}}>{before}</div>
                    <div style={{color:C.textDim,fontSize:"10.8px",flexShrink:0}}>→</div>
                    <div style={{flex:1,color:C.text}}>{after}</div>
                  </div>
                ))}
              </Card>
              <Card color={C.opa} title="PDP Options — OPA + AWS Verified Permissions" icon="">
                {[
                  {label:"OPA (Open Policy Agent)",note:"CNCF graduated. Policy in Rego. Widely deployed in federal. Policy testable with conftest."},
                  {label:"AWS Verified Permissions",note:"FedRAMP authorized. Cedar policy language. Native GovCloud service. No infrastructure to manage."},
                  {label:"Axiomatics (optional)",note:"XACML-based. Heavily deployed in IC/DoD. For customers who already have it — validated integration."},
                  {label:"Default recommendation",note:"OPA for policy-as-code control. AVP for managed service. Both exposed via same Nexus interface."},
                ].map((item,i)=>(
                  <div key={i} style={{padding:"6px 0",borderBottom:`1px solid ${C.border}`}}>
                    <div style={{fontSize:"12px",fontWeight:"700",color:C.text,marginBottom:"2px"}}>{item.label}</div>
                    <div style={{fontSize:"10.8px",color:C.textDim,lineHeight:"1.5"}}>{item.note}</div>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        )}

        {/* ── ABAC ENGINE ── */}
        {tab==="abac" && (
          <div style={{animation:"fadeIn 0.2s ease"}}>
            <SectionLabel>ABAC Engine Architecture</SectionLabel>
            <div style={{display:"flex",gap:"7px",marginBottom:"18px"}}>
              {abacSubs.map(s=>(
                <button key={s.id} onClick={()=>setAbacSub(s.id)} style={{
                  padding:"6px 13px",fontSize:"9.6px",fontWeight:"700",
                  letterSpacing:"0.12em",textTransform:"uppercase",
                  background:abacSub===s.id?alpha(C.abac,0.12):C.surface,
                  border:`1px solid ${abacSub===s.id?alpha(C.abac,0.4):C.border}`,
                  color:abacSub===s.id?alpha(C.abac,0.9):C.textDim,borderRadius:"3px",cursor:"pointer",
                }}>{s.label}</button>
              ))}
            </div>

            {abacSub==="architecture" && (
              <div>
                <InfoBox color={C.abac}>The four ABAC components — PIP, PDP, PEP, PAP — are first-class architectural primitives. Click each component to see its role, vendor, and data it operates on.</InfoBox>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"10px",marginBottom:"18px"}}>
                  {abacComponents.map(comp=>(
                    <div key={comp.id} onClick={()=>setActiveComp(comp.id)} style={{
                      background:activeComp===comp.id?alpha(comp.color,0.1):C.surface,
                      border:`1px solid ${activeComp===comp.id?alpha(comp.color,0.45):C.border}`,
                      borderRadius:"6px",padding:"14px",cursor:"pointer",transition:"all 0.15s ease",
                    }}>
                      <div style={{fontSize:"24px",marginBottom:"7px"}}>{comp.icon}</div>
                      <div style={{fontSize:"18px",fontWeight:"800",color:activeComp===comp.id?alpha(comp.color,0.95):C.textDim,marginBottom:"3px"}}>{comp.label}</div>
                      <div style={{fontSize:"9.6px",color:C.textDim,lineHeight:"1.4"}}>{comp.name}</div>
                    </div>
                  ))}
                </div>
                {(()=>{
                  const comp=abacComponents.find(c=>c.id===activeComp);
                  return (
                    <div style={{animation:"fadeIn 0.2s ease"}}>
                      <Card color={comp.color} title={`${comp.icon}  ${comp.label} — ${comp.name}`}>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"14px"}}>
                          <div style={{gridColumn:"1 / 3"}}>
                            <div style={{fontSize:"9.6px",color:C.textDim,letterSpacing:"0.15em",marginBottom:"7px"}}>ROLE IN ABAC DECISION CHAIN</div>
                            <div style={{fontSize:"12px",color:C.textDim,lineHeight:"1.65",marginBottom:"13px"}}>{comp.desc}</div>
                            <div style={{fontSize:"9.6px",color:alpha(comp.color,0.8),fontWeight:"700",letterSpacing:"0.15em",marginBottom:"6px"}}>VENDOR / IMPLEMENTATION</div>
                            <div style={{fontSize:"12px",color:C.text,marginBottom:"14px"}}>{comp.vendor}</div>
                            <div style={{fontSize:"9.6px",color:C.textDim,letterSpacing:"0.15em",marginBottom:"7px"}}>DATA SOURCES</div>
                            {comp.sources.map((src,i)=>(
                              <div key={i} style={{display:"flex",alignItems:"center",gap:"8px",fontSize:"10.8px",color:C.textDim,padding:"4px 0",borderBottom:`1px solid ${C.border}`}}>
                                <div style={{width:"3px",height:"3px",borderRadius:"50%",background:alpha(comp.color,0.6),flexShrink:0}}/>
                                {src}
                              </div>
                            ))}
                          </div>
                          <div>
                            <div style={{fontSize:"9.6px",color:alpha(comp.color,0.8),fontWeight:"700",letterSpacing:"0.15em",marginBottom:"7px"}}>{comp.id==="pip"?"ATTRIBUTES PROVIDED":"CAPABILITIES"}</div>
                            <div style={{background:"#040608",borderRadius:"5px",padding:"11px",fontFamily:"monospace",fontSize:"10.8px",lineHeight:"1.8"}}>
                              {comp.attributes.map((attr,i)=>(
                                <div key={i} style={{color:alpha(comp.color,0.8)}}>{attr}</div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  );
                })()}
              </div>
            )}

            {abacSub==="vsrbac" && (
              <div style={{animation:"fadeIn 0.2s ease"}}>
                <InfoBox color={C.abac}><strong style={{color:C.text}}>The government's RBAC problem:</strong> Role explosion. Agencies end up with thousands of roles trying to approximate access combinations. Changes require IT involvement. Audits show who was in a role, not why they had access. Mid-session revocation is impossible. ABAC solves all of this natively.</InfoBox>
                <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:"6px",overflow:"hidden"}}>
                  <div style={{display:"grid",gridTemplateColumns:"1.5fr 1fr 1fr",background:C.surface2,padding:"9px 15px",fontSize:"9.6px",fontWeight:"700",letterSpacing:"0.15em",color:C.muted}}>
                    <div>ASPECT</div><div style={{color:C.danger}}>RBAC</div><div style={{color:alpha(C.abac,0.8)}}>ABAC</div>
                  </div>
                  {abacVsRbac.map((row,i)=>(
                    <div key={i} style={{display:"grid",gridTemplateColumns:"1.5fr 1fr 1fr",padding:"9px 15px",borderTop:`1px solid ${C.border}`,fontSize:"10.8px",gap:"10px"}}>
                      <div style={{color:C.text,fontWeight:"700"}}>{row.aspect}</div>
                      <div style={{color:C.textDim,lineHeight:"1.5"}}>{row.rbac}</div>
                      <div style={{color:alpha(C.abac,0.8),lineHeight:"1.5"}}>{row.abac}</div>
                    </div>
                  ))}
                </div>
                <div style={{marginTop:"13px"}}>
                  <InfoBox color={C.govcloud}><strong style={{color:C.text}}>Federal mandate trail:</strong> NIST SP 800-162 (ABAC definition), DoD ZT Strategy Target Level (ABAC required), IC Policy 501D (IC ABAC framework), OMB M-22-09 (dynamic authorization implied), FICAM Roadmap (ABAC migration target). This is not optional for federal customers heading into 2026.</InfoBox>
                </div>
              </div>
            )}

            {abacSub==="radiant" && (
              <div style={{animation:"fadeIn 0.2s ease"}}>
                <InfoBox color={C.radiant}><strong style={{color:C.text}}>RadiantOne as the PIP:</strong> The core problem it solves is that no federal agency has all identity attributes in one place. Clearance data is in one system. Employment status is in HR. Group membership is in AD. Job code is in PeopleSoft. RadiantOne virtualizes all of that into a single queryable directory. The PDP gets everything it needs in one call.</InfoBox>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"13px",marginBottom:"13px"}}>
                  <Card color={C.radiant} title="Identity Sources Aggregated" icon="">
                    {[
                      {src:"Active Directory",note:"Primary identity — multiple forests unified"},
                      {src:"LDAP Directories",note:"Legacy systems, component agency directories"},
                      {src:"HR / HRIS",note:"Employment status, job code, org unit, start/end date"},
                      {src:"Clearance System",note:"Adjudicated clearance level, last adjudication date"},
                      {src:"PIV / PKI Database",note:"Certificate serial, issuer, expiry, revocation status"},
                      {src:"Training Systems",note:"Completed certifications, expiry dates"},
                      {src:"Device Posture (SSM)",note:"Compliance status, patch level, MDM enrollment"},
                    ].map((item,i)=>(
                      <div key={i} style={{padding:"5px 0",borderBottom:`1px solid ${C.border}`,display:"flex",gap:"9px"}}>
                        <div style={{width:"3px",height:"3px",borderRadius:"50%",background:alpha(C.radiant,0.6),flexShrink:0,marginTop:"5px"}}/>
                        <div>
                          <div style={{fontSize:"10.8px",fontWeight:"700",color:C.text}}>{item.src}</div>
                          <div style={{fontSize:"9.6px",color:C.textDim}}>{item.note}</div>
                        </div>
                      </div>
                    ))}
                  </Card>
                  <Card color={C.opa} title="What the PDP Receives (one call)" icon="">
                    <div style={{background:"#040608",borderRadius:"5px",padding:"12px",fontFamily:"monospace",fontSize:"10.8px",lineHeight:"1.8"}}>
                      <div style={{color:alpha(C.opa,0.7)}}>{"{"}</div>
                      <div style={{color:C.textDim}}>&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"subject"</span>: {"{"}</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"upn"</span>: <span style={{color:alpha(C.success,0.8)}}>"jsmith@agency.gov"</span>,</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"clearance_level"</span>: <span style={{color:alpha(C.success,0.8)}}>"SECRET"</span>,</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"citizenship"</span>: <span style={{color:alpha(C.success,0.8)}}>"US"</span>,</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"employment_status"</span>: <span style={{color:alpha(C.success,0.8)}}>"ACTIVE"</span>,</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"job_code"</span>: <span style={{color:alpha(C.success,0.8)}}>"FIN-ANALYST-3"</span>,</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"piv_issuer_dn"</span>: <span style={{color:alpha(C.success,0.8)}}>"CN=DOD CA-59..."</span>,</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"device_compliant"</span>: <span style={{color:alpha(C.abac,0.8)}}>true</span>,</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"training_current"</span>: <span style={{color:alpha(C.abac,0.8)}}>true</span></div>
                      <div style={{color:C.textDim}}>&nbsp;&nbsp;{"}"},</div>
                      <div style={{color:C.textDim}}>&nbsp;&nbsp;<span style={{color:"#7a95ae"}}>"resource"</span>: {"{"}<span style={{color:"#7a95ae"}}>"domain"</span>: <span style={{color:alpha(C.success,0.8)}}>"finance"</span>{"}"}</div>
                      <div style={{color:alpha(C.opa,0.7)}}>{"}"}</div>
                    </div>
                    <div style={{marginTop:"9px",fontSize:"9.6px",color:C.textDim}}>→ PDP evaluates policy against this object → permit / deny</div>
                  </Card>
                </div>
                <InfoBox color={C.warning}><strong style={{color:C.text}}>Integration note:</strong> RadiantOne exposes a standard LDAP interface (port 636, TLS). The PIP layer in Nexus queries via LDAP — no Radiant-specific SDK required. Customers using a different virtual directory (Entra ID Governance, Saviynt) connect via the same LDAP interface.</InfoBox>
              </div>
            )}
          </div>
        )}

        {/* ── POLICY MODEL ── */}
        {tab==="policy" && (
          <div style={{animation:"fadeIn 0.2s ease"}}>
            <SectionLabel right="Git-backed · Code-reviewed · Testable · Auditable">Policy-as-Code (Rego / OPA)</SectionLabel>
            <InfoBox color={C.opa}><strong style={{color:C.text}}>This is the audit moat.</strong> Every access decision results from a versioned, code-reviewed, testable policy. You can show an auditor exactly what policy was in effect at 14:23:07 on any given date, what attributes were evaluated, and what decision was made. Citrix cannot do this.</InfoBox>
            <div style={{display:"flex",gap:"7px",marginBottom:"15px"}}>
              {policyExamples.map((p,i)=>(
                <button key={i} onClick={()=>setPolicyIdx(i)} style={{
                  padding:"6px 13px",fontSize:"9.6px",fontWeight:"700",letterSpacing:"0.12em",
                  background:policyIdx===i?alpha(p.color,0.1):C.surface,
                  border:`1px solid ${policyIdx===i?alpha(p.color,0.4):C.border}`,
                  color:policyIdx===i?alpha(p.color,0.9):C.textDim,
                  borderRadius:"3px",cursor:"pointer",
                }}>{p.name}</button>
              ))}
            </div>
            {(()=>{
              const p=policyExamples[policyIdx];
              return (
                <div style={{animation:"fadeIn 0.15s ease"}}>
                  <div style={{background:"#040608",border:`1px solid ${alpha(p.color,0.25)}`,borderRadius:"6px",padding:"18px",fontFamily:"monospace",fontSize:"12px",lineHeight:"1.8",position:"relative"}}>
                    <div style={{position:"absolute",top:"11px",right:"13px",fontSize:"9.6px",color:C.muted,letterSpacing:"0.12em"}}>REGO · OPA</div>
                    <pre style={{color:C.textDim,whiteSpace:"pre-wrap",margin:0}}>
                      {p.policy.split("\n").map((line,i)=>{
                        if(line.trim().startsWith("#")) return <div key={i} style={{color:C.muted}}>{line}</div>;
                        if(line.includes("package ")) return <div key={i}><span style={{color:alpha(p.color,0.8)}}>package</span><span style={{color:C.text}}>{line.replace("package","")}</span></div>;
                        if(line.includes("default ")) return <div key={i}><span style={{color:alpha(p.color,0.7)}}>default</span><span style={{color:C.textDim}}>{line.replace("default","")}</span></div>;
                        if(line.includes("allow {")||line.includes("obligation")||line.includes("valid_approval")) return <div key={i} style={{color:C.text,fontWeight:"700"}}>{line}</div>;
                        return <div key={i} style={{color:C.textDim}}>{line}</div>;
                      })}
                    </pre>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"10px",marginTop:"13px"}}>
                    {[
                      {icon:"",title:"Testable",desc:"conftest validates policies before deployment. Unit tests for every allow/deny case. CI pipeline blocks bad policies."},
                      {icon:"",title:"Versioned",desc:"Every policy change is a git commit with author, timestamp, and PR review. Rollback in 30 seconds."},
                      {icon:"",title:"Auditable",desc:"OPA decision log captures policy version, input attributes, and decision for every request. Full forensic trail."},
                    ].map((item,i)=>(
                      <div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:"5px",padding:"13px"}}>
                        <div style={{fontSize:"19.2px",marginBottom:"7px"}}>{item.icon}</div>
                        <div style={{fontSize:"12px",fontWeight:"700",color:C.text,marginBottom:"3px"}}>{item.title}</div>
                        <div style={{fontSize:"10.8px",color:C.textDim,lineHeight:"1.5"}}>{item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ── CONTINUOUS EVAL ── */}
        {tab==="continuous" && (
          <div style={{animation:"fadeIn 0.2s ease"}}>
            <SectionLabel>Continuous Policy Evaluation</SectionLabel>
            <InfoBox color={C.warning}><strong style={{color:C.text}}>This is what makes Zero Trust real rather than theatrical.</strong> Traditional app delivery evaluates access once at login. Sessions persist until timeout regardless of what changes. Under OMB M-22-09 and DoD ZT Target Level, access decisions must be continuous. A clearance suspension at 14:30 should not keep a session alive until 17:00.</InfoBox>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginBottom:"18px"}}>
              {continuousEvalScenarios.map((s,i)=>(
                <div key={i} style={{background:alpha(s.color,0.05),border:`1px solid ${alpha(s.color,0.2)}`,borderRadius:"5px",padding:"13px",display:"flex",gap:"12px",alignItems:"flex-start"}}>
                  <div style={{width:"6px",height:"6px",borderRadius:"50%",background:alpha(s.color,0.7),flexShrink:0,marginTop:"3px"}}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:"12px",fontWeight:"700",color:C.text,marginBottom:"3px"}}>{s.trigger}</div>
                    <div style={{fontSize:"10.8px",color:C.textDim,lineHeight:"1.5",marginBottom:"5px"}}>{s.action}</div>
                    <div style={{fontSize:"9.6px",color:alpha(s.color,0.7)}}>Response: {s.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <Card color={C.warning} title="How Continuous Evaluation Works" icon="">
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"10px"}}>
                {[
                  {step:"1",title:"Eval Tick",desc:"Every N minutes (configurable), broker re-calls PDP for each active session",color:C.primary},
                  {step:"2",title:"Attribute Fetch",desc:"PIP (RadiantOne) queried for current attribute snapshot — not cached values",color:C.radiant},
                  {step:"3",title:"Policy Eval",desc:"PDP runs current policy bundle against fresh attributes. Returns permit/deny/obligation",color:C.opa},
                  {step:"4",title:"Action",desc:"PEP enforces: keep alive, step-down, graceful drain, or immediate terminate",color:C.abac},
                ].map(item=>(
                  <div key={item.step} style={{background:alpha(item.color,0.06),border:`1px solid ${alpha(item.color,0.18)}`,borderRadius:"5px",padding:"11px"}}>
                    <div style={{fontSize:"21.6px",fontWeight:"800",color:alpha(item.color,0.8),marginBottom:"5px"}}>{item.step}</div>
                    <div style={{fontSize:"12px",fontWeight:"700",color:C.text,marginBottom:"3px"}}>{item.title}</div>
                    <div style={{fontSize:"10.8px",color:C.textDim,lineHeight:"1.5"}}>{item.desc}</div>
                  </div>
                ))}
              </div>
              <div style={{marginTop:"13px"}}>
                <InfoBox color={C.abac}><strong style={{color:C.text}}>Attribute watch (push model):</strong> For high-priority attributes like <span style={{color:alpha(C.primary,0.9),fontFamily:"monospace"}}>employment_status</span> and <span style={{color:alpha(C.primary,0.9),fontFamily:"monospace"}}>clearance_level</span>, RadiantOne can push change notifications via webhook rather than waiting for the next poll interval.</InfoBox>
              </div>
            </Card>
          </div>
        )}

        {/* ── CONFIG ── */}
        {tab==="config" && (
          <div style={{animation:"fadeIn 0.2s ease"}}>
            <SectionLabel right="ABAC fields highlighted — additive to baseline config">ABAC-Native Config Model</SectionLabel>
            <InfoBox color={C.abac}><strong style={{color:C.text}}>The ABAC block is the only addition for federal deployments.</strong> Commercial deployments omit it entirely and use default group checks. Federal customers add the <span style={{color:alpha(C.abac,0.9),fontFamily:"monospace"}}>authorization:</span> block. Same config surface, same Terraform provider.</InfoBox>
            <YamlBlock lines={yamlLines} />
            <div style={{marginTop:"13px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
              <InfoBox color={C.abac}><strong style={{color:C.text}}>ABAC fields</strong> are the only additions for federal. Everything else is identical to commercial deployments. One Terraform provider. One config surface. No separate ABAC toolchain or portal.</InfoBox>
              <InfoBox color={C.opa}><strong style={{color:C.text}}>Policy bundle reference</strong> points to a versioned S3 object. CI/CD builds and tests the bundle, uploads to S3, and updates the delivery group config via PR. Policy changes are fully auditable and reversible.</InfoBox>
            </div>
          </div>
        )}

        {/* ── AWS / GOVCLOUD ── */}
        {tab==="aws" && (
          <div style={{animation:"fadeIn 0.2s ease"}}>
            <SectionLabel>AWS GovCloud + ABAC Integration Points</SectionLabel>
            <InfoBox color={C.primary}>
              <strong style={{color:C.text}}>All components run inside the customer VPC.</strong> No vendor cloud callout. No license server dependency. Deployable in C2S with appropriate certs. The opposite of Citrix LAS — which requires daily cloud connectivity that breaks air-gapped environments.
            </InfoBox>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"11px",marginBottom:"16px"}}>
              {[
                {title:"OPA on ECS/Fargate",desc:"PDP deployed as managed container in customer VPC. No external call — stays inside FedRAMP boundary. High availability across AZs.",color:C.opa},
                {title:"RadiantOne on EC2",desc:"PIP deployed in private subnet. Replicates from on-prem LDAP. Attribute cache with TTL. Webhook push for critical attributes.",color:C.radiant},
                {title:"AWS Verified Permissions",desc:"Alternative PDP. FedRAMP authorized native service. Cedar policies. No Fargate cluster to manage. GovCloud native.",color:C.abac},
                {title:"Amazon DCV + Session Manager",desc:"Session protocol and brokering layer. No additional license cost on EC2. Free on GovCloud. REST API for programmatic session lifecycle management. PIV/Smart Card passthrough native. HTML5 clientless access. AWS-owned — inside FedRAMP boundary by definition.",color:C.primary},
                {title:"DCV Connection Gateway",desc:"Single ingress point proxying encrypted pixel streams to VDAs in private subnets. No application data traverses the network — pixels only. Validates Nexus-issued auth token before streaming begins.",color:C.icam},
                {title:"Policy Store in S3",desc:"Versioned policy bundles in S3 with object lock. KMS encrypted. Lifecycle policy. OPA bundles pulled at startup and on update.",color:C.warning},
                {title:"OPA Decision Log → CloudTrail",desc:"Every ABAC decision logged with policy version, attribute snapshot, and outcome. Kinesis Firehose to SIEM. Non-repudiation by design.",color:C.govcloud},
                {title:"Attribute Change Webhooks",desc:"RadiantOne pushes attribute changes via EventBridge. Session broker subscribes. Immediate re-evaluation on employment_status or clearance change.",color:C.success},
                {title:"Air-Gap / C2S Mode",desc:"OPA and DCV both run fully offline after deployment. No vendor callout required. Pre-loaded policy bundles and container images. Opposite of Citrix LAS.",color:C.radiant},
                {title:"Terraform Native",desc:"OPA cluster, RadiantOne, DCV Session Manager, policy bundle, and delivery groups are all Terraform resources. GitOps from day one.",color:C.opa},
                {title:"The Citrix Gap",desc:"Citrix has no ABAC, no PDP, no continuous eval, requires cloud callout for licensing, and has no AWS-native session protocol. None of these gaps are on their roadmap.",color:C.danger},
              ].map((f,i)=>(
                <div key={i} style={{background:alpha(f.color,0.05),border:`1px solid ${alpha(f.color,0.18)}`,borderRadius:"5px",padding:"13px"}}>
                  <div style={{fontSize:"12px",fontWeight:"700",color:alpha(f.color,0.95),marginBottom:"5px"}}>{f.title}</div>
                  <div style={{fontSize:"10.8px",color:C.textDim,lineHeight:"1.6"}}>{f.desc}</div>
                </div>
              ))}
            </div>
            <InfoBox color={C.abac}>
              <strong style={{color:C.text}}>The competitive moat in one sentence:</strong> Nexus is the only app delivery platform that is ABAC-native, uses Amazon DCV as a zero-cost AWS-owned session layer, runs fully inside the customer VPC with no vendor cloud callout, evaluates access continuously not just at login, and expresses every policy as reviewable, testable, auditable code.
            </InfoBox>
          </div>
        )}

      </div>
    </div>
  );
}
