// import { useState } from "react";
// import type { CSSProperties } from "react";

// // ─── Types ────────────────────────────────────────────────────
// interface SlabDetail {
//   _key: number;
//   SlabID?: number;
//   FromValue: string;
//   ToValue: string;
//   Rate: string;
// }

// interface NestedDetail {
//   _key: number;
//   QuotNstedDetid?: number;
//   UQM: string[];
//   ValidFrom: string;
//   ValidTill: string;
//   slab: boolean;
//   slabDetails: SlabDetail[];
// }

// interface QuotationDetail {
//   _key: number;
//   QuotDetId?: number;
//   lobid: string;
//   customHouseId: string[];
//   customHouseName: string;
//   ValidFrom: string;
//   ValidTill: string;
//   nested_details: NestedDetail[];
// }

// interface QuotationMaster {
//   QuotDate: string;
//   ValidFrom: string;
//   ValidTill: string;
//   GoodsTypeID: string;
//   org_id: string;
//   org_branch_id: string;
// }

// interface GoodsType {
//   id: string;
//   name: string;
// }

// interface LobOption {
//   id: string;
//   name: string;
// }

// interface CustomHouse {
//   id: string;
//   name: string;
// }

// // ─── Constants ────────────────────────────────────────────────
// const GOODS_TYPES: GoodsType[] = [
//   { id: "1", name: "General Cargo" },
//   { id: "2", name: "Hazardous Goods" },
//   { id: "3", name: "Perishables" },
//   { id: "4", name: "Bulk Cargo" },
//   { id: "5", name: "Liquid Cargo" },
// ];

// const LOB_OPTIONS: LobOption[] = [
//   { id: "101", name: "Ocean Freight" },
//   { id: "102", name: "Air Freight" },
//   { id: "103", name: "Road Freight" },
//   { id: "104", name: "Customs Clearance" },
//   { id: "105", name: "Warehousing" },
// ];

// const CUSTOM_HOUSES: CustomHouse[] = [
//   { id: "CH001", name: "Nhava Sheva" },
//   { id: "CH002", name: "Chennai Sea" },
//   { id: "CH003", name: "Mundra" },
//   { id: "CH004", name: "Kolkata" },
//   { id: "CH005", name: "Bangalore Air" },
//   { id: "CH006", name: "Delhi Air" },
// ];

// const UQM_OPTIONS: string[] = ["KG", "CBM", "TEU", "FEU", "UNIT", "MT", "LT"];

// // ─── Factory Functions ────────────────────────────────────────
// const createNested = (): NestedDetail => ({
//   _key: Math.random(),
//   UQM: [],
//   ValidFrom: "",
//   ValidTill: "",
//   slab: false,
//   slabDetails: [],
// });

// const createDetail = (): QuotationDetail => ({
//   _key: Math.random(),
//   lobid: "",
//   customHouseId: [],
//   customHouseName: "",
//   ValidFrom: "",
//   ValidTill: "",
//   nested_details: [createNested()],
// });

// const initialMaster: QuotationMaster = {
//   QuotDate: "",
//   ValidFrom: "",
//   ValidTill: "",
//   GoodsTypeID: "",
//   org_id: "",
//   org_branch_id: "",
// };

// // ─── Main Component ───────────────────────────────────────────
// export default function QuotationForm() {
//   const [master, setMaster] = useState<QuotationMaster>(initialMaster);
//   const [details, setDetails] = useState<QuotationDetail[]>([createDetail()]);
//   const [expandedDet, setExpandedDet] = useState<Record<number, boolean>>({});
//   const [expandedNested, setExpandedNested] = useState<Record<string, boolean>>({});
//   const [submitted, setSubmitted] = useState<boolean>(false);
//   const [activeStep, setActiveStep] = useState<number>(0);

//   // ── Master Handlers ──
//   const setMasterField = (k: keyof QuotationMaster, v: string): void =>
//     setMaster((p) => ({ ...p, [k]: v }));

//   // ── Detail Handlers ──
//   const addDetail = (): void =>
//     setDetails((p) => [...p, createDetail()]);

//   const removeDetail = (idx: number): void =>
//     setDetails((p) => p.filter((_, i) => i !== idx));

//   const setDetField = (idx: number, k: keyof QuotationDetail, v: QuotationDetail[keyof QuotationDetail]): void =>
//     setDetails((p) => p.map((d, i) => (i === idx ? { ...d, [k]: v } : d)));

//   const toggleCustomHouse = (idx: number, chId: string): void => {
//     setDetails((p) =>
//       p.map((d, i) => {
//         if (i !== idx) return d;
//         const ids = d.customHouseId.includes(chId)
//           ? d.customHouseId.filter((x) => x !== chId)
//           : [...d.customHouseId, chId];
//         return { ...d, customHouseId: ids };
//       })
//     );
//   };

//   // ── Nested Handlers ──
//   const addNested = (dIdx: number): void =>
//     setDetails((p) =>
//       p.map((d, i) =>
//         i === dIdx
//           ? { ...d, nested_details: [...d.nested_details, createNested()] }
//           : d
//       )
//     );

//   const removeNested = (dIdx: number, nIdx: number): void =>
//     setDetails((p) =>
//       p.map((d, i) =>
//         i === dIdx
//           ? { ...d, nested_details: d.nested_details.filter((_, j) => j !== nIdx) }
//           : d
//       )
//     );

//   const setNestedField = (dIdx: number, nIdx: number, k: keyof NestedDetail, v: NestedDetail[keyof NestedDetail]): void =>
//     setDetails((p) =>
//       p.map((d, i) =>
//         i === dIdx
//           ? {
//               ...d,
//               nested_details: d.nested_details.map((n, j) =>
//                 j === nIdx ? { ...n, [k]: v } : n
//               ),
//             }
//           : d
//       )
//     );

//   const toggleUQM = (dIdx: number, nIdx: number, uqm: string): void => {
//     setDetails((p) =>
//       p.map((d, i) => {
//         if (i !== dIdx) return d;
//         return {
//           ...d,
//           nested_details: d.nested_details.map((n, j) => {
//             if (j !== nIdx) return n;
//             const arr = n.UQM.includes(uqm)
//               ? n.UQM.filter((x) => x !== uqm)
//               : [...n.UQM, uqm];
//             return { ...n, UQM: arr };
//           }),
//         };
//       })
//     );
//   };

//   // ── Slab Handlers ──
//   const addSlab = (dIdx: number, nIdx: number): void =>
//     setDetails((p) =>
//       p.map((d, i) =>
//         i === dIdx
//           ? {
//               ...d,
//               nested_details: d.nested_details.map((n, j) =>
//                 j === nIdx
//                   ? {
//                       ...n,
//                       slabDetails: [
//                         ...n.slabDetails,
//                         { _key: Math.random(), FromValue: "", ToValue: "", Rate: "" },
//                       ],
//                     }
//                   : n
//               ),
//             }
//           : d
//       )
//     );

//   const removeSlab = (dIdx: number, nIdx: number, sIdx: number): void =>
//     setDetails((p) =>
//       p.map((d, i) =>
//         i === dIdx
//           ? {
//               ...d,
//               nested_details: d.nested_details.map((n, j) =>
//                 j === nIdx
//                   ? { ...n, slabDetails: n.slabDetails.filter((_, k) => k !== sIdx) }
//                   : n
//               ),
//             }
//           : d
//       )
//     );

//   const setSlabField = (dIdx: number, nIdx: number, sIdx: number, k: keyof SlabDetail, v: string): void =>
//     setDetails((p) =>
//       p.map((d, i) =>
//         i === dIdx
//           ? {
//               ...d,
//               nested_details: d.nested_details.map((n, j) =>
//                 j === nIdx
//                   ? {
//                       ...n,
//                       slabDetails: n.slabDetails.map((s, l) =>
//                         l === sIdx ? { ...s, [k]: v } : s
//                       ),
//                     }
//                   : n
//               ),
//             }
//           : d
//       )
//     );

//   const handleSubmit = (): void => {
//     setSubmitted(true);
//     setTimeout(() => setSubmitted(false), 3000);
//   };

//   const steps: string[] = ["Master Info", "Line Details", "Review"];

//   return (
//     <div style={styles.root}>
//       <style>{css}</style>

//       {/* ── Header ── */}
//       <div style={styles.header}>
//         <div style={styles.headerLeft}>
//           <span style={styles.logo}>⬡</span>
//           <div>
//             <div style={styles.headerTitle}>QUOTATION BUILDER</div>
//             <div style={styles.headerSub}>Freight & Logistics Rate Card</div>
//           </div>
//         </div>
//         <div style={styles.stepNav}>
//           {steps.map((s, i) => (
//             <button
//               key={s}
//               onClick={() => setActiveStep(i)}
//               style={{ ...styles.stepBtn, ...(activeStep === i ? styles.stepBtnActive : {}) }}
//             >
//               <span style={styles.stepNum}>{i + 1}</span>
//               <span>{s}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       <div style={styles.body}>

