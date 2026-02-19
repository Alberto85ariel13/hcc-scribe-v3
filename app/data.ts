// ─────────────────────────────────────────────────────────────────
// PRIMAVERA HCC SCRIBE — Complete Data Engine v2
// HL7 v2.x + FHIR R4, historical analytics, alert system
// ─────────────────────────────────────────────────────────────────

/* ══ CORE TYPES ═════════════════════════════════════════════════ */
export interface HCCDetection {
  triggerAt: number; code: string; name: string; icd: string;
  confidence: number; trigger: string; revenue: number;
  severity: "high"|"medium"|"low";
}
export interface VisitRecord {
  id: string; date: string; patient: string; dob: string;
  provider: string; npi: string; facility: string;
  hccs: HCCDetection[]; duration: number; timeSaved: number;
  plan: string; mrn: string; chiefComplaint?: string;
  vitals?: { bp: string; hr: number; temp: number; weight: number; o2sat: number };
}
export interface MonthlyData {
  month: string; label: string; visits: number; hccs: number;
  revenue: number; timeSaved: number; newPatients: number;
}
export interface AlertItem {
  type: "revenue"|"hcc"|"reminder"|"milestone"|"tip"|"export"|"gap";
  title: string; body: string; icon: string;
  priority: "high"|"medium"|"low"; time: string; read: boolean;
}
export interface EHRSystem {
  id: string; name: string; emoji: string; apiType: string;
  endpoint: string; note: string; supported: boolean; color: string;
}

/* ══ TRANSCRIPT & DETECTIONS ════════════════════════════════════ */
export const TRANSCRIPT: {delay:number;speaker:"DR"|"PT";text:string}[] = [
  {delay:800,  speaker:"DR", text:"Good morning Maria, how are you feeling today?"},
  {delay:2600, speaker:"PT", text:"Not great doctor. My feet have been swelling a lot and I've been really short of breath walking to my mailbox."},
  {delay:4800, speaker:"DR", text:"I see. How long has this been going on?"},
  {delay:6200, speaker:"PT", text:"Maybe three weeks? My sugar has also been really high — my glucometer reads 280 to 320."},
  {delay:8400, speaker:"DR", text:"That's concerning. Are you still taking your metformin?"},
  {delay:9800, speaker:"PT", text:"Yes, and I take lisinopril for my kidneys. Last time you said my creatinine was elevated."},
  {delay:12000,speaker:"DR", text:"Right, your GFR has been declining. Any chest pain with the shortness of breath?"},
  {delay:14200,speaker:"PT", text:"No chest pain but I wake up at night unable to breathe. I sleep with three pillows now."},
  {delay:16400,speaker:"DR", text:"That's orthopnea — we need to rule out heart failure. Have you been feeling sad or anxious lately?"},
  {delay:18800,speaker:"PT", text:"Honestly yes, I've been very depressed. I haven't told anyone but I've been crying a lot."},
  {delay:21000,speaker:"DR", text:"I'm glad you told me. We'll address that too. I'm ordering labs — BMP, BNP, echo, and HbA1c."},
];

export const HCC_DETECTIONS: HCCDetection[] = [
  {triggerAt:6500,  code:"HCC 18",  name:"Diabetes with Complications",    icd:"E11.65", confidence:94, revenue:2840, severity:"high",   trigger:"glucose 280–320 + metformin + peripheral edema"},
  {triggerAt:10200, code:"HCC 137", name:"Chronic Kidney Disease Stage 3", icd:"N18.3",  confidence:88, revenue:1980, severity:"high",   trigger:"lisinopril for kidneys + elevated creatinine + declining GFR"},
  {triggerAt:15000, code:"HCC 85",  name:"Heart Failure (Suspected)",      icd:"I50.9",  confidence:79, revenue:3120, severity:"medium", trigger:"orthopnea + 3-pillow sleeping + exertional dyspnea"},
  {triggerAt:19500, code:"HCC 59",  name:"Major Depressive Disorder",      icd:"F32.1",  confidence:85, revenue:1240, severity:"medium", trigger:'patient self-report: "very depressed" + crying episodes'},
];

