window.LEC_DATA = {
  "id": "lec24",
  "num": 24,
  "day": 2,
  "title": "Acid-Base & Electrolyte Interpretation",
  "subtitle": "Prof. Dr. Salah Elsherif, MD (Tanta University) • Complete 168-Slide Clinical Viva & ICU Case Mastery",
  "pages": [
    {
      "kind": "topic",
      "kicker": "Core Principles",
      "title": "10 Foundational Rules & ICU Resuscitation Hierarchy",
      "pills": [
        {"text": "1st Priority: IVV (ABCDE)", "color": "red"},
        {"text": "2nd Priority: pH & K+", "color": "amber"},
        {"text": "Rule of Halves (1/2 + Recheck)", "color": "teal"},
        {"text": "ER: ↓Na 49% • ↓K 36%", "color": "blue"}
      ],
      "anchor": "<strong>Critical-care acid-base and electrolyte management</strong> follows a strict hierarchy: restore intravascular volume (<strong>IVV</strong>) first, stabilize life-threatening <strong>pH and K⁺</strong> second, and always give <strong>half correction</strong> before re-evaluating.",
      "blocks": [
        {
          "type": "card",
          "label": "10 Golden Principles of Electrolyte & Acid-Base Care",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Stepwise diagnosis:</strong> Suspected (history) → Probable (ECG / bedside clues) → Certain (labs / ABG).",
            "<strong>VBG limits:</strong> Acceptable except in hypoxemia, hypotension/shock, hypercapnia, and mixed disorders.",
            "<strong>Bedside correlation:</strong> Never treat lab numbers alone without clinical context (CNS seizures/coma, PNS tremors, CVS arrhythmias/↓BP, GI ileus, weakness/tetany are non-specific).",
            "<strong>Severity spectrum:</strong> Mild = asymptomatic • Moderate = well tolerated • Severe = life-threatening.",
            "<strong>Rate rule:</strong> Correct at the same rate it developed, except in life-threatening emergencies.",
            "<strong>Rule of halves:</strong> Infuse <strong>½ correction → re-evaluate</strong>; never give full correction in one shot.",
            "<strong>1st Priority — IVV:</strong> Always restore <strong>Intravascular Volume</strong> first (ABCDE).",
            "<strong>Na⁺ &amp; Cl⁻ self-correction:</strong> Often normalize once IVV is restored; target specifically only if persistent.",
            "<strong>2nd Priority — pH &amp; K⁺:</strong> Treat severe acid-base shifts and dyskalemias immediately after IVV.",
            "<strong>Divalent suspicion:</strong> Ca²⁺, Mg²⁺, and PO₄³⁻ are less common — actively suspect in high-risk settings. <span class='inline-pearl'>★ ER audit (11,000 pts, IJMSPH 2014): ↓Na⁺ (49%), ↓K⁺ (36%), ↓HCO₃⁻ (18%), ↑K⁺ (16%), ↑HCO₃⁻ (9%), ↑Na⁺ (7%), ↓Ca²⁺ (6%), ↑Ca²⁺ (3%).</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Diagnostics",
      "title": "ABG vs. VBG Offsets & Mandatory ABG Triggers",
      "pills": [
        {"text": "VBG pH −0.02 to −0.04", "color": "teal"},
        {"text": "VBG PCO₂ +5 to +8 mmHg", "color": "amber"},
        {"text": "VBG HCO₃⁻ +1 to +2", "color": "blue"},
        {"text": "VBG PO₂ = Unusable", "color": "red"}
      ],
      "anchor": "<strong>Venous blood gas (VBG)</strong> reliably reflects arterial <strong>pH and HCO₃⁻</strong> in hemodynamically stable patients without hypercapnia, but <strong>ABG is mandatory</strong> in shock, hypoxemia, hypercapnia, or mixed acid-base disorders.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Parameter", "VBG vs. ABG Difference", "Clinical Utility & Caveats"],
          "rows": [
            ["<strong>pH</strong>", "VBG lower by <strong>0.02 – 0.04</strong> (0.04–0.05 in DKA/uremia)", "Strong correlation"],
            ["<strong>PaCO₂</strong>", "VBG higher by <strong>5 – 8 mmHg</strong>", "Wide variability; <span class='k-warn'>unreliable in DKA, uremia &amp; shock</span>"],
            ["<strong>PaO₂</strong>", "<span class='k-warn'>No correlation</span>", "Never use VBG to judge oxygenation"],
            ["<strong>HCO₃⁻</strong>", "VBG higher by <strong>1.0 – 2.0 mmol/L</strong> (−1.72 to 1.88)", "Strong correlation (ABG calc vs. VBG measured)"],
            ["<strong>Base Excess</strong>", "Similar", "Good correlation"]
          ],
          "highlightRows": [1, 2]
        },
        {
          "type": "card",
          "label": "Selection Rule & DKA Trap",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Stable + No ↑ PaCO₂:</strong> Pulse oximetry + VBG is acceptable (avoids arterial puncture pain/complications).",
            "<strong>⚠️ DKA / Shock / Mixed Trap:</strong> Even in DKA and uremia where VBG pH and HCO₃⁻ correlate strongly, <strong>VBG PCO₂ and PO₂ do NOT correlate</strong> — never judge respiratory compensation or oxygenation from VBG in shock!"
          ]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Clinical Context Case",
      "title": "Identical ABG (pH 7.50 / PaCO₂ 25 / HCO₃⁻ 17): Pregnancy vs. Aspirin OD",
      "pills": [
        {"text": "pH 7.50 • CO₂ 25 • HCO₃ 17", "color": "blue"},
        {"text": "Pregnancy = No Rx", "color": "teal"},
        {"text": "Aspirin OD = Urgent Rx", "color": "red"}
      ],
      "vignette": "Two patients present with <strong>identical ABGs: pH 7.50, PaCO₂ 25 mmHg, HCO₃⁻ 17 mmol/L</strong>. <strong>Patient A</strong> is <strong>34 weeks pregnant</strong>; <strong>Patient B</strong> is a <strong>38M after aspirin overdose</strong>.",
      "answerLabel": "✅ Answer: History Dictates Opposite Diagnoses & Actions",
      "answerIntro": "<strong>Golden Rule:</strong> \"Physiological Compensation → No Intervention.\" Always filter ABG numbers through Step 1 (History &amp; Pathophysiology).",
      "answerItems": [
        "<strong>Patient A (34-Wk Pregnant) — Physiological Chronic Respiratory Alkalosis + Renal Compensation:</strong> Progesterone-driven hyperventilation lowers HCO₃⁻ (~5 mEq/L per 10 mmHg ↓PaCO₂) → <strong>no intervention needed</strong>.",
        "<strong>Patient B (38M Aspirin OD) — Pathological Mixed Acute Respiratory Alkalosis + WAGMA:</strong> Medullary respiratory stimulation + oxidative uncoupling &amp; organic acids → <strong>urgent toxicity Rx:</strong> activated charcoal, urinary alkalinization (NaHCO₃), K⁺ repletion, and hemodialysis if severe."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Treating Numbers Without History Is Dangerous",
      "wrongItems": [
        "<strong>Intervening on Patient A (Pregnancy):</strong> Attempting to suppress progesterone-driven hyperventilation or acidify pH harms maternal-fetal physiology.",
        "<strong>Dismissing Patient B as 'Simple Respiratory Alkalosis':</strong> Misses life-threatening salicylate uncoupling and progressive WAGMA."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Stepwise Protocol",
      "title": "7-Step Assessment, Bedside IVV (TROL) & FENa",
      "pills": [
        {"text": "7 Sequential Steps", "color": "blue"},
        {"text": "TROL: 4 mL/kg / 10 min", "color": "teal"},
        {"text": "FENa < 1% vs > 2%", "color": "amber"}
      ],
      "anchor": "<strong>The 7-step bedside approach</strong> integrates clinical history and <strong>TROL intravascular resuscitation</strong> before evaluating Na⁺/Cl⁻, Anion/Delta Gaps, ABGs, K⁺, and divalent ions.",
      "blocks": [
        {
          "type": "card",
          "label": "7-Step Clinical Sequence",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>1. History &amp; clinical setting</strong> → <strong>2. Assess IVV (ABCDE)</strong> → <strong>3. Na⁺ &amp; Cl⁻</strong> → <strong>4. Anion Gap &amp; Delta Gap</strong> (spots hidden acidosis!) → <strong>5. ABG</strong> → <strong>6. K⁺</strong> → <strong>7. Suspect Ca²⁺, Mg²⁺, PO₄³⁻</strong> (malnutrition/refeeding, malabsorption, diuretics, TPN, cirrhosis/RF, sepsis)."
          ]
        },
        {
          "type": "table",
          "headers": ["Domain", "Hypovolemia", "Hypervolemia"],
          "rows": [
            ["<strong>Bedside Signs</strong>", "↑ HR, ↓ BP, ↓ weight, ↓ CVP / collapsed veins", "↑ HR, ↑ RR, ↑ weight, edema, crepitations, ↑ CVP / ↑ JVP"],
            ["<strong>Urine Indices</strong>", "<strong>UNa &lt; 20 mEq/L</strong>, <strong>FENa &lt; 1%</strong>, ↑ specific gravity (SG)", "↓ Specific gravity (SG)"],
            ["<strong>Blood Indices</strong>", "↑ BUN, <strong>BUN:Cr &gt; 20</strong>, ↑ HCT", "↓ BUN, ↓ HCT"]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "TROL Fluid Challenge & FENa Cutoffs",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>TROL Protocol:</strong> <strong>T</strong>ype = 0.9% Saline • <strong>R</strong>ate = <strong>4 mL/kg over 10 min</strong> • <strong>O</strong>utcome = improved perfusion • <strong>L</strong>imit = <strong>↑ CVP &lt; 3 mmHg</strong> (restoring IVV often resolves secondary Na⁺/Cl⁻ shifts).",
            "<strong>FENa (%) = [(UNa × SCr) / (UCr × SNa)] × 100:</strong> <strong>&lt; 1%</strong> Pre-renal AKI • <strong>1–2%</strong> Pre-renal or early ATN • <strong>&gt; 2%</strong> Intrinsic ATN."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Fluid Physiology",
      "title": "Body Compartments (ECF 152 vs ICF 180) & Unit Conversions",
      "pills": [
        {"text": "ECF Total = 152 mEq/L", "color": "blue"},
        {"text": "ICF Total = 180 mEq/L", "color": "teal"},
        {"text": "Gibbs-Donnan Albumin 17", "color": "amber"}
      ],
      "anchor": "<strong>Extracellular fluid</strong> balances at <strong>152 mEq/L</strong> dominated by Na⁺ and Cl⁻, whereas <strong>intracellular fluid</strong> balances at <strong>180 mEq/L</strong> dominated by K⁺, Mg²⁺, phosphate, and proteins.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Electrolyte", "Plasma (mEq/L)", "Interstitial (mEq/L)", "ICF (mEq/L)"],
          "rows": [
            ["<strong>Na⁺ / K⁺</strong>", "140 / 4.5", "140 / 4.5", "10 / <span class='k-num'>150</span>"],
            ["<strong>Ca²⁺ / Mg²⁺</strong>", "5 / 2.5", "5 / 2.5", "Nil / 10 (+10 other)"],
            ["<strong>Total Cations</strong>", "<strong>152+</strong>", "<strong>152+</strong>", "<strong>180+</strong>"],
            ["<strong>Cl⁻ / HCO₃⁻</strong>", "102 / 24", "114 / 28", "5 / 10"],
            ["<strong>PO₄²⁻ / SO₄²⁻ / Org⁻</strong>", "2 / 1 / 6", "2 / 1 / 6", "<span class='k-num'>100</span> / 5 / 10"],
            ["<strong>Protein⁻</strong>", "<strong>17</strong>", "1", "<strong>50</strong>"],
            ["<strong>Total Anions</strong>", "<strong>152−</strong>", "<strong>152−</strong>", "<strong>180−</strong>"]
          ],
          "highlightRows": [2, 6]
        },
        {
          "type": "card",
          "label": "Gibbs-Donnan Effect & Conversion Formulas",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Gibbs-Donnan Equilibrium:</strong> Plasma holds <strong>17 mEq/L</strong> of non-diffusible negative albumin (vs. 1 in ISF), pushing diffusible Cl⁻ (114 vs. 102) and HCO₃⁻ (28 vs. 24) into interstitial fluid.",
            "<strong>Formulas:</strong> <strong>mEq/L = (mg/dL × 10) / Atomic Wt × Valency</strong> (<em>mEq/L ÷ valency = mmol/L</em>) • <strong>mmol/L = (mg/dL × 10) / MW</strong>.",
            "<strong>Examples:</strong> Ca²⁺ 10 mg/dL = 5 mEq/L = 2.5 mmol/L (AW 40, val 2) • Glucose 90 mg/dL = 5 mmol/L (MW 180)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Sodium Disorders",
      "title": "Hyponatremia (< 136 mmol/L): Osmolality, Duration & ECV",
      "pills": [
        {"text": "Cutoff < 136 mmol/L", "color": "red"},
        {"text": "≤ 48 h = Herniation Risk", "color": "red"},
        {"text": "> 48 h = ODS Risk if Fast", "color": "amber"}
      ],
      "anchor": "<strong>Hyponatremia (Na⁺ &lt; 136 mmol/L)</strong> is stratified temporally into acute (≤48 h) vs. chronic (&gt;48 h) — because neuronal osmole adaptation takes 48 h — and classified by serum osmolality, ECV status, and urinary Na⁺.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Osmolality & Subtype", "Na⁺ / H₂O / ECV", "Key Etiologies"],
          "rows": [
            ["<strong>Isotonic (280–295)</strong><br>Pseudohyponatremia", "Lab artifact", "Hyperproteinemia (myeloma); Hyperlipidemia (chylomicrons, TG)"],
            ["<strong>Hypertonic (&gt; 295)</strong><br>Translocational", "Osmotic water shift", "Hyperglycemia; Mannitol, sorbitol, glycerol, maltose; Radiocontrast"],
            ["<strong>Hypotonic (&lt; 280)</strong><br>Hypovolemic", "↓↓Na⁺, ↓H₂O, ↓ECV", "<strong>UNa &lt; 10:</strong> Dehydration, diarrhea, vomiting<br><strong>UNa &gt; 20:</strong> Diuretics, ACEi, nephropathy, ↓aldosterone, CSWS"],
            ["<strong>Hypotonic (&lt; 280)</strong><br>Normovolemic", "N Na⁺, ↑H₂O, N ECV", "SIADH, post-op, hypothyroidism, polydipsia, beer potomania, thiazides/ACEi, endurance exercise, ACTH deficiency"],
            ["<strong>Hypotonic (&lt; 280)</strong><br>Hypervolemic", "↑Na⁺, ↑↑H₂O, ↑ECV", "Heart failure, Liver disease, Nephrotic syndrome (rare), Advanced CKD"]
          ],
          "highlightRows": [2, 3]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec24_p07_i1.jpg",
          "caption": "Diagnostic classification of hyponatremia by serum osmolality (isotonic, hypotonic, hypertonic), ECV volume status, and urine Na⁺."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Neuro-ICU Sodium",
      "title": "CSWS vs. SIADH & 7 Confirmed SIADH Diagnostic Criteria",
      "pills": [
        {"text": "CSWS: ↓ECV + Polyuria + UNa > 50", "color": "red"},
        {"text": "SIADH: N ECV + UNa > 25", "color": "blue"},
        {"text": "7 Confirmed SIADH Criteria", "color": "teal"}
      ],
      "anchor": "<strong>CSWS</strong> causes hypovolemic natriuresis with polyuria treated with <strong>0.9% saline</strong>, whereas <strong>SIADH</strong> causes euvolemic ADH excess treated with fluid restriction and 3% hypertonic saline.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Feature", "CSWS (Cerebral Salt Wasting)", "SIADH"],
          "rows": [
            ["<strong>ECV &amp; Mechanism</strong>", "<strong>↓↓Na⁺, ↓H₂O, ↓ECV</strong> (Hypovolemic)", "<strong>N Na⁺, ↑H₂O, Normal ECV</strong> (↑ ADH)"],
            ["<strong>Serum Osmolality</strong>", "&lt; 275 mOsm/L", "&lt; 275 mOsm/L"],
            ["<strong>Urine Na⁺ / UOsm</strong>", "<strong>UNa &gt; 50 mmol/L</strong> / ↑ UOsm", "<strong>UNa &gt; 25 mmol/L</strong> / ↑ UOsm"],
            ["<strong>Urine Output</strong>", "<span class='k-warn'>Increased (Polyuria)</span>", "Normal / low-normal"],
            ["<strong>Treatment</strong>", "<strong>Restore IVV with 0.9% saline</strong>", "<strong>Fluid restriction</strong>; severe → 3% HTS"]
          ],
          "highlightRows": [0, 3, 4]
        },
        {
          "type": "card",
          "label": "7 Confirmed Criteria for SIADH & Fatal Trap",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>7 Criteria:</strong> (1) Serum osm &lt; 275 mOsm/L • (2) UNa &gt; 25 mEq/L • (3) No recent diuretics • (4) No ECF depletion • (5) No ECF expansion • (6) Normal adrenal &amp; thyroid function • (7) No hyperglycemia, hypertriglyceridemia, or hyperproteinemia.",
            "<strong>⚠️ Fatal Neuro-ICU Trap:</strong> Both share low serum osm (&lt;275) and high UNa — restricting fluids in CSWS (mistaking it for SIADH) worsens hypovolemia, precipitates cerebral vasospasm/ischemia, and can be fatal in SAH or post-neurosurgery!"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Sodium Math & Safety",
      "title": "Hyponatremia Deficit, Adrogué-Madias & 8 mEq/L Ceiling",
      "pills": [
        {"text": "+4 mEq/L Stops Seizures", "color": "teal"},
        {"text": "Max Rise ≤ 8 mEq/L / 24 h", "color": "red"},
        {"text": "0.9%=154 • 3%=513 • 5%=855", "color": "blue"}
      ],
      "anchor": "<strong>Adrogué-Madias</strong> predicts the serum Na⁺ change per liter of infusate across total body water (TBW), ensuring acute seizures stop with <strong>+4 mEq/L</strong> while total correction stays <strong>≤ 8 mEq/L per 24 hours</strong> to prevent ODS.",
      "blocks": [
        {
          "type": "card",
          "label": "Volume-Depleted Na⁺ Deficit vs. Adrogué-Madias Formula",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>ECF Na⁺ Deficit (Hypovolemic Na⁺ 122, 70 kg):</strong> (140 − 122) × 70 × <strong>0.2</strong> = <strong>252 mmol</strong> ÷ 154 mmol/L (0.9% NaCl) = <strong>1.7 L</strong> (give ½ → recheck!).",
            "<strong>Adrogué-Madias (Water shifts across TBW):</strong> <strong>ΔNa⁺/L = (Na_infusate − Na_serum) / (TBW + 1)</strong> (70 kg TBW = 70 × <strong>0.6</strong> = 42 L → TBW + 1 = 43 L)."
          ]
        },
        {
          "type": "table",
          "headers": ["Infusate", "Na⁺ (mmol/L)", "ΔNa⁺/L at Serum Na⁺ 115 (70 kg)", "Indication & Safety"],
          "rows": [
            ["<strong>0.9% NaCl</strong>", "154", "(154 − 115) / 43 = <strong>+0.9 mmol/L</strong>", "Hypovolemic hyponatremia"],
            ["<strong>3% NaCl</strong>", "513", "(513 − 115) / 43 = <span class='k-warn'>+9.25 mmol/L</span>", "Normo/hypervolemic or severe symptoms <span class='inline-pearl'>★ 1 L already exceeds 8 mEq/L/d ceiling — infuse small controlled boluses with frequent Na⁺ checks!</span>"],
            ["<strong>5% NaCl</strong>", "855", "(855 − 115) / 43 = <span class='k-warn'>+17.2 mmol/L</span>", "CNS emergency (titrated small boluses)"]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Sodium & Chloride",
      "title": "Hypernatremia (> 144 mEq/L), Safe Drop Rate & Cl⁻ Parallel Rule",
      "pills": [
        {"text": "Cutoff > 144 mEq/L", "color": "red"},
        {"text": "Max Drop: 0.5 mEq/L/h (10/d)", "color": "amber"},
        {"text": "Cl⁻ Discordant = Acid-Base", "color": "blue"}
      ],
      "anchor": "<strong>Hypernatremia (Na⁺ &gt; 144 mEq/L)</strong> is always hyperosmolar and must never be lowered faster than <strong>0.5 mEq/L/h (10 mEq/L/24 h)</strong> because accumulated neuronal idiogenic osmoles trigger fatal cerebral edema.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Category", "Na⁺ / H₂O / ECV", "Causes", "Targeted Treatment"],
          "rows": [
            ["<strong>Hypovolemic</strong>", "↓Na⁺, ↓↓H₂O, ↓ECV", "GI (diarrhea/vomiting), Skin (burns/sweat), Renal (loops/osmotic)", "<strong>0.9% NaCl</strong> for IVV first, then free water"],
            ["<strong>Normovolemic</strong>", "N Na⁺, ↓H₂O, N ECV", "Diabetes insipidus (DI), fever, tachypnea", "Free water (<strong>5% D/W</strong>) + treat cause (<strong>DDAVP</strong> for DI)"],
            ["<strong>Hypervolemic</strong>", "↑↑Na⁺, ↑H₂O, ↑ECV", "3% NaCl, NaHCO₃ load, mineralocorticoids", "<strong>Lasix</strong> (CHF) or <strong>Spironolactone</strong> (cirrhosis) + free water"]
          ],
          "highlightRows": [1]
        },
        {
          "type": "card",
          "label": "Chloride–Sodium Parallel Screening Rule",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>★ Cl⁻ Parallel Rule:</strong> Normally Cl⁻ shifts parallel and equal to Na⁺ (pure water gain/loss). Opposite or disproportionate Cl⁻ change exposes an acid-base disorder: <strong>↓ Cl⁻ → metabolic alkalosis</strong> • <strong>↑ Cl⁻ → metabolic acidosis</strong>."
          ]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Neuro-ICU Case",
      "title": "Post-Op Central Diabetes Insipidus (Na⁺ 170 mmol/L)",
      "pills": [
        {"text": "Na+ 170 → Drop ≤ 10 / 24h", "color": "red"},
        {"text": "1 L D5W = −3.95 mmol/L", "color": "blue"},
        {"text": "4 L D5W @ 165 mL/h", "color": "teal"},
        {"text": "DDAVP 10–20 μg q12h", "color": "amber"}
      ],
      "vignette": "<strong>58M (70 kg) post-brain tumor excision</strong> develops cloudy sensorium, dry mouth, <strong>temp 38.5°C</strong>, RR 22, BP 125/70, <strong>48h polyuria</strong>, negative fluid balance, and <strong>Na⁺ 170 mmol/L</strong>.",
      "answerLabel": "✅ Answer: Central DI Diagnosis & Exact 24-Hour Prescription",
      "answerIntro": "<strong>Diagnosis:</strong> Normovolemic hypernatremia (<strong>Na⁺ 170 mmol/L</strong>) from post-op central diabetes insipidus (DI).",
      "answerItems": [
        "<strong>Adrogué-Madias for 1 L 5% D/W (Na⁺ = 0):</strong> TBW = 70 × 0.6 = 42 L → (0 − 170) / (42 + 1) = <strong>−3.95 mmol/L per 1 L D5W</strong>.",
        "<strong>24h Deficit Volume:</strong> Target safe drop 10 mmol/L/24h ÷ 3.95 = <strong>2.5 L 5% D/W</strong>.",
        "<strong>Add Ongoing Obligatory Losses:</strong> + <strong>1.0–1.5 L/24h</strong> → Total = <strong>4 L 5% D/W over 24 h = 165 mL/hour</strong>.",
        "<strong>Cause-Specific Drug:</strong> Intranasal <strong>Desmopressin (DDAVP) 10–20 μg q12h</strong>."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Critical Monitoring Trap & Wrong Approaches",
      "wrongItems": [
        "<strong>Checking Na⁺ Only Once Daily After Starting DDAVP:</strong> <span class='k-warn'>Fatal trap!</span> Check Na⁺ every <strong>2–4 hours</strong> once DDAVP starts — abruptly halting polyuria while infusing 165 mL/h of D5W can plummet Na⁺ faster than 0.5 mEq/L/h into cerebral edema.",
        "<strong>Omitting Obligatory Losses or Infusing Rapid Free Water (&gt;10 mmol/L/d):</strong> Either falls behind ongoing polyuria or overwhelms neuronal idiogenic osmoles."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Acid-Base Chemistry",
      "title": "Anion Gap Derivation & 3 ICU Limitations (Albumin Trap)",
      "pills": [
        {"text": "Normal AG: 12 ± 2 mEq/L", "color": "teal"},
        {"text": "↓1 g/dL Alb → ↓2.5 AG", "color": "red"},
        {"text": "AGc = AG + 2.5×(4−Alb)", "color": "blue"}
      ],
      "anchor": "<strong>Electrical neutrality</strong> balances cations and anions at <strong>152 mEq/L</strong> each, yielding a normal <strong>Anion Gap of 12 ± 2 mEq/L</strong> that drops by <strong>2.5 mEq/L</strong> for every <strong>1 g/dL</strong> fall in serum albumin.",
      "blocks": [
        {
          "type": "card",
          "label": "Neutrality Derivation & Formula",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Plasma Neutrality (152 mEq/L):</strong> Cations = Na⁺ (140) + Unmeasured [K⁺ 4.5 + Ca²⁺ 5 + Mg²⁺ 2.5 = <strong>12</strong>]; Anions = [Cl⁻ 102 + HCO₃⁻ 24 = 126] + Unmeasured [Albumin 12 + Proteins 5 + Org. acids 6 + PO₄ 2 + SO₄ 1 = <strong>26</strong>].",
            "<strong>Formula:</strong> <strong>AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 26 − 12 = 12 ± 2 mEq/L</strong>. Wide (&gt;12) = ↑ unmeasured anions (lactate, ketones); Normal (≤12) = ↑ Cl⁻."
          ]
        },
        {
          "type": "card",
          "label": "3 ICU Limitations Distorting Anion Gap",
          "tone": "red",
          "ordered": true,
          "items": [
            "<strong>Dehydration:</strong> Concentrates plasma proteins → falsely ↑ AG.",
            "<strong>Alkalosis:</strong> Increases negative charge on albumin + stimulates lactate → falsely ↑ AG.",
            "<strong>Hypoalbuminemia (&amp; Hypophosphatemia):</strong> Dilution, capillary leak, liver failure, refeeding → <strong>falsely ↓ AG</strong>! <span class='inline-trap'>⚠️ Every ↓1 g/dL albumin drops AG by 2.5 mEq/L — in a septic ICU patient with albumin 2.0 g/dL, an apparently \"normal\" AG of 12 is actually a corrected AG of 17 (masked WAGMA)!</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Oxygenation & Ventilation",
      "title": "P/F & S/F Ratios, SpO₂–PaO₂ Curve & PaCO₂ Interpretation",
      "pills": [
        {"text": "P/F: 300 / 200 / 150 / 100", "color": "red"},
        {"text": "S/F (90–97%): 315 / 235 / 120", "color": "blue"},
        {"text": "P50 = 28 • PaCO₂ 36–44", "color": "teal"}
      ],
      "anchor": "<strong>Arterial oxygenation</strong> depends on six physiological variables (Age, FiO₂, PaCO₂, Hb, pH, Temp) and is graded via <strong>P/F</strong> or <strong>S/F ratios</strong>, while <strong>PaCO₂</strong> inversely tracks alveolar ventilation.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Severity", "PaO₂ (mmHg)", "P/F Ratio", "S/F Ratio (Valid SpO₂ 90–97%)"],
          "rows": [
            ["<strong>Normal</strong>", "≥ 80 (if Hb/CO/VO₂ N)", "400–500 (&lt;400 at risk)", "≥ 315"],
            ["<strong>Mild</strong>", "&lt; 80", "≤ 300", "&lt; 315"],
            ["<strong>Moderate</strong>", "&lt; 60", "≤ 200 (<span class='k-warn'>shunt &gt; 20%</span>)", "&lt; 235"],
            ["<strong>Mod-Severe / Severe</strong>", "&lt; 40 (Sev)", "≤ 150 / ≤ 100", "&lt; 120 (Sev)"]
          ],
          "highlightRows": [2, 3]
        },
        {
          "type": "two_col",
          "left": {
            "label": "SpO₂ vs. PaO₂ Benchmarks",
            "ordered": false,
            "items": [
              "<strong>≥ 98%:</strong> Flat curve — no correlation (makes P/F mandatory on high FiO₂).",
              "<strong>90–97%:</strong> S/F valid; <strong>95% ≈ 80</strong>, <strong>90% ≈ 60</strong>, <strong>P₅₀ (50%) = 28 mmHg</strong>.",
              "<strong>70–90%:</strong> PaO₂ ≈ SpO₂ − 30 • <strong>&lt; 70%:</strong> Inaccurate."
            ]
          },
          "right": {
            "label": "Ventilation (PaCO₂ ∝ VCO₂ / VA)",
            "ordered": false,
            "items": [
              "<strong>PaCO₂ &gt; 44 mmHg:</strong> Hypoventilation (<strong>Type 2 Respiratory Failure</strong>).",
              "<strong>PaCO₂ &lt; 36 mmHg:</strong> Hyperventilation (<strong>Type 1 Respiratory Failure</strong> if ↓ PaO₂)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Acid-Base Fundamentals",
      "title": "Henderson Congruity, Base Excess, Buffer Base & Std HCO₃⁻",
      "pills": [
        {"text": "[H+] = 24 × PaCO₂ / HCO₃⁻", "color": "blue"},
        {"text": "BE: 0 ± 3 • BB: 45–55", "color": "teal"},
        {"text": "Ratio 20:1 • Crit pH <7 / >7.7", "color": "red"}
      ],
      "anchor": "<strong>ABG interpretation</strong> begins by checking internal congruity via <strong>[H⁺] = 24 × PaCO₂ / HCO₃⁻</strong>, then uses Base Excess, Buffer Base, and Standard Bicarbonate to isolate the true metabolic component.",
      "blocks": [
        {
          "type": "table",
          "headers": ["pH", "7.00", "7.10", "7.20", "7.30", "7.40", "7.50", "7.60"],
          "rows": [
            ["<strong>[H⁺] (nmol/L)</strong>", "100", "79", "63", "50", "<span class='k-num'>40</span>", "32", "25"]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "Derived Metabolic Indices & pH Severity Cutoffs",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Henderson-Hasselbalch Ratio:</strong> Normal HCO₃⁻ / (0.03 × PaCO₂) = 24 / 1.2 = <strong>20 : 1</strong>.",
            "<strong>Base Excess (BE):</strong> Acid/base to restore 1 L blood to pH 7.40 at PaCO₂ 40 &amp; 37°C (Hb-corrected). Normal = <strong>0 ± 3 mmol/L</strong>.",
            "<strong>Buffer Base (BB):</strong> HCO₃⁻(24) + Albumin(18) + HPO₄²⁻(2) + HSO₄⁻(1) = <strong>45–55 mmol/L</strong> (&gt;55 Met Alk; &lt;45 Met Acid).",
            "<strong>Standard Bicarbonate:</strong> HCO₃⁻ normalized to PaCO₂ 40 — <strong>low</strong> in primary metabolic acidosis vs. <strong>normal</strong> in compensated respiratory alkalosis.",
            "<strong>pH Severity Scale:</strong> Acidosis (&lt;7.36): Mild &gt;7.30, Mod &gt;7.20, Sev &lt;7.20, <strong>Crit &lt;7.00</strong>, Fatal &lt;6.80 • Alkalosis (&gt;7.44): Mild &lt;7.50, Mod &lt;7.60, Sev &gt;7.60, <strong>Crit &gt;7.70</strong>, Fatal &gt;7.80."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ABG Algorithm",
      "title": "6-Step ABG Pipeline, 12:0.1:6 Rule & Compensation Limits",
      "pills": [
        {"text": "CO₂ ±12 ↔ pH ±0.10 ↔ BE ±6", "color": "blue"},
        {"text": "Met Acid: 1.5[HCO₃]+8±2", "color": "teal"},
        {"text": "Resp Limits: +1/+4 • −2/−5", "color": "amber"}
      ],
      "anchor": "<strong>Dr. Salah's 6-step ABG pipeline</strong> advances from history, congruity, and electrolyte clues to testing PaCO₂/BE against physiological compensation limits, Anion/Delta Gaps, and Osmolar Gap.",
      "blocks": [
        {
          "type": "card",
          "label": "6-Step Pipeline & Bedside 12 : 0.10 : 6 Rule",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>6 Steps:</strong> (1) History → (2) Congruity (SaO₂/SpO₂, P/F, air bubble, [H⁺]) → (3) Chemistry (↓K/↓Cl=alk; ↑K/↑Cl=acid; albumin/PO₄) → (4) PaCO₂/BE &amp; compensation → (5) AG &amp; Delta Gap → (6) Osmolar Gap.",
            "<strong>Rule of Thumb:</strong> <strong>PaCO₂ ± 12 mmHg (opposite) ↔ pH ± 0.10 ↔ BE ± 6 mmol/L (same)</strong>. <span class='inline-pearl'>★ At pH 7.20: Pure acute resp acid = CO₂ 64/BE 0; Combined = CO₂ 52/BE −6; Pure met acid = CO₂ 40/BE −12; Comp met acid = CO₂ 30/BE −18. In chronic COPD (7.30/64/+6), adding lactic acidosis shifts ABG to 7.20/64/0 — mimicking acute resp acidosis until AG exposes it!</span>"
          ]
        },
        {
          "type": "table",
          "headers": ["Primary Disorder", "Expected Compensation Formula", "Physiological Limit"],
          "rows": [
            ["<strong>Metabolic Acidosis</strong>", "<strong>PaCO₂ = (1.5 × HCO₃⁻) + 8 ± 2</strong> (≈ last 2 digits of pH)", "Min PaCO₂ <strong>15 mmHg</strong>"],
            ["<strong>Metabolic Alkalosis</strong>", "<strong>ΔPaCO₂ = +0.6 per 1 ↑HCO₃⁻</strong> (or <strong>15 + [HCO₃⁻]</strong>)", "Max PaCO₂ <strong>55 mmHg</strong>"],
            ["<strong>Respiratory Acidosis</strong>", "Acute: <strong>+1 HCO₃⁻ / 10 ↑CO₂</strong> • Chronic (1–2d): <strong>+4 / 10 ↑CO₂</strong>", "Ac <strong>38</strong> | Chr <strong>45</strong>"],
            ["<strong>Respiratory Alkalosis</strong>", "Acute: <strong>−2 HCO₃⁻ / 10 ↓CO₂</strong> • Chronic (1–2d): <strong>−5 / 10 ↓CO₂</strong>", "Ac <strong>18</strong> | Chr <strong>15</strong>"]
          ],
          "highlightRows": [0]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Gaps & Toxicology",
      "title": "Delta Ratio (ΔAG / ΔHCO₃⁻) & Osmolar Gap (Step 6)",
      "pills": [
        {"text": "Delta 1–2 = Pure WAGMA", "color": "teal"},
        {"text": "<1 +NAGMA • >2 +Met Alk", "color": "amber"},
        {"text": "Osmolar Gap < 10 Normal", "color": "red"}
      ],
      "anchor": "<strong>The Delta Ratio (ΔAG / ΔHCO₃⁻)</strong> unmasks hidden NAGMA or metabolic alkalosis inside WAGMA, while an <strong>Osmolar Gap &gt; 10 mOsm/L</strong> in unexplained WAGMA points to toxic alcohols or unmeasured osmoles.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Delta Ratio = (AG − 12) / (24 − HCO₃⁻)",
            "ordered": false,
            "items": [
              "<strong>1 – 2:</strong> Pure WAGMA (every 1 mEq/L organic acid titrates ~1 mEq/L HCO₃⁻, partly buffered by bone/ICF).",
              "<strong>&lt; 1:</strong> Combined <strong>WAGMA + NAGMA</strong> (HCO₃⁻ dropped more than AG rose).",
              "<strong>&gt; 2:</strong> Mixed <strong>WAGMA + Metabolic Alkalosis</strong> (or baseline high HCO₃⁻ from chronic respiratory acidosis)."
            ]
          },
          "right": {
            "label": "Osmolar Gap (Unexplained WAGMA)",
            "ordered": false,
            "items": [
              "<strong>Calc Osm = 2(Na⁺) + (Glucose/18) + (BUN/2.8)</strong> (normal ~290 mOsm/L).",
              "<strong>OG = Measured Osm − Calc Osm</strong> (Normal <strong>&lt; 10 mOsm/L</strong>).",
              "<strong>OG &gt; 10:</strong> Drugs (mannitol, ethanol), Toxins (methanol, sorbitol, ethylene glycol), or severe ↑ lactate / ↑ phosphate."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec24_p16_i1.jpg",
          "caption": "Step 5 diagnostic tree: Normal AG (<12) sorted by HCO₃⁻ vs. Wide AG (>12) sorted by ΔAG : ΔHCO₃⁻ ratio."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Systemic Pathophysiology",
      "title": "Severe Acidosis vs. Severe Alkalosis Organ Toxicities",
      "pills": [
        {"text": "Acidosis: ↓CO, ↑K⁺, Blunted Pressors", "color": "red"},
        {"text": "Alkalosis: ↓CBF, ↓Ionized Ca²⁺, Tetany", "color": "amber"}
      ],
      "anchor": "<strong>Severe acidosis</strong> depresses myocardial contractility, blunts catecholamines, and raises serum K⁺, whereas <strong>severe alkalosis</strong> constricts cerebral/coronary vessels, depresses ventilation, and precipitates hypokalemia and tetany via ↓ ionized Ca²⁺.",
      "blocks": [
        {
          "type": "table",
          "headers": ["System", "Severe Acidosis", "Severe Alkalosis"],
          "rows": [
            ["<strong>CNS</strong>", "Obtundation, coma", "Seizures, lethargy, delirium, tetany"],
            ["<strong>CVS</strong>", "↓ Contractility, ↓ CO, ↓ BP; ↓ catecholamine response; ↓ arrhythmia threshold", "Arteriolar vasoconstriction, <strong>↓ CBF</strong>; ↓ arrhythmia threshold"],
            ["<strong>Respiratory</strong>", "Hyperventilation → muscle fatigue → apnea", "Compensatory hypoventilation (↑ PaCO₂ &amp; ↓ PaO₂)"],
            ["<strong>Metabolic</strong>", "<strong>↑ K⁺</strong>, insulin resistance", "<strong>↓ K⁺</strong>, <strong>↓ Ca²⁺ (ionized)</strong>, ↓ Mg²⁺, ↓ PO₄³⁻ <span class='inline-pearl'>★ Alkalosis increases albumin's negative binding of Ca²⁺ and drives K⁺ into cells.</span>"]
          ],
          "highlightRows": [1, 3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Differential Diagnosis",
      "title": "WAGMA (Types A/B/D Lactate) vs. NAGMA & RTA Types 1, 2, 4",
      "pills": [
        {"text": "5 WAGMA Causes", "color": "red"},
        {"text": "Lactate: Type A / B / D", "color": "amber"},
        {"text": "RTA 1 & 2 (↓K+) vs RTA 4 (↑K+)", "color": "blue"}
      ],
      "anchor": "<strong>WAGMA</strong> reflects unmeasured lactate, ketones, uremia, sepsis, or toxins, whereas <strong>hyperchloremic NAGMA</strong> stems from GI bicarbonate loss, large-volume 0.9% NaCl, or Renal Tubular Acidosis (Types 1, 2, and 4).",
      "blocks": [
        {
          "type": "card",
          "label": "WAGMA (5 Causes + Lactate A/B/D) & NAGMA Etiologies",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>5 Causes of WAGMA:</strong> (1) Lactic acidosis, (2) Ketoacidosis (DKA), (3) Renal failure, (4) Sepsis, (5) Toxins/Drugs (salicylates, toxic alcohols).",
            "<strong>Lactic Acidosis Subtypes:</strong> <strong>Type A</strong> (hypoperfusion: sepsis, shock, hypoxemia) • <strong>Type B</strong> (non-hypoxic: catecholamines, liver failure, thiamine def., malignancy, seizures, alcohol, salicylates, cyanide, metformin) • <strong>Type D</strong> (D-lactate: short/ischemic/obstructed bowel).",
            "<strong>NAGMA Causes:</strong> GI HCO₃⁻ loss (diarrhea, fistulas), RTA (+ Urine AG), high-volume <strong>0.9% NaCl</strong>, TPN."
          ]
        },
        {
          "type": "table",
          "headers": ["Feature", "Type 1 RTA (Distal)", "Type 2 RTA (Proximal)", "Type 4 RTA"],
          "rows": [
            ["<strong>Nephron Site</strong>", "Collecting tubules", "Proximal convoluted tubule (PCT)", "Adrenal / Collecting duct"],
            ["<strong>Acidemia / K⁺</strong>", "Very severe / <span class='k-blue'>↓ K⁺</span>", "Yes / <span class='k-blue'>↓ K⁺</span>", "Mild / <span class='k-warn'>↑ K⁺ (Sole Hyperkalemic RTA!)</span>"],
            ["<strong>Primary Defect</strong>", "α-intercalated H⁺ secretion failure", "PCT HCO₃⁻ reabsorption &amp; Cl⁻ secretion failure", "Aldosterone deficiency or resistance"]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Metabolic Alkalosis",
      "title": "Saline-Responsive (UCl < 20) vs. Saline-Resistant (UCl ≥ 20)",
      "pills": [
        {"text": "UCl < 20 → 0.9% NaCl Fixes", "color": "teal"},
        {"text": "UCl ≥ 20 → ECF Expanded", "color": "amber"}
      ],
      "anchor": "<strong>Metabolic alkalosis</strong> is classified by extracellular fluid volume and urine chloride into <strong>saline-responsive ECF contraction (UCl &lt; 20 mEq/L)</strong> and <strong>saline-resistant ECF expansion (UCl ≥ 20 mEq/L)</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "ECF Contraction (Urine Cl⁻ < 20 mEq/L)",
            "ordered": false,
            "items": [
              "Vomiting / NG suction",
              "Congenital chloridorrhea (Cl⁻-rich)",
              "Villous adenoma &amp; High-volume ileostomy",
              "Post-hypercapnic state",
              "Remote thiazide / loop diuretics &amp; Cystic fibrosis",
              "<span class='inline-pearl'>★ Volume contraction forces avid renal Na⁺ reabsorption with limited Cl⁻, wasting H⁺/K⁺ until Cl⁻ is restored with 0.9% NaCl.</span>"
            ]
          },
          "right": {
            "label": "ECF Expansion (Urine Cl⁻ ≥ 20 mEq/L)",
            "ordered": false,
            "items": [
              "Primary hyperaldosteronism",
              "Renal artery stenosis &amp; Renin-secreting tumors",
              "Glucocorticoid excess &amp; Cushing's syndrome/disease",
              "Exogenous mineralocorticoids &amp; Congenital adrenal hyperplasia",
              "<strong>Variable-Volume Causes:</strong> ↓K⁺, ↓Mg²⁺, acidosis overcorrection, refeeding post-starvation, non-absorbable anions (high-dose penicillins)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Complex Disorders",
      "title": "4 Mixed & Combined Acid-Base Patterns",
      "pills": [
        {"text": "Combined = Extreme pH", "color": "red"},
        {"text": "Mixed = Deceptive Normal pH", "color": "amber"},
        {"text": "Check AG to Unmask", "color": "teal"}
      ],
      "anchor": "<strong>Combined (additive) disorders</strong> push pH to life-threatening extremes, whereas <strong>mixed (opposing) disorders</strong> cancel out behind a deceptively near-normal pH alongside grossly discordant PaCO₂ and HCO₃⁻.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Disorder", "pH / PaCO₂ / HCO₃⁻ Signature", "Classic ICU Situations"],
          "rows": [
            ["<strong>Combined Resp &amp; Met Acidosis</strong>", "<span class='k-warn'>↓↓ pH</span>, ↑ PaCO₂, ↓ HCO₃⁻", "Cardiac arrest, severe intoxication, MOF, polytrauma"],
            ["<strong>Combined Resp &amp; Met Alkalosis</strong>", "<span class='k-warn'>↑↑ pH</span>, ↓ PaCO₂, ↑ HCO₃⁻", "Cirrhosis + diuretics, 3rd-trimester vomiting, overventilated COPD"],
            ["<strong>Mixed Resp Acid + Met Alkalosis</strong>", "<strong>Normal pH</strong>, ↑ PaCO₂, ↑ HCO₃⁻", "COPD + diuretics, vomiting / NGT suction, severe hypokalemia"],
            ["<strong>Mixed Resp Alk + Met Acidosis</strong>", "<strong>Normal pH</strong>, ↓ PaCO₂, ↓ HCO₃⁻", "Sepsis, salicylates, renal failure + CHF/pneumonia, advanced liver disease"]
          ],
          "highlightRows": []
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Potassium Physiology",
      "title": "K+ Compartments, Membrane Potential & pH–K+ Rule",
      "pills": [
        {"text": "98% ICF (135–150 mEq/L)", "color": "blue"},
        {"text": "50 mEq/kg Total Stores", "color": "teal"},
        {"text": "0.10 pH ↔ 0.5 mEq/L K+", "color": "amber"}
      ],
      "anchor": "<strong>Potassium (~50 mEq/kg total)</strong> is 98% intracellular (<strong>135–150 vs. 4.5 mEq/L</strong>) and drives membrane repolarization, with every <strong>0.10</strong> change in arterial pH shifting serum K⁺ inversely by <strong>0.5 mEq/L</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Electrophysiology & Transcellular Shifts",
            "ordered": false,
            "items": [
              "<strong>Action Potential:</strong> Na⁺ influx depolarizes (−70 → +30 mV); <strong>K⁺ efflux repolarizes (+30 → −80 mV)</strong>; Na⁺/K⁺-ATPase restores −70 mV during refractory period.",
              "<strong>Minute-to-Minute (Na⁺/K⁺-ATPase):</strong> <strong>↓ Serum K⁺</strong> (cell uptake) via Alkalosis, β₂-agonists, Insulin • <strong>↑ Serum K⁺</strong> via Acidosis, β-blockers."
            ]
          },
          "right": {
            "label": "Long-Term Balance & pH–K⁺ Rule",
            "ordered": false,
            "items": [
              "<strong>Daily Balance:</strong> GI intake (+100 mEq/d) = stool (−10 mEq/d) + <strong>renal (−90 mEq/d)</strong>.",
              "<strong>pH–K⁺ Rule:</strong> <strong>pH ± 0.10 ↔ K⁺ ∓ 0.5 mEq/L</strong> (pH 7.40 → 4.5 • 7.10 → 6.0 • 7.70 → 3.0)."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec24_p21_i1.jpg",
          "caption": "K⁺ efflux through open potassium channels drives membrane repolarization (+30 mV → −80 mV)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hypokalemia",
      "title": "Hypokalemia Grading, Acid-Base Sort, ECG & Pseudo-Low K+",
      "pills": [
        {"text": "1 mEq/L ↓ = 100–200 mEq Deficit", "color": "blue"},
        {"text": "< 2.0 = Ascending Paralysis", "color": "red"},
        {"text": "ST↓ + Shallow T + U Wave", "color": "amber"}
      ],
      "anchor": "<strong>Hypokalemia (Normal 4.5 ± 1 mEq/L)</strong> scales from mild (&lt;3.5) to critical (&lt;2.0 mEq/L with ascending paralysis), produces prominent U waves on ECG, and is sorted clinically by accompanying acid-base status.",
      "blocks": [
        {
          "type": "card",
          "label": "Grading, 4 Mechanisms, Acid-Base Sort & ECG",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Grading &amp; Deficit:</strong> Mild <strong>&lt; 3.5</strong> • Mod <strong>&lt; 3.0</strong> • Sev <strong>&lt; 2.5</strong> (ECG changes) • Crit <strong>&lt; 2.0 mEq/L</strong> (ascending paralysis/resp failure). <strong>Deficit:</strong> Each 1 mEq/L ↓ K⁺ ≈ <strong>100–200 mEq</strong> body deficit.",
            "<strong>4 Mechanisms:</strong> (1) ↑ Loss (renal: diuretics, AKI, ↑aldosterone, steroids, ↓Mg²⁺; GI: diarrhea, laxatives, vomiting/NGT, ileal loop), (2) ↓ Intake (K⁺-free IV/TPN), (3) IC shift (insulin, β-agonists, alkalosis, periodic paralysis), (4) Overcorrection of ↑ K⁺.",
            "<strong>By Acid-Base Status:</strong> +Met Acidosis (DKA, diarrhea, RTA 1 [lithium], RTA 2 [acetazolamide]) • +Met Alkalosis (vomiting/NGT, diuretics, ↑aldosterone, Cushing) • No A-B (osmotic diuresis, ↓Mg²⁺, malnutrition, penicillins except K-penicillin) • No deficit (pure IC shift).",
            "<strong>Signs &amp; ECG:</strong> Lethargy, ileus, digoxin arrhythmias, paralysis (&lt;2). ECG: slightly peaked P, slightly ↑ PR, ST depression, shallow/inverted T, <strong>prominent U wave</strong> (PACs→AF, PVCs→VT/VF).",
            "<strong>Pseudo-Hypokalemia:</strong> Labs disagree with ECG/clinic → (1) Delayed analysis at room temp or (2) Marked leukocytosis (WBCs pump K⁺ inward)."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec24_p22_i1.jpg",
          "caption": "Normokalemia vs. Hypokalemia ECG: slightly peaked P, slightly prolonged PR, ST depression, shallow T wave, and prominent U wave."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hypokalemia Therapy",
      "title": "K+ Targets, 4 IV Pre-Requirements & Exact KCl Infusion Rates",
      "pills": [
        {"text": "Targets: >3.5 • Card >4 • DKA >4.5", "color": "teal"},
        {"text": "Rates: 5 / 10 / 20 mEq/h", "color": "blue"},
        {"text": "Arrest: 20 mEq / 3 min", "color": "red"},
        {"text": "Refractory → Replete Mg²⁺", "color": "amber"}
      ],
      "anchor": "<strong>IV KCl replacement</strong> requires verifying ABCs, urine output, continuous ECG, and route-specific dilution before infusing at <strong>5–20 mEq/h</strong> (or <strong>20 mEq over 3 min</strong> in cardiac arrest).",
      "blocks": [
        {
          "type": "card",
          "label": "High-Risk Flags, Disease Targets & 4 IV Pre-Requirements",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>High-Risk Flags:</strong> K⁺ &lt; 2.5, falling K⁺ (DKA/refeeding), ↑ QT, digoxin, acute MI, ↓ Mg²⁺.",
            "<strong>Disease Targets:</strong> Most patients <strong>&gt; 3.5</strong> • Cardiac <strong>&gt; 4.0</strong> • Renal failure <strong>&gt; 3.0</strong> • DKA <strong>&gt; 4.5 mEq/L</strong>.",
            "<strong>4 IV Pre-Requirements:</strong> (1) ABC protocol, (2) Adequate urine output, (3) Continuous ECG, (4) Large peripheral vein (diluted) vs. central line (concentrated — <span class='inline-trap'>⚠️ prevents phlebitis &amp; inadvertent bolus arrest</span>)."
          ]
        },
        {
          "type": "table",
          "headers": ["Route & Prep", "Mod (5 mEq/h)", "Sev (10 mEq/h)", "Crit (20 mEq/h)"],
          "rows": [
            ["<strong>Peripheral:</strong> 50 mEq / 500 mL NS", "50 mL/h", "100 mL/h", "200 mL/h"],
            ["<strong>Central:</strong> 50 mEq / 100 mL NS", "10 mL/h", "20 mL/h", "40 mL/h"]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "Ampoules, Emergency Boluses & Mg²⁺ Trap",
          "tone": "amber",
          "ordered": false,
          "items": [
            "<strong>Ampoule Strengths:</strong> 7.5% = <strong>1.0</strong> • 11.2% = <strong>1.5</strong> • 15% = <strong>2.0 mEq/mL</strong> (Rule: 50 mEq ↑ K⁺ ~1.0 mEq/L).",
            "<strong>Regimens:</strong> Mild → Oral • Mod → 50–100 mEq @ 5/h • Sev → 100–200 mEq @ 10/h • Crit → 20/h • Malignant arrhythmias → 20 mEq over 10–20 min • <strong>Arrest (VT/VF/asystole)</strong> → <strong>20 mEq over 3 min</strong> then 10–20/h.",
            "<strong>⚠️ Mg²⁺ Trap:</strong> Refractory hypokalemia mandates checking &amp; repleting Mg²⁺ — renal K⁺ wasting persists until Mg²⁺ is restored (and prevents Torsades)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hyperkalemia Diagnosis",
      "title": "Hyperkalemia Grading, Red Flags & ECG Progression",
      "pills": [
        {"text": "Critical > 7.0 mEq/L", "color": "red"},
        {"text": "1 kg Tissue = 90 mEq K+", "color": "amber"},
        {"text": "Lab–ECG Correlation POOR!", "color": "red"}
      ],
      "anchor": "<strong>Hyperkalemia</strong> spans mild (5.6–6.0) to critical (&gt;7.0 mEq/L), correlates poorly with ECG morphology, and advances from tall peaked T waves to widened QRS, sine wave, and diastolic arrest.",
      "blocks": [
        {
          "type": "card",
          "label": "Severity, Red Flags, Pseudo-Hyperkalemia & ECG Ladder",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Grading:</strong> Mild <strong>5.6–6.0</strong> • Mod <strong>6.1–6.5</strong> • Sev <strong>6.6–7.0</strong> • Critical <strong>&gt; 7.0 mEq/L</strong> (ECG escalation triggered &gt;6.0–6.5).",
            "<strong>Red Flags:</strong> AKI/CRF, trauma/burns (1 kg lean tissue releases 30 g N₂ + <strong>90 mEq K⁺</strong>), HF, K⁺ foods, drugs (K⁺-sparing diuretics, NSAIDs, β-blockers, SCh, digoxin, or NSAID+Spironolactone+ACEi), acidosis, catabolism, urinary obstruction, sickle cell, Addison, SLE, transfusion hemolysis, ↑K⁺-FPP.",
            "<strong>Pseudo-Hyperkalemia:</strong> Suspect if zero Red Flags (hemolysis, tight tourniquet, thrombocytosis/leukocytosis). <em>Note: paralysis distinguishes true ↑K⁺ from CRF.</em>",
            "<strong>ECG Progression (Correlation Is POOR!):</strong> 1. Tall peaked T + ST shift → 2. Prolonged PR, ↓R, flat/wide P → 3. Widened QRS → 4. Lost P + sinusoidal wave → Conduction block → <strong>Diastolic arrest</strong>. <span class='inline-trap'>⚠️ K⁺ 6.2 with widened QRS means imminent standstill — give IV calcium immediately!</span>"
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec24_p24_i1.jpg",
          "caption": "Hyperkalemia ECG progression (poor correlation with serum K⁺): peaked T → wide PR/QRS → lost P & sinusoidal wave → diastolic arrest."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hyperkalemia Emergency",
      "title": "3-Pillar Hyperkalemia Rescue (Stabilize → Shift → Remove)",
      "pills": [
        {"text": "1. Ca²⁺ Onset: 1–3 min", "color": "red"},
        {"text": "2. Insulin/Glu: 10–20 min", "color": "teal"},
        {"text": "3. Neb Salbutamol 10 mg", "color": "blue"}
      ],
      "anchor": "<strong>Critical hyperkalemia (&gt;7.0 or ECG changes)</strong> is treated immediately before full workup in three pillars: stabilize myocardium (<strong>IV calcium</strong>), shift K⁺ intracellularly (<strong>insulin-glucose, salbutamol, NaHCO₃</strong>), and eliminate K⁺ (<strong>diuretics, SPS, dialysis</strong>).",
      "blocks": [
        {
          "type": "table",
          "headers": ["Pillar & Agent", "Formulation", "Exact Dose & Onset", "Duration & Key Pearl"],
          "rows": [
            ["<strong>1. CaCl₂ 10% (Central)</strong>", "14 mEq / 10 mL (7 mmol)", "<strong>10 mL</strong> (10–20 mL over 3–5 min); Onset <strong>1–3 min</strong> (q5–10m)", "30–60 min (~3× more elemental Ca²⁺ than Gluconate; raises AP threshold without ↓ serum K⁺)"],
            ["<strong>1. Ca Gluconate 10% (Periph)</strong>", "5 mEq / 10 mL (2.5 mmol)", "<strong>10 mL</strong> over 3–5 min (up to 30 mL); Onset <strong>1–3 min</strong>", "30–60 min (safer peripherally)"],
            ["<strong>2. Insulin / Glucose</strong>", "Actrapid + 50% Glu (or 10U/500mL D10W/1h)", "<strong>5–10 U IV + 25–50 g Glu</strong> (insulin alone if BG &gt;200); Onset <strong>10–20 min</strong> (peak 30–60m)", "1–2 h (up to 4–6 h); <span class='inline-pearl'>★ Fastest K⁺-lowering drug (ESRD K⁺ 8.5 w/ 2h HD delay)!</span>"],
            ["<strong>2. NaHCO₃</strong>", "8.4% (1 mEq/mL) or 4.2%", "<strong>50 mL (8.4%)</strong> or <strong>100 mL (4.2%)</strong>", "Min–hours (best if concomitant acidosis)"],
            ["<strong>2. Salbutamol</strong>", "5 mg/mL", "<strong>10 mg in 4 mL NS neb</strong> / 10 min; Onset <strong>30 min</strong>", "1.5–3 h"],
            ["<strong>3. SPS (Kayexalate)</strong>", "15 g / 60 mL", "<strong>15–60 g q6h</strong>; Onset up to 24 h", "Hours (GI removal)"],
            ["<strong>3. Lasix / Dialysis</strong>", "Loop / Hemodialysis", "Lasix if volume overload; HD if refractory/ESRD", "Definitive K⁺ removal"]
          ],
          "highlightRows": [0, 1, 2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Divalent Ions • Magnesium",
      "title": "Magnesium Homeostasis, Hypomagnesemia & IV MgSO₄ Regimens",
      "pills": [
        {"text": "Normal: 1.7–2.2 mg/dL", "color": "teal"},
        {"text": "Symptomatic < 1.2 mg/dL", "color": "red"},
        {"text": "Torsades: 1–2 g / 2 min", "color": "red"},
        {"text": "RF: 50% Dose", "color": "amber"}
      ],
      "anchor": "<strong>Magnesium (1.7–2.2 mg/dL; 99% bone/ICF)</strong> lacks hormonal conservation, so rapid IV boluses spill ~50% into urine — requiring a <strong>loading bolus plus sustained 12–24 h infusion</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Physiology, Cutoffs & Secondary Ca²⁺/K⁺ Depletion",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Homeostasis:</strong> 24 g total (99% bone/ICF; 1% plasma: 30% albumin, 70% free; FEMg 4%). Cofactor for &gt;300 enzymes (Na⁺/K⁺-ATPase), smooth muscle/Ca²⁺ (↓Mg → coronary spasm/seizures), immunity. No hormonal control.",
            "<strong>Cutoffs &amp; Causes:</strong> <strong>&lt; 1.6 mg/dL (0.8 mmol/L)</strong> asymptomatic • <strong>&lt; 1.2 mg/dL (0.6 mmol/L)</strong> symptomatic. Causes: alcoholism, malnutrition, GI losses, all diuretics, PPIs, aminoglycosides, DKA insulin shift.",
            "<strong>Findings:</strong> Tetany/seizures; ST↓, TWI, ↑QT, digoxin toxicity, Torsades; secondary <strong>↓ Ca²⁺ (PTH resistance)</strong> &amp; <strong>↓ K⁺ (renal wasting)</strong> when &lt; 1.2 mg/dL."
          ]
        },
        {
          "type": "table",
          "headers": ["Clinical Scenario", "Exact IV MgSO₄ Regimen"],
          "rows": [
            ["<strong>Stable Hypomagnesemia</strong>", "<strong>1–2 g / 10 mL D5W over 5–60 min</strong> + <strong>4–8 g over 12–24 h</strong>"],
            ["<strong>Unstable / ↓K⁺ / Torsades</strong>", "<strong>1–2 g / 10 mL D5W over 2 min</strong> + <strong>4–8 g over 12–24 h</strong>"],
            ["<strong>Special Settings</strong>", "With ↓Ca²⁺: <strong>repeat 3 days</strong> • Renal failure: <strong>50% dose</strong> • Preeclampsia: <strong>4 g load + 1 g/h</strong>"]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Divalent Ions • Magnesium",
      "title": "Hypermagnesemia Toxicity Ladder & IV Calcium Antidote",
      "pills": [
        {"text": "Therapeutic: 2.0–4.0 mg/dL", "color": "teal"},
        {"text": "> 4.0 = DTR Loss", "color": "amber"},
        {"text": "> 10.0 = Apnea & Arrest", "color": "red"}
      ],
      "anchor": "<strong>Hypermagnesemia</strong> occurs almost exclusively in renal failure or iatrogenic excess, progressing cleanly from lost deep tendon reflexes (<strong>&gt;4.0 mg/dL</strong>) to hypotension/conduction block (<strong>&gt;6.0</strong>) and apnea/arrest (<strong>&gt;10.0</strong>).",
      "blocks": [
        {
          "type": "table",
          "headers": ["Serum Mg²⁺ (mg/dL)", "Clinical Toxicity Correlation"],
          "rows": [
            ["<strong>1.6 – 2.2</strong>", "Normal range"],
            ["<strong>2.0 – 4.0</strong>", "Therapeutic target (e.g., preeclampsia)"],
            ["<strong>4.1 – 6.0</strong>", "Vomiting, headache, lethargy, <strong>loss of DTRs</strong>"],
            ["<strong>6.1 – 10.0</strong>", "Hypotension, bradycardia, widened QRS, prolonged PR"],
            ["<span class='k-warn'>&gt; 10.0</span>", "Flaccid paralysis, <strong>apnea, cardiac arrest</strong>"]
          ],
          "highlightRows": [2, 4]
        },
        {
          "type": "card",
          "label": "Emergency Reversal",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Mild / Mod (Normal Kidneys):</strong> Stop Mg²⁺ ± <strong>IV Calcium</strong> (immediately reverses Mg²⁺ blockade of presynaptic ACh release &amp; vascular Ca²⁺ channels). <strong>Severe or Renal Failure:</strong> Urgent <strong>Hemodialysis</strong>."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Divalent Ions • Phosphorus",
      "title": "Phosphorus, ICU Ventilator Weaning Failure & Safe IV Dose",
      "pills": [
        {"text": "Normal: 2.5–4.5 (1.2–1.45 mM)", "color": "teal"},
        {"text": "< 0.36 mM = Weaning Failure", "color": "red"},
        {"text": "Max 45 mmol @ ≤ 20/h", "color": "blue"},
        {"text": "High P > 5 → Low Ca²⁺", "color": "amber"}
      ],
      "anchor": "<strong>Phosphorus (2.5–4.5 mg/dL; 1.2–1.45 mmol/L)</strong> drives ATP and 2,3-DPG synthesis; severe depletion (<strong>&lt;0.36 mmol/L</strong>) causes diaphragmatic weakness, failed ventilator weaning, and myocardial depression.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Hypophosphatemia & ICU Weaning Failure",
            "ordered": false,
            "items": [
              "<strong>Stores &amp; Control:</strong> 85% bone, 15% soft tissue, &lt;1% blood (PTH, calcitonin, FGF23).",
              "<strong>ICU Causes:</strong> Redistribution (hyperventilation, glucose/insulin, β-agonists), renal/GI loss. High-risk: Sepsis, Cardiac, Hepatic, Burns, TBI (DI/hypothermia), Malnutrition/Refeeding, RRT.",
              "<strong>Severity:</strong> Mild &lt;1.2 • Mod &lt;0.6 • <strong>Severe &lt; 0.36 mmol/L</strong> → ATP depletion → <strong>diaphragmatic weakness (weaning failure)</strong>, ↓contractility (↑inotropes), insulin resistance, rhabdo, hemolysis."
            ]
          },
          "right": {
            "label": "Safe IV Replacement & Hyperphosphatemia",
            "ordered": false,
            "items": [
              "<strong>Hypophosphatemia Rx:</strong> IV <strong>Na-phosphate</strong> (if ↑K⁺ risk) or <strong>K-phosphate</strong>; <strong>max 45 mmol at ≤ 20 mmol/h</strong>. <span class='inline-trap'>⚠️ Monitor Ca²⁺ closely (calcium-phosphate precipitation)!</span>",
              "<strong>Hyperphosphatemia (&gt; 5 mg/dL):</strong> Renal failure, TLS, rhabdo, overcorrection → precipitates <strong>↓ Ca²⁺ (tetany)</strong>. Rx: fluids + acetazolamide (normal kidneys) or RRT."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Divalent Ions • Calcium",
      "title": "Calcium Homeostasis, Hypocalcemia & 7-Step Hypercalcemia Rx",
      "pills": [
        {"text": "Ionized Ca < 1.12 mmol/L", "color": "red"},
        {"text": "CaCl₂ 27 vs Gluc 9 mg/mL", "color": "blue"},
        {"text": "Bolus & Inf: 1–2 mg/kg(/h)", "color": "teal"},
        {"text": "HyperCa > 12–14 mg/dL", "color": "amber"}
      ],
      "anchor": "<strong>Ionized calcium (&lt;1.12 mmol/L)</strong> is the active fraction lowered by alkalosis, massive transfusion citrate, pancreatitis, and sepsis, treated urgently with <strong>1–2 mg/kg elemental Ca²⁺</strong> while checking Mg²⁺.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Hypocalcemia (< 1.12 mmol/L Ionized)",
            "ordered": false,
            "items": [
              "<strong>Balance:</strong> Total Ca²⁺ <strong>8.5–10.5 mg/dL</strong> (60% ionized, 40% albumin). PTH, Calcitriol, Calcitonin (alkalosis/FFAs ↓ionized Ca²⁺; ↑Mg²⁺ inhibits PTH; ↑P stimulates PTH; sepsis/burns impair PTH).",
              "<strong>ICU Causes:</strong> Severe acute pancreatitis, sepsis, rhabdo/TLS, RF, post-surgery, cisplatin/aminoglycosides/PPIs, gadolinium, <strong>massive transfusion citrate</strong> (keep &gt;1.0 mmol/L for coag &amp; contractility). Signs: stridor, Trousseau/Chvostek, seizures, ↑QT, bradycardia.",
              "<strong>IV Dosing:</strong> <strong>CaCl₂ 10% (27 mg/mL elemental)</strong> central vs. <strong>Ca Gluconate 10% (9 mg/mL)</strong> peripheral. <strong>Bolus 1–2 mg elemental Ca/kg</strong> (lasts 30m) + <strong>infusion 1–2 mg/kg/h</strong>; check/replete Mg²⁺. Oral: 1–2 g/d elemental Ca (CaCO₃ 400 mg/g) + Calcitriol 0.25 μg/d (15–50 ng/kg/d)."
            ]
          },
          "right": {
            "label": "Hypercalcemia (> 12–14 mg/dL or > 3–3.5 mM)",
            "ordered": true,
            "items": [
              "<strong>Causes &amp; Signs:</strong> Hyperparathyroidism, malignancy, thyrotoxicosis → ileus/pancreatitis, polyuria, ↓BP, confusion, short QT.",
              "<strong>Treat underlying cause</strong>.",
              "<strong>0.9% NaCl</strong> volume restoration.",
              "<strong>Furosemide 40–80 mg IV q2h</strong> (target UO 100–200 mL/h).",
              "<strong>Calcitonin 4 U/kg q12h</strong>.",
              "<strong>Hydrocortisone 200 mg/d IV</strong>.",
              "<strong>Zoledronate 4 mg IV / 15 min</strong> (bisphosphonate).",
              "<strong>Hemodialysis (HD)</strong> if refractory/renal failure."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ECG Integration",
      "title": "6-Electrolyte ECG Signatures (K+, Ca2+ & Mg2+)",
      "pills": [
        {"text": "K⁺ Alters T, PR & QRS", "color": "red"},
        {"text": "Ca²⁺ & ↓Mg²⁺ Alter ST & QT", "color": "blue"},
        {"text": "↓K⁺ / ↓Mg²⁺ → Torsades", "color": "amber"}
      ],
      "anchor": "<strong>Potassium shifts</strong> remodel T-wave morphology, PR interval, and QRS width, whereas <strong>calcium and magnesium shifts</strong> primarily lengthen or shorten the ST segment and QT interval.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Electrolyte Disorder", "Classic ECG Signature"],
          "rows": [
            ["<strong>Hypokalemia</strong>", "ST depression, shallow/inverted T, <strong>prominent U wave</strong>, slightly peaked P, slightly ↑ PR"],
            ["<strong>Hyperkalemia</strong>", "<strong>Tall peaked T</strong>, ST shift, ↑ PR, flat/lost P, wide QRS → sinusoidal wave"],
            ["<strong>Hypocalcemia</strong>", "<strong>Prolonged QT</strong> (long ST segment); severe → VT / Torsades"],
            ["<strong>Hypercalcemia</strong>", "<strong>Shortened QT</strong>, short ST segment, widened T wave"],
            ["<strong>Hypomagnesemia</strong>", "ST depression, inverted T, <strong>prolonged QT → Torsades de Pointes</strong> <span class='inline-pearl'>★ Give empiric IV MgSO₄ in polymorphic VT before labs return!</span>"],
            ["<strong>Hypermagnesemia</strong>", "Prolonged PR, widened QRS"]
          ],
          "highlightRows": [0, 1, 4]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec24_p30_i1.jpg",
          "caption": "Master visual reference comparing ECG patterns across Hypo/Hyperkalemia, Hypo/Hypercalcemia, and Hypo/Hypermagnesemia."
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Fellowship Exam Vignettes • MCQs 1–3",
      "title": "Post-Neurosurgery SIADH, K+ 6.8 Peaked T & Saline NAGMA",
      "pills": [
        {"text": "MCQ 1: UOsm 550 → SIADH", "color": "blue"},
        {"text": "MCQ 2: K+ 6.8 → IV Ca Gluc", "color": "red"},
        {"text": "MCQ 3: AG 10 → 0.9% NaCl", "color": "teal"}
      ],
      "vignette": "<strong>A:</strong> Post-neurosurgery confusion: <strong>Na⁺ 125, S-osm 270, U-osm 550</strong>.<br><strong>B:</strong> CKD post-laparotomy: <strong>bradycardia, peaked T waves, K⁺ 6.8</strong>.<br><strong>C:</strong> Massive transfusion resuscitation: <strong>pH 7.25, HCO₃⁻ 16, AG 10</strong>.",
      "answerLabel": "✅ Answers: Exact Diagnosis & Immediate Action",
      "answerIntro": "",
      "answerItems": [
        "<strong>MCQ A — SIADH:</strong> Hypotonic hyponatremia (S-osm 270) with inappropriately concentrated urine (U-osm 550 &gt; S-osm) in a euvolemic neurosurgical patient.",
        "<strong>MCQ B — IV Calcium Gluconate Immediately:</strong> Raises cardiac action potential threshold within 1–3 min to prevent ventricular arrest in bradycardic hyperkalemia with peaked T waves.",
        "<strong>MCQ C — Hyperchloremic NAGMA (0.9% NaCl):</strong> Large-volume 0.9% NaCl (Cl⁻ 154 mEq/L) + massive blood dilutes plasma HCO₃⁻ with a normal Anion Gap (10)."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Classic Distractors Fail",
      "wrongItems": [
        "<strong>MCQ A (CSWS or DI):</strong> DI causes hypernatremia with dilute urine; CSWS features marked hypovolemia and polyuria.",
        "<strong>MCQ B (Lasix, Insulin, NaCl, or β-Blockers First):</strong> None stabilize the myocardium within 1–3 min (β-blockers worsen hyperkalemia &amp; bradycardia!).",
        "<strong>MCQ C (DKA or Lactic Sepsis):</strong> Both produce a <strong>wide</strong> Anion Gap (&gt;12), not AG 10."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Rapid ABG Drills 1–5",
      "title": "Instant 5-Case ABG Classification & Compensation Check",
      "pills": [
        {"text": "pH 7.35–7.45 = Full Comp", "color": "teal"},
        {"text": "pH <7.35 / >7.45 = Partial", "color": "amber"},
        {"text": "Normal CO₂ / HCO₃⁻ Check", "color": "blue"}
      ],
      "vignette": "Classify:<br><strong>1. T2DM (RR 30):</strong> 7.32 / PaCO₂ 23 / HCO₃⁻ 18 / BE −6<br><strong>2. Severe COPD:</strong> 7.37 / PaCO₂ 53 / HCO₃⁻ 32 / BE +6<br><strong>3. Diarrhea 2d:</strong> 7.37 / PaCO₂ 23 / HCO₃⁻ 19 / BE −5<br><strong>4. COPD Exacerbation:</strong> 7.30 / PaCO₂ 60 / HCO₃⁻ 32 / BE +6<br><strong>5. Anxious post-thoracotomy:</strong> 7.50 / PaCO₂ 30 / HCO₃⁻ 24",
      "answerLabel": "✅ Answers: Rapid Classification Using pH Bounds (7.35–7.45)",
      "answerIntro": "<strong>Shortcut:</strong> Abnormal PaCO₂ + HCO₃⁻ with pH inside <strong>7.35–7.45</strong> = \"full\" compensation; pH outside = \"partial\" or uncompensated.",
      "answerItems": [
        "<strong>1. T2DM (7.32 / 23 / 18 / −6):</strong> Metabolic acidosis — <strong>partial respiratory compensation</strong> (pH &lt; 7.35, ↓ PaCO₂).",
        "<strong>2. Severe COPD (7.37 / 53 / 32 / +6):</strong> Respiratory acidosis — <strong>full metabolic compensation</strong> (pH 7.37).",
        "<strong>3. Diarrhea 2d (7.37 / 23 / 19 / −5):</strong> Metabolic acidosis — <strong>full respiratory compensation</strong> (pH 7.37).",
        "<strong>4. COPD Exacerbation (7.30 / 60 / 32 / +6):</strong> Respiratory acidosis — <strong>partial metabolic compensation</strong> (acute-on-chronic).",
        "<strong>5. Post-Thoracotomy (7.50 / 30 / 24):</strong> <strong>Acute respiratory alkalosis</strong> (pain/anxiety hyperventilation)."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Common Exam Misclassifications",
      "wrongItems": [
        "<strong>Confusing Primary Disorder in Compensated Cases (2 &amp; 3):</strong> Remember pH leans slightly toward the primary disorder (7.37 is &lt; 7.40) and history (COPD vs. diarrhea) confirms the primary driver.",
        "<strong>Calling Case 4 'Simple Chronic COPD':</strong> The acute jump in PaCO₂ (53 → 60) drops pH to 7.30, proving acute-on-chronic decompensation."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "ICU ABG Case 1 • Congruity",
      "title": "Air-Bubble Artifact vs. Acute Respiratory Acidosis",
      "pills": [
        {"text": "PaO₂ 144 on RA = Impossible", "color": "red"},
        {"text": "ABG #2: CO₂ 65 / PaO₂ 48", "color": "teal"},
        {"text": "Check Step 2 Congruity!", "color": "blue"}
      ],
      "vignette": "<strong>32M drug overdose</strong> (HR 56, <strong>SpO₂ 80%</strong>, BP 105/65, <strong>RR 8</strong>).<br><strong>ABG #1:</strong> pH 7.45, PaCO₂ 35, <strong>PaO₂ 144 (FiO₂ 0.20)</strong>, HCO₃⁻ 24, BE −1.<br><strong>ABG #2:</strong> <strong>pH 7.20, PaCO₂ 65, PaO₂ 48 (FiO₂ 0.20)</strong>, HCO₃⁻ 26, BE +1, SaO₂ 80%.",
      "answerLabel": "✅ Answer: Step 2 Congruity Exposes Air Bubble",
      "answerIntro": "",
      "answerItems": [
        "<strong>ABG #1 — Air-Bubble Artifact:</strong> Even though Henderson math checks out ([H⁺] = 24 × 35 / 24 = 35 ≈ pH 7.45), it fails clinical congruity on 3 counts: (1) PaO₂ 144 on room air (FiO₂ 0.20) is impossible; (2) PaO₂ 144 contradicts SpO₂ 80%; (3) PaCO₂ 35 contradicts RR 8 → room-air bubble (PO₂ ~150, PCO₂ 0) equilibrated the sample → repeat ABG.",
        "<strong>ABG #2 — True Acute Respiratory Acidosis + Mod-to-Severe Hypoxemia:</strong> PaO₂ 48 matches SaO₂/SpO₂ 80% on room air; PaCO₂ 65 (+25 mmHg) matches RR 8 and drives pH 7.20 (BE +1)."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Relying Solely on Henderson Math Fails",
      "wrongItems": [
        "<strong>Accepting ABG #1 Because pH/CO₂/HCO₃⁻ Match:</strong> An air-contaminated sample stays internally consistent mathematically while falsely hiding life-threatening hypoventilation and hypoxemia."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "ICU ABG Case 2 • Dual Acidosis",
      "title": "Combined WAGMA (DKA) + Hyperchloremic NAGMA (Diarrhea)",
      "pills": [
        {"text": "Winter's 20±2 (CO₂ 21)", "color": "teal"},
        {"text": "AG = 20 • Cl⁻ = 112", "color": "amber"},
        {"text": "Delta Ratio = 0.47 (< 1)", "color": "red"}
      ],
      "vignette": "<strong>42F T2DM</strong>, 2 wks post-cholecystectomy, <strong>2d vomiting/diarrhea, missed insulin</strong> (HR 110, BP 105/65, RR 28, SpO₂ 98%). <strong>Na 140, K 3.6, Cl 112, HCO₃⁻ 8</strong>, Alb 40 g/L, Glu 20 mM, BUN 24, Cr 1.3; <strong>pH 7.25, PaO₂ 95, PaCO₂ 21</strong>.",
      "answerLabel": "✅ Answer: Dual Metabolic Acidosis With Pure Compensation",
      "answerIntro": "",
      "answerItems": [
        "<strong>Steps 1–3:</strong> Missed insulin (DKA) + diarrhea; valid ABG; <strong>Cl⁻ 112</strong> flags hyperchloremic NAGMA.",
        "<strong>Step 4 (Winter's Formula):</strong> (1.5 × 8) + 8 ± 2 = <strong>20 ± 2</strong> (actual PaCO₂ = <strong>21</strong> → pure respiratory compensation).",
        "<strong>Step 5 (AG &amp; Delta Ratio):</strong> AG = 140 − (112 + 8) = <strong>20</strong> (WAGMA). <strong>ΔAG / ΔHCO₃⁻ = (20 − 12) / (25 − 8) = 8 / 17 = 0.47 (&lt; 1)</strong> → HCO₃⁻ fell by 17 while AG rose only 8 (extra 9 mEq/L loss from diarrhea).",
        "<strong>Final Diagnosis:</strong> Combined <strong>WAGMA (DKA) + Hyperchloremic NAGMA (diarrhea)</strong> with pure respiratory compensation."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Stopping at AG = 20 Misses Half the Diagnosis",
      "wrongItems": [
        "<strong>Diagnosing Pure DKA Without Checking Delta Ratio:</strong> Ignores Cl⁻ 112 and the 9 mEq/L disproportionate HCO₃⁻ loss from diarrhea — bicarbonate/volume resuscitation differs from pure ketoacidosis."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "ICU ABG Case 3 • Ventilator Crisis",
      "title": "DKA + Lactic Acidosis Default-Ventilator Refractory Asystole",
      "pills": [
        {"text": "pH 6.98 • PaCO₂ 15 • RR 32", "color": "red"},
        {"text": "AG 30 • Delta = 1.0 (Pure)", "color": "blue"},
        {"text": "Match Pre-ETT High MV!", "color": "teal"}
      ],
      "vignette": "<strong>42M diabetic</strong>, POD 4 post-THA (HR 118, BP 85/50, <strong>RR 32</strong>, SpO₂ 95%). <strong>pH 6.98, PaO₂ 120 (RA), PaCO₂ 15, HCO₃⁻ 6, BE −22</strong>; Na 132, K 6.0, <strong>Cl 96, Glu 750, Lactate 20, Cr 2.5, Acetoacetate &gt;10</strong>. Arrests → intubated on <strong>TV 500, RR 12, FiO₂ 0.5</strong> → <strong>refractory asystole</strong>.",
      "answerLabel": "✅ Answer: Pure WAGMA + Ventilator-Induced pH Collapse",
      "answerIntro": "",
      "answerItems": [
        "<strong>ABG &amp; Gaps:</strong> Winter's (1.5 × 6) + 8 ± 2 = <strong>17 ± 2</strong> (actual 15 → maximal Kussmaul compensation). AG = 132 − (96 + 6) = <strong>30</strong>; Delta = (30 − 12)/(24 − 6) = <strong>1.0</strong> → <strong>Pure WAGMA (DKA + lactic acidosis)</strong>.",
        "<strong>Why Asystole Became Refractory:</strong> Respiratory muscle fatigue caused arrest, and post-intubation default settings (500 mL × 12 = 6 L/min) abolished hyperventilation — surging PaCO₂ from 15 toward 40+ mmHg and plunging pH further into myocardial depression and catecholamine resistance.",
        "<strong>Prevention:</strong> Match pre-intubation high minute ventilation immediately after ETT placement while treating DKA/shock."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Default MV (TV 500, RR 12) Is Lethal",
      "wrongItems": [
        "<strong>Clamping Off Kussmaul Buffer:</strong> At HCO₃⁻ 6 mmol/L, PaCO₂ 15 was the patient's main life-preserving buffer — default RR 12 causes instant hypercapnic pH crash and hyperkalemic arrest atop K⁺ 6.0."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "ICU ABG Case 4 • Hidden Mixed Disorder",
      "title": "Textbook 'Normal' ABG (7.40 / 40 / 24) Masking Dual Disease",
      "pills": [
        {"text": "7.40 / 40 / 24 = Trap!", "color": "red"},
        {"text": "Cl⁻ 95 → Met Alkalosis", "color": "amber"},
        {"text": "AG 21 → Hidden WAGMA", "color": "teal"}
      ],
      "vignette": "<strong>68M (DM, CHF, CRF)</strong> on POD 2 post-laparotomy with SOB &amp; PONV (on insulin &amp; frusemide). <strong>Na 140, K 4.0, Cl 95, HCO₃⁻ 24, BUN 52, Cr 4.5</strong>. ABG: <strong>pH 7.40, PaCO₂ 40, PaO₂ 90, HCO₃⁻ 24</strong>. Normal?",
      "answerLabel": "✅ Answer: Mixed WAGMA (CRF) + Metabolic Alkalosis (PONV/Frusemide)",
      "answerIntro": "<strong>No!</strong> This proves Step 4's rule: always calculate Anion Gap &amp; Delta Gap even when pH, PaCO₂, and HCO₃⁻ are completely normal.",
      "answerItems": [
        "<strong>Steps 1–3:</strong> CRF (acidosis) + PONV/frusemide (alkalosis); valid [H⁺] = 40; <strong>Cl⁻ 95</strong> (low vs. Na⁺ 140) flags metabolic alkalosis.",
        "<strong>Steps 4–5 (AG &amp; Delta Unmask Disease):</strong> AG = 140 − (95 + 24) = <strong>21 mEq/L (WAGMA)</strong>; Delta = (21 − 16)/(25 − 24) <strong>&gt; 2</strong> (or 9/0 = ∞).",
        "<strong>Mechanism:</strong> Retained uremic anions consume HCO₃⁻ while vomiting + frusemide regenerate equal HCO₃⁻ — leaving pH 7.40 and HCO₃⁻ 24 superficially normal."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Skipping Anion Gap Misleads",
      "wrongItems": [
        "<strong>Reading ABG Numbers Alone as 'Normal':</strong> Misses active uremic WAGMA and hypochloremic metabolic alkalosis needing simultaneous treatment."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "ICU ABG Case 5 • COPD & Over-Ventilation",
      "title": "Compensated Metabolic Alkalosis Turned Into Critical pH 7.68",
      "pills": [
        {"text": "Admit: pH 7.44 (Met Alk!)", "color": "blue"},
        {"text": "Post-MV: pH 7.68 (CO₂ 32)", "color": "red"},
        {"text": "Safe COPD TV: 4–6 mL/kg", "color": "teal"}
      ],
      "vignette": "<strong>64M COPD/CHF</strong> (digitalis, diuretics, steroids) with dyspnea (<strong>Na 139, K 3.0, Cl 89</strong>). Admit ABG: <strong>pH 7.44, PaO₂ 50 (RA), SaO₂ 80%, PaCO₂ 72, HCO₃⁻ 48, BE +3</strong>.<br>Intubated (<strong>TV 800, RR 14</strong>) → 6 h later <strong>seizures &amp; arrhythmias</strong>: <strong>pH 7.68, PaO₂ 100 (FiO₂ 0.5), PaCO₂ 32, HCO₃⁻ 48, BE +12</strong>.",
      "answerLabel": "✅ Answer: Primary Metabolic Alkalosis → Iatrogenic Combined Alkalosis",
      "answerIntro": "",
      "answerItems": [
        "<strong>Admission ABG:</strong> K⁺ 3.0 &amp; Cl⁻ 89 flag metabolic alkalosis; pH 7.44 + PaCO₂ 72 (compensation never reverses pH!) → <strong>Primary Metabolic Alkalosis</strong> (Lasix, steroids, ↓K⁺) <strong>fully compensated by ↑PaCO₂</strong> + moderate hypoxemia (PaO₂ 50).",
        "<strong>6h Post-MV (pH 7.68, PaCO₂ 32, HCO₃⁻ 48):</strong> P/F = 200 (shunt); aggressive MV washed PaCO₂ from 72 → 32 leaving unopposed HCO₃⁻ 48 → <strong>Combined Metabolic &amp; Respiratory Alkalosis</strong>.",
        "<strong>Why Seizures &amp; Arrhythmias Occurred:</strong> pH 7.68 caused cerebral vasoconstriction (↓ CBF), ↓ ionized Ca²⁺, and ↓ K⁺ + digitalis toxicity.",
        "<strong>Safe COPD Ventilation:</strong> Use <strong>TV 4–6 mL/kg</strong> + slow-to-normal RR to prevent barotrauma and rapid CO₂ washout."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why TV 800 × RR 14 Caused Neuro/Cardiac Crisis",
      "wrongItems": [
        "<strong>Normalizing PaCO₂ Rapidly Against High HCO₃⁻ 48:</strong> Strips away compensatory hypercapnia within hours, rocketing pH to 7.68 and precipitating seizures and malignant digitalis arrhythmias."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "ICU ABG Case 6 • Capstone Triple Disorder",
      "title": "DKA + Vomiting Alkalosis + Respiratory Acidosis (Albumin 2.5)",
      "pills": [
        {"text": "AG 33 → AGc 36.75", "color": "red"},
        {"text": "Winter's 33.5±2 vs CO₂ 40", "color": "amber"},
        {"text": "Delta = 3.0 (> 2)", "color": "blue"}
      ],
      "vignette": "<strong>57M T1DM</strong> with abdominal pain, vomiting, ketonuria. <strong>pH 7.12, PaCO₂ 40, HCO₃⁻ 17, Na 145, K 3.1, Cl 95</strong>, BUN 25, Cr 1.65, <strong>Albumin 2.5 g/dL</strong>.",
      "answerLabel": "✅ Answer: Capstone Triple Acid-Base Diagnosis",
      "answerIntro": "Integrates every step: chemistry clues (Cl⁻ 95, K⁺ 3.1), albumin correction (+3.75), Winter's formula, and Delta Ratio (&gt;2).",
      "answerItems": [
        "<strong>Steps 1–3:</strong> DKA + vomiting; [H⁺] = 24 × 40 / 17 = 56.5 (~pH 7.25 vs. 7.12 → verify sample); <strong>Cl⁻ 95 &amp; K⁺ 3.1</strong> suggest alkalosis; <strong>Albumin 2.5</strong> masks AG.",
        "<strong>Step 4 (Winter's Formula):</strong> Expected PaCO₂ = (1.5 × 17) + 8 ± 2 = <strong>33.5 ± 2</strong>. Actual PaCO₂ <strong>40 (&gt; 35.5)</strong> → concomitant <strong>Respiratory Acidosis</strong>!",
        "<strong>Step 5 (Corrected AG &amp; Delta Ratio):</strong> Measured AG = 145 − (95 + 17) = <strong>33</strong>; <strong>Albumin-Corrected AG = 33 + 2.5 × (4.0 − 2.5) = 36.75 mEq/L</strong>. Delta = (33 − 12)/(24 − 17) = <strong>3.0 (&gt; 2)</strong> (higher with 36.75) → mixed <strong>Metabolic Alkalosis</strong>.",
        "<strong>Final Triple Diagnosis:</strong> <strong>WAGMA (DKA) + Metabolic Alkalosis (vomiting) + Respiratory Acidosis</strong>."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Calling It 'Simple DKA' Fails",
      "wrongItems": [
        "<strong>Ignoring PaCO₂ 40 vs. Winter's 33.5:</strong> Misses impending ventilatory failure / respiratory acidosis.",
        "<strong>Ignoring Albumin 2.5 &amp; Delta 3.0:</strong> Underestimates true anion burden (36.75) and misses concurrent vomiting-induced metabolic alkalosis."
      ],
      "image": null
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Category", "Key Formulas, Cutoffs, Regimens & Clinical Safety Limits"],
      "rows": [
        ["<strong>ABG vs. VBG &amp; Volume</strong>", "VBG: pH −0.02–0.04, PCO₂ +5–8, HCO₃⁻ +1–2, PO₂ none (no VBG in shock/hypoxia/↑CO₂/mixed) • TROL: 0.9% NaCl <strong>4 mL/kg / 10 min</strong> (↑CVP &lt;3) • FENa: &lt;1% pre-renal, 1–2% early ATN, &gt;2% ATN."],
        ["<strong>Sodium &amp; Water</strong>", "<strong>ΔNa/L = (Na_inf − Na_s)/(TBW+1)</strong>; 0.9%=154, 3%=513, 5%=855 • ↓Na max <strong>8 mEq/L/d</strong> (+4 stops seizures) • ↑Na max <strong>0.5/h (10/d)</strong> • CSWS (↓ECV, UNa &gt;50, ↑UO → 0.9% NaCl) vs SIADH (N ECV, UNa &gt;25) • DI → DDAVP 10–20 μg q12h."],
        ["<strong>Oxygenation &amp; [H⁺]</strong>", "P/F: 400–500 normal, ≤300 mild, ≤200 mod (shunt &gt;20%), ≤150 mod-sev, ≤100 sev • S/F (SpO₂ 90–97%): 315 / 235 / 120; P₅₀=28 • <strong>[H⁺] = 24 × PaCO₂ / HCO₃⁻</strong> • Rule: PaCO₂ ±12 ↔ pH ±0.10 ↔ BE ±6 • BB 45–55."],
        ["<strong>Gaps &amp; Compensation</strong>", "<strong>AG = 12±2</strong> (↓1g alb → ↓2.5 AG) • <strong>Delta:</strong> 1–2 pure, &lt;1 +NAGMA, &gt;2 +Met Alk • <strong>OG &lt; 10</strong> = Meas − (2Na+Glu/18+BUN/2.8) • Met Acid: 1.5[HCO₃]+8±2 (min 15); Met Alk: 15+[HCO₃] (max 55); Resp Acid +1/+4; Resp Alk −2/−5."],
        ["<strong>Potassium (K⁺)</strong>", "98% ICF • 0.10 pH ↔ 0.5 K⁺ • Targets: Most &gt;3.5, Card &gt;4.0, RF &gt;3.0, DKA &gt;4.5 • Rates: <strong>5–10–20 mEq/h</strong> (arrest 20/3m; check Mg²⁺) • ↑K⁺: CaCl₂ 10% (14 mEq/10 mL) / Ca Gluc (5 mEq/10 mL) 10 mL/3–5m + Insulin 5–10U/25–50g Glu + Salbutamol 10 mg + NaHCO₃ + HD."],
        ["<strong>Mg²⁺ / PO₄³⁻ / Ca²⁺</strong>", "Mg (&lt;1.2 symp): 1–2g (2m Torsades) + 4–8g/12–24h (RF 50%; &gt;4 loss DTR, &gt;10 apnea) • PO₄ (&lt;0.36 weaning fail): max 45 mmol ≤20/h • Ca (&lt;1.12 ion): CaCl₂ 27 vs Gluc 9 mg/mL (1–2 mg/kg + /h); HyperCa: NS+Lasix+Calcitonin+Steroid+Zoledronate+HD."]
      ]
    }
  ]
};