//         {/* ══ STEP 0: MASTER ══ */}
//         {activeStep === 0 && (
//           <div className="fadeIn">
//             <SectionTitle icon="◈" label="Quotation Header" />
//             <div style={styles.masterGrid}>
//               <Field label="Quotation Date" required>
//                 <input type="date" style={styles.input} value={master.QuotDate}
//                   onChange={(e) => setMasterField("QuotDate", e.target.value)} />
//               </Field>
//               <Field label="Valid From" required>
//                 <input type="date" style={styles.input} value={master.ValidFrom}
//                   onChange={(e) => setMasterField("ValidFrom", e.target.value)} />
//               </Field>
//               <Field label="Valid Till" required>
//                 <input type="date" style={styles.input} value={master.ValidTill}
//                   onChange={(e) => setMasterField("ValidTill", e.target.value)} />
//               </Field>
//               <Field label="Goods Type" required>
//                 <select style={styles.input} value={master.GoodsTypeID}
//                   onChange={(e) => setMasterField("GoodsTypeID", e.target.value)}>
//                   <option value="">— Select Goods Type —</option>
//                   {GOODS_TYPES.map((g) => (
//                     <option key={g.id} value={g.id}>{g.name}</option>
//                   ))}
//                 </select>
//               </Field>
//               <Field label="Organisation ID" required>
//                 <input style={styles.input} placeholder="e.g. ORG-001" value={master.org_id}
//                   onChange={(e) => setMasterField("org_id", e.target.value)} />
//               </Field>
//               <Field label="Branch ID" required>
//                 <input style={styles.input} placeholder="e.g. BR-001" value={master.org_branch_id}
//                   onChange={(e) => setMasterField("org_branch_id", e.target.value)} />
//               </Field>
//             </div>
//             <div style={styles.stepActions}>
//               <button style={styles.btnPrimary} onClick={() => setActiveStep(1)}>
//                 Continue to Line Details →
//               </button>
//             </div>
//           </div>
//         )}

//         {/* ══ STEP 1: DETAILS ══ */}
//         {activeStep === 1 && (
//           <div className="fadeIn">
//             <div style={styles.sectionHeader}>
//               <SectionTitle icon="◉" label="Quotation Details" />
//               <button style={styles.btnAdd} onClick={addDetail}>+ Add LOB Line</button>
//             </div>

//             {details.map((det, dIdx) => (
//               <DetailCard
//                 key={det._key}
//                 det={det}
//                 dIdx={dIdx}
//                 expanded={!!expandedDet[dIdx]}
//                 onToggle={() => setExpandedDet((p) => ({ ...p, [dIdx]: !p[dIdx] }))}
//                 onRemove={() => removeDetail(dIdx)}
//                 setDetField={setDetField}
//                 toggleCustomHouse={toggleCustomHouse}
//                 addNested={addNested}
//                 removeNested={removeNested}
//                 setNestedField={setNestedField}
//                 toggleUQM={toggleUQM}
//                 addSlab={addSlab}
//                 removeSlab={removeSlab}
//                 setSlabField={setSlabField}
//                 expandedNested={expandedNested}
//                 setExpandedNested={setExpandedNested}
//               />
//             ))}

//             <div style={styles.stepActions}>
//               <button style={styles.btnGhost} onClick={() => setActiveStep(0)}>← Back</button>
//               <button style={styles.btnPrimary} onClick={() => setActiveStep(2)}>Review →</button>
//             </div>
//           </div>
//         )}

//         {/* ══ STEP 2: REVIEW ══ */}
//         {activeStep === 2 && (
//           <div className="fadeIn">
//             <SectionTitle icon="◎" label="Review & Submit" />
//             <ReviewPanel master={master} details={details} />
//             <div style={styles.stepActions}>
//               <button style={styles.btnGhost} onClick={() => setActiveStep(1)}>← Back</button>
//               <button
//                 style={{ ...styles.btnPrimary, ...(submitted ? styles.btnSuccess : {}) }}
//                 onClick={handleSubmit}
//               >
//                 {submitted ? "✓ Saved Successfully!" : "Save Quotation"}
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── Detail Card ──────────────────────────────────────────────
// interface DetailCardProps {
//   det: QuotationDetail;
//   dIdx: number;
//   expanded: boolean;
//   onToggle: () => void;
//   onRemove: () => void;
//   setDetField: (idx: number, k: keyof QuotationDetail, v: QuotationDetail[keyof QuotationDetail]) => void;
//   toggleCustomHouse: (idx: number, chId: string) => void;
//   addNested: (dIdx: number) => void;
//   removeNested: (dIdx: number, nIdx: number) => void;
//   setNestedField: (dIdx: number, nIdx: number, k: keyof NestedDetail, v: NestedDetail[keyof NestedDetail]) => void;
//   toggleUQM: (dIdx: number, nIdx: number, uqm: string) => void;
//   addSlab: (dIdx: number, nIdx: number) => void;
//   removeSlab: (dIdx: number, nIdx: number, sIdx: number) => void;
//   setSlabField: (dIdx: number, nIdx: number, sIdx: number, k: keyof SlabDetail, v: string) => void;
//   expandedNested: Record<string, boolean>;
//   setExpandedNested: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
// }

// function DetailCard({
//   det, dIdx, expanded, onToggle, onRemove,
//   setDetField, toggleCustomHouse,
//   addNested, removeNested, setNestedField, toggleUQM,
//   addSlab, removeSlab, setSlabField,
//   expandedNested, setExpandedNested,
// }: DetailCardProps) {
//   const lobName = LOB_OPTIONS.find((l) => l.id === det.lobid)?.name ?? "—";

//   return (
//     <div style={styles.detCard}>
//       <div style={styles.detCardHeader} onClick={onToggle}>
//         <div style={styles.detCardHeaderLeft}>
//           <span style={styles.detIndex}>#{dIdx + 1}</span>
//           <div>
//             <div style={styles.detCardTitle}>{det.lobid ? lobName : "New LOB Line"}</div>
//             <div style={styles.detCardSub}>
//               {det.customHouseId.length > 0
//                 ? `${det.customHouseId.length} Custom House(s) selected`
//                 : "No custom house selected"}
//               {det.ValidFrom && det.ValidTill ? ` · ${det.ValidFrom} → ${det.ValidTill}` : ""}
//             </div>
//           </div>
//         </div>
//         <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
//           <span style={styles.nestBadge}>{det.nested_details.length} charge(s)</span>
//           <span style={styles.chevron}>{expanded ? "▲" : "▼"}</span>
//           <button style={styles.btnDanger} onClick={(e) => { e.stopPropagation(); onRemove(); }}>✕</button>
//         </div>
//       </div>

//       {expanded && (
//         <div style={styles.detCardBody} className="fadeIn">
//           <div style={styles.detGrid}>
//             <Field label="Line of Business" required>
//               <select style={styles.input} value={det.lobid}
//                 onChange={(e) => setDetField(dIdx, "lobid", e.target.value)}>
//                 <option value="">— Select LOB —</option>
//                 {LOB_OPTIONS.map((l) => (
//                   <option key={l.id} value={l.id}>{l.name}</option>
//                 ))}
//               </select>
//             </Field>
//             <Field label="Valid From">
//               <input type="date" style={styles.input} value={det.ValidFrom}
//                 onChange={(e) => setDetField(dIdx, "ValidFrom", e.target.value)} />
//             </Field>
//             <Field label="Valid Till">
//               <input type="date" style={styles.input} value={det.ValidTill}
//                 onChange={(e) => setDetField(dIdx, "ValidTill", e.target.value)} />
//             </Field>
//           </div>

//           <Field label="Custom House(s)">
//             <div style={styles.chipGrid}>
//               {CUSTOM_HOUSES.map((ch) => {
//                 const sel = det.customHouseId.includes(ch.id);
//                 return (
//                   <button key={ch.id}
//                     style={{ ...styles.chip, ...(sel ? styles.chipActive : {}) }}
//                     onClick={() => toggleCustomHouse(dIdx, ch.id)}
//                   >
//                     {sel && <span style={styles.chipCheck}>✓ </span>}
//                     {ch.name}
//                   </button>
//                 );
//               })}
//             </div>
//           </Field>

//           <div style={{ marginTop: 20 }}>
//             <div style={styles.nestedHeader}>
//               <span style={styles.nestedTitle}>⬡ Charge Lines</span>
//               <button style={styles.btnAddSm} onClick={() => addNested(dIdx)}>+ Add Charge</button>
//             </div>

