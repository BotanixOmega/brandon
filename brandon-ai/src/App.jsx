import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════
//  THEMES — 9 themes × light/dark
// ═══════════════════════════════════════════════════════
const THEMES = {
  obsidian:{ name:"Obsidian", emoji:"🪨", dark:{bg:"#0C0A07",bg2:"#161209",bg3:"#1E1710",card:"#1C1510",accent:"#C9A84C",a2:"#E8C870",txt:"#F5EDD5",txt2:"#A89060",brd:"#2A2010",glow:"rgba(201,168,76,.15)"}, light:{bg:"#FAF6EE",bg2:"#F2E8D6",bg3:"#E8D8C0",card:"#FFFDF8",accent:"#8A6010",a2:"#6A4808",txt:"#1A1208",txt2:"#6A4818",brd:"#D8C090",glow:"rgba(138,96,16,.12)"} },
  arctic:  { name:"Arctic",   emoji:"🧊", dark:{bg:"#030B14",bg2:"#071525",bg3:"#0C1E35",card:"#0F2040",accent:"#38BDF8",a2:"#7DD3FC",txt:"#E0F4FF",txt2:"#60A0C8",brd:"#163050",glow:"rgba(56,189,248,.18)"}, light:{bg:"#EFF8FF",bg2:"#DBF0FF",bg3:"#C0E4F8",card:"#FFFFFF",accent:"#0369A1",a2:"#0284C7",txt:"#0A1828",txt2:"#346090",brd:"#90CCEE",glow:"rgba(3,105,161,.1)"} },
  ember:   { name:"Ember",    emoji:"🔥", dark:{bg:"#0A0300",bg2:"#180800",bg3:"#241000",card:"#201005",accent:"#F97316",a2:"#FB923C",txt:"#FFF3E8",txt2:"#C06020",brd:"#3A1500",glow:"rgba(249,115,22,.18)"}, light:{bg:"#FFF8F0",bg2:"#FFEDD8",bg3:"#FFE0C0",card:"#FFFAF5",accent:"#C2410C",a2:"#EA580C",txt:"#1A0800",txt2:"#7C2800",brd:"#F4A860",glow:"rgba(194,65,12,.1)"} },
  sage:    { name:"Sage",     emoji:"🌿", dark:{bg:"#040A04",bg2:"#0A140A",bg3:"#101E10",card:"#142014",accent:"#4ADE80",a2:"#86EFAC",txt:"#E8F8E8",txt2:"#58A858",brd:"#1A3020",glow:"rgba(74,222,128,.15)"}, light:{bg:"#F0F7F0",bg2:"#E0EFE0",bg3:"#D0E8D0",card:"#FAFFF8",accent:"#166534",a2:"#15803D",txt:"#061006",txt2:"#2A5830",brd:"#88CC98",glow:"rgba(22,101,52,.1)"} },
  cobalt:  { name:"Cobalt",   emoji:"💎", dark:{bg:"#030410",bg2:"#080A20",bg3:"#0E1030",card:"#101438",accent:"#818CF8",a2:"#A5B4FC",txt:"#E8EAFF",txt2:"#5860C0",brd:"#1C2050",glow:"rgba(129,140,248,.18)"}, light:{bg:"#F0F0FF",bg2:"#E0E2FF",bg3:"#D0D4FF",card:"#FAFAFF",accent:"#3730A3",a2:"#4338CA",txt:"#08061A",txt2:"#3030A0",brd:"#9898E8",glow:"rgba(55,48,163,.1)"} },
  crimson: { name:"Crimson",  emoji:"♦",  dark:{bg:"#0A0102",bg2:"#180204",bg3:"#240406",card:"#200408",accent:"#F43F5E",a2:"#FDA4AF",txt:"#FFF0F2",txt2:"#B02040",brd:"#340A10",glow:"rgba(244,63,94,.18)"}, light:{bg:"#FFF5F7",bg2:"#FFE4E8",bg3:"#FFD0D8",card:"#FFFAFA",accent:"#9F1239",a2:"#BE123C",txt:"#1A0408",txt2:"#7A1028",brd:"#F090A0",glow:"rgba(159,18,57,.1)"} },
  quartz:  { name:"Quartz",   emoji:"💗", dark:{bg:"#0A0206",bg2:"#180410",bg3:"#240618",card:"#20081C",accent:"#E879F9",a2:"#F0ABFC",txt:"#FFF0FF",txt2:"#A840C0",brd:"#380A30",glow:"rgba(232,121,249,.18)"}, light:{bg:"#FEF0FF",bg2:"#FCE0FF",bg3:"#F8C8FF",card:"#FFFAFF",accent:"#86198F",a2:"#A21CAF",txt:"#180520",txt2:"#701880",brd:"#E098F0",glow:"rgba(134,25,143,.1)"} },
  slate:   { name:"Slate",    emoji:"🩵", dark:{bg:"#040708",bg2:"#090E12",bg3:"#0F161C",card:"#121A22",accent:"#06B6D4",a2:"#67E8F9",txt:"#E0F8FF",txt2:"#2888A8",brd:"#183040",glow:"rgba(6,182,212,.18)"}, light:{bg:"#F0F8FF",bg2:"#E0F2FF",bg3:"#C8E8F8",card:"#FAFEFF",accent:"#0E7490",a2:"#0891B2",txt:"#041018",txt2:"#185870",brd:"#68C0D8",glow:"rgba(14,116,144,.1)"} },
  midnight:{ name:"Midnight", emoji:"🌙", dark:{bg:"#04020A",bg2:"#0A0518",bg3:"#100828",card:"#140A30",accent:"#C084FC",a2:"#E9D5FF",txt:"#F5EEFF",txt2:"#8040C0",brd:"#200850",glow:"rgba(192,132,252,.18)"}, light:{bg:"#F8F0FF",bg2:"#EFE0FF",bg3:"#E0C8FF",card:"#FDFAFF",accent:"#6B21A8",a2:"#7C3AED",txt:"#100820",txt2:"#501890",brd:"#C898E8",glow:"rgba(107,33,168,.1)"} },
};

const CATEGORIES = [
  { id:"identity",   label:"Identity",          icon:"◈", desc:"Core values & company story",   cols:2, rows:1 },
  { id:"voice",      label:"Voice & Tone",       icon:"◉", desc:"Slogans, taglines & copy tone", cols:1, rows:1 },
  { id:"values",     label:"Value System",       icon:"◆", desc:"Principles & beliefs",          cols:1, rows:1 },
  { id:"logo",       label:"Logos",              icon:"❖", desc:"Logo variations & usage",       cols:1, rows:1 },
  { id:"colours",    label:"Colour Schemes",     icon:"⬟", desc:"Palettes & hex codes",          cols:2, rows:1 },
  { id:"typography", label:"Typography",         icon:"Aa", desc:"Fonts, sizes & hierarchy",     cols:1, rows:1 },
  { id:"social",     label:"Social Media",       icon:"⊞", desc:"Handles, bios & platforms",    cols:1, rows:1 },
  { id:"invoices",   label:"Invoice & Contracts",icon:"⊡", desc:"Billing details & templates",  cols:3, rows:1 },
];

const PALETTE_ROLES = [
  { id:"key",       label:"Key Colour" },
  { id:"secondary", label:"Secondary" },
  { id:"tertiary",  label:"Tertiary" },
  { id:"accent01",  label:"Accent 01" },
  { id:"accent02",  label:"Accent 02" },
];

const PALETTE_PRESETS = ["Main Palette","Secondary Palette","Monochrome Palette","Alt Palette 01","Alt Palette 02","Seasonal Palette","Custom Palette"];

const emptyPalette = (name) => ({
  id: uid(), name,
  colors: PALETTE_ROLES.reduce((a,r)=>({...a,[r.id]:{hex:"",name:""}}),{})
});

const EMPTY_DATA = {
  identity:   { companyName:"", industry:"", website:"", coreValues:[], vision:"", mission:"", description:"" },
  voice:      { primarySlogan:"", taglines:[], ctas:[], toneWords:[], doList:[], dontList:[] },
  values:     { principles:[], beliefs:"", purpose:"" },
  logo:       { significance:"", primaryLogoUrl:"", variations:[], clearSpace:"", doList:[], dontList:[] },
  colours:    { palettes:[ emptyPalette("Main Palette") ], notes:"" },
  typography: { primaryFont:"", secondaryFont:"", accentFont:"", h1:"", h2:"", h3:"", body:"", caption:"", label:"", examples:"" },
  social:     { platforms:[] },
  invoices:   { registeredName:"", regNumber:"", vatNumber:"", bankName:"", accountNumber:"", branchCode:"", paymentTerms:"", contactEmail:"", address:"", notes:"" },
};

const QUESTIONNAIRE = [
  { cat:"identity", q:"What is your company name?",                         field:"companyName", type:"text" },
  { cat:"identity", q:"What industry are you in?",                          field:"industry",    type:"text" },
  { cat:"identity", q:"What is your company website?",                      field:"website",     type:"text" },
  { cat:"identity", q:"List your core values (comma separated)",             field:"coreValues",  type:"array" },
  { cat:"identity", q:"Describe your company vision (where you want to be)",field:"vision",      type:"textarea" },
  { cat:"identity", q:"What is your mission statement?",                    field:"mission",     type:"textarea" },
  { cat:"voice",    q:"What is your primary brand slogan?",                 field:"primarySlogan",type:"text" },
  { cat:"voice",    q:"List alternative taglines (comma separated)",        field:"taglines",    type:"array" },
  { cat:"voice",    q:"List call-to-action phrases (comma separated)",      field:"ctas",        type:"array" },
  { cat:"voice",    q:"Describe your brand tone in 3-5 words",              field:"toneWords",   type:"array" },
  { cat:"typography",q:"What is your primary brand font?",                  field:"primaryFont", type:"text" },
  { cat:"typography",q:"What is your secondary/body font?",                 field:"secondaryFont",type:"text" },
  { cat:"social",   q:"List your social platforms: platform|handle|url (one per line)", field:"platforms", type:"platforms" },
  { cat:"invoices", q:"Legal/registered company name",                      field:"registeredName",type:"text" },
  { cat:"invoices", q:"Company registration number",                        field:"regNumber",   type:"text" },
  { cat:"invoices", q:"VAT / Tax number",                                   field:"vatNumber",   type:"text" },
  { cat:"invoices", q:"Payment terms (e.g. Net 30)",                        field:"paymentTerms",type:"text" },
  { cat:"invoices", q:"Billing email address",                              field:"contactEmail",type:"text" },
];

// ═══════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════
function uid() { return Math.random().toString(36).slice(2,10); }
const now = () => new Date().toISOString();
const fmt = d => new Date(d).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
function copyToClipboard(t) { navigator.clipboard?.writeText(t).catch(()=>{ const e=document.createElement("textarea"); e.value=t; document.body.appendChild(e); e.select(); document.execCommand("copy"); document.body.removeChild(e); }); }

function getMissing(data) {
  const m = [];
  if (!data.identity.companyName) m.push({cat:"Identity",field:"Company Name"});
  if (!data.identity.vision)      m.push({cat:"Identity",field:"Vision Statement"});
  if (!data.identity.mission)     m.push({cat:"Identity",field:"Mission Statement"});
  if (!data.identity.coreValues?.length) m.push({cat:"Identity",field:"Core Values"});
  if (!data.voice.primarySlogan)  m.push({cat:"Voice & Tone",field:"Primary Slogan"});
  if (!data.voice.taglines?.length) m.push({cat:"Voice & Tone",field:"Taglines"});
  if (!data.colours.palettes?.[0]?.colors?.key?.hex) m.push({cat:"Colour Schemes",field:"Primary Colour"});
  if (!data.typography.primaryFont) m.push({cat:"Typography",field:"Primary Font"});
  if (!data.logo.significance)    m.push({cat:"Logos",field:"Logo Significance"});
  if (!data.social.platforms?.length) m.push({cat:"Social Media",field:"Social Platforms"});
  if (!data.invoices.registeredName) m.push({cat:"Invoices",field:"Registered Name"});
  return m;
}

function exportMarkdown(book) {
  const d = book.data;
  let md = `# ${book.name} — Brand Book\n\n*${fmt(book.createdAt)}*\n\n---\n\n`;
  md += `## Identity\n- **Company:** ${d.identity.companyName||"—"}\n- **Industry:** ${d.identity.industry||"—"}\n- **Website:** ${d.identity.website||"—"}\n- **Core Values:** ${(d.identity.coreValues||[]).join(", ")||"—"}\n\n### Vision\n${d.identity.vision||"—"}\n\n### Mission\n${d.identity.mission||"—"}\n\n`;
  md += `## Voice & Tone\n- **Slogan:** ${d.voice.primarySlogan||"—"}\n- **Tone:** ${(d.voice.toneWords||[]).join(", ")||"—"}\n\n### Taglines\n${(d.voice.taglines||[]).map(t=>`- ${t}`).join("\n")||"—"}\n\n### CTAs\n${(d.voice.ctas||[]).map(c=>`- ${c}`).join("\n")||"—"}\n\n`;
  (d.colours.palettes||[]).forEach(p => {
    md += `## ${p.name}\n`;
    PALETTE_ROLES.forEach(r => { const c=p.colors[r.id]; if(c?.hex) md+=`- **${r.label}:** ${c.name||""} \`${c.hex}\`\n`; });
    md += "\n";
  });
  md += `## Typography\n- **Primary:** ${d.typography.primaryFont||"—"}\n- **Secondary:** ${d.typography.secondaryFont||"—"}\n\n`;
  md += `## Social Media\n${(d.social.platforms||[]).map(p=>`- **${p.platform}:** @${p.handle} ${p.url||""}`).join("\n")||"—"}\n\n`;
  md += `## Invoice & Contracts\n- **Name:** ${d.invoices.registeredName||"—"}\n- **Reg No:** ${d.invoices.regNumber||"—"}\n- **VAT:** ${d.invoices.vatNumber||"—"}\n- **Terms:** ${d.invoices.paymentTerms||"—"}\n- **Email:** ${d.invoices.contactEmail||"—"}\n`;
  return md;
}