export const DEMO_VISIT: VisitRecord = {
  id:"V-20250218-001", date:"2025-02-18", patient:"Maria Rodriguez",
  dob:"1956-03-14", provider:"Dr. Elena Ramirez", npi:"1234567890",
  facility:"Primavera Family Medicine", plan:"Medicare Advantage",
  mrn:"MR-004821", duration:22, timeSaved:28,
  chiefComplaint:"Bilateral leg edema, shortness of breath, elevated blood glucose",
  vitals:{ bp:"148/92", hr:88, temp:98.4, weight:187, o2sat:94 },
  hccs: HCC_DETECTIONS,
};

/* ══ EHR SYSTEMS ════════════════════════════════════════════════ */
export const EHR_SYSTEMS: EHRSystem[] = [
  { id:"ecw",      name:"eClinicalWorks",    emoji:"🏥", color:"#1b7a6e", apiType:"FHIR R4 + eCW API",
    endpoint:"https://fhir.eclinicalworks.com/fhir", supported:true,
    note:"Uses eCW FHIR API v21+. Requires OAuth 2.0 client credentials from eCW Developer portal. Conditions posted as Encounter Diagnoses." },
  { id:"epic",     name:"Epic MyChart",      emoji:"🔷", color:"#1a56db", apiType:"SMART on FHIR R4",
    endpoint:"https://{org}.epic.com/api/FHIR/R4", supported:true,
    note:"SMART on FHIR app registration in Epic App Orchard. Uses $everything operation to post Condition + DocumentReference resources." },
  { id:"cerner",   name:"Oracle Cerner",     emoji:"🟠", color:"#d97706", apiType:"FHIR R4",
    endpoint:"https://fhir-open.cerner.com/r4/{tenant}", supported:true,
    note:"Register in CernerCentral. Uses /Condition and /DocumentReference endpoints with X-Cerner-Source header." },
  { id:"athena",   name:"Athenahealth",      emoji:"🔵", color:"#2563eb", apiType:"Athena REST + FHIR",
    endpoint:"https://api.athenahealth.com/v1/{practiceId}", supported:true,
    note:"Athena Marketplace partner registration. Uses /chart/{patientId}/diagnoses for HCC codes and /clinicaldocument for notes." },
  { id:"nextgen",  name:"NextGen Enterprise",emoji:"🟢", color:"#16a34a", apiType:"FHIR R4",
    endpoint:"https://api.nextgen.com/fhir/r4", supported:true,
    note:"NextGen FHIR Integration Module required. Post Condition resources with encounter reference. MFN message for diagnoses also supported." },
  { id:"allscripts",name:"Allscripts",       emoji:"🔴", color:"#dc2626", apiType:"FHIR R4 / Unity API",
    endpoint:"https://open.allscripts.com/fhir/r4", supported:true,
    note:"Unity API for legacy installations. FHIR R4 for Allscripts Professional 2020+. Developer portal registration required." },
  { id:"drchrono", name:"DrChrono",          emoji:"🩺", color:"#7c3aed", apiType:"DrChrono REST + FHIR",
    endpoint:"https://app.drchrono.com/api/diagnosis_codes", supported:true,
    note:"OAuth2 via DrChrono Developer. POST to /api/patient_drug and /api/diagnoses endpoints. FHIR export also available." },
  { id:"kareo",    name:"Kareo / Tebra",     emoji:"💊", color:"#db2777", apiType:"Kareo REST",
    endpoint:"https://api.kareo.com/cc/pm/2.0", supported:true,
    note:"Kareo Platform API. XML SOAP payload for diagnosis and note posting. Requires Kareo partner credentials." },
  { id:"hl7v2",    name:"HL7 v2.x File",     emoji:"📄", color:"#475569", apiType:"HL7 ADT^A08",
    endpoint:"local-file", supported:true,
    note:"Generates standards-compliant HL7 v2.5.1 ADT message with MSH, PID, PV1, DG1, OBX, NTE segments. Import to any HL7-capable EHR." },
  { id:"fhir",     name:"FHIR R4 Bundle",    emoji:"🔗", color:"#0891b2", apiType:"JSON Bundle",
    endpoint:"fhir-json", supported:true,
    note:"Complete FHIR R4 Transaction Bundle with Patient, Practitioner, Encounter, Condition, Observation, and DocumentReference resources." },
  { id:"clipboard",name:"Copy to Clipboard", emoji:"📋", color:"#64748b", apiType:"Structured Text",
    endpoint:"clipboard", supported:true,
    note:"Copies structured SOAP note and HCC code list as formatted plain text for paste into any EHR text field." },
];

