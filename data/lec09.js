window.LEC_DATA = {
  "id": "lec09",
  "num": 9,
  "day": 2,
  "title": "Lecture 09: Perioperative & ICU Fluid Therapy, Volume",
  "subtitle": "Responsiveness & Guided Resuscitation",
  "pages": [
    {
      "kind": "topic",
      "kicker": "IV Fluid Kinetics",
      "title": "Intravascular Fluid Retention: Healthy vs. Septic/Surgical Capillary Leak",
      "pills": [
        {"text": "D5W: 10% IV", "color": "blue"},
        {"text": "Crystalloid 3 h: 25% → 0% Sepsis", "color": "red"},
        {"text": "Colloids Leak in Shedding", "color": "amber"}
      ],
      "anchor": "<strong>In healthy volunteers</strong>, roughly <strong>10% of D5W</strong>, <strong>25% of isotonic crystalloid</strong>, and theoretically 100% of colloid stay intravascular — whereas in sepsis, trauma, surgery, burns, or pancreatitis, glycocalyx shedding causes <strong>100% extravasation</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Fluid Type", "Healthy IV Retention", "Kinetics at 3 Hours (Bark et al., Shock 2013) & Mechanism"],
          "rows": [
            ["<strong>5% Glucose (D5W)</strong>", "~10% stays IV", "Distributes rapidly across total body water (ICF + ECF)."],
            ["<strong>Isotonic Crystalloid</strong>", "~25% stays IV", "<strong>Healthy:</strong> <strong>15–25%</strong> stays IV; 65–85% filters to interstitium.<br><strong>Sepsis / Trauma / Surgery / Burns / Pancreatitis:</strong> <span class='k-warn'>0% stays IV; 100% filters to interstitium</span>."],
            ["<strong>Colloid</strong>", "100%? stays IV<br>(questioned)", "Revised Starling model: true barrier is the protein-free sub-glycocalyx space. Inflammation sheds the glycocalyx → oncotic gradient collapses → leaks into interstitium &amp; worsens edema/AKI. <span class='inline-trap'>⚠️ Never claim colloids stay 100% IV in septic/surgical patients!</span>"]
          ],
          "highlightRows": [1, 2]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec09_p02_i1.jpg",
          "caption": "Theoretical intravascular retention (D5W 10%, Crystalloid 25%, Colloid 100%?) — questioned under inflammatory glycocalyx shedding."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Fluid Pharmacology",
      "title": "Resuscitation Fluid Selection: Balanced Crystalloids vs. 0.9% NaCl & Plasma",
      "pills": [
        {"text": "Plasma-Lyte Cl⁻ 98 (★★★)", "color": "teal"},
        {"text": "RL 273 mOsm + Ca²⁺", "color": "amber"},
        {"text": "0.9% NaCl Cl⁻ 154 (SID 0)", "color": "red"},
        {"text": "Avoid HES & Gelatins", "color": "red"}
      ],
      "anchor": "<strong>Large-volume resuscitation</strong> avoids synthetic starches, gelatins, large-volume 0.9% NaCl, and D5W — favoring <strong>balanced crystalloids</strong>, shelf-life-monitored blood, and <strong>20% albumin</strong> in later stages.",
      "blocks": [
        {
          "type": "card",
          "label": "Avoid vs. Prefer in High-Risk Surgical Resuscitation",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Avoid (✗):</strong> Starches (HES), gelatins, large-volume 0.9% saline, and 5% glucose.",
            "<strong>Prefer (✓):</strong> Balanced crystalloids • Blood (watch storage lesion: ↓ ATP/2,3-DPG, ↑ K⁺/free Hb) • <strong>Albumin 20%</strong> in later stages."
          ]
        },
        {
          "type": "table",
          "headers": ["Electrolyte (mEq/L)", "Normosol-R / Plasma-Lyte A (★★★)", "Lactated Ringer's (★★)", "0.9% NaCl (★)", "Human Plasma"],
          "rows": [
            ["<strong>Na⁺ / Cl⁻</strong>", "140 / <span class='k-num'>98</span>", "130 / 109", "154 / <span class='k-warn'>154</span>", "136–145 / 96–106"],
            ["<strong>K⁺ / Mg²⁺ / Ca²⁺</strong>", "5 / 3 / <strong>0</strong>", "4 / 0 / <strong>3</strong>", "0 / 0 / 0", "3.5–5 / 1.5–2.5 / 4.5–5.5"],
            ["<strong>Buffer*</strong>", "Acetate 27 + Gluconate 23", "Lactate 28", "<strong>0</strong>", "HCO₃⁻"],
            ["<strong>Osmol / pH</strong>", "294 / ~7.4", "<strong>273</strong> / 6.0–7.5", "308 / 4.5–7.0", "275–295 / 7.35–7.45"]
          ],
          "highlightRows": [0]
        },
        {
          "type": "card",
          "label": "Acid-Base & Clinical Fluid Traps (*Organic Anions → HCO₃⁻ Precursors)",
          "tone": "amber",
          "ordered": false,
          "items": [
            "<strong>0.9% NaCl (SID = 0):</strong> <span class='inline-trap'>⚠️ Causes hyperchloremic metabolic acidosis with zero H⁺ because excess Cl⁻ (154 mEq/L) collapses Stewart's Strong Ion Difference (SID), driving water dissociation into H⁺ — while triggering afferent arteriolar vasoconstriction (↓ GFR / AKI).</span>",
            "<strong>Lactated Ringer's (273 mOsm/L):</strong> Slightly hypotonic (avoid in TBI) and contains <strong>Ca²⁺ 3 mEq/L</strong> (clots citrated PRBCs — Plasma-Lyte A has 0 Ca²⁺)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Resuscitation Philosophy",
      "title": "Bellamy U-Curve of Mortality & 'Unlearning' Rivers EGDT",
      "pills": [
        {"text": "Hypovolemia = Convective Problem", "color": "blue"},
        {"text": "Hypervolemia = Diffusion Problem", "color": "red"},
        {"text": "Unlearn Rivers EGDT", "color": "amber"}
      ],
      "anchor": "<strong>Perioperative volume follows a U-shaped mortality curve</strong> (Bellamy 2006): hypovolemia impairs convective O₂ delivery, whereas hypervolemia creates a worse interstitial edema <strong>diffusion barrier</strong> — prompting critical care to unlearn aggressive Rivers EGDT loading.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Volume Zone", "Core Mechanism & Consequences"],
          "rows": [
            ["<strong>Hypovolemia (Left)</strong>", "<strong>Convective problem:</strong> ↓ preload → ↓ SV → ↓ DO₂ → ↑ mortality (fixable with targeted volume/vasopressors)."],
            ["<strong>Normovolemia (Nadir)</strong>", "Lowest perioperative and ICU mortality."],
            ["<strong>Hypervolemia (Right)</strong>", "<strong>Diffusion problem via interstitial oedema:</strong> ↑ O₂ diffusion distance, ↑ pulmonary oedema, ↑ IAP, ↓ wound healing, ↓ gut recovery, ↑ mortality. <span class='inline-pearl'>★ Slide footnote prints 'IAP: intra-arterial pressure' (typo) — in Bellamy (2006) &amp; Malbrain (2014), IAP = Intra-Abdominal Pressure.</span>"]
          ],
          "highlightRows": [2]
        },
        {
          "type": "card",
          "label": "Unlearn vs. Relearn (ProCESS, ARISE, ProMISe)",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Unlearn:</strong> Traditional Rivers EGDT aggressive fluid loading (confers zero survival benefit in ProCESS, ARISE, ProMISe).",
            "<strong>Relearn:</strong> Aggressive indiscriminate fluid resuscitation increases morbidity &amp; mortality in sepsis, surgery, trauma, and pancreatitis."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec09_p04_i1.jpg",
          "caption": "Bellamy U-Curve (Br J Anaesth 2006): Normovolemia nadir vs hypovolemia (convective) and hypervolemia (interstitial oedema diffusion barrier)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Vascular Barrier",
      "title": "The Endothelial Glycocalyx & Hypervolemic BNP Shedding Cycle",
      "pills": [
        {"text": "7 Shedding Triggers", "color": "blue"},
        {"text": "Hypervolemia → ↑ BNP / ↑ ANP", "color": "red"},
        {"text": "Cleaves Syndecan-1", "color": "amber"}
      ],
      "anchor": "<strong>The endothelial glycocalyx</strong> is the carbohydrate-rich luminal barrier governing vascular permeability — degraded by systemic inflammation and paradoxically by <strong>hypervolemia itself via ↑ BNP</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "7 States Compromising the Glycocalyx",
            "ordered": true,
            "items": [
              "<strong>Hyperglycemia</strong>",
              "<strong>Surgery</strong>",
              "<strong>Trauma</strong>",
              "<strong>Sepsis</strong>",
              "<strong>ARDS</strong>",
              "<strong>Pancreatitis</strong>",
              "<strong>Hypervolemia</strong> (mediated by ↑ BNP)"
            ]
          },
          "right": {
            "label": "Vicious Cycle of Unneeded Fluid Boluses",
            "ordered": false,
            "items": [
              "<strong>Atrial / Ventricular Stretch:</strong> Fluid overload releases <strong>ANP &amp; BNP</strong>.",
              "<strong>Enzymatic Cleavage:</strong> Activates metalloproteinases &amp; heparanase that cleave <strong>syndecan-1 and hyaluronan</strong>.",
              "<strong>Accelerated Capillary Leak:</strong> Turns an unnecessary fluid bolus directly into lung, gut, and renal tissue edema."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Fluid Overload Injury",
      "title": "Systemic Organ Dysfunction: 'Compartment Syndromes Everywhere'",
      "pills": [
        {"text": "7 Organ Systems Damaged", "color": "red"},
        {"text": "APP = MAP − IAP (Goal ≥ 60)", "color": "teal"},
        {"text": "Rigid Capsules Compress Veins", "color": "amber"}
      ],
      "anchor": "<strong>Fluid overload</strong> causes generalized venous congestion and interstitial edema across seven organ systems (Malbrain 2014; Prowle 2010), triggering <strong>compartment syndromes</strong> inside rigid capsules and dropping Abdominal Perfusion Pressure (<strong>APP = MAP − IAP</strong>).",
      "blocks": [
        {
          "type": "table",
          "headers": ["Organ System", "Pathophysiologic Effects & Compartment Consequences"],
          "rows": [
            ["<strong>CNS</strong>", "Cerebral oedema, delirium; ↑ ICP, ↓ CPP, ↑ IOP; ICH, <strong>intracranial CS (ICS)</strong>, <strong>orbital CS (OCS)</strong>."],
            ["<strong>Respiratory</strong>", "↑ Pulmonary oedema, ↑ pleural effusion, ↑ EVLW; altered lung/chest elastance (↑ IAP); ↓ PaO₂, ↑ PaCO₂, ↓ P/F; ↓ lung volumes; ↑ WOB, prolonged MV, difficult weaning."],
            ["<strong>Cardiovascular</strong>", "↑ Myocardial oedema, arrhythmias, ↓ contractility, diastolic dysfunction, pericardial effusion; ↑ CVP/PAOP; ↓ venous return, ↓ SV &amp; ↓ CO; ↓ GEF, ↑ GEDVI, ↑ <strong>CARS (cardio-abdominal-renal syndrome)</strong>."],
            ["<strong>GI / Visceral</strong>", "↑ Ascites, ↑ gut oedema, malabsorption, ileus, ↓ motility; ↑ IAP &amp; <span class='k-warn'>↓ APP (= MAP − IAP; goal ≥ 60 mmHg)</span>; ↓ enteral feeding; ↑ permeability &amp; ↑ bacterial translocation; ↓ splanchnic flow; ↓ ICG-PDF, ↓ pHi."],
            ["<strong>Hepatic</strong>", "↑ Hepatic congestion, ↓ synthetic function, ↑ cholestasis, ↓ cytochrome P450, <strong>hepatic compartment syndrome</strong> (Glisson capsule)."],
            ["<strong>Renal</strong>", "Renal interstitial oedema, ↑ renal venous &amp; interstitial pressure, ↓ RBF; ↑ Na⁺/H₂O retention; ↑ uremia, ↓ GFR, ↑ RVR; <strong>renal compartment syndrome (CS)</strong>."],
            ["<strong>Abdominal Wall</strong>", "↑ Tissue oedema, poor wound healing, ↑ wound infection, pressure ulcers, ↓ abdominal compliance."]
          ],
          "highlightRows": [3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ICU Fluid Stewardship",
      "title": "Hidden ICU Volume: 114 mL/h Mean Rate, Fluid Creep & Nutrition",
      "pills": [
        {"text": "Mean ICU Rate: 114 mL/h", "color": "blue"},
        {"text": "Nutrition 33% + Creep 33%", "color": "red"},
        {"text": "Resuscitation = Only 6%", "color": "teal"},
        {"text": "Calories : Water = 1 : 1", "color": "amber"}
      ],
      "anchor": "<strong>At a cumulative mean ICU intake of 114 mL/h</strong>, active resuscitation accounts for only <strong>6%</strong> — whereas <strong>nutrition (33%)</strong> and <strong>fluid creep (33%)</strong> silently supply two-thirds of total daily volume.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Daily ICU Intake Breakdown (114 mL/h)",
            "ordered": false,
            "items": [
              "<strong>Nutrition:</strong> <span class='k-warn'>33%</span> (major overlooked source of overload; respect <strong>Calories/Water ratio = 1 : 1</strong> [standard 1 kcal/mL], or use 1.5–2.0 kcal/mL if overloaded).",
              "<strong>Fluid Creep:</strong> <span class='k-warn'>33%</span> (IV drug diluents, antibiotic carriers, line &amp; transducer flushes).",
              "<strong>Maintenance / Replacement:</strong> 25%",
              "<strong>Resuscitation:</strong> <strong>6%</strong>",
              "<strong>Blood Products:</strong> ~3%"
            ]
          },
          "right": {
            "label": "Bedside Fluid Stewardship Fixes",
            "ordered": false,
            "items": [
              "<strong>Audit 24-h Intake:</strong> <span class='inline-trap'>⚠️ Never obsess over a 250 mL bolus while ignoring &gt; 1.5 L/day of fluid creep and nutrition water!</span>",
              "<strong>Cut Creep:</strong> Concentrate infusions (NE, sedatives, insulin), switch IV→PO early, stop 'keep-vein-open' drips."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec09_p07_i1.jpg",
          "caption": "ICU cumulative mean daily fluid intake breakdown (114 mL/h): Nutrition 33%, Fluid Creep 33%, Maint/Repl 25%, Resuscitation 6%, Blood products ~3%."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Maintenance & Replacement",
      "title": "Daily Baseline Maintenance & Electrolyte-Matched Loss Replacement",
      "pills": [
        {"text": "H₂O: 1 mL/kg/h (25 mL/kg/d)", "color": "blue"},
        {"text": "Na⁺ 1–1.5 / K⁺ 1 mmol/kg/d", "color": "teal"},
        {"text": "Vomiting = 0.9% NaCl + K⁺", "color": "amber"},
        {"text": "Pancreatic = RL + NaHCO₃", "color": "red"}
      ],
      "anchor": "<strong>Baseline maintenance</strong> provides water <strong>25 mL/kg/day (1 mL/kg/h)</strong>, glucose <strong>1–1.5 g/kg/day</strong>, Na⁺ <strong>1–1.5 mmol/kg/day</strong>, and K⁺ <strong>1 mmol/kg/day</strong>, while ongoing losses require exact electrolyte-matched replacement.",
      "blocks": [
        {
          "type": "card",
          "label": "Daily Baseline Maintenance Requirements",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Water:</strong> <strong>1 mL/kg/h</strong> (<strong>25 mL/kg/d</strong>) • <strong>Glucose:</strong> <strong>1–1.5 g/kg/d</strong> • <strong>Na⁺:</strong> <strong>1–1.5 mmol/kg/d</strong> • <strong>K⁺:</strong> <strong>1 mmol/kg/d</strong>."
          ]
        },
        {
          "type": "table",
          "headers": ["Loss Source", "Composition Lost", "Recommended Replacement & Acid-Base Logic"],
          "rows": [
            ["<strong>Vomiting</strong>", "H₂O, HCl, Na⁺, K⁺", "<strong>Normal Saline (0.9% NaCl) + K⁺</strong> (corrects hypochloremic, hypokalemic metabolic alkalosis)."],
            ["<strong>Diarrhea</strong>", "H₂O, Na⁺, Cl⁻, K⁺, HCO₃⁻", "<strong>Ringer Lactate + K⁺ (± ? NaHCO₃)</strong> (HCO₃⁻ loss → NAGMA)."],
            ["<strong>Sweating</strong>", "H₂O, Na⁺, Cl⁻", "<strong>Normal Saline 0.9%</strong>."],
            ["<strong>Burns</strong>", "H₂O, Na⁺, Cl⁻, Albumin", "<strong>Initial Ringer Lactate, then Albumin</strong>."],
            ["<strong>Pancreatic Fistula</strong>", "H₂O, Na⁺, Cl⁻, HCO₃⁻", "<strong>Ringer Lactate + Sodium Bicarbonate</strong> (replaces high HCO₃⁻ losses)."]
          ],
          "highlightRows": [0, 4]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Volume Responsiveness Physiology",
      "title": "Fluid Responsiveness (50% Rule) & Dual Frank-Starling / EVLW Curve",
      "pills": [
        {"text": "Cutoff: ↑ SV ≥ 10% (> 10–15%)", "color": "teal"},
        {"text": "Only 50% ICU Pts Respond", "color": "red"},
        {"text": "Needs Biventricular Steep Limb", "color": "blue"}
      ],
      "anchor": "<strong>Fluid responsiveness</strong> is a stroke volume (or CO) rise of <strong>≥ 10% (&gt; 10–15%)</strong> after PLR or a fluid challenge — requiring <strong>biventricular</strong> preload responsiveness and present in only <strong>~50% of unstable ICU patients</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Core Resuscitation Rules",
            "ordered": false,
            "items": [
              "<strong>Aim:</strong> Increase CO / SV in response to a volume load.",
              "<strong>Responder vs. Non-Responder:</strong> <strong>Responder = ↑ ≥ 10% (&gt; 10–15%) SV</strong> after PLR/FC; Non-responder = ↑ &lt; 10% (flat or ↓ SV).",
              "<strong>50% Prevalence:</strong> Only 50% of unstable ICU patients respond; 50% do NOT.",
              "<strong>Biventricular Requirement:</strong> RV &amp; LV sit in series — if RV is on the flat plateau (RVF, cor pulmonale, high PEEP), fluids bow the septum leftward and drop LV SV."
            ]
          },
          "right": {
            "label": "Dual Frank-Starling & EVLW Curve",
            "ordered": false,
            "items": [
              "<strong>Zone a (Steep Limb):</strong> Preload → <strong>large ↑ CO + small ↑ EVLW</strong>.",
              "<strong>Zone b (Flat Plateau):</strong> Preload → <strong>small ↑ CO + large ↑ EVLW</strong> (pulmonary edema).",
              "<strong>Sepsis Shift:</strong> EVLW curve shifts <strong>upward/leftward</strong> (capillary leak causes edema at much lower preload)."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec09_p09_i1.jpg",
          "caption": "Combined Frank-Starling & Extravascular Lung Water (EVLW) curves in health vs sepsis (Zone a steep response vs Zone b plateau edema)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Monitoring Accuracy",
      "title": "Why Static CVP / PAOP Fail & 3-Tier Predictor Hierarchy (ROC)",
      "pills": [
        {"text": "Static CVP/PAOP: ROC 0.5–0.6", "color": "red"},
        {"text": "Dynamic PPV/SVV: ROC 0.7–0.8", "color": "amber"},
        {"text": "PLR / FC: ROC ~0.9", "color": "teal"}
      ],
      "anchor": "<strong>Static pressures (CVP and PAOP)</strong> correlate poorly with intravascular volume and have <strong>zero relationship to fluid responsiveness (ROC 0.5–0.6)</strong>, whereas dynamic indices (0.7–0.8) and real/virtual fluid challenges (PLR/FC, <strong>ROC ~0.9</strong>) guide resuscitation accurately.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Predictor Category", "Parameters / Tests", "ROC Accuracy & Clinical Rule"],
          "rows": [
            ["<strong>I. Static Pressure &amp; Volume</strong>", "CVP / PAOP • IVC/SVC variation on MV* • RVEDV / LVEDV", "<span class='k-warn'>ROC ~0.5–0.6 (coin-flip)</span> — <span class='inline-trap'>⚠️ Never target 'CVP 8–12 mmHg' for fluid boluses! Use CVP solely as a safety ceiling for fluid tolerance.</span> <em>(*Clinically IVC/SVC ~0.6–0.75, degraded by spont breaths, high PEEP, RVF, IAH.)</em>"],
            ["<strong>II. Dynamic Heart-Lung</strong>", "PPV • SVV • Aortic blood flow (Doppler / echo)", "<strong>ROC ~0.7–0.8</strong> (valid only if all 7 rules hold)."],
            ["<strong>III. Real / Virtual Challenge</strong>", "<strong>Passive Leg Raising (PLR)</strong> • <strong>Rapid Fluid Challenge (FC)</strong>", "<span class='k-num'>ROC ~0.9 (Gold Standard)</span> — reversibly or directly tests biventricular Starling slope."]
          ],
          "highlightRows": [2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Bedside Volume Test",
      "title": "Passive Leg Raising (PLR): Technique, Cutoffs & the ↓ SVI Sign",
      "pills": [
        {"text": "~300 mL Auto-Bolus", "color": "blue"},
        {"text": "45° Head → 0° + 45° Legs", "color": "teal"},
        {"text": "Assess ≤ 1 min (ΔSVI > 10%)", "color": "amber"},
        {"text": "↓ SVI = Right Heart Failure", "color": "red"}
      ],
      "anchor": "<strong>Passive Leg Raising (PLR)</strong> reversibly transfers <strong>~300 mL</strong> from legs and splanchnic beds by tilting from <strong>45° semi-recumbent to 0° supine with 45° elevated legs</strong> — assessed within <strong>1 minute</strong> via flow/SVI (not BP alone).",
      "blocks": [
        {
          "type": "card",
          "label": "Exact Maneuver & ΔSVI Interpretation",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Maneuver:</strong> Start at <strong>45° semi-recumbent</strong> → tilt bed to <strong>0° supine trunk + 45° legs</strong> (do not manually lift legs from flat). Measure ≤ <strong>1 min</strong> via continuous CO monitor, suprasternal Doppler, or TTE LVOT VTI (<span class='inline-pearl'>★ BP/MAP misses ~30% of PLR responders due to arterial buffering!</span>).",
            "<strong>Interpretation:</strong> <strong>↑ SVI &gt; 10% = Responder</strong> • <strong>↑ &lt; 10% = Non-responder</strong> • <span class='inline-trap'>⚠️ ↓ SVI during PLR = Right-Sided Heart Failure (stop fluids)!</span>",
            "<strong>Limitation:</strong> <strong>5% false-negative rate</strong> (severe IAH compressing IVC, elastic stockings)."
          ]
        },
        {
          "type": "table",
          "headers": ["Ventilation Mode", "Positive PLR / FC Cutoffs"],
          "rows": [
            ["<strong>Spontaneous</strong>", "↑ ≥ 10% SV • ↑ ≥ 13% PP (≥ 15% in Guided-FR slide) • ↓ ≥ 27% CRT"],
            ["<strong>Controlled MV</strong>", "↑ ≥ 10% SVV (or SV) • ↑ ≥ 13% PPV • ↑ ≥ 2 mmHg PetCO₂ (EtCO₂)"]
          ],
          "highlightRows": []
        },
        {
          "type": "image",
          "src": "assets/imgs/lec09_p11_i1.jpg",
          "caption": "Passive Leg Raising (PLR): 45° semi-recumbent → 0° supine with 45° leg elevation shifting ~300 mL from legs and abdominal compartments."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Heart-Lung Interaction",
      "title": "PPV & SVV Physiology and All 7 Mandatory Validity Conditions",
      "pills": [
        {"text": "Cutoff: PPV/SVV > 13%", "color": "teal"},
        {"text": "Vt ≥ 8 mL/kg IBW", "color": "amber"},
        {"text": "HR / RR > 3.6", "color": "red"},
        {"text": "7 Mandatory Rules", "color": "blue"}
      ],
      "anchor": "<strong>Positive-pressure inspiration</strong> immediately boosts LV stroke volume (<strong>PP MAX</strong>) while lowering RV stroke volume — which arrives at the LV <strong>2–3 beats later during expiration (PP MIN)</strong>; <strong>PPV/SVV &gt; 13%</strong> is valid ONLY when all 7 rules hold.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Beat-to-Beat Phase Lag (Cutoff > 13%)",
            "ordered": false,
            "items": [
              "<strong>Inspiration (↑ Ppl &amp; ↑ Ptp):</strong> RV preload drops + afterload rises → ↓ RV SV (min at end-insp). Simultaneously, pulmonary blood is squeezed into LA (↑ LV preload) + ↓ transmural wall stress (↓ LV afterload) → ↑ LV SV → <strong>PP MAX at end-inspiration</strong>.",
              "<strong>Expiration (2–3 Beats Later):</strong> Pulmonary transit delivers reduced RV SV to LV → ↓ LV preload → ↓ LV SV → <strong>PP MIN</strong>."
            ]
          },
          "right": {
            "label": "All 7 Mandatory Conditions",
            "ordered": true,
            "items": [
              "<strong>Sinus rhythm</strong> (no AF or ectopics)",
              "<strong>Volume-cycled MV with Vt ≥ 8 mL/kg IBW</strong>",
              "<strong>No ventilator–patient dyssynchrony</strong> (zero spontaneous effort)",
              "<strong>HR / RR ratio &gt; 3.6</strong> <span class='inline-trap'>⚠️ RR 25 + HR 80 = 3.2 (≤ 3.6) invalidates PPV!</span>",
              "<strong>Normal chest wall &amp; lung compliance</strong> (no open chest / stiff ARDS)",
              "<strong>No cor pulmonale / pulmonary hypertension</strong>",
              "<strong>Normal intra-abdominal pressure (IAP)</strong>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Guided Fluid Challenge",
      "title": "Modern 'TROL' Fluid Challenge & Jean-Louis Vincent (2020) Algorithm",
      "pills": [
        {"text": "Type: Balanced Crystalloid", "color": "blue"},
        {"text": "Rate: 200 mL / 10 min", "color": "teal"},
        {"text": "Obj: ↑ SV ≥ 10%", "color": "amber"},
        {"text": "Limit: ↑ CVP ≥ 3 mmHg → STOP", "color": "red"}
      ],
      "anchor": "<strong>Unlearn the 500 mL / 20 min bolus</strong> (leaks into tissue before completion) and adopt the rapid <strong>200 mL over 10 min 'TROL' challenge</strong> guided by Jean-Louis Vincent's (2020) CO-versus-CVP matrix.",
      "blocks": [
        {
          "type": "card",
          "label": "TROL Mnemonic (Replaces 500 mL / 20–30 min)",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>T — Type:</strong> Balanced crystalloid • <strong>R — Rate:</strong> <strong>200 mL over 10 min</strong> • <strong>O — Objective:</strong> <strong>↑ SV ≥ 10%</strong> (&gt;10% CO) • <strong>L — Limit:</strong> <strong>↑ CVP ≥ 3 mmHg</strong>."
          ]
        },
        {
          "type": "table",
          "headers": ["CO / SV (> 10%)", "Filling Pressure (CVP)", "Interpretation & Action (Vincent 2020)"],
          "rows": [
            ["<strong>CO Increases</strong>", "Increases \"reasonably\" (<strong>&lt; 3 mmHg</strong>)", "<strong>Responsive &amp; Tolerant:</strong> Repeat FC if still hypoperfused."],
            ["<strong>CO Increases</strong>", "Increases excessively (<strong>≥ 3 mmHg</strong>)", "<strong>Approaching Plateau:</strong> <span class='k-warn'>STOP fluids</span> (consider vasopressor / dobutamine)."],
            ["<strong>CO No Increase</strong>", "Increases (<strong>≥ 3 mmHg</strong>)", "<strong>Non-Responder + Limit Hit:</strong> <span class='k-warn'>STOP fluids</span> (vasopressor / dobutamine)."],
            ["<strong>CO No Increase</strong>", "Does NOT increase", "Concurrent losses or insufficient preload → check active bleeding &amp; repeat cautiously."]
          ],
          "highlightRows": [1, 2]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec09_p13_i1.jpg",
          "caption": "Jean-Louis Vincent et al. (Crit Care 2020) 200 mL / 10 min fluid challenge decision algorithm."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Bedside Decision-Making",
      "title": "6 Fluid Myths, Initiation Criteria & Balancing FR vs. Fluid Tolerance",
      "pills": [
        {"text": "MAP ≤ 65 + ≥ 2 Hypoperf", "color": "red"},
        {"text": "P(cv−a)CO₂ > 6 mmHg", "color": "amber"},
        {"text": "RVEDA / LVEDA > 1 = STOP", "color": "red"},
        {"text": "3-Gate Check Before Bolus", "color": "teal"}
      ],
      "anchor": "<strong>Fluid responsiveness alone never mandates fluids</strong> — administer <strong>200 mL</strong> boluses (up to 1 L, then dynamic guidance) ONLY when <strong>all 3 gates are YES</strong>: (1) Hypoperfusion, (2) Fluid-responsive, and (3) Fluid-tolerant.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "6 Fluid Myths Debunked",
            "ordered": false,
            "items": [
              "<strong>Septic ≠ hypovolemic</strong>",
              "<strong>Surgical ≠ hypovolemic</strong>",
              "<strong>Low preload ≠ give fluids</strong>",
              "<strong>Sepsis ≠ insensible loss</strong>",
              "<strong>Oedema ≠ diuretics</strong>",
              "<strong>Fluid responsiveness ≠ fluid loading</strong>"
            ]
          },
          "right": {
            "label": "Initiation Criteria (MAP ≤ 65 AND/OR ≥ 2 Criteria)",
            "ordered": false,
            "items": [
              "<strong>Urine &lt; 0.5 mL/kg/h</strong>",
              "<strong>CRT ≥ 5 sec</strong>",
              "<strong>Lactate ≥ 2 mmol/L</strong>",
              "<strong>ScvO₂ &lt; 70%</strong>",
              "<strong>P(cv−a)CO₂ &gt; 6 mmHg</strong> (stagnant low CO)",
              "<strong>Initial Dose:</strong> 200 mL balanced up to 1 L, then dynamic guidance."
            ]
          }
        },
        {
          "type": "card",
          "label": "Guided Resuscitation = FR + Fluid Tolerance (3-Gate Check)",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>FR Positive (PLR/FC):</strong> ↑ SV ≥ 10%, ↑ PP ≥ 15% (13–15%), ↓ CRT ≥ 27% (slide prints CRT ≤ 27%), ↑ EtCO₂ ≥ 2 mmHg.",
            "<strong>FT Red Flags (STOP Fluids!):</strong> <strong>Hypoxemia, ARDS, Abdominal Compartment Syndrome (ACS), or RVEDA / LVEDA &gt; 1</strong> on apical 4-chamber echo (severe RV dilation → boluses drop CO)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ROSE Trajectory",
      "title": "The Four ROSE Phases of Resuscitation & Timing Surgery Before Exhaustion",
      "pills": [
        {"text": "R: 1–8 h (MAP ≥ 65)", "color": "red"},
        {"text": "O: ≤ 24 h (Surgery Before Exhaustion!)", "color": "amber"},
        {"text": "S: 24–48 h (Wean Pressors)", "color": "blue"},
        {"text": "E: 72 h (+Balance ≥ 5% → Diuretic)", "color": "teal"}
      ],
      "anchor": "<strong>Fluid therapy evolves across four ROSE phases</strong> — Resuscitation, Optimization, Stabilization, and De-escalation — where source-control surgery must occur early (<strong>1–8 h</strong> or Optimization) <strong>before physiological exhaustion</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Phase", "Timeframe", "Exact Targets & Interventions"],
          "rows": [
            ["<strong>1. Resuscitation (R)</strong>", "Early hours<br>(<strong>Surgery: 1–8 h</strong>)", "Target <strong>MAP ≥ 65 mmHg</strong> (early vasopressors if vasoplegia/hypoxemia; 200 mL challenges)."],
            ["<strong>2. Optimization (O)</strong>", "Up to 24 h<br>(<strong>Surgery — before exhaustion!!!</strong>)", "Global perfusion targets: <strong>Urine ≥ 0.5 mL/kg/h</strong> • <strong>CRT &lt; 2 sec</strong> • <strong>Lactate &lt; 2 mmol/L</strong> • <strong>ScvO₂ ≥ 70%</strong>. <span class='inline-trap'>⚠️ Never delay surgical sepsis source control for 24 h of futile fluid loading!</span>"],
            ["<strong>3. Stabilization (S)</strong>", "Next 24–48 h", "Maintain organ perfusion &amp; wean vasopressors (neutral fluid balance)."],
            ["<strong>4. De-escalation (E)</strong>", "At <strong>72 h</strong>", "Reduce fluids, stop vasopressor(s) + add <strong>diuretic if positive balance ≥ 5%</strong>."]
          ],
          "highlightRows": [0, 1]
        }
      ]
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 1",
      "title": "Controlled MV (Vt 8 mL/kg) — Best Fluid Responsiveness Index",
      "pills": [
        {"text": "Correct: B (PPV > 13%)", "color": "teal"},
        {"text": "Vt 8 mL/kg Satisfies Rule", "color": "blue"},
        {"text": "CVP ROC 0.5–0.6", "color": "red"}
      ],
      "vignette": "A <strong>65-year-old male</strong> undergoing major abdominal surgery remains hypotensive despite fluids on <strong>controlled MV with Vt 8 mL/kg</strong>. Which is the best parameter to assess fluid responsiveness?",
      "options": [
        {"text": "A. CVP", "correct": false},
        {"text": "B. Pulse Pressure Variation (PPV) ✓", "correct": true},
        {"text": "C. MAP", "correct": false},
        {"text": "D. Lactate", "correct": false},
        {"text": "E. Heart rate variability", "correct": false}
      ],
      "answerLabel": "✅ Answer: B — Pulse Pressure Variation (PPV > 13%)",
      "answerIntro": "Controlled mechanical ventilation at <strong>Vt 8 mL/kg</strong> satisfies the core tidal-volume requirement for dynamic PPV assessment (positive if <strong>&gt; 13%</strong>) — assuming sinus rhythm, no dyssynchrony, HR/RR &gt; 3.6, normal compliance, no RV failure/PH, and normal IAP.",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Wrong",
      "wrongItems": [
        "<strong>A (CVP):</strong> Static pressure (ROC 0.5–0.6) with zero relationship to fluid responsiveness.",
        "<strong>C (MAP) &amp; D (Lactate):</strong> Markers of perfusion/hypoperfusion, not predictors of whether preload will raise SV.",
        "<strong>E (HR variability):</strong> Reflects autonomic tone, not volume responsiveness."
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 2",
      "title": "Spontaneously Breathing ICU Patient — Most Reliable FR Test",
      "pills": [
        {"text": "Correct: B (PLR)", "color": "teal"},
        {"text": "Spontaneous Breathing", "color": "red"},
        {"text": "↑ SV ≥ 10% (ROC ~0.9)", "color": "blue"}
      ],
      "vignette": "A <strong>72-year-old female</strong> in ICU post-emergency bowel perforation surgery is <strong>spontaneously breathing</strong>. Which is the most reliable test for fluid responsiveness?",
      "options": [
        {"text": "A. PPV", "correct": false},
        {"text": "B. Passive Leg Raising (PLR) ✓", "correct": true},
        {"text": "C. SVV", "correct": false},
        {"text": "D. End-Expiratory Occlusion Test (EEOT)", "correct": false},
        {"text": "E. Tidal volume challenge", "correct": false}
      ],
      "answerLabel": "✅ Answer: B — Passive Leg Raising (PLR)",
      "answerIntro": "PLR is the gold-standard endogenous volume challenge (<strong>ROC ~0.9</strong>) unaffected by spontaneous breathing — positive when <strong>↑ SV ≥ 10%</strong>, <strong>↑ PP ≥ 13–15%</strong>, or <strong>↓ CRT ≥ 27%</strong> within 1 minute.",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Wrong",
      "wrongItems": [
        "<strong>A (PPV), C (SVV), D (EEOT), &amp; E (Vt challenge):</strong> All four require fully controlled mechanical ventilation without spontaneous respiratory triggering (EEOT requires a 15-s end-expiratory hold)."
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 3",
      "title": "Liver Transplant With Low SVI & PLR +15% SV",
      "pills": [
        {"text": "Correct: A (Fluid Responsive → Bolus)", "color": "teal"},
        {"text": "PLR +15% SV (≥ 10%)", "color": "blue"},
        {"text": "Stop if ↑ CVP ≥ 3 (Guard Graft)", "color": "red"}
      ],
      "vignette": "A <strong>48-year-old male</strong> during liver transplantation has a <strong>low SVI</strong>; a PLR maneuver increases <strong>stroke volume by 15%</strong>. What does this indicate?",
      "options": [
        {"text": "A. Fluid responsive → administer a fluid bolus ✓", "correct": true},
        {"text": "B. Not fluid responsive", "correct": false},
        {"text": "C. Needs inotrope immediately", "correct": false},
        {"text": "D. Fluid overload", "correct": false},
        {"text": "E. Immediate surgical re-exploration", "correct": false}
      ],
      "answerLabel": "✅ Answer: A — Fluid Responsive → Give Targeted 200 mL / 10 min Challenge",
      "answerIntro": "A PLR-induced <strong>+15% SV rise</strong> clearly exceeds the ≥ 10% cutoff, proving biventricular steep-limb responsiveness in a low-SVI patient — administer a <strong>200 mL balanced crystalloid bolus over 10 min</strong>.",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Wrong & Transplant Graft Caveat",
      "wrongItems": [
        "<strong>B / D (Not FR / Overload):</strong> Contradicted by +15% SV increase on PLR.",
        "<strong>C / E (Inotrope / Surgery):</strong> Address preload deficit first before starting inotropes.",
        "<strong>Liver Graft Safety Trap:</strong> <span class='inline-trap'>⚠️ Check fluid tolerance via CVP — excessive CVP elevation (≥ 3 mmHg) congests the hepatic graft!</span>"
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 4",
      "title": "Thoracic Surgery at Vt 6 mL/kg With PPV 12% — Next Step",
      "pills": [
        {"text": "Correct: C (Perform PLR Test)", "color": "teal"},
        {"text": "Vt 6 + Thoracic = PPV Invalid", "color": "red"},
        {"text": "Validate Before Pressors", "color": "amber"}
      ],
      "vignette": "A <strong>68-year-old male</strong> undergoing major thoracic surgery is hypotensive with low CO despite fluids, ventilated at <strong>Vt 6 mL/kg</strong> with <strong>PPV 12%</strong>. What is the next best step?",
      "options": [
        {"text": "A. Increase Vt to 8 mL/kg", "correct": false},
        {"text": "B. Start vasopressor", "correct": false},
        {"text": "C. Perform a PLR test ✓", "correct": true},
        {"text": "D. Start inotrope", "correct": false},
        {"text": "E. Administer diuretic", "correct": false}
      ],
      "answerLabel": "✅ Answer: C — Perform a Passive Leg Raising (PLR) Test",
      "answerIntro": "<strong>PPV 12%</strong> is unreliable here because <strong>Vt 6 mL/kg (&lt; 8)</strong> blunts pleural pressure swings (falsely low PPV) AND thoracic surgery alters lung/chest compliance (breaking condition #5). PLR (<strong>ROC ~0.9</strong>) validates true responsiveness independent of Vt and thoracic compliance.",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Wrong",
      "wrongItems": [
        "<strong>A (Vt → 8 mL/kg):</strong> Vt challenge remains unreliable with an open chest / altered thoracic compliance.",
        "<strong>B (Vasopressor) &amp; D (Inotrope):</strong> Test fluid responsiveness via PLR before escalating vasoactive drugs.",
        "<strong>E (Diuretic):</strong> Dangerous in a hypotensive, low-CO surgical patient."
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 5",
      "title": "Perforated Bowel Shock: PPV 11% (Vt 6) vs. PLR +12% SV",
      "pills": [
        {"text": "Correct: A (Fluid Bolus 200 mL)", "color": "teal"},
        {"text": "PPV 11% = False Negative", "color": "red"},
        {"text": "PLR +12% Trumps PPV", "color": "blue"}
      ],
      "vignette": "A <strong>70-year-old male</strong> during emergency laparotomy for perforated bowel is hypotensive despite 2 L crystalloid: <strong>Vt 6 mL/kg, PEEP 10, PPV 11%, CO 3.2 L/min, PLR ↑ 12% SV</strong>. Next step?",
      "options": [
        {"text": "A. Administer a fluid bolus ✓", "correct": true},
        {"text": "B. Increase Vt to 8 mL/kg", "correct": false},
        {"text": "C. Start vasopressor", "correct": false},
        {"text": "D. Perform EEOT", "correct": false},
        {"text": "E. Administer diuretic", "correct": false}
      ],
      "answerLabel": "✅ Answer: A — Administer a 200 mL / 10 min Fluid Bolus",
      "answerIntro": "<strong>PLR +12% SV (≥ 10%)</strong> proves true preload responsiveness in low-CO (<strong>3.2 L/min</strong>) septic shock — administer <strong>200 mL balanced crystalloid over 10 min</strong> and reassess SV &amp; CVP.",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Wrong",
      "wrongItems": [
        "<strong>PPV 11% Distractor:</strong> Falsely low (&lt; 13%) solely because <strong>Vt 6 mL/kg</strong> invalidates PPV.",
        "<strong>B (Vt → 8) &amp; D (EEOT):</strong> Unnecessary when gold-standard PLR has already confirmed +12% SV responsiveness.",
        "<strong>C (Vasopressor) &amp; E (Diuretic):</strong> Correct confirmed preload deficit first; diuretic worsens shock."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Comprehensive Viva Station • POD 2 Septic Shock",
      "title": "Early Norepinephrine Before Fluids (DAP 35, DSI 3.31) & 4-Phase ROSE",
      "pills": [
        {"text": "DAP 35 (< 40 mmHg)", "color": "red"},
        {"text": "DSI = 116/35 = 3.31 (> 3)", "color": "red"},
        {"text": "SpO₂ 75% (Poor Tolerance)", "color": "amber"},
        {"text": "NE FIRST → ROSE 72 h", "color": "teal"}
      ],
      "vignette": "<strong>78M diabetic</strong>, POD 2 colon cancer surgery: <strong>38.5°C, HR 116, BP 85/35 (MAP ~52), RR 28</strong>, cloudy sensorium, chest pain, R CXR consolidation, TLC 16,000, BG 280 (80 U insulin/d), Alb 3.0.<br><strong>ABG:</strong> <strong>pH 7.30</strong>, PaO₂ 70, PaCO₂ 30, HCO₃⁻ 16, BE -6. SpO₂ drops to <strong>75%</strong> → intubated/MV.",
      "answerLabel": "✅ Full Hemodynamic Resuscitation Plan: Early NE + 4-Phase Protocol",
      "answerIntro": "Pneumonia-induced septic shock with severe hypoxemia (<strong>SpO₂ 75%</strong>), <strong>DAP 35 (&lt; 40 mmHg)</strong>, and <strong>Diastolic Shock Index (HR/DAP) = 116/35 = 3.31 (&gt; 3)</strong> mandates <strong>Norepinephrine BEFORE fluids</strong> alongside intubation.",
      "answerItems": [
        "<strong>1. Resuscitation (Up to 6 h):</strong> Start <strong>NE immediately (MAP ≥ 65)</strong> before fluids to restore diastolic LV coronary perfusion. Post-intubation/MV: <strong>200 mL / 10 min up to 1 L</strong> (slide notes 0.9% NaCl; balanced crystalloid preferred to avoid worsening pH 7.30 / BE -6 acidosis), then dynamic FR guidance.",
        "<strong>2. Optimization (Next 18 h):</strong> Echo + CVC (safe NE + CVP for fluid tolerance). Targets: <strong>Urine ≥ 0.5 mL/kg/h</strong>, <strong>CRT &lt; 2 s</strong>, <strong>Lactate &lt; 2 mmol/L</strong>, <strong>ScvO₂ ≥ 70%</strong>.",
        "<strong>3. Stabilization (24–48 h):</strong> Stabilize &amp; gradually wean NE dose; avoid extra fluids.",
        "<strong>4. De-escalation (~72 h):</strong> If positive balance/edema: cut fluids, stop NE + add diuretic (keep <strong>CVP &lt; 4 mmHg off NE</strong>)."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Fluids Alone Before Norepinephrine Fails",
      "wrongItems": [
        "<strong>Blind Fluid Boluses at DAP 35 / DSI 3.31 / SpO₂ 75%:</strong> <span class='inline-trap'>⚠️ Fatal Trap!</span> When DAP &lt; 40 and DSI &gt; 2.5–3.0, vasoplegia plus tachycardia collapses diastolic LV coronary flow while unguided fluids worsen SpO₂ 75% pulmonary edema."
      ],
      "image": null
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Parameter / Rule", "Exact Exam Value / Cutoff", "Clinical Meaning / Action"],
      "rows": [
        ["<strong>IV Retention</strong><br>(Healthy vs Sepsis at 3 h)", "<strong>Healthy:</strong> D5W 10%, Cryst 15–25%, Colloid ~100%?<br><strong>Sepsis/Trauma/Burns:</strong> <span class='k-warn'>0% IV / 100% interstitium</span>", "Capillary leak &amp; glycocalyx shedding (↑ BNP in overload) abolish colloid/crystalloid retention"],
        ["<strong>Daily ICU Intake</strong><br>(114 mL/h Mean)", "Nutrition <strong>33%</strong> + Fluid Creep <strong>33%</strong> + Maint/Repl 25% + Resus <strong>6%</strong>", "Two-thirds of ICU fluid is hidden in nutrition &amp; drug diluents; Calorie/Water = 1:1"],
        ["<strong>Maintenance Needs</strong>", "H₂O <strong>1 mL/kg/h (25 mL/kg/d)</strong> • Gluc 1–1.5 g/kg/d • Na 1–1.5, K 1 mmol/kg/d", "Vomiting → 0.9% NaCl + K⁺; Diarrhea/Pancreatic → RL + K⁺/NaHCO₃; Burns → RL then Albumin"],
        ["<strong>Fluid Responsiveness</strong>", "PLR/FC: <strong>↑ SV ≥ 10% (&gt;10–15%)</strong>, ↑ PP ≥ 13–15%, ↓ CRT ≥ 27%, ↑ EtCO₂ ≥ 2 mmHg", "Only <strong>50%</strong> of unstable ICU pts respond; requires biventricular steep limb; <strong>↓ SVI on PLR = RV failure</strong>"],
        ["<strong>Accuracy (ROC)</strong>", "Static (CVP/PAOP): <strong>0.5–0.6</strong> • Dynamic (PPV/SVV): <strong>0.7–0.8</strong> • PLR/FC: <strong>~0.9</strong>", "CVP has NO relationship with fluid responsiveness — safety ceiling only"],
        ["<strong>PPV / SVV &amp; 7 Rules</strong>", "<strong>&gt; 13%</strong>; Sinus, Vt ≥ 8 mL/kg, no dyssynchrony, <strong>HR/RR &gt; 3.6</strong>, normal compliance, no PH/RVF, normal IAP", "Rarely all met in ICU → use PLR instead (5% false-neg in severe IAH/stockings)"],
        ["<strong>TROL Challenge</strong><br>(Vincent 2020)", "Type: Crystalloid • Rate: <strong>200 mL / 10 min</strong> • Obj: ↑ SV ≥ 10% • Limit: <strong>↑ CVP ≥ 3 mmHg</strong>", "STOP if ↑ CVP ≥ 3 mmHg or excessive filling pressure rise"],
        ["<strong>Initiation &amp; Tolerance</strong>", "MAP ≤ 65 and/or ≥ 2: Urine &lt;0.5, CRT ≥5s, Lactate ≥2, ScvO₂ &lt;70%, P(cv−a)CO₂ &gt;6", "Start 200 mL up to 1 L, then dynamic; STOP if hypoxemia, ARDS, ACS, or <strong>RVEDA/LVEDA &gt; 1</strong>"],
        ["<strong>ROSE Goals &amp; Early NE</strong>", "<strong>Opt (≤24h):</strong> MAP ≥65, Urine ≥0.5, CRT &lt;2s, Lactate &lt;2, ScvO₂ ≥70% • <strong>72h:</strong> diuretic if +5% (CVP &lt;4)<br><strong>Early NE Trigger:</strong> Hypoxemia + <strong>DAP &lt; 40 + DSI &gt; 3</strong>", "Operate 1–8 h / Optimization before exhaustion; restore DBP/MAP ≥65 before fluids if DSI &gt;3"]
      ]
    }
  ]
};