//             {det.nested_details.map((n, nIdx) => (
//               <NestedCard
//                 key={n._key}
//                 n={n}
//                 dIdx={dIdx}
//                 nIdx={nIdx}
//                 expanded={!!expandedNested[`${dIdx}-${nIdx}`]}
//                 onToggle={() =>
//                   setExpandedNested((p) => ({ ...p, [`${dIdx}-${nIdx}`]: !p[`${dIdx}-${nIdx}`] }))
//                 }
//                 onRemove={() => removeNested(dIdx, nIdx)}
//                 setNestedField={setNestedField}
//                 toggleUQM={toggleUQM}
//                 addSlab={() => addSlab(dIdx, nIdx)}
//                 removeSlab={(sIdx: number) => removeSlab(dIdx, nIdx, sIdx)}
//                 setSlabField={(sIdx: number, k: keyof SlabDetail, v: string) => setSlabField(dIdx, nIdx, sIdx, k, v)}
//               />
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── Nested Card ──────────────────────────────────────────────
// interface NestedCardProps {
//   n: NestedDetail;
//   dIdx: number;
//   nIdx: number;
//   expanded: boolean;
//   onToggle: () => void;
//   onRemove: () => void;
//   setNestedField: (dIdx: number, nIdx: number, k: keyof NestedDetail, v: NestedDetail[keyof NestedDetail]) => void;
//   toggleUQM: (dIdx: number, nIdx: number, uqm: string) => void;
//   addSlab: () => void;
//   removeSlab: (sIdx: number) => void;
//   setSlabField: (sIdx: number, k: keyof SlabDetail, v: string) => void;
// }

// function NestedCard({
//   n, dIdx, nIdx, expanded, onToggle, onRemove,
//   setNestedField, toggleUQM,
//   addSlab, removeSlab, setSlabField,
// }: NestedCardProps) {
//   return (
//     <div style={styles.nestedCard}>
//       <div style={styles.nestedCardHeader} onClick={onToggle}>
//         <div style={styles.detCardHeaderLeft}>
//           <span style={styles.nestedIndex}>{nIdx + 1}</span>
//           <div>
//             <div style={styles.nestedCardTitle}>
//               {n.UQM.length > 0 ? n.UQM.join(", ") : "New Charge Line"}
//             </div>
//             <div style={styles.detCardSub}>
//               {n.slab ? `Slab pricing · ${n.slabDetails.length} slab(s)` : "Flat rate"}
//               {n.ValidFrom ? ` · ${n.ValidFrom} → ${n.ValidTill}` : ""}
//             </div>
//           </div>
//         </div>
//         <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
//           <span style={styles.chevron}>{expanded ? "▲" : "▼"}</span>
//           <button style={styles.btnDanger} onClick={(e) => { e.stopPropagation(); onRemove(); }}>✕</button>
//         </div>
//       </div>

//       {expanded && (
//         <div style={styles.nestedCardBody} className="fadeIn">
//           <div style={styles.detGrid}>
//             <Field label="Valid From">
//               <input type="date" style={styles.input} value={n.ValidFrom}
//                 onChange={(e) => setNestedField(dIdx, nIdx, "ValidFrom", e.target.value)} />
//             </Field>
//             <Field label="Valid Till">
//               <input type="date" style={styles.input} value={n.ValidTill}
//                 onChange={(e) => setNestedField(dIdx, nIdx, "ValidTill", e.target.value)} />
//             </Field>
//           </div>

//           <Field label="Unit / Qty Mode (UQM)">
//             <div style={styles.chipGrid}>
//               {UQM_OPTIONS.map((u) => {
//                 const sel = n.UQM.includes(u);
//                 return (
//                   <button key={u}
//                     style={{ ...styles.chip, ...(sel ? styles.chipActive : {}) }}
//                     onClick={() => toggleUQM(dIdx, nIdx, u)}
//                   >
//                     {sel && <span style={styles.chipCheck}>✓ </span>}
//                     {u}
//                   </button>
//                 );
//               })}
//             </div>
//           </Field>

//           <div style={styles.slabToggleRow}>
//             <span style={styles.slabToggleLabel}>Slab-based Pricing</span>
//             <button
//               style={{ ...styles.toggle, ...(n.slab ? styles.toggleOn : {}) }}
//               onClick={() => setNestedField(dIdx, nIdx, "slab", !n.slab)}
//             >
//               <span style={{ ...styles.toggleKnob, ...(n.slab ? styles.toggleKnobOn : {}) }} />
//             </button>
//           </div>

//           {n.slab && (
//             <div style={{ marginTop: 12 }}>
//               <div style={styles.nestedHeader}>
//                 <span style={styles.slabTitle}>Rate Slabs</span>
//                 <button style={styles.btnAddSm} onClick={addSlab}>+ Add Slab</button>
//               </div>
//               <div style={styles.slabTable}>
//                 <div style={styles.slabTableHeader}>
//                   <span>From Value</span>
//                   <span>To Value</span>
//                   <span>Rate</span>
//                   <span></span>
//                 </div>
//                 {n.slabDetails.map((s, sIdx) => (
//                   <div key={s._key} style={styles.slabRow}>
//                     <input style={styles.slabInput} type="number" placeholder="0"
//                       value={s.FromValue}
//                       onChange={(e) => setSlabField(sIdx, "FromValue", e.target.value)} />
//                     <input style={styles.slabInput} type="number" placeholder="∞"
//                       value={s.ToValue}
//                       onChange={(e) => setSlabField(sIdx, "ToValue", e.target.value)} />
//                     <input style={styles.slabInput} type="number" placeholder="0.00"
//                       value={s.Rate}
//                       onChange={(e) => setSlabField(sIdx, "Rate", e.target.value)} />
//                     <button style={styles.btnDanger} onClick={() => removeSlab(sIdx)}>✕</button>
//                   </div>
//                 ))}
//                 {n.slabDetails.length === 0 && (
//                   <div style={styles.emptySlabs}>No slabs added yet</div>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── Review Panel ─────────────────────────────────────────────
// interface ReviewPanelProps {
//   master: QuotationMaster;
//   details: QuotationDetail[];
// }

// function ReviewPanel({ master, details }: ReviewPanelProps) {
//   return (
//     <div style={styles.reviewPanel}>
//       <div style={styles.reviewSection}>
//         <div style={styles.reviewSectionTitle}>Header Info</div>
//         <div style={styles.reviewGrid}>
//           {(Object.entries(master) as [keyof QuotationMaster, string][]).map(([k, v]) => (
//             <div key={k} style={styles.reviewRow}>
//               <span style={styles.reviewKey}>{k}</span>
//               <span style={styles.reviewVal}>{v || "—"}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//       {details.map((det, dIdx) => {
//         const lob = LOB_OPTIONS.find((l) => l.id === det.lobid)?.name ?? det.lobid;
//         return (
//           <div key={dIdx} style={styles.reviewSection}>
//             <div style={styles.reviewSectionTitle}>LOB Line #{dIdx + 1}: {lob}</div>
//             <div style={styles.reviewGrid}>
//               <div style={styles.reviewRow}>
//                 <span style={styles.reviewKey}>Custom Houses</span>
//                 <span style={styles.reviewVal}>
//                   {det.customHouseId.length ? det.customHouseId.join(", ") : "None"}
//                 </span>
//               </div>
//               <div style={styles.reviewRow}>
//                 <span style={styles.reviewKey}>Valid</span>
//                 <span style={styles.reviewVal}>{det.ValidFrom} → {det.ValidTill}</span>
//               </div>
//               <div style={styles.reviewRow}>
//                 <span style={styles.reviewKey}>Charge Lines</span>
//                 <span style={styles.reviewVal}>{det.nested_details.length}</span>
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // ─── Helper Components ────────────────────────────────────────
// interface SectionTitleProps {
//   icon: string;
//   label: string;
// }

// function SectionTitle({ icon, label }: SectionTitleProps) {
//   return (
//     <div style={styles.sectionTitle}>
//       <span style={styles.sectionIcon}>{icon}</span>
//       <span>{label}</span>
//     </div>
//   );
// }

// interface FieldProps {
//   label: string;
//   required?: boolean;
//   children: React.ReactNode;
// }

// function Field({ label, required = false, children }: FieldProps) {
//   return (
//     <div style={styles.field}>
//       <label style={styles.label}>
//         {label}
//         {required && <span style={styles.required}> *</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// // ─── Styles ───────────────────────────────────────────────────
// const C = {
//   bg: "#0d1117",
//   surface: "#161b22",
//   surface2: "#1c2333",
//   border: "#30363d",
//   accent: "#f78166",
//   accentDim: "#3d1f1a",
//   text: "#e6edf3",
//   textMuted: "#8b949e",
//   textDim: "#484f58",
//   green: "#3fb950",
//   yellow: "#d29922",
//   blue: "#58a6ff",
// } as const;