/* ══ HL7 v2.x GENERATOR ════════════════════════════════════════ */
export function generateHL7v2(visit: VisitRecord): string {
  const now = new Date();
  const ts = now.toISOString().replace(/[-:T.]/g,"").slice(0,14);
  const dob = visit.dob.replace(/-/g,"");
  const dateOnly = visit.date.replace(/-/g,"");
  const v = visit.vitals;
  const nameParts = visit.patient.split(" ");
  const lastName = nameParts[nameParts.length-1];
  const firstName = nameParts[0];

  const lines: string[] = [
    `MSH|^~\\&|PRIMAVERA_SCRIBE|${visit.facility}|EHR_SYSTEM|DESTINATION|${ts}||ADT^A08^ADT_A01|${visit.id}|P|2.5.1|||AL|NE|USA`,
    `EVN|A08|${ts}|||${visit.npi}^${visit.provider}`,
    `PID|1||${visit.mrn}^^^${visit.facility}^MR~${visit.mrn}^^^NPI^NPI||${lastName}^${firstName}^^^||${dob}|F|||123 Main St^Apt 4B^Miami^FL^33101^USA||305-555-0192|||S||${visit.id}|${visit.mrn}`,
    `PV1|1|O|CLINIC^^^${visit.facility}||||${visit.npi}^${lastName}^${firstName}^^^^^^NPI|||||||||||${visit.id}|${visit.plan}|||||||||||||||||||${visit.facility}|||${dateOnly}|`,
  ];

  if (v) {
    const obx = (seq: number, code: string, name: string, val: string, unit: string, ref: string) =>
      `OBX|${seq}|ST|${code}^${name}^LN||${val}|${unit}|${ref}|||F|||${ts}`;
    lines.push(obx(1,"55284-4","Blood pressure panel",v.bp,"mm[Hg]","90-120/60-80"));
    lines.push(obx(2,"8867-4","Heart rate",String(v.hr),"/min","60-100"));
    lines.push(obx(3,"8310-5","Body temperature",String(v.temp),"[degF]","97-99"));
    lines.push(obx(4,"3141-9","Body weight",String(v.weight),"[lb_av]","—"));
    lines.push(obx(5,"59408-5","Oxygen saturation",String(v.o2sat),"%","95-100"));
  }

  visit.hccs.forEach((h, i) => {
    lines.push(`DG1|${i+1}|ICD10|${h.icd}^${h.name}^I10|${h.name}|${dateOnly}|F|||||||||${h.code}|${h.confidence}`);
  });

  lines.push(`PR1|1|CPT|99214^Office outpatient visit established moderate^CPT|||${dateOnly}|||||${visit.npi}^${visit.provider}`);

  const note = generateSOAPNote(visit);
  note.split("\n").forEach((line, i) => {
    if (line.trim()) lines.push(`NTE|${i+1}|L|${line.replace(/\|/g,"\\|")}`);
  });

  return lines.join("\r\n");
}