function downloadBrandKitPDF(book) {
  const d = book.data;
  const palette = d.colours.palettes?.[0];
  const colours = palette ? PALETTE_ROLES.map(r=>palette.colors[r.id]).filter(c=>c?.hex) : [];
  const allSocial = (d.social.platforms||[]).slice(0,6);

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${book.name}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#fff;color:#0f0f0f;padding:48px;max-width:960px;margin:auto}
.header{display:flex;align-items:flex-end;justify-content:space-between;border-bottom:3px solid #0f0f0f;padding-bottom:20px;margin-bottom:36px}
.brand{font-size:52px;font-weight:900;letter-spacing:-.04em;line-height:1}
.meta{font-size:12px;color:#666;text-align:right;line-height:1.6}
.section{margin-bottom:32px}
.sec-label{font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#888;margin-bottom:12px;padding-bottom:6px;border-bottom:1px solid #eee}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.card{background:#f6f6f4;border-radius:10px;padding:16px}
.card-lbl{font-size:11px;color:#888;margin-bottom:4px;font-weight:600}
.card-val{font-size:14px;font-weight:700;color:#0f0f0f;line-height:1.4}
.tag{display:inline-block;padding:3px 10px;background:#eee;border-radius:20px;font-size:11px;font-weight:700;margin:2px}
.slogan{font-size:30px;font-weight:900;font-style:italic;line-height:1.2;letter-spacing:-.02em;margin-bottom:12px}
.swatches{display:flex;gap:10px;flex-wrap:wrap}
.swatch{text-align:center}
.sw-box{width:56px;height:56px;border-radius:10px;margin-bottom:4px}
.sw-txt{font-size:9px;font-family:monospace;color:#888}
.font-big{font-size:38px;font-weight:900;line-height:1;margin-bottom:2px}
.social-item{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#f6f6f4;border-radius:8px;margin-bottom:6px}
.plat-icon{width:32px;height:32px;background:#0f0f0f;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#fff;flex-shrink:0}
@media print{body{padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body>
<div class="header">
  <div class="brand">${d.identity.companyName||book.name}</div>
  <div class="meta">
    Brand Book<br>
    ${d.identity.industry||""}<br>
    ${fmt(now())}
  </div>
</div>

${(d.identity.vision||d.identity.mission||d.identity.coreValues?.length)?`
<div class="section">
  <div class="sec-label">Identity</div>
  <div class="grid2">
    ${d.identity.vision?`<div class="card"><div class="card-lbl">Vision</div><div style="font-size:13px;line-height:1.6;color:#333">${d.identity.vision}</div></div>`:""}
    ${d.identity.mission?`<div class="card"><div class="card-lbl">Mission</div><div style="font-size:13px;line-height:1.6;color:#333">${d.identity.mission}</div></div>`:""}
  </div>
  ${d.identity.coreValues?.length?`<div style="margin-top:10px">${d.identity.coreValues.map(v=>`<span class="tag">${v}</span>`).join("")}</div>`:""}
</div>`:""}

${d.voice.primarySlogan?`
<div class="section">
  <div class="sec-label">Voice & Tone</div>
  <div class="slogan">"${d.voice.primarySlogan}"</div>
  ${d.voice.toneWords?.length?`<div>${d.voice.toneWords.map(w=>`<span class="tag">${w}</span>`).join("")}</div>`:""}
  ${d.voice.taglines?.length?`<div style="margin-top:10px;font-size:12px;color:#555">${d.voice.taglines.map(t=>`"${t}"`).join("  ·  ")}</div>`:""}
</div>`:""}

${colours.length?`
<div class="section">
  <div class="sec-label">${palette?.name||"Colour Schemes"}</div>
  <div class="swatches">
    ${colours.map(c=>`<div class="swatch"><div class="sw-box" style="background:${c.hex}"></div><div class="sw-txt">${c.hex}</div><div style="font-size:9px;color:#999">${c.name||""}</div></div>`).join("")}
  </div>
</div>`:""}

${d.typography.primaryFont?`
<div class="section">
  <div class="sec-label">Typography</div>
  <div class="card">
    <div class="font-big">${d.typography.primaryFont}</div>
    ${d.typography.secondaryFont?`<div style="font-size:14px;color:#888">${d.typography.secondaryFont}</div>`:""}
    <div style="margin-top:10px;font-size:12px;color:#999">
      ${[["H1",d.typography.h1],["Body",d.typography.body],["Caption",d.typography.caption]].filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join("  ·  ")}
    </div>
  </div>
</div>`:""}

${allSocial.length?`
<div class="section">
  <div class="sec-label">Social Media</div>
  <div class="grid3">
    ${allSocial.map(p=>`<div class="social-item"><div class="plat-icon">${(p.platform||"?").slice(0,2).toUpperCase()}</div><div><div style="font-size:12px;font-weight:700">${p.platform}</div><div style="font-size:11px;color:#888">@${p.handle}</div></div></div>`).join("")}
  </div>
</div>`:""}

${d.invoices.registeredName?`
<div class="section">
  <div class="sec-label">Invoice & Contracts</div>
  <div class="grid3">
    ${[["Registered Name",d.invoices.registeredName],["Reg No.",d.invoices.regNumber],["VAT",d.invoices.vatNumber],["Payment Terms",d.invoices.paymentTerms],["Email",d.invoices.contactEmail]].filter(([,v])=>v).map(([k,v])=>`<div class="card"><div class="card-lbl">${k}</div><div class="card-val">${v}</div></div>`).join("")}
  </div>
</div>`:""}

<script>window.onload=()=>setTimeout(()=>window.print(),400)</script>
</body></html>`;

  const w = window.open("","_blank");
  if(w) { w.document.write(html); w.document.close(); }
}

// ═══════════════════════════════════════════════════════
//  GLOBAL STYLES
// ═══════════════════════════════════════════════════════
function GlobalStyles({ t }) {
  return <style>{`
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:${t.bg};color:${t.txt};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif}
    :root{--bg:${t.bg};--bg2:${t.bg2};--bg3:${t.bg3};--card:${t.card};--accent:${t.accent};--a2:${t.a2};--txt:${t.txt};--txt2:${t.txt2};--brd:${t.brd};--glow:${t.glow}}
    ::selection{background:var(--accent);color:var(--bg)}
    ::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-track{background:var(--bg2)}::-webkit-scrollbar-thumb{background:var(--brd);border-radius:3px}
    input,textarea,select{background:var(--bg2);color:var(--txt);border:1px solid var(--brd);border-radius:8px;padding:8px 12px;font-size:14px;font-family:inherit;outline:none;width:100%;transition:border-color .2s}
    input:focus,textarea:focus,select:focus{border-color:var(--accent)}
    textarea{resize:vertical;min-height:80px}
    button{font-family:inherit;cursor:pointer}
    .fade-in{animation:fadeIn .25s ease}
    @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
    .slide-in{animation:slideIn .22s ease}
    @keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
    .spin{animation:spin 1s linear infinite}
    @keyframes spin{to{transform:rotate(360deg)}}
    .bento-card{transition:box-shadow .22s,transform .22s}
    .bento-card:hover{box-shadow:0 0 28px var(--glow),0 6px 28px rgba(0,0,0,.28)!important}
    .tag-pill{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600;letter-spacing:.04em;background:var(--bg3);color:var(--accent);border:1px solid var(--brd);margin:2px}
    .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.72);backdrop-filter:blur(4px);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px}
    .modal-box{background:var(--bg2);border:1px solid var(--brd);border-radius:16px;max-width:820px;width:100%;max-height:88vh;overflow:hidden;display:flex;flex-direction:column}
    .section-title{font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--txt2);margin-bottom:10px}
    .tab-btn{padding:7px 14px;border-radius:8px;font-size:12px;font-weight:600;border:none;background:transparent;color:var(--txt2);cursor:pointer;transition:all .18s;letter-spacing:.02em}
    .tab-btn.active{background:var(--accent);color:var(--bg)}
    .tab-btn:not(.active):hover{background:var(--bg3);color:var(--txt)}
    .hover-copy-wrap{position:relative;display:inline-block}
    .hover-copy-wrap .copy-overlay{display:none;position:absolute;top:2px;right:2px;background:var(--bg2);border:1px solid var(--brd);border-radius:5px;padding:2px 7px;font-size:10px;color:var(--txt2);cursor:pointer;white-space:nowrap;z-index:20;font-family:inherit;font-weight:600}
    .hover-copy-wrap:hover .copy-overlay{display:block}
    .hover-copy-block{position:relative}
    .hover-copy-block .copy-overlay{display:none;position:absolute;top:4px;right:4px;background:var(--bg2);border:1px solid var(--brd);border-radius:5px;padding:2px 8px;font-size:10px;color:var(--txt2);cursor:pointer;white-space:nowrap;z-index:20;font-family:inherit;font-weight:600}
    .hover-copy-block:hover .copy-overlay{display:block}
    .book-tab{padding:9px 16px;border-radius:0;border:none;background:transparent;color:var(--txt2);cursor:pointer;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:.03em;border-bottom:2px solid transparent;transition:all .18s;white-space:nowrap}
    .book-tab.active{color:var(--accent);border-bottom-color:var(--accent)}
    .book-tab:not(.active):hover{color:var(--txt);background:var(--bg3)}
  `}</style>;
}

// ═══════════════════════════════════════════════════════
//  UI PRIMITIVES
// ═══════════════════════════════════════════════════════
const Btn = ({ onClick, children, variant="default", small, full, disabled, style:sx }) => {
  const base = { display:"inline-flex",alignItems:"center",gap:"6px",border:"none",borderRadius:"8px",cursor:disabled?"not-allowed":"pointer",fontFamily:"inherit",fontWeight:600,transition:"all .18s",opacity:disabled?.5:1,width:full?"100%":undefined,justifyContent:full?"center":undefined,...sx };
  const v = { default:{background:"var(--bg3)",color:"var(--txt)",padding:small?"5px 12px":"8px 16px",fontSize:small?"12px":"13px"}, accent:{background:"var(--accent)",color:"var(--bg)",padding:small?"5px 12px":"8px 16px",fontSize:small?"12px":"13px"}, ghost:{background:"transparent",color:"var(--txt2)",padding:small?"4px 10px":"7px 14px",fontSize:small?"12px":"13px",border:"1px solid var(--brd)"}, danger:{background:"rgba(239,68,68,.12)",color:"#ef4444",padding:small?"5px 12px":"7px 14px",fontSize:small?"12px":"13px",border:"1px solid rgba(239,68,68,.25)"} };
  return <button onClick={disabled?undefined:onClick} style={{...base,...v[variant]}}>{children}</button>;
};

const EyeIcon = () => (
  <svg width="13" height="9" viewBox="0 0 13 9" fill="none" style={{display:"block"}}>
    <path d="M6.5 0.5C3.5 0.5 1 2.5 0 4.5c1 2 3.5 4 6.5 4s5.5-2 6.5-4c-1-2-3.5-4-6.5-4z" stroke="currentColor" strokeWidth="1.1" fill="none"/>
    <circle cx="6.5" cy="4.5" r="1.8" stroke="currentColor" strokeWidth="1.1" fill="none"/>
  </svg>
);

function HoverCopyWrap({ value, children }) {
  const [cp, setCp] = useState(false);
  return (
    <div className="hover-copy-wrap">
      {children}
      <button className="copy-overlay" onClick={e=>{e.stopPropagation();copyToClipboard(value);setCp(true);setTimeout(()=>setCp(false),1400);}}>{cp?"✓ Copied":"⎘ Copy"}</button>
    </div>
  );
}

function HoverCopyBlock({ value, children }) {
  const [cp, setCp] = useState(false);
  return (
    <div className="hover-copy-block">
      {children}
      <button className="copy-overlay" onClick={e=>{e.stopPropagation();copyToClipboard(value);setCp(true);setTimeout(()=>setCp(false),1400);}}>{cp?"✓ Copied":"⎘ Copy"}</button>
    </div>
  );
}

const EmptyState = ({ icon, text, action, onAction }) => (
  <div style={{textAlign:"center",padding:"32px 20px",color:"var(--txt2)"}}>
    <div style={{fontSize:"28px",marginBottom:"8px",opacity:.35}}>{icon}</div>
    <div style={{fontSize:"13px",marginBottom:action?14:0}}>{text}</div>
    {action && <Btn onClick={onAction} variant="accent" small>{action}</Btn>}
  </div>
);

// ═══════════════════════════════════════════════════════
//  MODULE VIEWS (shared for modal drill-down and inline tabs)
// ═══════════════════════════════════════════════════════
function IdentityView({ data }) {
  const d = data.identity;
  return (
    <div style={{padding:"24px",overflowY:"auto",flex:1}} className="fade-in">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px",marginBottom:"22px"}}>
        {[["Company",d.companyName],["Industry",d.industry],["Website",d.website]].filter(([,v])=>v).map(([k,v])=>(
          <HoverCopyBlock key={k} value={v}>
            <div style={{background:"var(--bg3)",borderRadius:"10px",padding:"12px 14px",border:"1px solid var(--brd)"}}>
              <div className="section-title" style={{marginBottom:"3px"}}>{k}</div>
              <div style={{fontSize:"14px",color:"var(--txt)"}}>{v}</div>
            </div>
          </HoverCopyBlock>
        ))}
      </div>
      {d.coreValues?.length>0 && <div style={{marginBottom:"18px"}}>
        <div className="section-title">Core Values</div>
        <div>{d.coreValues.map(v=><HoverCopyWrap key={v} value={v}><span className="tag-pill">{v}</span></HoverCopyWrap>)}</div>
      </div>}
      {d.vision && <HoverCopyBlock value={d.vision}><div style={{marginBottom:"18px"}}>
        <div className="section-title">Vision</div>
        <div style={{fontSize:"15px",lineHeight:1.7,fontStyle:"italic",color:"var(--txt)",padding:"14px 16px",background:"var(--bg3)",borderRadius:"10px",borderLeft:"3px solid var(--accent)"}}>{d.vision}</div>
      </div></HoverCopyBlock>}
      {d.mission && <HoverCopyBlock value={d.mission}><div style={{marginBottom:"18px"}}>
        <div className="section-title">Mission</div>
        <div style={{fontSize:"14px",lineHeight:1.7,color:"var(--txt)",padding:"14px 16px",background:"var(--bg3)",borderRadius:"10px",borderLeft:"3px solid var(--a2)"}}>{d.mission}</div>
      </div></HoverCopyBlock>}
      {d.description && <div>
        <div className="section-title">Description</div>
        <div style={{fontSize:"14px",lineHeight:1.7,color:"var(--txt2)"}}>{d.description}</div>
      </div>}
    </div>
  );
}

function VoiceView({ data }) {
  const d = data.voice;
  return (
    <div style={{padding:"24px",overflowY:"auto",flex:1}} className="fade-in">
      {d.primarySlogan && <HoverCopyBlock value={d.primarySlogan}><div style={{marginBottom:"22px",textAlign:"center",padding:"20px",background:"var(--bg3)",borderRadius:"12px",border:"1px solid var(--brd)"}}>
        <div className="section-title" style={{marginBottom:"8px"}}>Primary Slogan</div>
        <div style={{fontSize:"22px",fontWeight:700,color:"var(--accent)",fontStyle:"italic",letterSpacing:"-.01em"}}>"{d.primarySlogan}"</div>
      </div></HoverCopyBlock>}
      {d.toneWords?.length>0 && <div style={{marginBottom:"18px"}}>
        <div className="section-title">Brand Tone</div>
        <div>{d.toneWords.map(w=><HoverCopyWrap key={w} value={w}><span className="tag-pill">{w}</span></HoverCopyWrap>)}</div>
      </div>}
      {d.taglines?.length>0 && <div style={{marginBottom:"18px"}}>
        <div className="section-title">Taglines</div>
        {d.taglines.map((t,i)=><HoverCopyBlock key={i} value={t}><div style={{padding:"9px 14px",background:"var(--bg3)",borderRadius:"8px",marginBottom:"6px",border:"1px solid var(--brd)",fontSize:"14px",color:"var(--txt)"}}>"{t}"</div></HoverCopyBlock>)}
      </div>}
      {d.ctas?.length>0 && <div style={{marginBottom:"18px"}}>
        <div className="section-title">Call-to-Actions</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:"8px"}}>
          {d.ctas.map((c,i)=><HoverCopyWrap key={i} value={c}><div style={{padding:"8px 16px",background:"var(--accent)",color:"var(--bg)",borderRadius:"8px",fontSize:"13px",fontWeight:700}}>{c}</div></HoverCopyWrap>)}
        </div>
      </div>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
        {d.doList?.length>0 && <div><div className="section-title" style={{color:"#4ade80"}}>✓ Do</div>{d.doList.map((v,i)=><div key={i} style={{padding:"8px 12px",background:"rgba(74,222,128,.08)",borderRadius:"8px",marginBottom:"6px",fontSize:"13px",borderLeft:"2px solid #4ade80"}}>{v}</div>)}</div>}
        {d.dontList?.length>0 && <div><div className="section-title" style={{color:"#f87171"}}>✕ Don't</div>{d.dontList.map((v,i)=><div key={i} style={{padding:"8px 12px",background:"rgba(248,113,113,.08)",borderRadius:"8px",marginBottom:"6px",fontSize:"13px",borderLeft:"2px solid #f87171"}}>{v}</div>)}</div>}
      </div>
    </div>
  );
}

function ValuesView({ data }) {
  const d = data.values;
  return (
    <div style={{padding:"24px",overflowY:"auto",flex:1}} className="fade-in">
      {d.purpose && <HoverCopyBlock value={d.purpose}><div style={{marginBottom:"18px",padding:"14px 16px",background:"var(--bg3)",borderRadius:"12px",border:"1px solid var(--brd)"}}>
        <div className="section-title">Purpose</div>
        <div style={{fontSize:"15px",lineHeight:1.7,color:"var(--txt)"}}>{d.purpose}</div>
      </div></HoverCopyBlock>}
      {d.principles?.length>0 && <div style={{marginBottom:"18px"}}>
        <div className="section-title">Core Principles</div>
        {d.principles.map((p,i)=>(
          <HoverCopyBlock key={i} value={`${p.title}: ${p.description}`}><div style={{padding:"12px 14px",background:"var(--bg3)",borderRadius:"10px",marginBottom:"8px",border:"1px solid var(--brd)",borderLeft:"3px solid var(--accent)"}}>
            <div style={{fontWeight:700,color:"var(--accent)",fontSize:"12px",marginBottom:"3px"}}>{p.title}</div>
            <div style={{fontSize:"13px",lineHeight:1.6,color:"var(--txt2)"}}>{p.description}</div>
          </div></HoverCopyBlock>
        ))}
      </div>}
      {d.beliefs && <HoverCopyBlock value={d.beliefs}><div>
        <div className="section-title">Beliefs</div>
        <div style={{fontSize:"14px",lineHeight:1.7,color:"var(--txt2)"}}>{d.beliefs}</div>
      </div></HoverCopyBlock>}
    </div>
  );
}

function LogoView({ data }) {
  const d = data.logo;
  const [tab,setTab] = useState("main");
  return (
    <div style={{display:"flex",flexDirection:"column",flex:1,overflow:"hidden"}} className="fade-in">
      <div style={{padding:"10px 20px",borderBottom:"1px solid var(--brd)",display:"flex",gap:"4px"}}>
        {["main","variations","guidelines"].map(t=><button key={t} className={`tab-btn ${tab===t?"active":""}`} onClick={()=>setTab(t)}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>)}
      </div>
      <div style={{padding:"24px",overflowY:"auto",flex:1}}>
        {tab==="main" && <div>
          <div style={{textAlign:"center",padding:"32px",background:"var(--bg3)",borderRadius:"12px",border:"2px dashed var(--brd)",marginBottom:"20px"}}>
            {d.primaryLogoUrl
              ? <img src={d.primaryLogoUrl} alt="Primary Logo" style={{maxHeight:"140px",maxWidth:"100%",objectFit:"contain"}} />
              : <div style={{fontSize:"44px",opacity:.18}}>❖</div>}
            <div style={{fontSize:"11px",color:"var(--txt2)",marginTop:"8px"}}>Primary Logo</div>
          </div>
          {d.significance && <HoverCopyBlock value={d.significance}><div>
            <div className="section-title">Logo Significance</div>
            <div style={{fontSize:"14px",lineHeight:1.7,color:"var(--txt2)"}}>{d.significance}</div>
          </div></HoverCopyBlock>}
        </div>}
        {tab==="variations" && (d.variations?.length>0
          ? d.variations.map((v,i)=><div key={i} style={{display:"flex",gap:"14px",padding:"14px",background:"var(--bg3)",borderRadius:"10px",marginBottom:"8px",border:"1px solid var(--brd)"}}>
              <div style={{width:"72px",height:"72px",background:"var(--bg)",borderRadius:"8px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"22px",flexShrink:0}}>❖</div>
              <div><div style={{fontWeight:700,color:"var(--txt)",marginBottom:"3px"}}>{v.name}</div><div style={{fontSize:"13px",color:"var(--txt2)"}}>{v.usage}</div></div>
            </div>)
          : <EmptyState icon="❖" text="No logo variations added yet" />)}
        {tab==="guidelines" && <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
          {d.doList?.length>0 && <div><div className="section-title" style={{color:"#4ade80"}}>✓ Do</div>{d.doList.map((v,i)=><div key={i} style={{padding:"8px 12px",background:"rgba(74,222,128,.08)",borderRadius:"8px",marginBottom:"6px",fontSize:"13px",borderLeft:"2px solid #4ade80"}}>{v}</div>)}</div>}
          {d.dontList?.length>0 && <div><div className="section-title" style={{color:"#f87171"}}>✕ Don't</div>{d.dontList.map((v,i)=><div key={i} style={{padding:"8px 12px",background:"rgba(248,113,113,.08)",borderRadius:"8px",marginBottom:"6px",fontSize:"13px",borderLeft:"2px solid #f87171"}}>{v}</div>)}</div>}
        </div>}
      </div>
    </div>
  );
}

function ColoursView({ data }) {
  const palettes = data.colours.palettes || [];
  const [active, setActive] = useState(0);
  const pal = palettes[active];
  return (
    <div style={{display:"flex",flexDirection:"column",flex:1,overflow:"hidden"}} className="fade-in">
      {palettes.length>1 && <div style={{padding:"10px 20px",borderBottom:"1px solid var(--brd)",display:"flex",gap:"4px",overflowX:"auto",flexShrink:0}}>
        {palettes.map((p,i)=><button key={p.id} className={`tab-btn ${active===i?"active":""}`} onClick={()=>setActive(i)}>{p.name}</button>)}
      </div>}
      <div style={{padding:"24px",overflowY:"auto",flex:1}}>
        {!pal ? <EmptyState icon="⬟" text="No palettes added" /> : <>
          <div style={{marginBottom:"20px"}}>
            <div className="section-title">{pal.name}</div>
            <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
              {PALETTE_ROLES.map(r=>{
                const c = pal.colors[r.id];
                if (!c?.hex) return null;
                return (
                  <HoverCopyWrap key={r.id} value={c.hex}>
                    <div style={{textAlign:"center"}}>
                      <div style={{width:"52px",height:"52px",borderRadius:"10px",background:c.hex,border:"1px solid rgba(255,255,255,.12)",marginBottom:"5px"}} />
                      <div style={{fontSize:"9px",fontFamily:"monospace",color:"var(--txt2)"}}>{c.hex}</div>
                      <div style={{fontSize:"9px",color:"var(--txt2)",opacity:.7}}>{r.label}</div>
                      {c.name && <div style={{fontSize:"9px",color:"var(--accent)"}}>{c.name}</div>}
                    </div>
                  </HoverCopyWrap>
                );
              })}
            </div>
          </div>
          <div style={{background:"var(--bg3)",borderRadius:"10px",border:"1px solid var(--brd)",overflow:"hidden"}}>
            {PALETTE_ROLES.map((r,i)=>{
              const c = pal.colors[r.id];
              if (!c?.hex) return null;
              return (
                <div key={r.id} style={{display:"flex",alignItems:"center",gap:"12px",padding:"10px 14px",borderBottom:i<PALETTE_ROLES.length-1?"1px solid var(--brd)":"none"}}>
                  <div style={{width:"22px",height:"22px",borderRadius:"5px",background:c.hex,border:"1px solid rgba(255,255,255,.1)",flexShrink:0}} />
                  <div style={{flex:1,fontSize:"13px",color:"var(--txt)"}}>{c.name||r.label}</div>
                  <div style={{fontSize:"12px",fontFamily:"monospace",color:"var(--txt2)"}}>{c.hex}</div>
                  <HoverCopyWrap value={c.hex}><div style={{fontSize:"12px",color:"var(--txt2)",cursor:"pointer"}}>⎘</div></HoverCopyWrap>
                </div>
              );
            })}
          </div>
          {data.colours.notes && <div style={{marginTop:"16px"}}>
            <div className="section-title">Notes</div>
            <div style={{fontSize:"13px",lineHeight:1.7,color:"var(--txt2)"}}>{data.colours.notes}</div>
          </div>}
        </>}
      </div>
    </div>
  );
}

function TypographyView({ data }) {
  const d = data.typography;
  return (
    <div style={{padding:"24px",overflowY:"auto",flex:1}} className="fade-in">
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"12px",marginBottom:"22px"}}>
        {[["Primary Font",d.primaryFont],["Secondary Font",d.secondaryFont],["Accent Font",d.accentFont]].map(([k,v])=>(
          <HoverCopyBlock key={k} value={v||""}><div style={{background:"var(--bg3)",borderRadius:"10px",padding:"12px 14px",border:"1px solid var(--brd)",textAlign:"center"}}>
            <div className="section-title" style={{marginBottom:"5px"}}>{k}</div>
            <div style={{fontSize:"15px",fontWeight:700,color:"var(--accent)"}}>{v||<span style={{opacity:.3,fontSize:"12px"}}>Not set</span>}</div>
          </div></HoverCopyBlock>
        ))}
      </div>
      {d.primaryFont && <div style={{marginBottom:"22px",padding:"18px",background:"var(--bg3)",borderRadius:"12px",border:"1px solid var(--brd)"}}>
        <div className="section-title">Type Specimen</div>
        <div style={{fontFamily:`'${d.primaryFont}',serif`}}>
          <div style={{fontSize:"30px",fontWeight:700,color:"var(--txt)",lineHeight:1.2,marginBottom:"6px"}}>The quick brown fox</div>
          <div style={{fontSize:"17px",color:"var(--txt2)",marginBottom:"6px"}}>jumps over the lazy dog</div>
          <div style={{fontSize:"13px",color:"var(--txt2)",lineHeight:1.5}}>ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz · 0123456789</div>
        </div>
      </div>}
      <div>
        <div className="section-title">Type Scale</div>
        <div style={{background:"var(--bg3)",borderRadius:"10px",border:"1px solid var(--brd)",overflow:"hidden"}}>
          {[["H1",d.h1],["H2",d.h2],["H3",d.h3],["Body",d.body],["Caption",d.caption],["Label",d.label]].filter(([,v])=>v).map(([k,v],i,arr)=>(
            <HoverCopyBlock key={k} value={v}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 14px",borderBottom:i<arr.length-1?"1px solid var(--brd)":"none"}}>
              <span style={{fontSize:"11px",fontWeight:700,color:"var(--txt2)",minWidth:"60px"}}>{k}</span>
              <span style={{fontSize:"14px",color:"var(--txt)"}}>{v}</span>
            </div></HoverCopyBlock>
          ))}
        </div>
      </div>
    </div>
  );
}

function SocialView({ data }) {
  const platforms = data.social.platforms||[];
  const icons = { twitter:"𝕏",instagram:"◉",facebook:"f",linkedin:"in",tiktok:"⊞",youtube:"▶",pinterest:"𝐏",threads:"@",other:"◈" };
  return (
    <div style={{padding:"24px",overflowY:"auto",flex:1}} className="fade-in">
      {platforms.length>0 ? platforms.map((p,i)=>(
        <HoverCopyBlock key={i} value={`${p.platform}: @${p.handle} ${p.url||""}`}>
          <div style={{display:"flex",gap:"14px",padding:"14px",background:"var(--bg3)",borderRadius:"12px",marginBottom:"8px",border:"1px solid var(--brd)"}}>
            <div style={{width:"44px",height:"44px",background:"var(--accent)",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"17px",fontWeight:700,color:"var(--bg)",flexShrink:0}}>{icons[p.platform?.toLowerCase()]||"◈"}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"3px"}}>
                <span style={{fontWeight:700,color:"var(--txt)",fontSize:"13px"}}>{p.platform}</span>
                <HoverCopyWrap value={p.handle}><span style={{fontSize:"12px",color:"var(--accent)",cursor:"pointer"}}>@{p.handle}</span></HoverCopyWrap>
              </div>
              {p.url && <HoverCopyWrap value={p.url}><div style={{fontSize:"11px",color:"var(--txt2)",marginBottom:"3px",cursor:"pointer"}}>{p.url}</div></HoverCopyWrap>}
              {p.description && <div style={{fontSize:"12px",color:"var(--txt2)",lineHeight:1.5}}>{p.description}</div>}
            </div>
          </div>
        </HoverCopyBlock>
      )) : <EmptyState icon="⊞" text="No social platforms added yet" />}
    </div>
  );
}

function InvoicesView({ data }) {
  const d = data.invoices;
  const fields = [["Registered Name",d.registeredName],["Registration No.",d.regNumber],["VAT Number",d.vatNumber],["Bank Name",d.bankName],["Account Number",d.accountNumber],["Branch Code",d.branchCode],["Payment Terms",d.paymentTerms],["Billing Email",d.contactEmail]];
  return (
    <div style={{padding:"24px",overflowY:"auto",flex:1}} className="fade-in">
      <div style={{background:"var(--bg3)",borderRadius:"12px",border:"1px solid var(--brd)",overflow:"hidden",marginBottom:"18px"}}>
        {fields.filter(([,v])=>v).map(([k,v],i,arr)=>(
          <HoverCopyBlock key={k} value={v}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 14px",borderBottom:i<arr.length-1?"1px solid var(--brd)":"none"}}>
            <span style={{fontSize:"11px",fontWeight:700,color:"var(--txt2)",minWidth:"140px"}}>{k}</span>
            <span style={{fontSize:"13px",color:"var(--txt)",flex:1,textAlign:"right",fontFamily:"monospace"}}>{v}</span>
          </div></HoverCopyBlock>
        ))}
      </div>
      {d.address && <HoverCopyBlock value={d.address}><div style={{marginBottom:"14px"}}>
        <div className="section-title">Address</div>
        <div style={{padding:"12px 14px",background:"var(--bg3)",borderRadius:"10px",border:"1px solid var(--brd)",fontSize:"13px",lineHeight:1.6,color:"var(--txt2)",whiteSpace:"pre-line"}}>{d.address}</div>
      </div></HoverCopyBlock>}
      {d.notes && <div><div className="section-title">Notes</div><div style={{fontSize:"13px",lineHeight:1.7,color:"var(--txt2)"}}>{d.notes}</div></div>}
    </div>
  );
}

const MODULE_VIEWS = { identity:IdentityView, voice:VoiceView, values:ValuesView, logo:LogoView, colours:ColoursView, typography:TypographyView, social:SocialView, invoices:InvoicesView };

// ═══════════════════════════════════════════════════════
//  BENTO CARD
// ═══════════════════════════════════════════════════════
function BentoCard({ cat, data, onExpand }) {
  const d = data[cat.id];
  const Preview = () => {
    if (cat.id==="identity") return <div>
      <div style={{fontSize:"18px",fontWeight:800,color:"var(--txt)",letterSpacing:"-.02em",marginBottom:"4px"}}>{d.companyName||<span style={{opacity:.25,fontSize:"13px"}}>Company Name</span>}</div>
      {d.industry && <div style={{fontSize:"11px",color:"var(--txt2)",marginBottom:"8px"}}>{d.industry}</div>}
      <div style={{display:"flex",flexWrap:"wrap",gap:"3px"}}>{(d.coreValues||[]).slice(0,4).map(v=><span key={v} className="tag-pill">{v}</span>)}</div>
    </div>;
    if (cat.id==="voice") return <div style={{textAlign:"center"}}>
      <div style={{fontSize:"12px",fontStyle:"italic",color:"var(--accent)",fontWeight:600,lineHeight:1.4,wordBreak:"break-word"}}>{d.primarySlogan?`"${d.primarySlogan}"`: <span style={{opacity:.25,fontSize:"11px"}}>Primary slogan</span>}</div>
    </div>;
    if (cat.id==="values") return <div>{(d.principles||[]).slice(0,3).map((p,i)=><div key={i} style={{fontSize:"11px",color:"var(--txt2)",marginBottom:"5px",paddingLeft:"8px",borderLeft:"2px solid var(--accent)",lineHeight:1.4}}>{p.title||`Principle ${i+1}`}</div>)}{!(d.principles?.length)&&<span style={{fontSize:"11px",opacity:.25}}>No principles yet</span>}</div>;
    if (cat.id==="logo") return <div style={{textAlign:"center"}}>
      {d.primaryLogoUrl
        ? <img src={d.primaryLogoUrl} alt="Logo" style={{maxHeight:"70px",maxWidth:"100%",objectFit:"contain",marginBottom:"6px"}} />
        : <div style={{width:"60px",height:"60px",background:"var(--bg3)",borderRadius:"10px",border:"1px solid var(--brd)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 6px",fontSize:"22px",opacity:.4}}>❖</div>}
      <div style={{fontSize:"10px",color:"var(--txt2)"}}>Primary Logo</div>
    </div>;
    if (cat.id==="colours") {
      const pal = d.palettes?.[0];
      const cols = pal ? PALETTE_ROLES.map(r=>pal.colors[r.id]).filter(c=>c?.hex) : [];
      return <div>
        <div style={{display:"flex",gap:"6px",flexWrap:"wrap",marginBottom:"6px"}}>{cols.slice(0,5).map((c,i)=><div key={i} style={{width:"28px",height:"28px",borderRadius:"6px",background:c.hex,border:"1px solid rgba(255,255,255,.1)"}} />)}</div>
        {pal && <div style={{fontSize:"10px",color:"var(--txt2)",opacity:.7}}>{pal.name}</div>}
        {!cols.length && <span style={{fontSize:"11px",opacity:.25}}>No colours set</span>}
      </div>;
    }
    if (cat.id==="typography") return <div>
      {d.primaryFont?<><div style={{fontFamily:`'${d.primaryFont}',serif`,fontSize:"20px",fontWeight:700,color:"var(--txt)",lineHeight:1,marginBottom:"4px"}}>{d.primaryFont}</div><div style={{fontSize:"11px",color:"var(--txt2)"}}>{d.secondaryFont||""}</div></>:<span style={{fontSize:"11px",opacity:.25}}>No fonts set</span>}
    </div>;
    if (cat.id==="social") return <div style={{display:"flex",gap:"6px",flexWrap:"wrap"}}>
      {(d.platforms||[]).slice(0,6).map((p,i)=><div key={i} style={{width:"28px",height:"28px",background:"var(--accent)",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"10px",fontWeight:800,color:"var(--bg)"}} title={p.platform}>{(p.platform||"?").slice(0,2).toUpperCase()}</div>)}
      {!d.platforms?.length&&<span style={{fontSize:"11px",opacity:.25}}>No platforms</span>}
    </div>;
    if (cat.id==="invoices") return <div>
      <div style={{fontSize:"14px",fontWeight:700,color:"var(--txt)",marginBottom:"3px"}}>{d.registeredName||<span style={{opacity:.25,fontSize:"11px"}}>Registered Name</span>}</div>
      {d.regNumber && <div style={{fontSize:"10px",color:"var(--txt2)",fontFamily:"monospace"}}>Reg: {d.regNumber}</div>}
      {d.vatNumber && <div style={{fontSize:"10px",color:"var(--txt2)",fontFamily:"monospace"}}>VAT: {d.vatNumber}</div>}
    </div>;
    return null;
  };
  return (
    <div className="bento-card" style={{gridColumn:`span ${cat.cols}`,gridRow:`span ${cat.rows}`,background:"var(--card)",border:"1px solid var(--brd)",borderRadius:"14px",padding:"18px",position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",minHeight:"160px"}}>
      <div style={{position:"absolute",top:0,right:0,width:"70px",height:"70px",background:`radial-gradient(circle at top right, var(--glow), transparent 70%)`,pointerEvents:"none"}} />
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"12px",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:"7px"}}>
          <span style={{fontSize:"14px",color:"var(--accent)"}}>{cat.icon}</span>
          <span style={{fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--txt2)"}}>{cat.label}</span>
        </div>
        <button onClick={e=>{e.stopPropagation();onExpand();}} style={{display:"flex",alignItems:"center",gap:"4px",background:"none",border:"1px solid var(--brd)",borderRadius:"6px",padding:"3px 8px",cursor:"pointer",color:"var(--txt2)",fontSize:"10px",fontWeight:600,letterSpacing:".04em",transition:"all .15s"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--accent)";e.currentTarget.style.color="var(--accent)";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--brd)";e.currentTarget.style.color="var(--txt2)";}}>
          <EyeIcon /> Expand
        </button>
      </div>
      <div style={{flex:1,display:"flex",alignItems:"center"}}><div style={{width:"100%"}}><Preview /></div></div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  MISSING SIDEBAR
// ═══════════════════════════════════════════════════════
function MissingSidebar({ missing, collapsed, onToggle }) {
  if (collapsed) return (
    <div onClick={onToggle} style={{width:"36px",background:"var(--bg2)",border:"1px solid var(--brd)",borderRadius:"10px",padding:"10px 0",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",position:"relative",flexShrink:0}}>
      {missing.length>0 && <div style={{position:"absolute",top:"5px",right:"3px",background:"#ef4444",color:"#fff",borderRadius:"50%",width:"12px",height:"12px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"8px",fontWeight:700}}>!</div>}
      <div style={{fontSize:"10px",color:"var(--txt2)",writingMode:"vertical-rl",transform:"rotate(180deg)",letterSpacing:".05em"}}>Missing</div>
      <div style={{color:"var(--accent)",fontSize:"9px"}}>◁</div>
    </div>
  );
  return (
    <div style={{width:"230px",background:"var(--bg2)",border:"1px solid var(--brd)",borderRadius:"10px",overflow:"hidden",flexShrink:0,display:"flex",flexDirection:"column"}} className="slide-in">
      <div style={{padding:"12px 14px",borderBottom:"1px solid var(--brd)",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:"5px"}}>
          {missing.length>0 && <div style={{background:"#ef4444",color:"#fff",borderRadius:"50%",width:"14px",height:"14px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"8px",fontWeight:700}}>!</div>}
          <span style={{fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--txt2)"}}>Missing</span>
          <span style={{fontSize:"10px",background:"var(--bg3)",borderRadius:"10px",padding:"1px 6px",color:"var(--accent)"}}>{missing.length}</span>
        </div>
        <button onClick={onToggle} style={{background:"none",border:"none",cursor:"pointer",color:"var(--txt2)",fontSize:"11px"}}>▷</button>
      </div>
      <div style={{overflowY:"auto",flex:1,padding:"6px"}}>
        {missing.length===0 ? <div style={{textAlign:"center",padding:"22px 10px",color:"var(--txt2)"}}><div style={{fontSize:"18px",marginBottom:"5px"}}>✓</div><div style={{fontSize:"11px"}}>All fields complete</div></div>
        : missing.map((m,i)=><div key={i} style={{padding:"7px 10px",background:"var(--bg3)",borderRadius:"7px",marginBottom:"5px",borderLeft:"2px solid #ef4444"}}><div style={{fontSize:"9px",color:"#ef4444",fontWeight:700,marginBottom:"1px"}}>{m.cat}</div><div style={{fontSize:"11px",color:"var(--txt2)"}}>{m.field}</div></div>)}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  PALETTE EDITOR
// ═══════════════════════════════════════════════════════
function PaletteEditor({ palettes=[], onChange }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const pal = palettes[activeIdx];

  const addPalette = (name) => {
    const np = [...palettes, emptyPalette(name)];
    onChange(np);
    setActiveIdx(np.length-1);
  };

  const removePalette = (i) => {
    const np = palettes.filter((_,j)=>j!==i);
    onChange(np);
    setActiveIdx(Math.max(0,i-1));
  };

  const updateColor = (roleId, field, val) => {
    const np = palettes.map((p,i)=> i!==activeIdx ? p : {...p, colors:{...p.colors,[roleId]:{...p.colors[roleId],[field]:val}}});
    onChange(np);
  };

  const [newName, setNewName] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div>
      {/* Palette tabs */}
      <div style={{display:"flex",gap:"4px",flexWrap:"wrap",marginBottom:"16px",alignItems:"center"}}>
        {palettes.map((p,i)=>(
          <div key={p.id} style={{display:"flex",alignItems:"center",gap:"0",background:activeIdx===i?"var(--accent)":"var(--bg3)",borderRadius:"8px",border:"1px solid var(--brd)",overflow:"hidden"}}>
            <button onClick={()=>setActiveIdx(i)} style={{background:"none",border:"none",cursor:"pointer",color:activeIdx===i?"var(--bg)":"var(--txt2)",padding:"5px 10px",fontSize:"12px",fontWeight:600,fontFamily:"inherit"}}>{p.name}</button>
            {palettes.length>1 && <button onClick={()=>removePalette(i)} style={{background:"none",border:"none",cursor:"pointer",color:activeIdx===i?"var(--bg)":"var(--txt2)",padding:"5px 7px 5px 0",fontSize:"12px",opacity:.7}}>×</button>}
          </div>
        ))}
        <button onClick={()=>setShowAdd(s=>!s)} style={{background:"none",border:"1px dashed var(--brd)",borderRadius:"8px",padding:"5px 10px",color:"var(--accent)",fontSize:"12px",fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>+ Palette</button>
      </div>

      {showAdd && <div style={{display:"flex",gap:"6px",marginBottom:"14px",flexWrap:"wrap"}}>
        {PALETTE_PRESETS.filter(n=>!palettes.find(p=>p.name===n)).map(n=>(
          <button key={n} onClick={()=>{addPalette(n);setShowAdd(false);}} style={{background:"var(--bg3)",border:"1px solid var(--brd)",borderRadius:"7px",padding:"5px 10px",color:"var(--txt2)",fontSize:"11px",fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>{n}</button>
        ))}
        <div style={{display:"flex",gap:"6px",width:"100%"}}>
          <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="Custom name..." onKeyDown={e=>{if(e.key==="Enter"&&newName.trim()){addPalette(newName.trim());setNewName("");setShowAdd(false);}}} style={{flex:1}} />
          <Btn onClick={()=>{if(newName.trim()){addPalette(newName.trim());setNewName("");setShowAdd(false);}}} variant="accent" small>Add</Btn>
        </div>
      </div>}

      {pal && <div style={{background:"var(--bg3)",borderRadius:"12px",border:"1px solid var(--brd)",padding:"16px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"6px",marginBottom:"14px"}}>
          <div className="section-title" style={{marginBottom:0}}>{pal.name}</div>
          <input value={pal.name} onChange={e=>{const np=palettes.map((p,i)=>i===activeIdx?{...p,name:e.target.value}:p);onChange(np);}} style={{flex:1,fontSize:"13px",padding:"4px 10px"}} />
        </div>
        {PALETTE_ROLES.map(r=>{
          const c = pal.colors[r.id]||{hex:"",name:""};
          return (
            <div key={r.id} style={{display:"flex",gap:"8px",alignItems:"center",marginBottom:"10px"}}>
              <div style={{width:"72px",flexShrink:0}}>
                <div style={{fontSize:"10px",fontWeight:700,color:"var(--txt2)",letterSpacing:".06em",textTransform:"uppercase",marginBottom:"2px"}}>{r.label}</div>
              </div>
              <input type="color" value={c.hex||"#000000"} onChange={e=>updateColor(r.id,"hex",e.target.value)} style={{width:"38px",height:"34px",padding:"2px",flexShrink:0,cursor:"pointer"}} />
              <input value={c.hex||""} onChange={e=>updateColor(r.id,"hex",e.target.value)} placeholder="#RRGGBB" style={{width:"90px",fontFamily:"monospace",flex:"none"}} />
              <input value={c.name||""} onChange={e=>updateColor(r.id,"name",e.target.value)} placeholder="Colour name" style={{flex:1}} />
              {c.hex && <div style={{width:"28px",height:"28px",borderRadius:"6px",background:c.hex,border:"1px solid rgba(255,255,255,.1)",flexShrink:0}} />}
            </div>
          );
        })}
      </div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  BRAND BOOK EDITOR
// ═══════════════════════════════════════════════════════
function ArrayFieldEd({ label, value=[], onChange }) {
  const [inp,setInp] = useState("");
  const add = () => { if(inp.trim()){onChange([...value,inp.trim()]);setInp("");} };
  return (
    <div style={{marginBottom:"14px"}}>
      <div className="section-title">{label}</div>
      <div style={{display:"flex",gap:"6px",marginBottom:"7px"}}>
        <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Type and press Enter..." style={{flex:1}} />
        <Btn onClick={add} variant="accent" small>+</Btn>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:"4px"}}>
        {value.map((v,i)=><span key={i} style={{display:"inline-flex",alignItems:"center",gap:"4px",padding:"3px 10px",background:"var(--bg3)",borderRadius:"20px",fontSize:"12px",border:"1px solid var(--brd)"}}>
          {v}<button onClick={()=>onChange(value.filter((_,j)=>j!==i))} style={{background:"none",border:"none",cursor:"pointer",color:"var(--txt2)",fontSize:"12px",lineHeight:1}}>×</button>
        </span>)}
      </div>
    </div>
  );
}

function BrandBookEditor({ book, initialTab="identity", onSave, onClose, onImport }) {
  const [data, setData] = useState(JSON.parse(JSON.stringify(book.data)));
  const [activeTab, setActiveTab] = useState(initialTab);
  const logoRef = useRef();

  const setField = (cat,field,val) => setData(d=>({...d,[cat]:{...d[cat],[field]:val}}));

  const handleLogoUpload = e => {
    const file = e.target.files?.[0]; if(!file) return;
    const rd = new FileReader();
    rd.onload = ev => setField("logo","primaryLogoUrl",ev.target.result);
    rd.readAsDataURL(file);
  };

  const tabs = CATEGORIES.map(c=>({id:c.id,label:c.label,icon:c.icon}));

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"var(--bg2)",border:"1px solid var(--brd)",borderRadius:"16px",width:"100%",maxWidth:"920px",maxHeight:"90vh",display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"14px 20px",borderBottom:"1px solid var(--brd)",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
          <div style={{fontSize:"15px",fontWeight:700,color:"var(--txt)"}}>Edit: {book.name}</div>
          <div style={{display:"flex",gap:"6px",alignItems:"center"}}>
            {onImport && <Btn onClick={onImport} variant="ghost" small>⬆ Import Files</Btn>}
            <Btn onClick={onClose} variant="ghost" small>Cancel</Btn>
            <Btn onClick={()=>onSave(data)} variant="accent" small>Save Changes</Btn>
          </div>
        </div>
        <div style={{display:"flex",gap:0,flex:1,overflow:"hidden"}}>
          <div style={{width:"170px",borderRight:"1px solid var(--brd)",padding:"10px",flexShrink:0,overflowY:"auto",background:"var(--bg)"}}>
            {tabs.map(t=><button key={t.id} onClick={()=>setActiveTab(t.id)} style={{display:"flex",alignItems:"center",gap:"8px",width:"100%",padding:"8px 10px",borderRadius:"8px",border:"none",background:activeTab===t.id?"var(--accent)":"transparent",color:activeTab===t.id?"var(--bg)":"var(--txt2)",cursor:"pointer",fontFamily:"inherit",fontSize:"12px",fontWeight:600,textAlign:"left",marginBottom:"2px",transition:"all .15s"}}><span style={{fontSize:"13px"}}>{t.icon}</span>{t.label}</button>)}
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"20px"}}>
            {activeTab==="identity" && <div className="fade-in">
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"14px"}}>
                {[["Company Name","companyName"],["Industry","industry"],["Website","website"]].map(([l,f])=><div key={f}><div className="section-title">{l}</div><input value={data.identity[f]||""} onChange={e=>setField("identity",f,e.target.value)} placeholder={l} /></div>)}
              </div>
              <ArrayFieldEd label="Core Values" value={data.identity.coreValues} onChange={v=>setField("identity","coreValues",v)} />
              <div style={{marginBottom:"12px"}}><div className="section-title">Vision</div><textarea value={data.identity.vision||""} onChange={e=>setField("identity","vision",e.target.value)} placeholder="Where you want the company to be..." /></div>
              <div style={{marginBottom:"12px"}}><div className="section-title">Mission</div><textarea value={data.identity.mission||""} onChange={e=>setField("identity","mission",e.target.value)} placeholder="What drives the company..." /></div>
              <div><div className="section-title">Description</div><textarea value={data.identity.description||""} onChange={e=>setField("identity","description",e.target.value)} placeholder="Short company description..." /></div>
            </div>}
            {activeTab==="voice" && <div className="fade-in">
              <div style={{marginBottom:"12px"}}><div className="section-title">Primary Slogan</div><input value={data.voice.primarySlogan||""} onChange={e=>setField("voice","primarySlogan",e.target.value)} placeholder="Your main brand slogan" /></div>
              <ArrayFieldEd label="Taglines" value={data.voice.taglines} onChange={v=>setField("voice","taglines",v)} />
              <ArrayFieldEd label="Call-to-Actions" value={data.voice.ctas} onChange={v=>setField("voice","ctas",v)} />
              <ArrayFieldEd label="Tone Words" value={data.voice.toneWords} onChange={v=>setField("voice","toneWords",v)} />
              <ArrayFieldEd label="Do's" value={data.voice.doList} onChange={v=>setField("voice","doList",v)} />
              <ArrayFieldEd label="Don'ts" value={data.voice.dontList} onChange={v=>setField("voice","dontList",v)} />
            </div>}
            {activeTab==="values" && <div className="fade-in">
              <div style={{marginBottom:"12px"}}><div className="section-title">Purpose</div><textarea value={data.values.purpose||""} onChange={e=>setField("values","purpose",e.target.value)} placeholder="The company's core purpose..." /></div>
              <div style={{marginBottom:"12px"}}><div className="section-title">Beliefs</div><textarea value={data.values.beliefs||""} onChange={e=>setField("values","beliefs",e.target.value)} placeholder="What the company believes in..." /></div>
              <div>
                <div className="section-title">Principles</div>
                {(data.values.principles||[]).map((p,i)=><div key={i} style={{display:"flex",gap:"8px",marginBottom:"8px"}}>
                  <input value={p.title||""} onChange={e=>setField("values","principles",data.values.principles.map((x,j)=>j===i?{...x,title:e.target.value}:x))} placeholder="Title" style={{width:"140px",flex:"none"}} />
                  <input value={p.description||""} onChange={e=>setField("values","principles",data.values.principles.map((x,j)=>j===i?{...x,description:e.target.value}:x))} placeholder="Description" />
                  <Btn onClick={()=>setField("values","principles",data.values.principles.filter((_,j)=>j!==i))} variant="danger" small>×</Btn>
                </div>)}
                <Btn onClick={()=>setField("values","principles",[...(data.values.principles||[]),{title:"",description:""}])} variant="ghost" small>+ Add Principle</Btn>
              </div>
            </div>}
            {activeTab==="logo" && <div className="fade-in">
              <div style={{marginBottom:"16px"}}>
                <div className="section-title">Primary Logo</div>
                <div style={{display:"flex",gap:"12px",alignItems:"flex-start"}}>
                  <div style={{width:"120px",height:"100px",background:"var(--bg3)",borderRadius:"10px",border:"2px dashed var(--brd)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden",cursor:"pointer"}} onClick={()=>logoRef.current?.click()}>
                    {data.logo.primaryLogoUrl ? <img src={data.logo.primaryLogoUrl} alt="Logo" style={{maxWidth:"100%",maxHeight:"100%",objectFit:"contain"}} /> : <div style={{textAlign:"center",color:"var(--txt2)",fontSize:"11px"}}>⬆<br/>Upload Logo</div>}
                  </div>
                  <div style={{flex:1}}>
                    <input ref={logoRef} type="file" accept="image/*" onChange={handleLogoUpload} style={{display:"none"}} />
                    <Btn onClick={()=>logoRef.current?.click()} variant="ghost" small style={{marginBottom:"8px"}}>Upload Image</Btn>
                    {data.logo.primaryLogoUrl && <><br/><Btn onClick={()=>setField("logo","primaryLogoUrl","")} variant="danger" small>Remove</Btn></>}
                  </div>
                </div>
              </div>
              <div style={{marginBottom:"12px"}}><div className="section-title">Logo Significance</div><textarea value={data.logo.significance||""} onChange={e=>setField("logo","significance",e.target.value)} placeholder="What does your logo represent?" /></div>
              <ArrayFieldEd label="Logo Do's" value={data.logo.doList} onChange={v=>setField("logo","doList",v)} />
              <ArrayFieldEd label="Logo Don'ts" value={data.logo.dontList} onChange={v=>setField("logo","dontList",v)} />
            </div>}
            {activeTab==="colours" && <div className="fade-in">
              <PaletteEditor palettes={data.colours.palettes||[]} onChange={p=>setField("colours","palettes",p)} />
              <div style={{marginTop:"16px"}}><div className="section-title">Colour Notes</div><textarea value={data.colours.notes||""} onChange={e=>setField("colours","notes",e.target.value)} placeholder="Usage guidance and applications..." /></div>
            </div>}
            {activeTab==="typography" && <div className="fade-in">
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"12px",marginBottom:"14px"}}>
                {[["Primary Font","primaryFont"],["Secondary Font","secondaryFont"],["Accent Font","accentFont"]].map(([l,f])=><div key={f}><div className="section-title">{l}</div><input value={data.typography[f]||""} onChange={e=>setField("typography",f,e.target.value)} placeholder={l} /></div>)}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"12px",marginBottom:"14px"}}>
                {[["H1","h1"],["H2","h2"],["H3","h3"],["Body","body"],["Caption","caption"],["Label","label"]].map(([l,f])=><div key={f}><div className="section-title">{l}</div><input value={data.typography[f]||""} onChange={e=>setField("typography",f,e.target.value)} placeholder="e.g. 48px" /></div>)}
              </div>
              <div><div className="section-title">Examples & Notes</div><textarea value={data.typography.examples||""} onChange={e=>setField("typography","examples",e.target.value)} placeholder="Typography usage examples..." /></div>
            </div>}
            {activeTab==="social" && <div className="fade-in">
              {(data.social.platforms||[]).map((p,i)=>(
                <div key={i} style={{background:"var(--bg3)",borderRadius:"10px",padding:"14px",marginBottom:"10px",border:"1px solid var(--brd)"}}>
                  <div style={{display:"flex",gap:"8px",marginBottom:"8px"}}>
                    <select value={p.platform||""} onChange={e=>setField("social","platforms",data.social.platforms.map((x,j)=>j===i?{...x,platform:e.target.value}:x))} style={{width:"130px",flex:"none"}}>
                      <option value="">Platform...</option>
                      {["Twitter","Instagram","Facebook","LinkedIn","TikTok","YouTube","Pinterest","Threads","Other"].map(o=><option key={o} value={o}>{o}</option>)}
                    </select>
                    <input value={p.handle||""} onChange={e=>setField("social","platforms",data.social.platforms.map((x,j)=>j===i?{...x,handle:e.target.value}:x))} placeholder="@handle" style={{flex:1}} />
                    <Btn onClick={()=>setField("social","platforms",data.social.platforms.filter((_,j)=>j!==i))} variant="danger" small>×</Btn>
                  </div>
                  <input value={p.url||""} onChange={e=>setField("social","platforms",data.social.platforms.map((x,j)=>j===i?{...x,url:e.target.value}:x))} placeholder="Profile URL" style={{marginBottom:"6px"}} />
                  <textarea value={p.description||""} onChange={e=>setField("social","platforms",data.social.platforms.map((x,j)=>j===i?{...x,description:e.target.value}:x))} placeholder="Profile bio..." style={{minHeight:"60px"}} />
                </div>
              ))}
              <Btn onClick={()=>setField("social","platforms",[...(data.social.platforms||[]),{platform:"",handle:"",url:"",description:""}])} variant="ghost" small>+ Add Platform</Btn>
            </div>}
            {activeTab==="invoices" && <div className="fade-in">
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"14px"}}>
                {[["Registered Name","registeredName"],["Registration No.","regNumber"],["VAT Number","vatNumber"],["Bank Name","bankName"],["Account Number","accountNumber"],["Branch Code","branchCode"],["Payment Terms","paymentTerms"],["Billing Email","contactEmail"]].map(([l,f])=><div key={f}><div className="section-title">{l}</div><input value={data.invoices[f]||""} onChange={e=>setField("invoices",f,e.target.value)} placeholder={l} /></div>)}
              </div>
              <div style={{marginBottom:"12px"}}><div className="section-title">Address</div><textarea value={data.invoices.address||""} onChange={e=>setField("invoices","address",e.target.value)} placeholder="Physical / postal address..." /></div>
              <div><div className="section-title">Notes</div><textarea value={data.invoices.notes||""} onChange={e=>setField("invoices","notes",e.target.value)} placeholder="Contract notes..." /></div>
            </div>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  AI IMPORT (files)
// ═══════════════════════════════════════════════════════
function ImportFilesModal({ onData, onClose }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [files, setFiles] = useState([]);
  const fileRef = useRef();

  const handleFiles = e => {
    const newFiles = Array.from(e.target.files||[]);
    setFiles(f=>[...f, ...newFiles]);
    e.target.value = "";
  };

  const removeFile = i => setFiles(f=>f.filter((_,j)=>j!==i));

  const parse = async () => {
    if (!files.length) { setError("Please upload at least one file."); return; }
    setLoading(true); setError("");
    try {
      const texts = await Promise.all(files.map(f=>new Promise((res,rej)=>{
        const r = new FileReader();
        r.onload = ev => res(`--- ${f.name} ---\n${ev.target.result}`);
        r.onerror = () => rej(new Error("Read failed"));
        r.readAsText(f);
      })));
      const combined = texts.join("\n\n").slice(0,10000);

      const prompt = `You are a brand data extraction assistant. Extract brand book information from the documents below and return ONLY a JSON object with this exact structure. For colours use format: [{"name":"Name","hex":"#RRGGBB"}]. For palettes use format: [{"id":"main","name":"Main Palette","colors":{"key":{"hex":"#000","name":"Black"},"secondary":{"hex":"","name":""},"tertiary":{"hex":"","name":""},"accent01":{"hex":"","name":""},"accent02":{"hex":"","name":""}}}]. For social platforms: [{"platform":"Twitter","handle":"@handle","url":"https://...","description":""}]. For principles: [{"title":"Title","description":"Description"}]. Return ONLY valid JSON, no markdown, no explanation.

{
  "identity":{"companyName":"","industry":"","website":"","coreValues":[],"vision":"","mission":"","description":""},
  "voice":{"primarySlogan":"","taglines":[],"ctas":[],"toneWords":[],"doList":[],"dontList":[]},
  "values":{"principles":[],"beliefs":"","purpose":""},
  "logo":{"significance":"","doList":[],"dontList":[]},
  "colours":{"palettes":[],"notes":""},
  "typography":{"primaryFont":"","secondaryFont":"","accentFont":"","h1":"","h2":"","h3":"","body":"","caption":"","label":"","examples":""},
  "social":{"platforms":[]},
  "invoices":{"registeredName":"","regNumber":"","vatNumber":"","bankName":"","accountNumber":"","branchCode":"","paymentTerms":"","contactEmail":"","address":"","notes":""}
}

DOCUMENTS:\n${combined}`;

      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:2000,messages:[{role:"user",content:prompt}]})});
      const json = await res.json();
      const text = (json.content?.[0]?.text||"").replace(/```json\n?/g,"").replace(/```\n?/g,"").trim();
      const parsed = JSON.parse(text);
      // Ensure palettes always have emptyPalette structure if missing colours
      if (parsed.colours && (!parsed.colours.palettes || !parsed.colours.palettes.length)) {
        parsed.colours.palettes = [emptyPalette("Main Palette")];
      }
      onData(parsed);
    } catch(e) {
      setError("Failed to parse files. Please check the files and try again. "+e.message);
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"var(--bg2)",border:"1px solid var(--brd)",borderRadius:"16px",width:"100%",maxWidth:"520px",padding:"28px"}}>
        <div style={{fontSize:"18px",fontWeight:700,color:"var(--txt)",marginBottom:"4px"}}>Import Files</div>
        <div style={{fontSize:"12px",color:"var(--txt2)",marginBottom:"22px"}}>Upload your brand documents and Claude will automatically extract and populate all available fields. Supported: PDF, Markdown, TXT.</div>

        <div onClick={()=>fileRef.current?.click()} style={{border:"2px dashed var(--brd)",borderRadius:"12px",padding:"28px",textAlign:"center",cursor:"pointer",marginBottom:"14px",background:"var(--bg3)",transition:"border-color .2s"}}
          onMouseEnter={e=>e.currentTarget.style.borderColor="var(--accent)"}
          onMouseLeave={e=>e.currentTarget.style.borderColor="var(--brd)"}>
          <div style={{fontSize:"28px",marginBottom:"6px",opacity:.35}}>⬆</div>
          <div style={{fontSize:"13px",color:"var(--txt2)"}}>Click to add files</div>
          <div style={{fontSize:"11px",color:"var(--txt2)",marginTop:"3px",opacity:.5}}>.pdf  .md  .txt  .markdown</div>
        </div>
        <input ref={fileRef} type="file" accept=".pdf,.md,.txt,.markdown" multiple onChange={handleFiles} style={{display:"none"}} />

        {files.length>0 && <div style={{marginBottom:"14px"}}>
          {files.map((f,i)=><div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"7px 12px",background:"var(--bg3)",borderRadius:"8px",marginBottom:"5px",border:"1px solid var(--brd)"}}>
            <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
              <span style={{fontSize:"12px",color:"var(--accent)"}}>◈</span>
              <span style={{fontSize:"12px",color:"var(--txt)"}}>{f.name}</span>
              <span style={{fontSize:"11px",color:"var(--txt2)"}}>{(f.size/1024).toFixed(1)}KB</span>
            </div>
            <button onClick={()=>removeFile(i)} style={{background:"none",border:"none",cursor:"pointer",color:"var(--txt2)",fontSize:"13px"}}>×</button>
          </div>)}
        </div>}

        {error && <div style={{padding:"9px 12px",background:"rgba(239,68,68,.1)",borderRadius:"8px",fontSize:"12px",color:"#ef4444",marginBottom:"12px",border:"1px solid rgba(239,68,68,.25)"}}>{error}</div>}

        <div style={{display:"flex",gap:"8px"}}>
          <Btn onClick={onClose} variant="ghost" full>Cancel</Btn>
          <Btn onClick={parse} variant="accent" full disabled={loading}>
            {loading?<><span className="spin" style={{display:"inline-block"}}>◌</span> Analysing...</>:"Extract Brand Data →"}
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  CREATE PROJECT MODAL
// ═══════════════════════════════════════════════════════
function CreateProjectModal({ onSave, onClose }) {
  const [name, setName] = useState("");
  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"var(--bg2)",border:"1px solid var(--brd)",borderRadius:"14px",width:"100%",maxWidth:"400px",padding:"24px"}}>
        <div style={{fontSize:"16px",fontWeight:700,color:"var(--txt)",marginBottom:"16px"}}>New Project</div>
        <div className="section-title">Project Name</div>
        <input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&name.trim()){onSave(name.trim());onClose();}}} placeholder="e.g. Q1 2025 Campaigns" autoFocus style={{marginBottom:"16px"}} />
        <div style={{display:"flex",gap:"8px"}}>
          <Btn onClick={onClose} variant="ghost" full>Cancel</Btn>
          <Btn onClick={()=>{if(name.trim()){onSave(name.trim());onClose();}}} variant="accent" full disabled={!name.trim()}>Create Project</Btn>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  CREATE BRAND BOOK FLOW
// ═══════════════════════════════════════════════════════
function CreateBookModal({ projects, onSave, onClose }) {
  const [step, setStep] = useState("mode");
  const [mode, setMode] = useState(null);
  const [name, setName] = useState("");
  const [projectId, setProjectId] = useState(projects[0]?.id||"");
  const [qIdx, setQIdx] = useState(0);
  const [data, setData] = useState(JSON.parse(JSON.stringify(EMPTY_DATA)));
  const [answer, setAnswer] = useState("");
  const [showImport, setShowImport] = useState(false);

  const applyQ = () => {
    const q = QUESTIONNAIRE[qIdx];
    const val = answer.trim();
    if (!val) { next(); return; }
    setData(d=>{
      const cat = {...d[q.cat]};
      if (q.type==="array") cat[q.field]=val.split(",").map(s=>s.trim()).filter(Boolean);
      else if (q.type==="platforms") cat[q.field]=val.split("\n").map(l=>{const[p,h,u]=l.split("|");return{platform:p?.trim()||"",handle:h?.trim()||"",url:u?.trim()||"",description:""};});
      else cat[q.field]=val;
      return {...d,[q.cat]:cat};
    });
    next();
  };
  const next = () => { setAnswer(""); if(qIdx<QUESTIONNAIRE.length-1) setQIdx(i=>i+1); else finish(); };
  const finish = () => onSave({id:uid(),name:name||"Untitled Brand Book",projectId:projectId||null,createdAt:now(),updatedAt:now(),data});

  return (<>
    {showImport && <ImportFilesModal
      onData={d=>{
        const merged = {...EMPTY_DATA,...d};
        if (!merged.colours.palettes?.length) merged.colours.palettes=[emptyPalette("Main Palette")];
        onSave({id:uid(),name:name||"Imported Brand Book",projectId:projectId||null,createdAt:now(),updatedAt:now(),data:merged});
        setShowImport(false);
      }}
      onClose={()=>setShowImport(false)}
    />}
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"var(--bg2)",border:"1px solid var(--brd)",borderRadius:"16px",width:"100%",maxWidth:"560px",overflow:"hidden"}}>
        {step==="mode" && <div style={{padding:"30px"}} className="fade-in">
          <div style={{fontSize:"20px",fontWeight:800,color:"var(--txt)",marginBottom:"6px"}}>Create Brand Book</div>
          <div style={{fontSize:"12px",color:"var(--txt2)",marginBottom:"24px"}}>Choose how to start building your brand book.</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"10px",marginBottom:"22px"}}>
            {[{id:"questionnaire",icon:"◎",title:"Questionnaire",desc:"Guided step-by-step questions"},{id:"manual",icon:"⊟",title:"Manual Entry",desc:"Fill all fields freely"},{id:"import",icon:"⬆",title:"Import Files",desc:"AI extracts from your docs"},].map(m=>(
              <div key={m.id} onClick={()=>setMode(m.id)} style={{padding:"18px 14px",background:"var(--bg3)",borderRadius:"12px",border:mode===m.id?"2px solid var(--accent)":"1px solid var(--brd)",cursor:"pointer",textAlign:"center",transition:"all .2s"}}>
                <div style={{fontSize:"22px",marginBottom:"7px",color:"var(--accent)"}}>{m.icon}</div>
                <div style={{fontSize:"13px",fontWeight:700,color:"var(--txt)",marginBottom:"3px"}}>{m.title}</div>
                <div style={{fontSize:"11px",color:"var(--txt2)",lineHeight:1.4}}>{m.desc}</div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:"8px"}}>
            <Btn onClick={onClose} variant="ghost" full>Cancel</Btn>
            <Btn onClick={()=>mode&&setStep("name")} variant="accent" full disabled={!mode}>Continue →</Btn>
          </div>
        </div>}

        {step==="name" && <div style={{padding:"30px"}} className="fade-in">
          <div style={{fontSize:"20px",fontWeight:800,color:"var(--txt)",marginBottom:"22px"}}>Name your brand book</div>
          <div style={{marginBottom:"14px"}}><div className="section-title">Brand Book Name</div><input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&name.trim()&&setStep(mode==="import"?"import":"go")} placeholder="e.g. Acme Corp Brand Book 2025" autoFocus /></div>
          {projects.length>0 && <div style={{marginBottom:"22px"}}><div className="section-title">Add to Project</div><select value={projectId} onChange={e=>setProjectId(e.target.value)}><option value="">No project</option>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></div>}
          <div style={{display:"flex",gap:"8px"}}>
            <Btn onClick={()=>setStep("mode")} variant="ghost">← Back</Btn>
            <Btn onClick={()=>{if(!name.trim())return; if(mode==="import"){setShowImport(true);}else if(mode==="questionnaire"){setStep("questionnaire");}else{finish();}}} variant="accent" full disabled={!name.trim()}>Continue →</Btn>
          </div>
        </div>}

        {step==="questionnaire" && <div style={{padding:"30px"}} className="fade-in">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"4px"}}>
            <div style={{fontSize:"11px",color:"var(--accent)",fontWeight:700,letterSpacing:".07em"}}>{QUESTIONNAIRE[qIdx].cat.toUpperCase()}</div>
            <div style={{fontSize:"11px",color:"var(--txt2)"}}>{qIdx+1} / {QUESTIONNAIRE.length}</div>
          </div>
          <div style={{height:"3px",background:"var(--bg3)",borderRadius:"2px",marginBottom:"20px"}}><div style={{height:"100%",background:"var(--accent)",borderRadius:"2px",width:`${((qIdx+1)/QUESTIONNAIRE.length)*100}%`,transition:"width .3s"}} /></div>
          <div style={{fontSize:"17px",fontWeight:700,color:"var(--txt)",marginBottom:"18px",lineHeight:1.4}}>{QUESTIONNAIRE[qIdx].q}</div>
          {QUESTIONNAIRE[qIdx].type==="textarea"
            ? <textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Your answer..." style={{marginBottom:"18px"}} autoFocus />
            : <input value={answer} onChange={e=>setAnswer(e.target.value)} onKeyDown={e=>e.key==="Enter"&&applyQ()} placeholder="Your answer..." style={{marginBottom:"18px"}} autoFocus />}
          <div style={{display:"flex",gap:"8px"}}><Btn onClick={next} variant="ghost" small>Skip</Btn><Btn onClick={applyQ} variant="accent" full>Next →</Btn></div>
        </div>}
      </div>
    </div>
  </>);
}

// ═══════════════════════════════════════════════════════
//  THEME PICKER
// ═══════════════════════════════════════════════════════
function ThemePicker({ currentTheme, darkMode, onTheme, onDark, onClose }) {
  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"var(--bg2)",border:"1px solid var(--brd)",borderRadius:"16px",width:"100%",maxWidth:"500px",padding:"26px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"18px"}}><div style={{fontSize:"17px",fontWeight:700,color:"var(--txt)"}}>Appearance</div><Btn onClick={onClose} variant="ghost" small>Done</Btn></div>
        <div style={{display:"flex",gap:"8px",marginBottom:"18px"}}>
          {[["Light","☀"],["Dark","◑"]].map(([l,i])=><div key={l} onClick={()=>onDark(l==="Dark")} style={{flex:1,padding:"10px",background:(!darkMode&&l==="Light")||(darkMode&&l==="Dark")?"var(--accent)":"var(--bg3)",borderRadius:"10px",border:"1px solid var(--brd)",cursor:"pointer",textAlign:"center",transition:"all .2s"}}>
            <div style={{fontSize:"17px",marginBottom:"3px"}}>{i}</div>
            <div style={{fontSize:"12px",fontWeight:700,color:(!darkMode&&l==="Light")||(darkMode&&l==="Dark")?"var(--bg)":"var(--txt2)"}}>{l}</div>
          </div>)}
        </div>
        <div className="section-title">Themes</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"7px"}}>
          {Object.entries(THEMES).map(([id,th])=>{
            const c=th[darkMode?"dark":"light"];
            return <div key={id} onClick={()=>onTheme(id)} style={{padding:"12px 10px",background:currentTheme===id?c.accent:c.bg2,borderRadius:"10px",border:currentTheme===id?`2px solid ${c.accent}`:"1px solid "+c.brd,cursor:"pointer",transition:"all .2s"}}>
              <div style={{display:"flex",gap:"3px",marginBottom:"6px"}}>{[c.accent,c.bg3,c.brd].map((col,i)=><div key={i} style={{width:"10px",height:"10px",borderRadius:"50%",background:col}} />)}</div>
              <div style={{fontSize:"11px",fontWeight:700,color:currentTheme===id?"var(--bg)":c.txt}}>{th.emoji} {th.name}</div>
            </div>;
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  LIBRARY VIEW
// ═══════════════════════════════════════════════════════
function LibraryView({ projects, books, onNewProject, onNewBook, onOpenBook, onDeleteBook, onDeleteProject, onRenameProject }) {
  const [selectedProject, setSelectedProject] = useState("all");
  const [renaming, setRenaming] = useState(null);
  const [renameVal, setRenameVal] = useState("");
  const [showCreateProject, setShowCreateProject] = useState(false);

  const filtered = selectedProject==="all" ? books : books.filter(b=>b.projectId===selectedProject);

  return (
    <div style={{display:"flex",flex:1,overflow:"hidden"}}>
      {showCreateProject && <CreateProjectModal onSave={name=>onNewProject(name)} onClose={()=>setShowCreateProject(false)} />}
      {/* Sidebar */}
      <div style={{width:"210px",borderRight:"1px solid var(--brd)",padding:"14px",flexShrink:0,overflowY:"auto",background:"var(--bg2)"}}>
        <div style={{fontSize:"10px",fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",color:"var(--txt2)",marginBottom:"10px",padding:"0 4px"}}>Library</div>
        <div onClick={()=>setSelectedProject("all")} style={{padding:"7px 10px",borderRadius:"8px",background:selectedProject==="all"?"var(--accent)":"transparent",color:selectedProject==="all"?"var(--bg)":"var(--txt2)",cursor:"pointer",fontSize:"12px",fontWeight:600,marginBottom:"4px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <span>All Brand Books</span><span style={{fontSize:"10px",opacity:.7}}>{books.length}</span>
        </div>
        <div style={{height:"1px",background:"var(--brd)",margin:"10px 0"}} />
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"8px",padding:"0 4px"}}>
          <span style={{fontSize:"10px",fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",color:"var(--txt2)"}}>Projects</span>
          <button onClick={()=>setShowCreateProject(true)} style={{background:"var(--accent)",border:"none",cursor:"pointer",color:"var(--bg)",fontSize:"14px",lineHeight:1,width:"20px",height:"20px",borderRadius:"5px",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>+</button>
        </div>
        {projects.map(p=>(
          <div key={p.id} style={{marginBottom:"2px",borderRadius:"8px",background:selectedProject===p.id?"var(--bg3)":"transparent"}}>
            {renaming===p.id ? <div style={{padding:"4px 8px"}}>
              <input value={renameVal} onChange={e=>setRenameVal(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){onRenameProject(p.id,renameVal);setRenaming(null);}if(e.key==="Escape")setRenaming(null);}} style={{fontSize:"12px",padding:"4px 8px"}} autoFocus />
            </div> : <div onClick={()=>setSelectedProject(p.id)} style={{padding:"7px 10px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"4px"}}>
              <span style={{fontSize:"12px",color:selectedProject===p.id?"var(--txt)":"var(--txt2)",flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</span>
              <div style={{display:"flex",gap:"1px",flexShrink:0,opacity:.5}}>
                <button onClick={e=>{e.stopPropagation();setRenaming(p.id);setRenameVal(p.name);}} style={{background:"none",border:"none",cursor:"pointer",color:"var(--txt2)",fontSize:"11px",padding:"2px 4px"}}>✎</button>
                <button onClick={e=>{e.stopPropagation();onDeleteProject(p.id);}} style={{background:"none",border:"none",cursor:"pointer",color:"#ef4444",fontSize:"11px",padding:"2px 4px"}}>×</button>
              </div>
            </div>}
          </div>
        ))}
        {projects.length===0 && <div style={{fontSize:"11px",color:"var(--txt2)",opacity:.4,padding:"4px 10px"}}>No projects yet</div>}
      </div>
      {/* Grid */}
      <div style={{flex:1,overflowY:"auto",padding:"24px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"22px"}}>
          <div>
            <h2 style={{fontSize:"20px",fontWeight:800,color:"var(--txt)",letterSpacing:"-.02em"}}>{selectedProject==="all"?"All Brand Books":projects.find(p=>p.id===selectedProject)?.name||"Project"}</h2>
            <div style={{fontSize:"12px",color:"var(--txt2)",marginTop:"2px"}}>{filtered.length} brand book{filtered.length!==1?"s":""}</div>
          </div>
          <Btn onClick={onNewBook} variant="accent">+ New Brand Book</Btn>
        </div>
        {filtered.length===0
          ? <EmptyState icon="◈" text="No brand books yet. Create your first one!" action="Create Brand Book" onAction={onNewBook} />
          : <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:"14px"}}>
              {filtered.map(book=>{
                const missing = getMissing(book.data);
                return <div key={book.id} style={{background:"var(--card)",border:"1px solid var(--brd)",borderRadius:"14px",padding:"18px",cursor:"pointer",transition:"all .2s",position:"relative"}} className="bento-card" onClick={()=>onOpenBook(book)}>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:"12px"}}>
                    <div style={{width:"38px",height:"38px",background:`linear-gradient(135deg, var(--accent), var(--a2))`,borderRadius:"9px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"15px",color:"var(--bg)",fontWeight:800}}>{book.name.charAt(0).toUpperCase()}</div>
                    <div style={{display:"flex",gap:"4px",alignItems:"center"}} onClick={e=>e.stopPropagation()}>
                      {missing.length>0 && <div style={{background:"#ef4444",color:"#fff",borderRadius:"50%",width:"14px",height:"14px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"8px",fontWeight:700}} title={`${missing.length} fields missing`}>!</div>}
                      <button onClick={()=>onDeleteBook(book.id)} style={{background:"none",border:"none",cursor:"pointer",color:"var(--txt2)",fontSize:"13px",padding:"2px 6px",opacity:.4}}>×</button>
                    </div>
                  </div>
                  <div style={{fontSize:"14px",fontWeight:700,color:"var(--txt)",marginBottom:"3px"}}>{book.name}</div>
                  {book.data.identity.companyName && <div style={{fontSize:"11px",color:"var(--accent)",marginBottom:"6px"}}>{book.data.identity.companyName}</div>}
                  <div style={{display:"flex",gap:"3px",flexWrap:"wrap",marginBottom:"10px"}}>{(book.data.identity.coreValues||[]).slice(0,2).map(v=><span key={v} className="tag-pill">{v}</span>)}</div>
                  <div style={{fontSize:"10px",color:"var(--txt2)",borderTop:"1px solid var(--brd)",paddingTop:"8px"}}>Updated {fmt(book.updatedAt)}</div>
                </div>;
              })}
            </div>}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  BOOK VIEW
// ═══════════════════════════════════════════════════════
const BOOK_TABS = [
  {id:"main",label:"Overview"},
  ...CATEGORIES.map(c=>({id:c.id,label:c.label}))
];

function BookView({ book, onBack, onUpdate, onDelete, currentTheme, darkMode }) {
  const [tab, setTab] = useState("main");
  const [expandedCat, setExpandedCat] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editInitialTab, setEditInitialTab] = useState("identity");
  const [showImport, setShowImport] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const missing = getMissing(book.data);
  const tabsRef = useRef();

  const openEdit = (catId) => { setEditInitialTab(catId||"identity"); setEditing(true); };

  const handleImportData = (extracted) => {
    const merged = {};
    Object.keys(EMPTY_DATA).forEach(cat=>{
      merged[cat] = {...book.data[cat]};
      if (extracted[cat]) {
        Object.keys(extracted[cat]).forEach(field=>{
          const v = extracted[cat][field];
          const isEmpty = v===""||( Array.isArray(v)&&v.length===0);
          if (!isEmpty) merged[cat][field]=v;
        });
      }
    });
    if (!merged.colours.palettes?.length) merged.colours.palettes=[emptyPalette("Main Palette")];
    onUpdate({...book,data:merged,updatedAt:now()});
    setShowImport(false);
  };

  const downloadMD = () => {
    const md = exportMarkdown(book);
    const blob = new Blob([md],{type:"text/markdown"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download=`${book.name.replace(/\s+/g,"-")}.md`; a.click();
    URL.revokeObjectURL(url);
  };

  const ActiveView = tab!=="main" ? MODULE_VIEWS[tab] : null;
  const activeCat = CATEGORIES.find(c=>c.id===tab);

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
      {/* Top bar */}
      <div style={{padding:"10px 20px",borderBottom:"1px solid var(--brd)",display:"flex",alignItems:"center",justifyContent:"space-between",background:"var(--bg2)",flexShrink:0,gap:"12px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px",minWidth:0}}>
          <button onClick={onBack} style={{background:"none",border:"none",cursor:"pointer",color:"var(--txt2)",fontSize:"13px",display:"flex",alignItems:"center",gap:"4px",flexShrink:0,whiteSpace:"nowrap"}}>← Library</button>
          <div style={{width:"1px",height:"16px",background:"var(--brd)",flexShrink:0}} />
          <div style={{minWidth:0}}>
            <div style={{fontSize:"14px",fontWeight:700,color:"var(--txt)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{book.name}</div>
            {book.data.identity.companyName && <div style={{fontSize:"10px",color:"var(--accent)"}}>{book.data.identity.companyName}</div>}
          </div>
        </div>
        <div style={{display:"flex",gap:"5px",alignItems:"center",flexShrink:0}}>
          {missing.length>0 && <div style={{fontSize:"10px",color:"#ef4444",background:"rgba(239,68,68,.1)",padding:"3px 8px",borderRadius:"20px",border:"1px solid rgba(239,68,68,.25)"}}>{missing.length} missing</div>}
          <Btn onClick={()=>setShowImport(true)} variant="ghost" small>⬆ Import Files</Btn>
          <div style={{position:"relative"}}>
            <Btn onClick={()=>setShowDownloadMenu(s=>!s)} variant="ghost" small>↓ Download</Btn>
            {showDownloadMenu && <>
              <div style={{position:"fixed",inset:0,zIndex:99}} onClick={()=>setShowDownloadMenu(false)} />
              <div style={{position:"absolute",top:"calc(100% + 4px)",right:0,background:"var(--card)",border:"1px solid var(--brd)",borderRadius:"10px",padding:"6px",zIndex:100,minWidth:"180px",boxShadow:"0 8px 24px rgba(0,0,0,.3)"}}>
                <div onClick={()=>{downloadBrandKitPDF(book);setShowDownloadMenu(false);}} style={{padding:"8px 12px",borderRadius:"7px",cursor:"pointer",fontSize:"12px",color:"var(--txt)",display:"flex",alignItems:"center",gap:"8px"}}>
                  <span style={{color:"var(--accent)"}}>⬡</span> Brand Kit PDF
                </div>
                <div style={{height:"1px",background:"var(--brd)",margin:"4px 0"}} />
                <div onClick={()=>{downloadMD();setShowDownloadMenu(false);}} style={{padding:"8px 12px",borderRadius:"7px",cursor:"pointer",fontSize:"12px",color:"var(--txt)",display:"flex",alignItems:"center",gap:"8px"}}>
                  <span style={{color:"var(--accent)"}}>⊟</span> Markdown (.md)
                </div>
              </div>
            </>}
          </div>
          <Btn onClick={()=>openEdit(tab!=="main"?tab:"identity")} variant="ghost" small>Edit ✎</Btn>
          <Btn onClick={()=>{if(window.confirm("Delete this brand book?"))onDelete();}} variant="danger" small>Delete</Btn>
        </div>
      </div>

      {/* Module Tabs */}
      <div ref={tabsRef} style={{borderBottom:"1px solid var(--brd)",background:"var(--bg2)",display:"flex",overflowX:"auto",flexShrink:0,paddingLeft:"4px"}}>
        {BOOK_TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} className={`book-tab ${tab===t.id?"active":""}`}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{flex:1,display:"flex",gap:"14px",padding:"16px 18px",overflow:"hidden"}}>
        {tab==="main" ? (
          <div style={{flex:1,overflowY:"auto"}}>
            {/* Download brand kit prominent btn */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"16px"}}>
              <div style={{fontSize:"12px",color:"var(--txt2)"}}>{CATEGORIES.length} modules · click <span style={{color:"var(--accent)"}}>Expand</span> to drill down</div>
              <Btn onClick={()=>downloadBrandKitPDF(book)} variant="accent" small>⬡ Download Brand Kit PDF</Btn>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gridAutoRows:"minmax(170px,auto)",gap:"11px"}}>
              {CATEGORIES.map(cat=><BentoCard key={cat.id} cat={cat} data={book.data} onExpand={()=>setExpandedCat(cat.id)} />)}
            </div>
          </div>
        ) : (
          <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"14px",flexShrink:0}}>
              <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                <span style={{fontSize:"16px",color:"var(--accent)"}}>{activeCat?.icon}</span>
                <div><div style={{fontSize:"15px",fontWeight:700,color:"var(--txt)"}}>{activeCat?.label}</div><div style={{fontSize:"11px",color:"var(--txt2)"}}>{activeCat?.desc}</div></div>
              </div>
              <Btn onClick={()=>openEdit(tab)} variant="ghost" small>Edit ✎</Btn>
            </div>
            <div style={{flex:1,background:"var(--card)",border:"1px solid var(--brd)",borderRadius:"14px",overflow:"hidden",display:"flex",flexDirection:"column"}}>
              {ActiveView && <ActiveView data={book.data} />}
            </div>
          </div>
        )}
        <MissingSidebar missing={missing} collapsed={sidebarCollapsed} onToggle={()=>setSidebarCollapsed(s=>!s)} />
      </div>

      {/* Drill-down modal (from eyeball) */}
      {expandedCat && (() => {
        const cat = CATEGORIES.find(c=>c.id===expandedCat);
        const View = MODULE_VIEWS[expandedCat];
        return (
          <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setExpandedCat(null)}>
            <div className="modal-box">
              <div style={{padding:"14px 18px",borderBottom:"1px solid var(--brd)",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
                <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                  <span style={{fontSize:"17px",color:"var(--accent)"}}>{cat.icon}</span>
                  <div><div style={{fontSize:"14px",fontWeight:700,color:"var(--txt)"}}>{cat.label}</div><div style={{fontSize:"11px",color:"var(--txt2)"}}>{cat.desc}</div></div>
                </div>
                <div style={{display:"flex",gap:"6px"}}>
                  <Btn onClick={()=>{setExpandedCat(null);openEdit(expandedCat);}} variant="ghost" small>Edit ✎</Btn>
                  <Btn onClick={()=>setExpandedCat(null)} variant="ghost" small>✕</Btn>
                </div>
              </div>
              <View data={book.data} />
            </div>
          </div>
        );
      })()}

      {editing && <BrandBookEditor book={book} initialTab={editInitialTab} onImport={()=>setShowImport(true)} onSave={data=>{onUpdate({...book,data,updatedAt:now()});setEditing(false);}} onClose={()=>setEditing(false)} />}
      {showImport && <ImportFilesModal onData={handleImportData} onClose={()=>setShowImport(false)} />}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  APP ROOT
// ═══════════════════════════════════════════════════════
export default function App() {
  const [projects, setProjects] = useState([]);
  const [books, setBooks] = useState([]);
  const [settings, setSettings] = useState({theme:"obsidian",darkMode:true});
  const [view, setView] = useState("library");
  const [activeBookId, setActiveBookId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showTheme, setShowTheme] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(()=>{
    const load = async () => {
      try {
        const [p,b,s] = await Promise.all([
          window.storage?.get("brandon_projects").catch(()=>null),
          window.storage?.get("brandon_books").catch(()=>null),
          window.storage?.get("brandon_settings").catch(()=>null),
        ]);
        if(p?.value) setProjects(JSON.parse(p.value));
        if(b?.value) setBooks(JSON.parse(b.value));
        if(s?.value) setSettings(JSON.parse(s.value));
      } catch(e){}
      setLoaded(true);
    };
    load();
  },[]);

  useEffect(()=>{ if(!loaded) return; window.storage?.set("brandon_projects",JSON.stringify(projects)).catch(()=>{}); },[projects,loaded]);
  useEffect(()=>{ if(!loaded) return; window.storage?.set("brandon_books",JSON.stringify(books)).catch(()=>{}); },[books,loaded]);
  useEffect(()=>{ if(!loaded) return; window.storage?.set("brandon_settings",JSON.stringify(settings)).catch(()=>{}); },[settings,loaded]);

  const theme = THEMES[settings.theme]?.[settings.darkMode?"dark":"light"]||THEMES.obsidian.dark;
  const activeBook = books.find(b=>b.id===activeBookId)||null;

  if(!loaded) return <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#0C0A07",color:"#C9A84C",fontFamily:"system-ui,sans-serif"}}><div style={{textAlign:"center"}}><div style={{fontSize:"30px",fontWeight:900,letterSpacing:"-.04em",marginBottom:"6px"}}>BrandON<span style={{opacity:.4}}>AI</span></div><div style={{fontSize:"11px",opacity:.4}}>Loading...</div></div></div>;

  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",background:"var(--bg)",color:"var(--txt)"}}>
      <GlobalStyles t={theme} />
      {/* Header */}
      <header style={{padding:"0 20px",height:"50px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--brd)",background:"var(--bg2)",flexShrink:0,zIndex:50}}>
        <div style={{display:"flex",alignItems:"center",gap:"8px",cursor:"pointer"}} onClick={()=>{setView("library");setActiveBookId(null);}}>
          <div style={{width:"26px",height:"26px",background:"var(--accent)",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"13px",fontWeight:900,color:"var(--bg)"}}>B</div>
          <div style={{fontSize:"15px",fontWeight:900,letterSpacing:"-.03em",color:"var(--txt)"}}>Brand<span style={{color:"var(--accent)"}}>ON</span> <span style={{fontWeight:400,opacity:.4,fontSize:"11px"}}>AI</span></div>
        </div>
        <div style={{display:"flex",gap:"5px",alignItems:"center"}}>
          <button onClick={()=>setShowTheme(true)} style={{background:"none",border:"1px solid var(--brd)",cursor:"pointer",color:"var(--txt2)",fontSize:"11px",padding:"4px 10px",borderRadius:"7px",fontFamily:"inherit",display:"flex",alignItems:"center",gap:"4px"}}>
            <span>{THEMES[settings.theme].emoji}</span> {THEMES[settings.theme].name}
          </button>
          <button onClick={()=>setSettings(s=>({...s,darkMode:!s.darkMode}))} style={{background:"none",border:"1px solid var(--brd)",cursor:"pointer",color:"var(--txt2)",fontSize:"13px",padding:"4px 9px",borderRadius:"7px"}}>
            {settings.darkMode?"☀":"◑"}
          </button>
        </div>
      </header>
      <main style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        {view==="library" && <LibraryView projects={projects} books={books}
          onNewProject={name=>setProjects(p=>[...p,{id:uid(),name,createdAt:now()}])}
          onNewBook={()=>setShowCreate(true)}
          onOpenBook={book=>{setActiveBookId(book.id);setView("book");}}
          onDeleteBook={id=>setBooks(b=>b.filter(x=>x.id!==id))}
          onDeleteProject={id=>setProjects(p=>p.filter(x=>x.id!==id))}
          onRenameProject={(id,name)=>setProjects(p=>p.map(x=>x.id===id?{...x,name}:x))}
        />}
        {view==="book" && activeBook && <BookView
          book={activeBook}
          currentTheme={settings.theme}
          darkMode={settings.darkMode}
          onBack={()=>{setView("library");setActiveBookId(null);}}
          onUpdate={b=>setBooks(bs=>bs.map(x=>x.id===b.id?b:x))}
          onDelete={()=>{setBooks(b=>b.filter(x=>x.id!==activeBookId));setView("library");setActiveBookId(null);}}
        />}
      </main>
      {showCreate && <CreateBookModal projects={projects}
        onSave={book=>{setBooks(b=>[book,...b]);setActiveBookId(book.id);setView("book");setShowCreate(false);}}
        onClose={()=>setShowCreate(false)}
      />}
      {showTheme && <ThemePicker currentTheme={settings.theme} darkMode={settings.darkMode}
        onTheme={t=>setSettings(s=>({...s,theme:t}))}
        onDark={d=>setSettings(s=>({...s,darkMode:d}))}
        onClose={()=>setShowTheme(false)}
      />}
    </div>
  );
}