// const styles: Record<string, CSSProperties> = {
//   root: {
//     fontFamily: "'DM Mono', 'Fira Code', 'Consolas', monospace",
//     background: C.bg,
//     color: C.text,
//     minHeight: "100vh",
//     fontSize: 13,
//   },
//   header: {
//     background: C.surface,
//     borderBottom: `1px solid ${C.border}`,
//     padding: "16px 28px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     flexWrap: "wrap",
//     gap: 16,
//   },
//   headerLeft: { display: "flex", alignItems: "center", gap: 14 },
//   logo: { fontSize: 28, color: C.accent },
//   headerTitle: { fontSize: 16, fontWeight: 700, letterSpacing: "0.1em", color: C.text },
//   headerSub: { fontSize: 11, color: C.textMuted, marginTop: 2 },
//   stepNav: { display: "flex", gap: 4 },
//   stepBtn: {
//     background: "transparent",
//     border: `1px solid ${C.border}`,
//     color: C.textMuted,
//     borderRadius: 6,
//     padding: "6px 14px",
//     cursor: "pointer",
//     display: "flex",
//     alignItems: "center",
//     gap: 8,
//     fontSize: 12,
//     transition: "all 0.15s",
//   },
//   stepBtnActive: {
//     background: C.accentDim,
//     borderColor: C.accent,
//     color: C.accent,
//   },
//   stepNum: {
//     background: C.border,
//     borderRadius: "50%",
//     width: 18,
//     height: 18,
//     display: "inline-flex",
//     alignItems: "center",
//     justifyContent: "center",
//     fontSize: 10,
//   },
//   body: { padding: "28px 32px", maxWidth: 980, margin: "0 auto" },
//   sectionTitle: {
//     display: "flex",
//     alignItems: "center",
//     gap: 10,
//     fontSize: 14,
//     fontWeight: 700,
//     color: C.text,
//     letterSpacing: "0.06em",
//     marginBottom: 20,
//     paddingBottom: 10,
//     borderBottom: `1px solid ${C.border}`,
//   },
//   sectionIcon: { color: C.accent, fontSize: 16 },
//   sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
//   masterGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
//     gap: 16,
//     background: C.surface,
//     border: `1px solid ${C.border}`,
//     borderRadius: 10,
//     padding: 24,
//   },
//   field: { display: "flex", flexDirection: "column", gap: 6 },
//   label: { fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" },
//   required: { color: C.accent },
//   input: {
//     background: C.bg,
//     border: `1px solid ${C.border}`,
//     borderRadius: 6,
//     color: C.text,
//     padding: "8px 12px",
//     fontSize: 13,
//     fontFamily: "inherit",
//     outline: "none",
//     width: "100%",
//     boxSizing: "border-box",
//     transition: "border-color 0.15s",
//   },
//   detCard: {
//     background: C.surface,
//     border: `1px solid ${C.border}`,
//     borderRadius: 10,
//     marginBottom: 12,
//     overflow: "hidden",
//   },
//   detCardHeader: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "14px 18px",
//     cursor: "pointer",
//     userSelect: "none",
//   },
//   detCardHeaderLeft: { display: "flex", alignItems: "center", gap: 12 },
//   detIndex: {
//     background: C.accentDim,
//     color: C.accent,
//     borderRadius: 5,
//     padding: "2px 8px",
//     fontSize: 11,
//     fontWeight: 700,
//   },
//   detCardTitle: { fontSize: 13, fontWeight: 600, color: C.text },
//   detCardSub: { fontSize: 11, color: C.textMuted, marginTop: 2 },
//   nestBadge: {
//     background: C.surface2,
//     border: `1px solid ${C.border}`,
//     borderRadius: 20,
//     padding: "2px 10px",
//     fontSize: 11,
//     color: C.textMuted,
//   },
//   chevron: { color: C.textDim, fontSize: 12 },
//   detCardBody: { padding: "4px 20px 20px", borderTop: `1px solid ${C.border}` },
//   detGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
//     gap: 14,
//     marginTop: 16,
//     marginBottom: 16,
//   },
//   chipGrid: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 },
//   chip: {
//     background: C.surface2,
//     border: `1px solid ${C.border}`,
//     borderRadius: 20,
//     padding: "5px 14px",
//     color: C.textMuted,
//     fontSize: 12,
//     cursor: "pointer",
//     fontFamily: "inherit",
//     transition: "all 0.12s",
//   },
//   chipActive: { background: "#12261e", borderColor: C.green, color: C.green },
//   chipCheck: { fontWeight: 700 },
//   nestedHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
//   nestedTitle: { fontSize: 12, fontWeight: 700, color: C.textMuted, letterSpacing: "0.06em" },
//   nestedCard: {
//     background: C.surface2,
//     border: `1px solid ${C.border}`,
//     borderRadius: 8,
//     marginBottom: 8,
//     overflow: "hidden",
//   },
//   nestedCardHeader: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "10px 14px",
//     cursor: "pointer",
//     userSelect: "none",
//   },
//   nestedIndex: {
//     background: "#1a2d4a",
//     color: C.blue,
//     borderRadius: 4,
//     padding: "2px 7px",
//     fontSize: 10,
//     fontWeight: 700,
//   },
//   nestedCardTitle: { fontSize: 12, fontWeight: 600, color: C.text },
//   nestedCardBody: { padding: "4px 16px 16px", borderTop: `1px solid ${C.border}` },
//   slabToggleRow: {
//     display: "flex",
//     alignItems: "center",
//     gap: 12,
//     marginTop: 14,
//     padding: "10px 14px",
//     background: C.bg,
//     borderRadius: 8,
//     border: `1px solid ${C.border}`,
//   },
//   slabToggleLabel: { fontSize: 12, color: C.textMuted, flex: 1, fontWeight: 600 },
//   toggle: {
//     width: 40,
//     height: 22,
//     background: C.border,
//     borderRadius: 11,
//     position: "relative",
//     cursor: "pointer",
//     border: "none",
//     transition: "background 0.2s",
//     padding: 0,
//   },
//   toggleOn: { background: C.green },
//   toggleKnob: {
//     display: "block",
//     width: 16,
//     height: 16,
//     background: "#fff",
//     borderRadius: "50%",
//     position: "absolute",
//     top: 3,
//     left: 3,
//     transition: "left 0.2s",
//   },
//   toggleKnobOn: { left: 21 },
//   slabTitle: { fontSize: 12, fontWeight: 700, color: C.textMuted },
//   slabTable: {
//     background: C.bg,
//     border: `1px solid ${C.border}`,
//     borderRadius: 8,
//     overflow: "hidden",
//   },
//   slabTableHeader: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr 1fr 36px",
//     padding: "8px 12px",
//     background: C.surface,
//     borderBottom: `1px solid ${C.border}`,
//     fontSize: 11,
//     color: C.textMuted,
//     fontWeight: 700,
//     letterSpacing: "0.06em",
//     textTransform: "uppercase",
//   },
//   slabRow: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr 1fr 36px",
//     alignItems: "center",
//     padding: "6px 8px",
//     borderBottom: `1px solid ${C.border}`,
//     gap: 6,
//   },
//   slabInput: {
//     background: C.surface2,
//     border: `1px solid ${C.border}`,
//     borderRadius: 5,
//     color: C.text,
//     padding: "6px 10px",
//     fontSize: 12,
//     fontFamily: "inherit",
//     outline: "none",
//     width: "100%",
//     boxSizing: "border-box",
//   },
//   emptySlabs: { padding: "16px", textAlign: "center", color: C.textDim, fontSize: 12 },
//   btnPrimary: {
//     background: C.accent,
//     color: "#fff",
//     border: "none",
//     borderRadius: 7,
//     padding: "10px 24px",
//     fontFamily: "inherit",
//     fontSize: 13,
//     fontWeight: 700,
//     cursor: "pointer",
//     letterSpacing: "0.04em",
//     transition: "opacity 0.15s",
//   },
//   btnSuccess: { background: C.green },
//   btnGhost: {
//     background: "transparent",
//     color: C.textMuted,
//     border: `1px solid ${C.border}`,
//     borderRadius: 7,
//     padding: "10px 20px",
//     fontFamily: "inherit",
//     fontSize: 13,
//     cursor: "pointer",
//   },
//   btnAdd: {
//     background: "transparent",
//     border: `1px dashed ${C.accent}`,
//     color: C.accent,
//     borderRadius: 7,
//     padding: "7px 16px",
//     fontFamily: "inherit",
//     fontSize: 12,
//     cursor: "pointer",
//   },
//   btnAddSm: {
//     background: "transparent",
//     border: `1px dashed ${C.blue}`,
//     color: C.blue,
//     borderRadius: 5,
//     padding: "4px 12px",
//     fontFamily: "inherit",
//     fontSize: 11,
//     cursor: "pointer",
//   },
//   btnDanger: {
//     background: "transparent",
//     border: "none",
//     color: C.textDim,
//     cursor: "pointer",
//     fontSize: 13,
//     padding: "2px 6px",
//     borderRadius: 4,
//     fontFamily: "inherit",
//   },
//   stepActions: { marginTop: 28, display: "flex", justifyContent: "flex-end", gap: 10 },
//   reviewPanel: {
//     background: C.surface,
//     border: `1px solid ${C.border}`,
//     borderRadius: 10,
//     overflow: "hidden",
//   },
//   reviewSection: { padding: "16px 20px", borderBottom: `1px solid ${C.border}` },
//   reviewSectionTitle: {
//     fontSize: 12,
//     fontWeight: 700,
//     color: C.accent,
//     letterSpacing: "0.06em",
//     textTransform: "uppercase",
//     marginBottom: 12,
//   },
//   reviewGrid: { display: "flex", flexDirection: "column", gap: 8 },
//   reviewRow: { display: "flex", gap: 12, alignItems: "baseline" },
//   reviewKey: { fontSize: 11, color: C.textMuted, minWidth: 140, fontWeight: 600 },
//   reviewVal: { fontSize: 13, color: C.text },
// };