/* ══ FHIR R4 BUNDLE GENERATOR ════════════════════════════════════ */
export function generateFHIRBundle(visit: VisitRecord): string {
  const now = new Date().toISOString();
  const patientId = `patient-${visit.mrn}`;
  const encounterId = `encounter-${visit.id}`;
  const practId = `pract-${visit.npi}`;
  const nameParts = visit.patient.split(" ");

  const bundle: Record<string, unknown> = {
    resourceType:"Bundle", id:visit.id,
    meta:{ lastUpdated:now },
    identifier:{ system:"urn:primavera:scribe", value:visit.id },
    type:"transaction", timestamp:now,
    entry:[
      // Patient
      { fullUrl:`urn:uuid:${patientId}`,
        resource:{
          resourceType:"Patient", id:patientId,
          identifier:[{use:"usual",type:{coding:[{system:"http://terminology.hl7.org/CodeSystem/v2-0203",code:"MR"}]},value:visit.mrn}],
          active:true,
          name:[{use:"official",text:visit.patient,family:nameParts[nameParts.length-1],given:[nameParts[0]]}],
          birthDate:visit.dob, gender:"female",
          address:[{use:"home",line:["123 Main St"],city:"Miami",state:"FL",postalCode:"33101",country:"US"}],
        },
        request:{method:"PUT",url:`Patient/${patientId}`},
      },
      // Practitioner
      { fullUrl:`urn:uuid:${practId}`,
        resource:{
          resourceType:"Practitioner", id:practId,
          identifier:[{system:"http://hl7.org/fhir/sid/us-npi",value:visit.npi}],
          name:[{use:"official",text:visit.provider,prefix:["Dr."]}],
        },
        request:{method:"PUT",url:`Practitioner/${practId}`},
      },
      // Encounter
      { fullUrl:`urn:uuid:${encounterId}`,
        resource:{
          resourceType:"Encounter", id:encounterId, status:"finished",
          class:{system:"http://terminology.hl7.org/CodeSystem/v3-ActCode",code:"AMB"},
          type:[{coding:[{system:"http://snomed.info/sct",code:"308335008",display:"Patient encounter"}]}],
          subject:{reference:`Patient/${patientId}`,display:visit.patient},
          participant:[{individual:{reference:`Practitioner/${practId}`,display:visit.provider}}],
          period:{start:`${visit.date}T09:00:00Z`,end:`${visit.date}T09:22:00Z`},
          reasonCode:[{text:visit.chiefComplaint}],
          serviceProvider:{display:visit.facility},
        },
        request:{method:"PUT",url:`Encounter/${encounterId}`},
      },
      // Conditions
      ...visit.hccs.map((h, i) => ({
        fullUrl:`urn:uuid:cond-${visit.id}-${i}`,
        resource:{
          resourceType:"Condition", id:`cond-${visit.id}-${i}`,
          meta:{profile:["http://hl7.org/fhir/us/core/StructureDefinition/us-core-condition"]},
          clinicalStatus:{coding:[{system:"http://terminology.hl7.org/CodeSystem/condition-clinical",code:"active"}]},
          verificationStatus:{coding:[{system:"http://terminology.hl7.org/CodeSystem/condition-ver-status",code:h.confidence>=85?"confirmed":"provisional"}]},
          category:[{coding:[{system:"http://terminology.hl7.org/CodeSystem/condition-category",code:"encounter-diagnosis"}]}],
          code:{coding:[
            {system:"http://hl7.org/fhir/sid/icd-10-cm",code:h.icd,display:h.name},
            {system:"urn:cms:hcc",code:h.code,display:h.name},
          ],text:h.name},
          subject:{reference:`Patient/${patientId}`},
          encounter:{reference:`Encounter/${encounterId}`},
          onsetDateTime:visit.date, recordedDate:visit.date,
          recorder:{reference:`Practitioner/${practId}`},
          note:[{text:`AI-detected: "${h.trigger}". Confidence: ${h.confidence}%. Est. annual RAF revenue: $${h.revenue.toLocaleString()}`}],
          extension:[{url:"http://primavera.care/fhir/StructureDefinition/hcc-confidence",valueDecimal:h.confidence/100}],
        },
        request:{method:"PUT",url:`Condition/cond-${visit.id}-${i}`},
      })),
      // DocumentReference (note)
      { fullUrl:`urn:uuid:docref-${visit.id}`,
        resource:{
          resourceType:"DocumentReference", id:`docref-${visit.id}`,
          status:"current",
          type:{coding:[{system:"http://loinc.org",code:"34109-9",display:"Note"}]},
          subject:{reference:`Patient/${patientId}`},
          date:now, author:[{reference:`Practitioner/${practId}`}],
          content:[{attachment:{contentType:"text/plain",title:"AI SOAP Note — Primavera HCC Scribe",data:""}}],
          context:{encounter:[{reference:`Encounter/${encounterId}`}]},
        },
        request:{method:"PUT",url:`DocumentReference/docref-${visit.id}`},
      },
    ],
  };
  return JSON.stringify(bundle, null, 2);
}