// const css = `
//   @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&display=swap');
//   * { box-sizing: border-box; }
//   select option { background: #161b22; }
//   input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.5); }
//   input:focus, select:focus { border-color: #f78166 !important; box-shadow: 0 0 0 3px rgba(247,129,102,0.12); }
//   .fadeIn { animation: fadeIn 0.2s ease; }
//   @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
//   button:hover { opacity: 0.85; }
// `;



// 
// ________________________________________________________________________________________________
import { useState } from "react";
import type { CSSProperties } from "react";

// ─── Types ────────────────────────────────────────────────────
interface SlabDetail {
  _key: number;
  SlabID?: number;
  FromValue: string;
  ToValue: string;
  Rate: string;
}

interface NestedDetail {
  _key: number;
  QuotNstedDetid?: number;
  ChgId: string;
  ChgName: string;
  ChgTyp: "V" | "F" | "";          // V = Variable, F = Fixed
  Basis: string;
  Per_qty: string;
  UQM: string;
  Amount: string;
  Min: string;
  Max: string;
  FinalCal: string;
  load_type: "H" | "L" | "";       // H = High, L = Low
  slab: boolean;
  slabDetails: SlabDetail[];
}

interface QuotationDetail {
  _key: number;
  QuotDetId?: number;
  lobid: string;
  lobname: string;
  DetValidFrom: string;
  DetValidTill: string;
  nested_details: NestedDetail[];
}

interface QuotationMaster {
  QuotDate: string;
  QuotValidFrom: string;
  QuotValidTill: string;
  org_name: string;
  GoodsTypeID: string;
}

// ─── Constants ────────────────────────────────────────────────
const GOODS_TYPES = [
  { id: "1", name: "General Cargo" },
  { id: "2", name: "Hazardous Goods" },
  { id: "3", name: "Perishables" },
  { id: "4", name: "Bulk Cargo" },
  { id: "5", name: "Liquid Cargo" },
];

const LOB_OPTIONS = [
  { id: "1", name: "Ocean Freight" },
  { id: "2", name: "Air Freight" },
  { id: "3", name: "Road Freight" },
  { id: "4", name: "Customs Clearance" },
  { id: "5", name: "Warehousing" },
];

const BASIS_OPTIONS = [
  "Per Vehicle",
  "Per B/E - Per Shp",
  "Per KG",
  "Per CBM",
  "Per TEU",
  "Per FEU",
  "Per Unit",
  "Per MT",
];

const UQM_OPTIONS = ["KG", "CBM", "TEU", "FEU", "UNIT", "MT", "LT", "BTL"];

// ─── Factory Functions ────────────────────────────────────────
const createNested = (): NestedDetail => ({
  _key: Math.random(),
  ChgId: "",
  ChgName: "",
  ChgTyp: "",
  Basis: "",
  Per_qty: "",
  UQM: "",
  Amount: "",
  Min: "",
  Max: "",
  FinalCal: "",
  load_type: "",
  slab: false,
  slabDetails: [],
});

const createDetail = (): QuotationDetail => ({
  _key: Math.random(),
  lobid: "",
  lobname: "",
  DetValidFrom: "",
  DetValidTill: "",
  nested_details: [createNested()],
});

const initialMaster: QuotationMaster = {
  QuotDate: "",
  QuotValidFrom: "",
  QuotValidTill: "",
  org_name: "",
  GoodsTypeID: "",
};

// ─── Main Component ───────────────────────────────────────────
export default function QuotationForm() {
  const [master, setMaster] = useState<QuotationMaster>(initialMaster);
  const [details, setDetails] = useState<QuotationDetail[]>([createDetail()]);
  const [expandedDet, setExpandedDet] = useState<Record<number, boolean>>({ 0: true });
  const [expandedNested, setExpandedNested] = useState<Record<string, boolean>>({ "0-0": true });
  const [submitted, setSubmitted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // ── Master ──
  const setMasterField = (k: keyof QuotationMaster, v: string) =>
    setMaster((p) => ({ ...p, [k]: v }));

  // ── Detail ──
  const addDetail = () => setDetails((p) => [...p, createDetail()]);
  const removeDetail = (idx: number) => setDetails((p) => p.filter((_, i) => i !== idx));
  const setDetField = (idx: number, k: keyof QuotationDetail, v: QuotationDetail[keyof QuotationDetail]) =>
    setDetails((p) => p.map((d, i) => (i === idx ? { ...d, [k]: v } : d)));

  // ── Nested ──
  const addNested = (dIdx: number) =>
    setDetails((p) =>
      p.map((d, i) =>
        i === dIdx ? { ...d, nested_details: [...d.nested_details, createNested()] } : d
      )
    );
  const removeNested = (dIdx: number, nIdx: number) =>
    setDetails((p) =>
      p.map((d, i) =>
        i === dIdx
          ? { ...d, nested_details: d.nested_details.filter((_, j) => j !== nIdx) }
          : d
      )
    );
  const setNestedField = (
    dIdx: number,
    nIdx: number,
    k: keyof NestedDetail,
    v: NestedDetail[keyof NestedDetail]
  ) =>
    setDetails((p) =>
      p.map((d, i) =>
        i === dIdx
          ? { ...d, nested_details: d.nested_details.map((n, j) => (j === nIdx ? { ...n, [k]: v } : n)) }
          : d
      )
    );

  // ── Slab ──
  const addSlab = (dIdx: number, nIdx: number) =>
    setDetails((p) =>
      p.map((d, i) =>
        i === dIdx
          ? {
              ...d,
              nested_details: d.nested_details.map((n, j) =>
                j === nIdx
                  ? { ...n, slabDetails: [...n.slabDetails, { _key: Math.random(), FromValue: "", ToValue: "", Rate: "" }] }
                  : n
              ),
            }
          : d
      )
    );
  const removeSlab = (dIdx: number, nIdx: number, sIdx: number) =>
    setDetails((p) =>
      p.map((d, i) =>
        i === dIdx
          ? {
              ...d,
              nested_details: d.nested_details.map((n, j) =>
                j === nIdx ? { ...n, slabDetails: n.slabDetails.filter((_, k) => k !== sIdx) } : n
              ),
            }
          : d
      )
    );
  const setSlabField = (dIdx: number, nIdx: number, sIdx: number, k: keyof SlabDetail, v: string) =>
    setDetails((p) =>
      p.map((d, i) =>
        i === dIdx
          ? {
              ...d,
              nested_details: d.nested_details.map((n, j) =>
                j === nIdx
                  ? { ...n, slabDetails: n.slabDetails.map((s, l) => (l === sIdx ? { ...s, [k]: v } : s)) }
                  : n
              ),
            }
          : d
      )
    );

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const steps = ["Header", "LOB Lines", "Review"];

  return (
    <div style={S.root}>
      <style>{css}</style>

      {/* ── Top Bar ── */}
      <div style={S.topBar}>
        <div style={S.topBarLeft}>
          <div style={S.topBarLogo}>QTN</div>
          <div>
            <div style={S.topBarTitle}>Quotation Builder</div>
            <div style={S.topBarSub}>Freight &amp; Logistics Rate Management</div>
          </div>
        </div>
        <div style={S.stepTrack}>
          {steps.map((s, i) => (
            <div key={s} style={S.stepItem} onClick={() => setActiveStep(i)}>
              <div style={{ ...S.stepDot, ...(activeStep === i ? S.stepDotActive : activeStep > i ? S.stepDotDone : {}) }}>
                {activeStep > i ? "✓" : i + 1}
              </div>
              <span style={{ ...S.stepLabel, ...(activeStep === i ? S.stepLabelActive : {}) }}>{s}</span>
              {i < steps.length - 1 && <div style={{ ...S.stepLine, ...(activeStep > i ? S.stepLineDone : {}) }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={S.body}>

        {/* ══ STEP 0: HEADER ══ */}
        {activeStep === 0 && (
          <div className="fadeIn">
            <PanelHeader title="Quotation Header" subtitle="Master-level fields → QuotMas table" />
            <div style={S.card}>
              <div style={S.formGrid}>
                <F label="QuotDate" required>
                  <input type="date" style={S.input} value={master.QuotDate}
                    onChange={(e) => setMasterField("QuotDate", e.target.value)} />
                </F>
                <F label="QuotValidFrom" required>
                  <input type="date" style={S.input} value={master.QuotValidFrom}
                    onChange={(e) => setMasterField("QuotValidFrom", e.target.value)} />
                </F>
                <F label="QuotValidTill" required>
                  <input type="date" style={S.input} value={master.QuotValidTill}
                    onChange={(e) => setMasterField("QuotValidTill", e.target.value)} />
                </F>
                <F label="org_name" required>
                  <input style={S.input} placeholder="e.g. SAMSUNG1" value={master.org_name}
                    onChange={(e) => setMasterField("org_name", e.target.value)} />
                </F>
                <F label="GoodsTypeID">
                  <select style={S.input} value={master.GoodsTypeID}
                    onChange={(e) => setMasterField("GoodsTypeID", e.target.value)}>
                    <option value="">— Select —</option>
                    {GOODS_TYPES.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                  </select>
                </F>
              </div>
            </div>
            <div style={S.actions}>
              <button style={S.btnPrimary} onClick={() => setActiveStep(1)}>Next: LOB Lines →</button>
            </div>
          </div>
        )}

        {/* ══ STEP 1: LOB LINES ══ */}
        {activeStep === 1 && (
          <div className="fadeIn">
            <div style={S.panelHeaderRow}>
              <PanelHeader title="LOB Details" subtitle="QuotDet → QuotNstedDet → AccQuotChargeSlab" />
              <button style={S.btnOutline} onClick={addDetail}>＋ Add LOB Line</button>
            </div>

            {details.map((det, dIdx) => (
              <DetailBlock
                key={det._key}
                det={det}
                dIdx={dIdx}
                expanded={!!expandedDet[dIdx]}
                onToggle={() => setExpandedDet((p) => ({ ...p, [dIdx]: !p[dIdx] }))}
                onRemove={() => removeDetail(dIdx)}
                setDetField={setDetField}
                addNested={addNested}
                removeNested={removeNested}
                setNestedField={setNestedField}
                addSlab={addSlab}
                removeSlab={removeSlab}
                setSlabField={setSlabField}
                expandedNested={expandedNested}
                setExpandedNested={setExpandedNested}
              />
            ))}

            <div style={S.actions}>
              <button style={S.btnGhost} onClick={() => setActiveStep(0)}>← Back</button>
              <button style={S.btnPrimary} onClick={() => setActiveStep(2)}>Review →</button>
            </div>
          </div>
        )}

        {/* ══ STEP 2: REVIEW ══ */}
        {activeStep === 2 && (
          <div className="fadeIn">
            <PanelHeader title="Review" subtitle="Flat-row preview matching your DB output format" />
            <FlatPreview master={master} details={details} />
            <div style={S.actions}>
              <button style={S.btnGhost} onClick={() => setActiveStep(1)}>← Back</button>
              <button
                style={{ ...S.btnPrimary, ...(submitted ? S.btnDone : {}) }}
                onClick={handleSubmit}
              >
                {submitted ? "✓ Saved!" : "Save Quotation"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Detail Block ─────────────────────────────────────────────
interface DetailBlockProps {
  det: QuotationDetail;
  dIdx: number;
  expanded: boolean;
  onToggle: () => void;
  onRemove: () => void;
  setDetField: (idx: number, k: keyof QuotationDetail, v: QuotationDetail[keyof QuotationDetail]) => void;
  addNested: (dIdx: number) => void;
  removeNested: (dIdx: number, nIdx: number) => void;
  setNestedField: (dIdx: number, nIdx: number, k: keyof NestedDetail, v: NestedDetail[keyof NestedDetail]) => void;
  addSlab: (dIdx: number, nIdx: number) => void;
  removeSlab: (dIdx: number, nIdx: number, sIdx: number) => void;
  setSlabField: (dIdx: number, nIdx: number, sIdx: number, k: keyof SlabDetail, v: string) => void;
  expandedNested: Record<string, boolean>;
  setExpandedNested: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}

function DetailBlock({
  det, dIdx, expanded, onToggle, onRemove,
  setDetField, addNested, removeNested, setNestedField,
  addSlab, removeSlab, setSlabField,
  expandedNested, setExpandedNested,
}: DetailBlockProps) {
  const lob = LOB_OPTIONS.find((l) => l.id === det.lobid);

  return (
    <div style={S.detBlock}>
      <div style={S.detBlockHeader} onClick={onToggle}>
        <div style={S.detBlockHeaderLeft}>
          <div style={S.detBadge}>LOB #{dIdx + 1}</div>
          <div>
            <div style={S.detBlockTitle}>{(lob?.name ?? det?.lobname) || "Untitled LOB Line"}</div>
            <div style={S.detBlockSub}>
              {det.DetValidFrom && det.DetValidTill
                ? `${det.DetValidFrom} → ${det.DetValidTill}`
                : "Dates not set"}{" "}
              · {det.nested_details.length} charge line(s)
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={S.chevron}>{expanded ? "▲" : "▼"}</span>
          <button style={S.iconBtn} onClick={(e) => { e.stopPropagation(); onRemove(); }}>✕</button>
        </div>
      </div>

      {expanded && (
        <div style={S.detBlockBody} className="fadeIn">
          <div style={S.sectionLabel}>QuotDet Fields</div>
          <div style={S.formGrid}>
            <F label="lobid">
              <select style={S.input} value={det.lobid}
                onChange={(e) => {
                  const found = LOB_OPTIONS.find((l) => l.id === e.target.value);
                  setDetField(dIdx, "lobid", e.target.value);
                  setDetField(dIdx, "lobname", found?.name ?? "");
                }}>
                <option value="">— Select LOB —</option>
                {LOB_OPTIONS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </F>
            <F label="lobname">
              <input style={S.input} placeholder="Auto-filled or override" value={det.lobname}
                onChange={(e) => setDetField(dIdx, "lobname", e.target.value)} />
            </F>
            <F label="DetValidFrom">
              <input type="date" style={S.input} value={det.DetValidFrom}
                onChange={(e) => setDetField(dIdx, "DetValidFrom", e.target.value)} />
            </F>
            <F label="DetValidTill">
              <input type="date" style={S.input} value={det.DetValidTill}
                onChange={(e) => setDetField(dIdx, "DetValidTill", e.target.value)} />
            </F>
          </div>

          <div style={S.chargeSection}>
            <div style={S.chargeSectionHeader}>
              <div style={S.sectionLabel}>QuotNstedDet — Charge Lines</div>
              <button style={S.btnAddCharge} onClick={() => addNested(dIdx)}>＋ Add Charge</button>
            </div>

            {det.nested_details.map((n, nIdx) => (
              <ChargeRow
                key={n._key}
                n={n}
                dIdx={dIdx}
                nIdx={nIdx}
                expanded={!!expandedNested[`${dIdx}-${nIdx}`]}
                onToggle={() =>
                  setExpandedNested((p) => ({ ...p, [`${dIdx}-${nIdx}`]: !p[`${dIdx}-${nIdx}`] }))
                }
                onRemove={() => removeNested(dIdx, nIdx)}
                setNestedField={setNestedField}
                addSlab={() => addSlab(dIdx, nIdx)}
                removeSlab={(sIdx) => removeSlab(dIdx, nIdx, sIdx)}
                setSlabField={(sIdx, k, v) => setSlabField(dIdx, nIdx, sIdx, k, v)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Charge Row ───────────────────────────────────────────────
interface ChargeRowProps {
  n: NestedDetail;
  dIdx: number;
  nIdx: number;
  expanded: boolean;
  onToggle: () => void;
  onRemove: () => void;
  setNestedField: (dIdx: number, nIdx: number, k: keyof NestedDetail, v: NestedDetail[keyof NestedDetail]) => void;
  addSlab: () => void;
  removeSlab: (sIdx: number) => void;
  setSlabField: (sIdx: number, k: keyof SlabDetail, v: string) => void;
}

function ChargeRow({
  n, dIdx, nIdx, expanded, onToggle, onRemove,
  setNestedField, addSlab, removeSlab, setSlabField,
}: ChargeRowProps) {
  return (
    <div style={S.chargeCard}>
      <div style={S.chargeCardHeader} onClick={onToggle}>
        <div style={S.chargeCardHeaderLeft}>
          <span style={S.chargeIdx}>{nIdx + 1}</span>
          <div>
            <div style={S.chargeCardTitle}>
              {n.ChgName || "Unnamed Charge"}
              {n.ChgTyp && (
                <span style={{ ...S.typBadge, ...(n.ChgTyp === "F" ? S.typBadgeF : S.typBadgeV) }}>
                  {n.ChgTyp === "F" ? "F · Fixed" : "V · Variable"}
                </span>
              )}
              {n.load_type && (
                <span style={{ ...S.typBadge, ...(n.load_type === "H" ? S.typBadgeH : S.typBadgeL) }}>
                  {n.load_type === "H" ? "H · High" : "L · Low"}
                </span>
              )}
            </div>
            <div style={S.chargeCardSub}>
              {n.Basis && `${n.Basis} · `}
              {n.UQM && `${n.UQM} · `}
              Amt: {n.Amount || "—"} · Min: {n.Min || "—"} · Max: {n.Max || "—"}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {n.slab && <span style={S.slabBadge}>Slab ×{n.slabDetails.length}</span>}
          <span style={S.chevron}>{expanded ? "▲" : "▼"}</span>
          <button style={S.iconBtn} onClick={(e) => { e.stopPropagation(); onRemove(); }}>✕</button>
        </div>
      </div>

      {expanded && (
        <div style={S.chargeCardBody} className="fadeIn">
          {/* Row 1: identifiers + type flags */}
          <div style={S.formGrid}>
            <F label="ChgId">
              <input style={S.input} placeholder="0" value={n.ChgId}
                onChange={(e) => setNestedField(dIdx, nIdx, "ChgId", e.target.value)} />
            </F>
            <F label="ChgName" required>
              <input style={S.input} placeholder="e.g. charge22" value={n.ChgName}
                onChange={(e) => setNestedField(dIdx, nIdx, "ChgName", e.target.value)} />
            </F>
            <F label="ChgTyp">
              <div style={S.segCtrl}>
                {(["", "F", "V"] as const).map((v) => (
                  <button key={v}
                    style={{ ...S.segBtn, ...(n.ChgTyp === v ? S.segBtnActive : {}) }}
                    onClick={() => setNestedField(dIdx, nIdx, "ChgTyp", v)}
                  >
                    {v === "" ? "—" : v === "F" ? "F · Fixed" : "V · Variable"}
                  </button>
                ))}
              </div>
            </F>
            <F label="load_type">
              <div style={S.segCtrl}>
                {(["", "H", "L"] as const).map((v) => (
                  <button key={v}
                    style={{ ...S.segBtn, ...(n.load_type === v ? S.segBtnActive : {}) }}
                    onClick={() => setNestedField(dIdx, nIdx, "load_type", v)}
                  >
                    {v === "" ? "—" : v === "H" ? "H · High" : "L · Low"}
                  </button>
                ))}
              </div>
            </F>
          </div>

          {/* Row 2: rate fields */}
          <div style={{ ...S.formGrid, marginTop: 14 }}>
            <F label="Basis">
              <select style={S.input} value={n.Basis}
                onChange={(e) => setNestedField(dIdx, nIdx, "Basis", e.target.value)}>
                <option value="">— Select —</option>
                {BASIS_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </F>
            <F label="Per_qty">
              <input style={S.input} type="number" placeholder="0" value={n.Per_qty}
                onChange={(e) => setNestedField(dIdx, nIdx, "Per_qty", e.target.value)} />
            </F>
            <F label="UQM">
              <select style={S.input} value={n.UQM}
                onChange={(e) => setNestedField(dIdx, nIdx, "UQM", e.target.value)}>
                <option value="">— Select —</option>
                {UQM_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </F>
            <F label="Amount">
              <input style={S.input} type="number" placeholder="0.00" value={n.Amount}
                onChange={(e) => setNestedField(dIdx, nIdx, "Amount", e.target.value)} />
            </F>
            <F label="Min">
              <input style={S.input} type="number" placeholder="0.00" value={n.Min}
                onChange={(e) => setNestedField(dIdx, nIdx, "Min", e.target.value)} />
            </F>
            <F label="Max">
              <input style={S.input} type="number" placeholder="0.00" value={n.Max}
                onChange={(e) => setNestedField(dIdx, nIdx, "Max", e.target.value)} />
            </F>
            <F label="FinalCal">
              <input style={S.input} placeholder="formula / value" value={n.FinalCal}
                onChange={(e) => setNestedField(dIdx, nIdx, "FinalCal", e.target.value)} />
            </F>
          </div>

          {/* Slab toggle */}
          <div style={S.slabToggleRow}>
            <span style={S.slabToggleLabel}>Slab-based Rate (AccQuotChargeSlab)</span>
            <button
              style={{ ...S.toggle, ...(n.slab ? S.toggleOn : {}) }}
              onClick={() => setNestedField(dIdx, nIdx, "slab", !n.slab)}
            >
              <span style={{ ...S.toggleKnob, ...(n.slab ? S.toggleKnobOn : {}) }} />
            </button>
          </div>

          {/* Slab table */}
          {n.slab && (
            <div style={{ marginTop: 12 }}>
              <div style={S.chargeSectionHeader}>
                <span style={S.sectionLabel}>AccQuotChargeSlab</span>
                <button style={S.btnAddCharge} onClick={addSlab}>＋ Add Slab</button>
              </div>
              <div style={S.slabTable}>
                <div style={S.slabHead}>
                  <span>FromValue</span><span>ToValue</span><span>Rate</span><span />
                </div>
                {n.slabDetails.map((s, sIdx) => (
                  <div key={s._key} style={S.slabRow}>
                    <input style={S.slabInput} type="number" placeholder="0" value={s.FromValue}
                      onChange={(e) => setSlabField(sIdx, "FromValue", e.target.value)} />
                    <input style={S.slabInput} type="number" placeholder="∞" value={s.ToValue}
                      onChange={(e) => setSlabField(sIdx, "ToValue", e.target.value)} />
                    <input style={S.slabInput} type="number" placeholder="0.00" value={s.Rate}
                      onChange={(e) => setSlabField(sIdx, "Rate", e.target.value)} />
                    <button style={S.iconBtn} onClick={() => removeSlab(sIdx)}>✕</button>
                  </div>
                ))}
                {n.slabDetails.length === 0 && (
                  <div style={S.slabEmpty}>No slabs yet — click ＋ Add Slab</div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Flat Preview ─────────────────────────────────────────────
interface FlatPreviewProps {
  master: QuotationMaster;
  details: QuotationDetail[];
}

type FlatRow = ReturnType<typeof buildRow>;

function FlatPreview({ master, details }: FlatPreviewProps) {
  const rows: FlatRow[] = [];
  details.forEach((det) => {
    det.nested_details.forEach((n) => {
      if (n.slab && n.slabDetails.length > 0) {
        n.slabDetails.forEach((s) => rows.push(buildRow(master, det, n, s)));
      } else {
        rows.push(buildRow(master, det, n, null));
      }
    });
  });

  const cols: (keyof FlatRow)[] = [
    "QuotDate", "QuotValidFrom", "QuotValidTill", "org_name", "GoodsTypeID",
    "lobid", "lobname", "DetValidFrom", "DetValidTill",
    "ChgId", "ChgName", "ChgTyp", "Basis", "Per_qty", "UQM",
    "Amount", "Min", "Max", "FinalCal", "load_type",
    "SlabID", "FromValue", "ToValue", "Rate",
  ];

  return (
    <div style={S.previewWrap}>
      <div style={S.previewScroll}>
        <table style={S.previewTable}>
          <thead>
            <tr>
              {cols.map((c) => <th key={c} style={S.th}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0
              ? <tr><td colSpan={cols.length} style={S.tdEmpty}>No data — fill Steps 1 &amp; 2</td></tr>
              : rows.map((r, i) => (
                  <tr key={i} style={i % 2 !== 0 ? S.trAlt : undefined}>
                    {cols.map((c) => <td key={c} style={S.td}>{r[c] || "NULL"}</td>)}
                  </tr>
                ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

function buildRow(
  m: QuotationMaster,
  det: QuotationDetail,
  n: NestedDetail,
  s: SlabDetail | null
) {
  return {
    QuotDate: m.QuotDate,
    QuotValidFrom: m.QuotValidFrom,
    QuotValidTill: m.QuotValidTill,
    org_name: m.org_name,
    GoodsTypeID: m.GoodsTypeID,
    lobid: det.lobid,
    lobname: det.lobname,
    DetValidFrom: det.DetValidFrom,
    DetValidTill: det.DetValidTill,
    ChgId: n.ChgId,
    ChgName: n.ChgName,
    ChgTyp: n.ChgTyp,
    Basis: n.Basis,
    Per_qty: n.Per_qty,
    UQM: n.UQM,
    Amount: n.Amount,
    Min: n.Min,
    Max: n.Max,
    FinalCal: n.FinalCal,
    load_type: n.load_type,
    SlabID: s ? (s.SlabID?.toString() ?? "") : "",
    FromValue: s?.FromValue ?? "",
    ToValue: s?.ToValue ?? "",
    Rate: s?.Rate ?? "",
  };
}

// ─── Shared Helpers ───────────────────────────────────────────
function PanelHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={S.panelHeader}>
      <div style={S.panelTitle}>{title}</div>
      <div style={S.panelSub}>{subtitle}</div>
    </div>
  );
}

function F({ label, required = false, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div style={S.field}>
      <label style={S.label}>
        {label}
        {required && <span style={S.req}> *</span>}
      </label>
      {children}
    </div>
  );
}

// ─── Design Tokens ────────────────────────────────────────────
const T = {
  bg: "#0a0e14",
  surface: "#0f1520",
  surface2: "#141c28",
  border: "#1e2d42",
  accent: "#3b82f6",
  accentDim: "#0d1f3c",
  accentText: "#60a5fa",
  text: "#e2e8f0",
  textMuted: "#64748b",
  textDim: "#334155",
  green: "#22c55e",
  greenDim: "#052e16",
  orange: "#f97316",
  orangeDim: "#2d1007",
  purple: "#a855f7",
  purpleDim: "#1e0a3c",
  red: "#ef4444",
  yellow: "#eab308",
} as const;

const S: Record<string, CSSProperties> = {
  root: {
    fontFamily: "'IBM Plex Mono', 'Fira Code', monospace",
    minHeight: "100vh",
    fontSize: 13,
  },
  topBar: {
    background: T.surface,
    // borderBottom: `1px solid ${T.border}`,
    padding: "14px 28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 16,
  },
  topBarLeft: { display: "flex", alignItems: "center", gap: 14 },
  topBarLogo: {
    background: T.accent,
    color: "#fff",
    fontWeight: 800,
    fontSize: 12,
    letterSpacing: "0.1em",
    padding: "6px 10px",
    borderRadius: 6,
  },
  topBarTitle: { fontSize: 15, fontWeight: 700 },
  topBarSub: { fontSize: 11, color: T.textMuted, marginTop: 2 },
  stepTrack: { display: "flex", alignItems: "center", gap: 0 },
  stepItem: { display: "flex", alignItems: "center", gap: 8, cursor: "pointer", padding: "0 4px" },
  stepDot: {
    width: 26, height: 26, borderRadius: "50%",
    border: `2px solid ${T.border}`, 
    color: T.textMuted, display: "flex", alignItems: "center",
    justifyContent: "center", fontSize: 11, fontWeight: 700,
    transition: "all 0.2s", flexShrink: 0,
  },
  stepDotActive: { border: `2px solid ${T.accent}`, background: T.accentDim, color: T.accentText },
  stepDotDone: { border: `2px solid ${T.green}`, background: T.greenDim, color: T.green },
  stepLabel: { fontSize: 12, color: T.textMuted, whiteSpace: "nowrap" as const },
  stepLabelActive: { color: T.accentText, fontWeight: 600 },
  stepLine: { width: 32, height: 1, background: T.border, margin: "0 4px", flexShrink: 0 },
  stepLineDone: { background: T.green },
  body: { padding: "28px 32px", maxWidth: 1100, margin: "0 auto" },
  panelHeader: { marginBottom: 20 },
  panelTitle: { fontSize: 18, fontWeight: 700, color: T.text },
  panelSub: { fontSize: 12, color: T.textMuted, marginTop: 4 },
  panelHeaderRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 },
  card: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: 24 },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 },
  field: { display: "flex", flexDirection: "column", gap: 5 },
  label: { fontSize: 10, fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase", color: T.textMuted },
  req: { color: T.orange },
  input: {
    background: T.surface2, border: `1px solid ${T.border}`, borderRadius: 6,
    color: T.text, padding: "7px 11px", fontSize: 13, fontFamily: "inherit",
    outline: "none", width: "100%", boxSizing: "border-box",
  },
  sectionLabel: {
    fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
    textTransform: "uppercase", color: T.textMuted, marginBottom: 10,
  },
  detBlock: {
    background: T.surface, border: `1px solid ${T.border}`,
    borderRadius: 10, marginBottom: 12, overflow: "hidden",
  },
  detBlockHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "14px 18px", cursor: "pointer", userSelect: "none",
  },
  detBlockHeaderLeft: { display: "flex", alignItems: "center", gap: 12 },
  detBadge: {
    background: T.accentDim, color: T.accentText, borderRadius: 5,
    padding: "3px 9px", fontSize: 11, fontWeight: 700, border: `1px solid ${T.accent}22`,
  },
  detBlockTitle: { fontSize: 14, fontWeight: 600, color: T.text },
  detBlockSub: { fontSize: 11, color: T.textMuted, marginTop: 2 },
  detBlockBody: { padding: "16px 20px 24px", borderTop: `1px solid ${T.border}` },
  chargeSection: { marginTop: 20 },
  chargeSectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  chargeCard: {
    background: T.surface2, border: `1px solid ${T.border}`,
    borderRadius: 8, marginBottom: 8, overflow: "hidden",
  },
  chargeCardHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "10px 14px", cursor: "pointer", userSelect: "none",
  },
  chargeCardHeaderLeft: { display: "flex", alignItems: "center", gap: 10 },
  chargeIdx: {
    background: "#0f1f38", color: T.accentText, borderRadius: 4,
    padding: "2px 7px", fontSize: 10, fontWeight: 700, border: `1px solid ${T.accent}33`,
  },
  chargeCardTitle: { fontSize: 13, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" },
  chargeCardSub: { fontSize: 11, color: T.textMuted, marginTop: 2 },
  chargeCardBody: { padding: "4px 16px 18px", borderTop: `1px solid ${T.border}` },
  typBadge: { fontSize: 10, fontWeight: 700, borderRadius: 4, padding: "1px 6px", border: "1px solid" },
  typBadgeF: { color: T.green, borderColor: `${T.green}55`, background: T.greenDim },
  typBadgeV: { color: T.orange, borderColor: `${T.orange}55`, background: T.orangeDim },
  typBadgeH: { color: T.purple, borderColor: `${T.purple}55`, background: T.purpleDim },
  typBadgeL: { color: T.yellow, borderColor: `${T.yellow}55`, background: "#1c1400" },
  slabBadge: {
    fontSize: 10, color: T.accentText, background: T.accentDim,
    border: `1px solid ${T.accent}33`, borderRadius: 10, padding: "1px 8px",
  },
  segCtrl: { display: "flex", gap: 4 },
  segBtn: {
    flex: 1, background: T.surface, border: `1px solid ${T.border}`, color: T.textMuted,
    borderRadius: 5, padding: "6px 4px", fontSize: 11, fontFamily: "inherit",
    cursor: "pointer", textAlign: "center", transition: "all 0.12s",
  },
  segBtnActive: { background: T.accentDim, borderColor: T.accent, color: T.accentText, fontWeight: 700 },
  slabToggleRow: {
    display: "flex", alignItems: "center", gap: 12, marginTop: 14,
    padding: "10px 12px", background: T.bg, borderRadius: 7, border: `1px solid ${T.border}`,
  },
  slabToggleLabel: { fontSize: 12, color: T.textMuted, flex: 1, fontWeight: 600 },
  toggle: {
    width: 38, height: 20, background: T.border, borderRadius: 10,
    position: "relative", cursor: "pointer", border: "none", padding: 0,
    transition: "background 0.2s", flexShrink: 0,
  },
  toggleOn: { background: T.green },
  toggleKnob: {
    display: "block", width: 14, height: 14, background: "#fff",
    borderRadius: "50%", position: "absolute", top: 3, left: 3, transition: "left 0.2s",
  },
  toggleKnobOn: { left: 21 },
  slabTable: { background: T.bg, border: `1px solid ${T.border}`, borderRadius: 7, overflow: "hidden" },
  slabHead: {
    display: "grid", gridTemplateColumns: "1fr 1fr 1fr 32px",
    padding: "7px 12px", background: T.surface, borderBottom: `1px solid ${T.border}`,
    fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
    textTransform: "uppercase", color: T.textMuted,
  },
  slabRow: {
    display: "grid", gridTemplateColumns: "1fr 1fr 1fr 32px",
    alignItems: "center", padding: "5px 8px", borderBottom: `1px solid ${T.border}`, gap: 6,
  },
  slabInput: {
    background: T.surface2, border: `1px solid ${T.border}`, borderRadius: 5,
    color: T.text, padding: "5px 8px", fontSize: 12, fontFamily: "inherit",
    outline: "none", width: "100%", boxSizing: "border-box",
  },
  slabEmpty: { padding: 14, textAlign: "center", fontSize: 12, color: T.textDim },
  previewWrap: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, overflow: "hidden" },
  previewScroll: { overflowX: "auto" },
  previewTable: { borderCollapse: "collapse", width: "100%", fontSize: 11 },
  th: {
    padding: "8px 12px", background: T.surface2, borderBottom: `1px solid ${T.border}`,
    borderRight: `1px solid ${T.border}`, color: T.textMuted, fontWeight: 700,
    letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", textAlign: "left",
  },
  td: {
    padding: "7px 12px", borderBottom: `1px solid ${T.border}`,
    borderRight: `1px solid ${T.border}`, color: T.text, whiteSpace: "nowrap",
  },
  trAlt: { background: T.surface2 },
  tdEmpty: { padding: 24, textAlign: "center", color: T.textDim },
  btnPrimary: {
    background: T.accent, color: "#fff", border: "none", borderRadius: 7,
    padding: "10px 24px", fontFamily: "inherit", fontSize: 13, fontWeight: 700,
    cursor: "pointer", letterSpacing: "0.04em",
  },
  btnDone: { background: T.green },
  btnGhost: {
    background: "transparent", color: T.textMuted, border: `1px solid ${T.border}`,
    borderRadius: 7, padding: "10px 20px", fontFamily: "inherit", fontSize: 13, cursor: "pointer",
  },
  btnOutline: {
    background: "transparent", border: `1px dashed ${T.accent}`, color: T.accentText,
    borderRadius: 7, padding: "8px 18px", fontFamily: "inherit", fontSize: 12, cursor: "pointer",
  },
  btnAddCharge: {
    background: "transparent", border: `1px dashed ${T.border}`, color: T.textMuted,
    borderRadius: 5, padding: "4px 12px", fontFamily: "inherit", fontSize: 11, cursor: "pointer",
  },
  iconBtn: {
    background: "transparent", border: "none", color: T.textDim, cursor: "pointer",
    fontSize: 13, padding: "2px 5px", borderRadius: 4, fontFamily: "inherit", flexShrink: 0,
  },
  chevron: { color: T.textDim, fontSize: 11 },
  actions: { marginTop: 28, display: "flex", justifyContent: "flex-end", gap: 10 },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; }
  select option { background: #0f1520; }
  input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.4); }
  input:focus, select:focus { border-color: #3b82f6 !important; box-shadow: 0 0 0 3px rgba(59,130,246,0.12); }
  button:hover { opacity: 0.8; }
  .fadeIn { animation: fadeIn 0.18s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }
`;