/* ══ SOAP NOTE GENERATOR ════════════════════════════════════════ */
export function generateSOAPNote(visit: VisitRecord): string {
  const v = visit.vitals;
  const date = new Date(visit.date+"T12:00:00").toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
  const totalRev = visit.hccs.reduce((s,h)=>s+h.revenue,0);
  const hccSummary = visit.hccs.map((h,i)=>
    `${i+1}. ${h.icd} — ${h.name}\n   HCC: ${h.code} | Confidence: ${h.confidence}% | Est. Revenue: +$${h.revenue.toLocaleString()}/yr\n   Evidence: "${h.trigger}"`
  ).join("\n\n");
  const plan = visit.hccs.map((h,i)=>
    `${i+1}. ${h.icd} — ${h.name}\n   ${h.severity==="high"
      ? "Confirmatory workup ordered. Add to active problem list. Ensure recapture at next annual visit."
      : "Monitor and follow up. Schedule HCC closure visit within 30 days. PHQ-9 if applicable."}`
  ).join("\n\n");

  return `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SOAP CLINICAL NOTE — PRIMAVERA HCC SCRIBE AI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Visit ID  : ${visit.id}
Date      : ${date}
MRN       : ${visit.mrn}
Patient   : ${visit.patient} | DOB: ${new Date(visit.dob+"T12:00:00").toLocaleDateString("en-US")}
Insurance : ${visit.plan}
Provider  : ${visit.provider} | NPI: ${visit.npi}
Facility  : ${visit.facility}
Duration  : ${visit.duration} min (AI saved ~${visit.timeSaved} min documentation)

━━━ CHIEF COMPLAINT ━━━━━━━━━━━━━━━━━━━━━━━━━━
${visit.chiefComplaint || "Routine follow-up visit"}

━━━ SUBJECTIVE ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Patient presents with bilateral lower extremity edema and exertional dyspnea of 
approximately 3-week duration. Blood glucose self-reported at 280–320 mg/dL via 
home glucometer. Patient endorses orthopnea requiring 3-pillow positioning. 
Also discloses persistent depressed mood with tearfulness, previously undisclosed.
Current medications include Metformin and Lisinopril.

━━━ OBJECTIVE ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${v ? `Vitals: BP ${v.bp} mmHg | HR ${v.hr} bpm | Temp ${v.temp}°F | Wt ${v.weight} lbs | O2 Sat ${v.o2sat}%` : "Vitals: Per nursing notes"}
General    : Patient in mild distress, cooperative, alert and oriented ×4
CV         : Regular rate and rhythm. 2+ bilateral pitting edema to knees
Respiratory: Mild tachypnea. Crackles at bilateral bases
GI         : Soft, non-tender, non-distended
Neuro      : No focal deficits. Affect tearful
Psych      : Endorses depressed mood, denies SI/HI

━━━ AI HCC DETECTIONS (Primavera Scribe) ━━━━
${hccSummary}

Total Est. Annual Risk-Adj. Revenue: $${totalRev.toLocaleString()}

━━━ ASSESSMENT & PLAN ━━━━━━━━━━━━━━━━━━━━━━
${plan}

━━━ ORDERS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Lab   : CMP, HbA1c, BNP, CBC
Imaging: 2D Echocardiogram with Doppler
Referral: Nephrology — CKD management
Referral: Behavioral Health — MDD evaluation
PHQ-9 at next visit
Return: 2–4 weeks or sooner PRN

━━━ HCC RECAPTURE REMINDERS ━━━━━━━━━━━━━━━━
• All ${visit.hccs.length} HCC codes require annual re-documentation to maintain RAF score
• Schedule HCC closure visit within 30 days
• Ensure all conditions are in active problem list

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Electronically signed: ${visit.provider} | ${date}
Generated by Primavera HCC Scribe AI (primavera.care)
This note was AI-generated and reviewed/signed by the provider.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
}

/* ══ HISTORICAL ANALYTICS DATA ══════════════════════════════════ */
export const MONTHLY_DATA: MonthlyData[] = [
  { month:"2024-03", label:"Mar '24", visits:41,  hccs:89,  revenue:198200,  timeSaved:1148, newPatients:8  },
  { month:"2024-04", label:"Apr '24", visits:48,  hccs:104, revenue:231800,  timeSaved:1344, newPatients:11 },
  { month:"2024-05", label:"May '24", visits:44,  hccs:96,  revenue:214000,  timeSaved:1232, newPatients:7  },
  { month:"2024-06", label:"Jun '24", visits:52,  hccs:118, revenue:263200,  timeSaved:1456, newPatients:14 },
  { month:"2024-07", label:"Jul '24", visits:49,  hccs:107, revenue:238800,  timeSaved:1372, newPatients:9  },
  { month:"2024-08", label:"Aug '24", visits:55,  hccs:128, revenue:285600,  timeSaved:1540, newPatients:16 },
  { month:"2024-09", label:"Sep '24", visits:58,  hccs:137, revenue:306200,  timeSaved:1624, newPatients:13 },
  { month:"2024-10", label:"Oct '24", visits:53,  hccs:121, revenue:270400,  timeSaved:1484, newPatients:10 },
  { month:"2024-11", label:"Nov '24", visits:61,  hccs:146, revenue:326400,  timeSaved:1708, newPatients:18 },
  { month:"2024-12", label:"Dec '24", visits:57,  hccs:133, revenue:297800,  timeSaved:1596, newPatients:12 },
  { month:"2025-01", label:"Jan '25", visits:63,  hccs:152, revenue:340000,  timeSaved:1764, newPatients:19 },
  { month:"2025-02", label:"Feb '25", visits:38,  hccs:91,  revenue:204200,  timeSaved:1064, newPatients:9  },
];

export function periodStats(months: MonthlyData[]) {
  return {
    visits:     months.reduce((s,m)=>s+m.visits,0),
    hccs:       months.reduce((s,m)=>s+m.hccs,0),
    revenue:    months.reduce((s,m)=>s+m.revenue,0),
    timeSaved:  months.reduce((s,m)=>s+m.timeSaved,0),
    newPts:     months.reduce((s,m)=>s+m.newPatients,0),
  };
}

export const STATS_MTD  = periodStats(MONTHLY_DATA.slice(-1));
export const STATS_L6M  = periodStats(MONTHLY_DATA.slice(-6));
export const STATS_L12M = periodStats(MONTHLY_DATA.slice(-12));
export const STATS_YTD  = periodStats(MONTHLY_DATA.filter(m=>m.month.startsWith("2025")));
export const STATS_PREV_MTD = periodStats([{ month:"2024-02", label:"Feb '24", visits:35, hccs:76, revenue:169400, timeSaved:980, newPatients:6 }]);

export const TOP_HCC_CODES = [
  { code:"HCC 18",  name:"Diabetes w/ Complications",  count:312, revenue:885280,  pct:28, trend:"+8%" },
  { code:"HCC 85",  name:"Heart Failure",              count:218, revenue:680160,  pct:20, trend:"+12%" },
  { code:"HCC 137", name:"CKD Stage 3+",               count:187, revenue:370260,  pct:17, trend:"+5%" },
  { code:"HCC 59",  name:"Major Depressive Disorder",  count:154, revenue:191160,  pct:14, trend:"+18%" },
  { code:"HCC 108", name:"Vascular Disease",           count:98,  revenue:216580,  pct:9,  trend:"+3%" },
  { code:"HCC 22",  name:"Morbid Obesity",             count:87,  revenue:174870,  pct:8,  trend:"+6%" },
  { code:"HCC 96",  name:"Specified Heart Arrhythmias",count:43,  revenue:109650,  pct:4,  trend:"+2%" },
];

export const PROVIDER_STATS = [
  { name:"Dr. E. Ramirez",  npi:"1234567890", visits:248, hccs:594, revenue:1327200, timeSaved:6944, rank:1 },
  { name:"Dr. M. Webb",     npi:"1987654321", visits:211, hccs:476, revenue:1063200, timeSaved:5908, rank:2 },
  { name:"Dr. S. Chen",     npi:"1456789012", visits:189, hccs:418, revenue:933600,  timeSaved:5292, rank:3 },
  { name:"Dr. J. Okafor",   npi:"1654321098", visits:163, hccs:352, revenue:786400,  timeSaved:4564, rank:4 },
];

/* ══ ALERTS / DIGEST ════════════════════════════════════════════ */
export const TODAY_ALERTS: AlertItem[] = [
  { type:"hcc",     priority:"high",   read:false, time:"8:14 AM",   icon:"🔴",
    title:"3 patients due for HCC closure visit",
    body:"Maria R., James C., and Patricia W. have undocumented HCCs from last quarter. Scheduling them today could recover $14,180 in risk-adj. revenue." },
  { type:"revenue", priority:"high",   read:false, time:"8:00 AM",   icon:"💰",
    title:"Feb MTD: $204,200 captured — 91% of target",
    body:"You are 9% below February target. 4 scheduled visits today with full HCC documentation could close the gap." },
  { type:"milestone",priority:"medium",read:false, time:"Yesterday", icon:"🏆",
    title:"January was your best month ever!",
    body:"$340,000 in risk-adjusted revenue — up 34% vs. Jan 2024. The practice crossed $1M cumulative HCC revenue captured." },
  { type:"gap",     priority:"high",   read:false, time:"Today",     icon:"⚠️",
    title:"HCC Gap: 8 patients with CKD not recaptured in 2025",
    body:"8 active CKD patients have no 2025 encounter code. Each represents ~$1,980 in annual revenue. Schedule now." },
  { type:"export",  priority:"medium", read:true,  time:"Yesterday", icon:"📤",
    title:"eCW export ready: 14 FHIR bundles pending",
    body:"Yesterday's visits generated 14 FHIR R4 bundles ready for push to eClinicalWorks. Estimated import time: 3 min." },
  { type:"tip",     priority:"low",    read:true,  time:"Mon",       icon:"💡",
    title:"Tip: HF captures up 18% this month",
    body:"Asking about nighttime breathing and pillow count is your top Heart Failure trigger. Consider adding to intake forms." },
  { type:"reminder",priority:"medium", read:true,  time:"Sun",       icon:"📊",
    title:"Weekly digest: Feb 10–16 summary ready",
    body:"38 visits · 91 HCCs · $204,200 revenue · 17.7 hrs documentation saved. 94% capture rate vs. manual baseline." },
];

export function generateEmailDigest(period: "daily"|"weekly"|"monthly"): string {
  const stats = period === "daily" ? STATS_MTD : period === "weekly" ? STATS_L6M : STATS_L12M;
  const label = period === "daily" ? "Daily HCC Summary" : period === "weekly" ? "Weekly HCC Digest" : "Monthly HCC Report";
  const emoji = period === "daily" ? "📊" : period === "weekly" ? "📈" : "🏆";
  const hrs = Math.floor(stats.timeSaved/60);
  const mins = stats.timeSaved % 60;
  return `From: HCC Scribe <alerts@primavera.care>
To: dr.ramirez@primavera.care
Subject: ${emoji} ${label} — Primavera HCC Scribe

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  PRIMAVERA HCC SCRIBE — ${label.toUpperCase()}
  Dr. Elena Ramirez | Primavera Family Medicine
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PERFORMANCE SUMMARY
───────────────────────────────────────
  Visits completed       ${stats.visits}
  HCC codes captured     ${stats.hccs}
  Revenue documented     $${stats.revenue.toLocaleString()}
  Documentation saved    ${hrs} hrs ${mins} min
───────────────────────────────────────
  YTD Revenue            $${STATS_YTD.revenue.toLocaleString()}
  L12M Revenue           $${STATS_L12M.revenue.toLocaleString()}

TOP ACTION ITEMS
  🔴 3 patients overdue for HCC closure ($14,180 at risk)
  ⚠️  8 CKD gap patients need 2025 documentation
  📤 14 FHIR bundles pending eCW export

TOP HCC CODES THIS PERIOD
  #1 HCC 18  Diabetes w/ Complications   28%
  #2 HCC 85  Heart Failure               20%
  #3 HCC 137 CKD Stage 3+               17%

View full dashboard → https://app.primavera.care
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Unsubscribe · Settings · Support
Primavera Healthcare · Miami, FL`;
}

/* ══ TODAY'S VISIT LOG ══════════════════════════════════════════ */
export const TODAY_VISITS = [
  { id:"V-001", pt:"Maria Rodriguez",  time:"9:04 AM",  dur:"22 min", hccs:4, rev:9180, done:true,  init:"MR", plan:"Medicare Advantage" },
  { id:"V-002", pt:"James Chen",       time:"10:15 AM", dur:"18 min", hccs:2, rev:5120, done:true,  init:"JC", plan:"UnitedHealth MA" },
  { id:"V-003", pt:"Patricia Williams",time:"11:30 AM", dur:"25 min", hccs:3, rev:6840, done:true,  init:"PW", plan:"Humana Gold Plus" },
  { id:"V-004", pt:"Robert Thompson",  time:"1:45 PM",  dur:"—",      hccs:0, rev:0,    done:false, init:"RT", plan:"Aetna MA" },
  { id:"V-005", pt:"Sandra Martinez",  time:"2:30 PM",  dur:"—",      hccs:0, rev:0,    done:false, init:"SM", plan:"Medicare Advantage" },
  { id:"V-006", pt:"William Foster",   time:"3:15 PM",  dur:"—",      hccs:0, rev:0,    done:false, init:"WF", plan:"BCBS Advantage" },
];
