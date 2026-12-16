window.LEC_DATA = {
  "id": "lec08",
  "num": 8,
  "day": 2,
  "title": "Lecture 08: Critical Care, Neuromuscular & Perioperative",
  "subtitle": "Crisis Stations",
  "pages": [
    {
      "kind": "case",
      "kicker": "Clinical Case • POD 3 Post-Esophagectomy Collapse",
      "title": "Postoperative Septicemia (Anastomotic Leak / Mediastinitis)",
      "pills": [
        {"text": "Temp 39.2°C", "color": "red"},
        {"text": "BP 82/30 (↓ DBP = ↓ SVR)", "color": "red"},
        {"text": "CVP 2 mmHg", "color": "amber"},
        {"text": "HR 114 bpm", "color": "blue"}
      ],
      "vignette": "<strong>62M</strong> (HTN, angina, smoker, T2DM) collapses on <strong>POD 3 after esophagectomy</strong>.<br><strong>Vitals:</strong> <strong>Temp 39.2°C</strong>, <strong>BP 82/30 mmHg</strong>, <strong>HR 114 bpm</strong>, <strong>CVP 2 mmHg</strong>.",
      "answerLabel": "✅ Diagnosis: Postoperative Septicemia (Septic Shock)",
      "answerIntro": "POD 3–7 collapse after esophagectomy with high fever (<strong>39.2°C</strong>), wide pulse pressure/low diastolic BP (<strong>82/30 mmHg</strong>), tachycardia (<strong>114 bpm</strong>), and very low CVP (<strong>2 mmHg</strong>) is classic distributive vasodilatory septic shock from an <strong>intrathoracic anastomotic leak, mediastinitis, or pneumonia</strong>.",
      "answerItems": [
        "<strong>Low DBP (30 mmHg):</strong> Plummeting SVR from inflammatory vasoplegia.",
        "<strong>Low CVP (2 mmHg):</strong> Venodilation plus capillary leak reduces central filling pressure."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Differentials Fail",
      "wrongItems": [
        "<strong>Myocardial Infarction (b):</strong> <span class='inline-trap'>⚠️ Angina history is a distractor!</span> Cardiogenic shock raises CVP and causes pulmonary congestion without a 39.2°C fever spike.",
        "<strong>Severe Dehydration (c) / Hemorrhage (d):</strong> Both lower CVP and BP (typically with narrow pulse pressure), but neither causes a 39.2°C fever on POD 3.",
        "<strong>Cardiac Tamponade (e):</strong> Beck's triad presents with elevated CVP/JVD — never CVP 2 mmHg."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Sepsis Definitions",
      "title": "SIRS, Sepsis, Severe Sepsis, Septic Shock & qSOFA",
      "pills": [
        {"text": "SIRS ≥ 2 of 4 ('2R, TL')", "color": "blue"},
        {"text": "qSOFA ≥ 2 of 3", "color": "teal"},
        {"text": "Shock: MAP > 65 + Lactate > 2", "color": "red"}
      ],
      "anchor": "<strong>SIRS</strong> identifies systemic inflammation via <strong>≥ 2 of 4 \"2R, TL\" criteria</strong>, whereas Sepsis-3 screens for life-threatening organ dysfunction using <strong>qSOFA ≥ 2</strong> and defines septic shock by vasopressor dependence plus hyperlactatemia.",
      "blocks": [
        {
          "type": "card",
          "label": "Core Definitions",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>SIRS:</strong> Nonspecific infectious/noninfectious insult + <strong>≥ 2 of 4 (\"2R, TL\" — Rate, RR, Temp, Leukocytes)</strong>.",
            "<strong>Sepsis:</strong> Infection + SIRS (classic) OR infection + <strong>qSOFA ≥ 2</strong> (Sepsis-3 screening; SOFA ≥ 2 defines sepsis).",
            "<strong>Severe Sepsis:</strong> Sepsis complicated by organ failure (retired by Sepsis-3, still tested on exams).",
            "<strong>Septic Shock:</strong> Sepsis requiring vasopressors for <strong>MAP &gt; 65 mmHg</strong> AND <strong>lactate &gt; 2 mmol/L</strong> despite adequate fluids."
          ]
        },
        {
          "type": "table",
          "headers": ["SIRS Criteria (≥ 2 of 4)", "qSOFA Screening Criteria (≥ 2 of 3)"],
          "rows": [
            ["<strong>Temp</strong> &lt; 36°C or &gt; 38°C", "<strong>Systolic BP</strong> &lt; 100 mmHg (Sepsis-3: ≤ 100 mmHg)"],
            ["<strong>HR</strong> &gt; 90 bpm", "<strong>RR</strong> &gt; 20/min (slide table: &gt; 22; Sepsis-3: ≥ 22/min)"],
            ["<strong>RR</strong> &gt; 20/min (slide table: &gt; 22) or <strong>PaCO₂</strong> &lt; 32 mmHg", "<strong>Altered Mentation</strong> (GCS ≤ 14 / &lt; 15)"],
            ["<strong>WBC</strong> &lt; 4,000, &gt; 12,000/µL, or &gt; 10% immature bands", "—"]
          ],
          "highlightRows": []
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Sepsis Pathophysiology",
      "title": "Microcirculatory Shunting, Cytopathic Hypoxia & DO₂–VO₂ Imbalance",
      "pills": [
        {"text": "5 Interacting Drivers", "color": "blue"},
        {"text": "AV Shunting + Leak", "color": "amber"},
        {"text": "↓ DO₂ vs ↑ VO₂", "color": "red"}
      ],
      "anchor": "<strong>Sepsis</strong> precipitates cellular hypoxia through five interacting pathways — culminating in capillary glycocalyx shedding, arteriovenous shunting, mitochondrial uncoupling, and severe <strong>DO₂–VO₂ mismatch</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "5 Pathophysiological Drivers & Microcirculatory Failure",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>5 Drivers:</strong> (1) Tissue hypoxia, (2) Immunological derangement (cytokine storm vs compensatory anti-inflammatory response), (3) Neuro-endocrine surge (catecholamines, cortisol, ADH, insulin resistance), (4) Hemodynamic disturbance (vasoplegia, capillary leak, myocardial depression), (5) Organ complications (ARDS, AKI, DIC, splanchnic ischemia).",
            "<strong>Microcirculation &amp; Cytopathic Hypoxia:</strong> Loss of capillary reserve → blood maldistribution → <strong>AV shunting</strong> + interstitial edema compressing capillaries. <span class='inline-pearl'>★ Even after MAP/CO normalize, glycocalyx shedding blocks O₂ diffusion while cytokines uncouple mitochondria → high lactate despite normal/high ScvO₂!</span>"
          ]
        },
        {
          "type": "two_col",
          "left": {
            "label": "Decreased O₂ Delivery (↓ DO₂)",
            "ordered": false,
            "items": [
              "<strong>↓ Cardiac Output (Qt):</strong> Septic myocardial depression + ↓ venous return (venodilation + capillary leak).",
              "<strong>Altered O₂ Extraction:</strong> Early AV shunting &amp; cytopathic hypoxia."
            ]
          },
          "right": {
            "label": "Increased O₂ Consumption (↑ VO₂)",
            "ordered": false,
            "items": [
              "<strong>Direct:</strong> Cellular &amp; immune activation.",
              "<strong>Indirect:</strong> Systemic stress (fever, tachycardia, ↑ work of breathing)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Sepsis Complications",
      "title": "Multi-Organ Failure (MOF): 'A-R-D-S' + Septic Cardiomyopathy",
      "pills": [
        {"text": "Acronym: A-R-D-S", "color": "red"},
        {"text": "+ Septic Cardiomyopathy", "color": "amber"},
        {"text": "Silent Gut Amplifier", "color": "blue"}
      ],
      "anchor": "<strong>Multi-Organ Failure (MOF)</strong> in sepsis follows the acronym <strong>\"A-R-D-S\"</strong> plus septic cardiac dysfunction, locking CNS, cardiac, endocrine, renal, pulmonary, endothelial, and gut systems into a self-amplifying shock cycle.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Letter", "Organ Failure", "Pathophysiology & Clinical Sequelae"],
          "rows": [
            ["<strong>A</strong>", "<strong>ARDS</strong>", "Non-cardiogenic pulmonary edema &amp; refractory hypoxemia."],
            ["<strong>R</strong>", "<strong>Renal Failure (AKI / ATN)</strong>", "Hypoperfusion, inflammation &amp; microvascular thrombi."],
            ["<strong>D</strong>", "<strong>DIC</strong>", "Consumptive coagulopathy + microvascular thrombosis."],
            ["<strong>S</strong>", "<strong>Splanchnic Ischemia</strong>", "GI bleeding &amp; stress gastritis, acute pancreatitis, ischemic/septic hepatitis (↑ LFTs). <span class='inline-trap'>⚠️ Silent early — mucosal barrier breakdown drives bacterial translocation and refractory shock!</span>"],
            ["<strong>NB</strong>", "<strong>Cardiac Dysfunction</strong>", "Heart failure, septic cardiomyopathy, arrhythmias — fueling the multi-organ vicious cycle."]
          ],
          "highlightRows": [3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Sepsis Resuscitation",
      "title": "Source Control, Antimicrobials, Balanced Fluids & Vasopressors",
      "pills": [
        {"text": "Cultures Before Abx", "color": "teal"},
        {"text": "250–500 mL Balanced Bolus", "color": "blue"},
        {"text": "MAP 70–80 (Pressor < 65)", "color": "amber"},
        {"text": "NE 0.1–1.2 µg/kg/min", "color": "red"}
      ],
      "anchor": "<strong>Acute sepsis stabilization</strong> prioritizes rapid source control with cultures prior to empirical antibiotics, small <strong>250–500 mL</strong> balanced crystalloid boluses guided by dynamic indices, and early <strong>norepinephrine</strong> if MAP stays <strong>&lt; 65 mmHg</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "1. Source Control & Antimicrobial Stewardship",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Cause Control:</strong> Rapid infection control via antibiotics or urgent surgical drainage/debridement.",
            "<strong>Cultures &amp; De-Escalation:</strong> Draw cultures <strong>BEFORE</strong> starting empirical antimicrobials (without delaying treatment); re-assess clinically + use <strong>procalcitonin (PCT)</strong> for de-escalation and short courses when indicated."
          ]
        },
        {
          "type": "card",
          "label": "2. Hemodynamic Stabilization (Fluids & Vasopressors)",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Volume Boluses:</strong> Give <strong>balanced crystalloids</strong> (Ringer's lactate/Plasma-Lyte beat 0.9% NaCl) in small repeated boluses (<strong>250–500 mL</strong>) guided by <strong>dynamic fluid responsiveness</strong> (PPV, SVV, PLR, echo IVC/LVOT VTI outperform static CVP).",
            "<strong>Perfusion Target:</strong> Optimize preload first → target <strong>MAP 70–80 mmHg</strong> (SSC initial ≥ 65 mmHg; 70–80 in chronic HTN); start vasopressors if <strong>MAP &lt; 65 mmHg</strong> despite fluids.",
            "<strong>Norepinephrine (1st-line):</strong> <strong>0.1–1.2 µg/kg/min</strong> (early NE avoids fluid overload &amp; cuts mortality).",
            "<strong>Vasopressin (2nd-line):</strong> Add to NE if target MAP unmet — <span class='inline-trap'>⚠️ Slide prints 0.25–0.5 µg/kg/min (typo); standard fixed-dose vasopressin is <strong>0.01–0.03 units/min</strong> (max 0.03–0.04 U/min).</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Sepsis ICU Care",
      "title": "Restoring O₂ Delivery, Organ Prophylaxis & Adjunctive Therapies",
      "pills": [
        {"text": "15 L/min NRB → SpO₂ 94–98%", "color": "teal"},
        {"text": "Lung-Prot TV 6 mL/kg PBW", "color": "blue"},
        {"text": "Glucose 144–180 mg/dL", "color": "amber"},
        {"text": "NaHCO₃: pH < 7.1 / AKI 2–3", "color": "red"}
      ],
      "anchor": "<strong>Comprehensive ICU sepsis support</strong> restores DO₂ with high-flow O₂ and <strong>6 mL/kg PBW</strong> ventilation, prevents VTE and stress ulcers, targets glucose <strong>144–180 mg/dL</strong>, and reserves hydrocortisone and NaHCO₃ for refractory shock or severe acidosis.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Restore DO₂ & Prevent Complications",
            "ordered": false,
            "items": [
              "<strong>Oxygenation (PAO₂–Qt–Hb–P50):</strong> Start <strong>15 L/min O₂</strong> via non-rebreather mask; target <strong>SpO₂ 94–98%</strong> (<strong>88–92%</strong> if hypercapnic).",
              "<strong>Ventilation:</strong> NIV or invasive MV with low tidal volume <strong>6 mL/kg PBW</strong>.",
              "<strong>VTE &amp; GI Prophylaxis:</strong> <strong>LMWH preferred over UFH</strong> (IPC if heparin contraindicated); PPIs when indicated.",
              "<strong>Renal Replacement (RRT):</strong> For AKI with refractory ↑ K⁺, acidosis, overload, or uremia."
            ]
          },
          "right": {
            "label": "Adjunctive Therapies ('Others')",
            "ordered": false,
            "items": [
              "<strong>Insulin:</strong> Avoid tight 80–110 control (NICE-SUGAR hypoglycemia mortality) → target <strong>144–180 mg/dL</strong>.",
              "<strong>Steroids:</strong> <strong>Hydrocortisone</strong> (200 mg/day, i.e., 50 mg IV q6h) for vasopressor-resistant shock.",
              "<strong>NaHCO₃:</strong> Severe metabolic acidosis with <strong>HCO₃⁻ &lt; 5 mEq/L and/or pH &lt; 7.1</strong>, or <strong>AKI stage 2–3</strong> (BICAR-ICU pH ≤ 7.20).",
              "<strong>Historical Slide Notes:</strong> TNF/IL-1ra antagonists &amp; Activated Protein C (drotrecogin alfa withdrawn 2011 for bleeding; no survival benefit)."
            ]
          }
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Clinical Case & Pre-op MCQs • Myotonic Dystrophy (DM1)",
      "title": "Myotonic Dystrophy: Mandatory Pre-op Test & Safe Muscle Relaxant",
      "pills": [
        {"text": "1st Test: 12-Lead ECG", "color": "red"},
        {"text": "Safe NMB: Rocuronium", "color": "teal"},
        {"text": "Triggers: Sux / Neo / K⁺ / Cold", "color": "amber"}
      ],
      "vignette": "<strong>35M</strong> scheduled for laparoscopic cholecystectomy has progressive respiratory weakness, <strong>OSA, frontal baldness, ptosis, and grip myotonia worsened by cold</strong> (classic Steinert DM1 with warm-up phenomenon).<br><strong>Questions:</strong> (1) Single MOST important pre-op test? (2) Which agent does NOT trigger myotonia?",
      "answerLabel": "✅ Answers: (1) 12-Lead ECG (e) & (2) Rocuronium (B)",
      "answerIntro": "",
      "answerItems": [
        "<strong>1. Most Important Pre-op Test — 12-Lead ECG (e):</strong> Progressive fibrosis of the SA node, AV node, and His-Purkinje system causes <strong>1st/2nd/3rd° heart blocks, BBB, atrial arrhythmias, and VT/sudden death</strong> — making ECG mandatory prior to any anesthesia.",
        "<strong>2. Safe NMB — Rocuronium (B):</strong> Non-depolarizing NMB that does <strong>NOT</strong> trigger myotonia (reverse safely with <strong>sugammadex</strong>, avoiding neostigmine)."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Other Answers Fail or Trigger Myotonia",
      "wrongItems": [
        "<strong>CXR / PFTs / ABGs:</strong> Assess restrictive lung disease, but never replace a mandatory baseline 12-lead ECG for lethal conduction fibrosis.",
        "<strong>Myotonia Triggers:</strong> <strong>Succinylcholine (A)</strong>, <strong>Potassium (C)</strong>, <strong>Neostigmine / anticholinesterases (D)</strong>, hypothermia/shivering, and electrical/mechanical stimulation all precipitate generalized myotonia."
      ],
      "image": {
        "src": "assets/imgs/lec08_p08_i1.jpg",
        "caption": "Cardiac conduction system fibrosis (SA node, AV node, His bundle) and resultant ECG blocks/arrhythmias & VT in myotonic dystrophy."
      }
    },
    {
      "kind": "topic",
      "kicker": "Neuromuscular Pathophysiology",
      "title": "Myotonic Dystrophy (DM1): Inheritance, Channelopathy & Multisystem Triad",
      "pills": [
        {"text": "Autosomal Dominant", "color": "blue"},
        {"text": "Na⁺ / Cl⁻ Channel Defect", "color": "red"},
        {"text": "Distal > Proximal Weakness", "color": "amber"},
        {"text": "Cataracts + Baldness + OSA", "color": "teal"}
      ],
      "anchor": "<strong>Myotonic Dystrophy (DM1)</strong> is an <strong>autosomal dominant</strong> intrinsic sarcolemmal disorder caused by abnormal <strong>Na⁺/Cl⁻ channel</strong> closure (CTG repeat in DMPK chr 19q13.3 reducing ClC-1 conductance), producing sustained contraction and delayed relaxation.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Genetics, Myotonia & Unique Muscle Pattern",
            "ordered": false,
            "items": [
              "<strong>Genetics &amp; Defect:</strong> Autosomal dominant (genetic anticipation); abnormal sarcolemmal Na⁺/Cl⁻ channel closure causes repetitive action potentials.",
              "<strong>Myotonia (2nd–3rd Decade):</strong> Early stiffness easing with repeated contraction (<strong>\"warm-up\" phenomenon</strong>), worsened by cold.",
              "<strong>Weakness &amp; Atrophy:</strong> Facial/neck (<strong>\"hatchet face\"</strong>: temporal/masseter wasting, ptosis, drooping mouth); <span class='inline-pearl'>★ Distal &gt; proximal muscle weakness (unlike Duchenne/other dystrophies!).</span>"
            ]
          },
          "right": {
            "label": "Multisystem Triad & Cardiopulmonary Risks",
            "ordered": false,
            "items": [
              "<strong>Multisystem Triad:</strong> (1) <strong>Presenile cataracts</strong> (\"Christmas tree\"), (2) <strong>Premature frontal baldness</strong>, (3) <strong>Hypersomnolence + OSA / central apnea</strong>.",
              "<strong>Cardiopulmonary:</strong> Restrictive lung disease, weak cough, aspiration, blunted hypoxic/hypercapnic drive; conduction blocks, arrhythmias, cardiomyopathy."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Clinical Scenario • OR Plan",
      "title": "Myotonic Dystrophy Anesthetic Plan (35M Wisdom Teeth Extraction)",
      "pills": [
        {"text": "NO Sux / NO Neostigmine", "color": "red"},
        {"text": "Core Temp 36–37°C", "color": "amber"},
        {"text": "Propofol + Roc/Sugammadex", "color": "teal"},
        {"text": "Post-op HDU / ICU", "color": "blue"}
      ],
      "anchor": "<strong>In a 35M with myotonic dystrophy</strong> undergoing wisdom teeth extraction, perioperative safety requires strict normothermia, banning succinylcholine and neostigmine, cautiously titrating propofol for ETT protection, and post-op HDU/ICU apnea monitoring.",
      "blocks": [
        {
          "type": "card",
          "label": "4 Core Perioperative Hazards",
          "tone": "red",
          "ordered": true,
          "items": [
            "<strong>Cardiopulmonary Risk:</strong> Baseline ECG, CXR, PFTs, and ABGs mandatory.",
            "<strong>Myotonia Precipitants:</strong> Succinylcholine (severe trismus + impossible ventilation), neostigmine, hypothermia/shivering, diathermy/PNS &amp; surgical stimulation. <span class='inline-pearl'>★ Non-depolarizing NMBs &amp; regional blocks do NOT prevent surgical myotonia (intrinsic sarcolemmal defect — treat intra-op spasm by deepening anesthesia, warming, direct muscle LA infiltration, or membrane stabilizers: procainamide, phenytoin, quinine — NOT dantrolene).</span>",
            "<strong>Extreme Drug Sensitivity:</strong> Opioids, BZDs &amp; induction agents cause sudden prolonged apnea.",
            "<strong>Suggested MH Association:</strong> Caution with volatiles &amp; succinylcholine (true MH risk is low, though sux remains strictly banned)."
          ]
        },
        {
          "type": "card",
          "label": "Stepwise OR & Post-op Plan",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Premed:</strong> Avoid sedatives/opioids; give antacid aspiration prophylaxis.",
            "<strong>Monitoring &amp; Warming:</strong> Standard + A-line/CVP/PAFC if cardiomyopathy/arrhythmias; core temp + warming mattresses &amp; warmed IV fluids (36–37°C).",
            "<strong>Induction &amp; Maintenance:</strong> Carefully titrated propofol + ETT (aspiration risk); avoid high volatile % (shivering/myocardial depression); use TIVA/remifentanil or low-dose volatile.",
            "<strong>NMBs &amp; Disposition:</strong> Avoid NMB if feasible, else short-acting NDMR (mivacurium/atracurium/cisatracurium) or <strong>rocuronium + sugammadex</strong> <span class='inline-trap'>⚠️ Never reverse with neostigmine — excess end-plate ACh triggers generalized myotonia!</span> Admit to <strong>HDU/ICU</strong> post-op."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Postoperative Pulmonary Complications",
      "title": "PPC Epidemiology, Highest-Risk Surgeries & Perioperative Predictors",
      "pills": [
        {"text": "Highest: Abd Aortic Surgery", "color": "red"},
        {"text": "Upper Abd 19.7% / Esoph 18.9%", "color": "amber"},
        {"text": "FRC Drops 30–50% Post-op", "color": "blue"}
      ],
      "anchor": "<strong>Abdominal aortic surgery</strong> carries the highest PPC incidence, followed by <strong>upper abdominal (19.7%)</strong>, <strong>esophagectomy (18.9%)</strong>, and <strong>lower abdominal (7.7%)</strong> — driven by a 30–50% drop in FRC below closing capacity.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Preoperative Factors", "Intraoperative Factors", "Postoperative Factors"],
          "rows": [
            ["Advanced age • Smoking &amp; Obesity<br>ASA ≥ 2, URTIs, chronic lung disease, HF, PH, OSA", "Thoracic / upper abd site • Vertical incision<br><strong>Duration &gt; 3 h</strong> / Emergency<br>GA &amp; long-acting NMBs • Unhumidified gases (↓ cilia)", "Immobilization • Poor pain control (↓ cough)<br>Sedation &amp; residual weakness → retained secretions → infection"]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "★ Mechanism of Postoperative Hypoxemia",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "Upper abdominal and thoracic surgery cut <strong>FRC by 30–50% for 1–2 weeks</strong> (reflex phrenic inhibition + pain). When <strong>FRC falls below Closing Capacity</strong>, dependent airways collapse → atelectasis &amp; V/Q mismatch."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec08_p12_i1.jpg",
          "caption": "PPC complication rates by surgical site: Upper abdominal surgery 19.7%, Esophagectomy 18.9%, Lower abdominal surgery 7.7% (Abdominal aortic surgery highest overall)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "PPC Diagnosis",
      "title": "Postoperative Lung Collapse (Atelectasis) vs. Pneumonia",
      "pills": [
        {"text": "Atelectasis < 24 h", "color": "amber"},
        {"text": "Triad: Fever + HR↑ + RR↑", "color": "blue"},
        {"text": "Pneumonia > 48–72 h", "color": "red"}
      ],
      "anchor": "<strong>Postoperative atelectasis</strong> strikes rapidly within <strong>24 hours</strong> with fever, tachycardia, tachypnea, hypoxia, and patchy collapse on CXR, whereas <strong>pneumonia</strong> emerges later with purulent sputum and lobar consolidation.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Feature", "Lung Collapse (Atelectasis)", "Postoperative Pneumonia"],
          "rows": [
            ["<strong>Timing</strong>", "<span class='k-warn'>Within 24 hours</span> of surgery", "Slower onset (<strong>&gt; 48–72 h</strong>)"],
            ["<strong>Population</strong>", "Major thoracic / abdominal surgery", "Especially elderly patients"],
            ["<strong>Clinical Triad</strong>", "<strong>Pyrexia, tachycardia, tachypnea</strong> + hypoxemia (↓ FRC, V/Q mismatch)", "Fever, tachycardia, tachypnea + purulent sputum"],
            ["<strong>CXR Finding</strong>", "Patchy atelectasis (<strong>RLZ collapse + elevated hemidiaphragm</strong>)", "Areas of lobar/patchy <strong>consolidation</strong>"],
            ["<strong>Course &amp; Other PPCs</strong>", "Massive collapse → ↓ compliance, ↑ PVR, secondary infection", "Respiratory failure, sepsis, ARDS (other PPCs: hypoventilation, PE, ARDS). <span class='inline-pearl'>★ 5 Ws of post-op fever: Wind (atelectasis) before Water (UTI), Walking (DVT/PE), Wound (SSI), Wonder drugs.</span>"]
          ],
          "highlightRows": [0, 3]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec08_p13_i1.jpg",
          "caption": "CXR showing right lower zone lung collapse (atelectasis) with elevated right hemidiaphragm."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "PPC Prevention",
      "title": "Perioperative PPC Prevention, Smoking Timelines & I-COUGH Bundle",
      "pills": [
        {"text": "Stop Smoking: 12–24 h vs 4–6 wk", "color": "amber"},
        {"text": "SAFE + Humidify + Full Reversal", "color": "blue"},
        {"text": "NGT Out < 24 h", "color": "red"},
        {"text": "I-COUGH 6 Elements", "color": "teal"}
      ],
      "anchor": "<strong>Attenuating PPCs</strong> integrates pre-op chest optimization and smoking cessation (<strong>12–24 h</strong> for COHb, <strong>4–6 weeks</strong> for cilia), humidified <strong>SAFE</strong> anesthesia with full NMB reversal, early NGT removal, and the <strong>I-COUGH</strong> bundle.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Pre-op Optimization & Smoking Cessation",
            "ordered": false,
            "items": [
              "<strong>4 Pre-op Actions:</strong> Treat obstruction/infections; (a) reassure/explain course, (b) DVT prophylaxis, (c) pre-op digitalization (historical if AF/HF), (d) avoid heavy sedatives.",
              "<strong>Stop ≥ 12–24 Hours:</strong> ↓ Carboxyhemoglobin (CO-Hb t₁/₂ 4–6 h) &amp; acute nicotine CVS stimulation.",
              "<strong>Stop 4–6 Weeks (4–8 wk):</strong> Ciliary regeneration, ↓ mucus hypertrophy/secretions, ↓ airway reactivity (quitting &lt;2 wks may briefly ↑ sputum — still encourage!)."
            ]
          },
          "right": {
            "label": "Intra-op & Post-op Conduct (I-COUGH)",
            "ordered": false,
            "items": [
              "<strong>Intra-op:</strong> Strict asepsis, humidify gases (long cases), full NMB reversal, <strong>SAFE (Short-Acting Fast Emergence)</strong> agents, ventilator graphics to prevent dynamic hyperinflation.",
              "<strong>Post-op:</strong> Optimal analgesia (epidural opioids/LA), physiotherapy (IS, CPAP/PEP/IPPB), early ambulation, <strong>selective NGT (none or remove &lt; 24 h</strong> — preserves LES tone/cough), early weaning &amp; PS mode.",
              "<strong>I-COUGH:</strong> <strong>I</strong>ncentive spirometry • <strong>C</strong>ough/deep breathing • <strong>O</strong>ral care • <strong>U</strong>nderstanding/education • <strong>G</strong>etting out of bed • <strong>H</strong>ead of bed elevation."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec08_p14_i1.jpg",
          "caption": "Six elements of the I-COUGH postoperative pulmonary care bundle."
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Clinical Case • Endocrine Screening",
      "title": "Insulinoma: Whipple's Triad, Rule of 10s & First Diagnostic Test",
      "pills": [
        {"text": "BG 45 mg/dL (< 50)", "color": "red"},
        {"text": "Next Test: Plasma Insulin", "color": "teal"},
        {"text": "Insulin > 10 µU/mL", "color": "blue"},
        {"text": "Rule of 10s (90% Benign)", "color": "amber"}
      ],
      "vignette": "<strong>45F</strong> scheduled for knee arthroscopy reports 2 months of <strong>sweating, dizziness, and visual disturbance</strong> (no diabetes, no medications). Random blood glucose is <strong>2.5 mmol/L (45 mg/dL)</strong>.<br><strong>Question:</strong> Next best diagnostic test &amp; underlying triad?",
      "answerLabel": "✅ Answer: Simultaneous Plasma Insulin Level (c) — Whipple's Triad",
      "answerIntro": "She meets <strong>Whipple's triad</strong> (hypoglycemic symptoms + BG &lt; 50 mg/dL [2.8 mmol/L] + relief with glucose) and requires biochemical confirmation of endogenous hyperinsulinism (<strong>insulin &gt; 10 µU/mL</strong>) before localizing imaging.",
      "answerItems": [
        "<strong>Insulinoma 'Rule of 10s':</strong> Pancreatic β-cell tumor — <strong>90% benign</strong>, <strong>10% malignant</strong>, <strong>10% multiple</strong>, <strong>10% associated with MEN 1</strong>.",
        "<strong>Symptom Frequency:</strong> <strong>Neuroglycopenic:</strong> Confusion (80%), visual (59%), amnesia/coma (47%), behavior (36%), seizures (17%). <strong>Adrenergic:</strong> Sweating (69%), hyperphagia/weight gain (50%), tremors (24%), palpitations (12%).",
        "<strong>Differentiating Exogenous Abuse:</strong> Check simultaneous <strong>C-peptide &amp; proinsulin</strong> (high insulin + high C-peptide = endogenous insulinoma; high insulin + suppressed C-peptide = exogenous insulin) plus sulfonylurea screen."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Imaging First Fails",
      "wrongItems": [
        "<strong>Immediate CT / MRI Before Biochemistry:</strong> Most insulinomas are <strong>&lt; 2 cm</strong> and easily missed on routine scans without prior biochemical proof of endogenous hyperinsulinism."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Endocrine Perioperative Care",
      "title": "Insulinoma: 72-Hour Fast, Diazoxide/Octreotide & Intra-op Glycemic Swings",
      "pills": [
        {"text": "Gold Std: 72-h Fast", "color": "blue"},
        {"text": "Tumor Usually < 2 cm", "color": "amber"},
        {"text": "Keep Diazoxide / Octreotide", "color": "teal"},
        {"text": "Insulin Normalizes < 20 min", "color": "red"}
      ],
      "anchor": "<strong>Insulinoma</strong> is confirmed definitively by a supervised <strong>72-hour fast</strong> before localization, suppressed medically with <strong>diazoxide and octreotide</strong> continued until surgery, and managed under GA with q15–30 min glucose checks.",
      "blocks": [
        {
          "type": "card",
          "label": "Diagnosis, Medical Stabilization & Intraoperative Conduct",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Definitive Dx &amp; Treatment:</strong> <strong>72-hour fasting test</strong> (biochemical gold standard) → then US/CT/MRI (tumors typically <strong>&lt; 2 cm</strong>). Rx: Surgical resection/enucleation (medical + surgical if malignant); medical suppression via <strong>diazoxide</strong> (opens β-cell KATP channels → fluid retention/hypotension) and somatostatin (<strong>octreotide</strong>).",
            "<strong>Anesthetic Plan:</strong> Continue diazoxide/octreotide up to morning of surgery; run maintenance D5%/D10% during pre-op fast.",
            "<strong>GA Masks Hypoglycemia:</strong> Check serial BG <strong>q15–30 min</strong> (+ dextrose as needed) — watch for <strong>severe hypoglycemia during tumor manipulation</strong> followed by <strong>rebound hyperglycemia</strong> once resected (avoid excess dextrose post-clamp so rebound confirms cure!).",
            "<strong>Intra-op Cure Confirmation:</strong> Rapid intra-op insulin assay normalizes in <strong>&lt; 20 minutes</strong> + intraoperative ultrasound (IOUS)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Endocrine Syndromes",
      "title": "Multiple Endocrine Neoplasia: MEN 1 vs. MEN 2A vs. MEN 2B",
      "pills": [
        {"text": "MEN 1: 3 Ps (Wermer)", "color": "blue"},
        {"text": "MEN 2A/2B: MTC + Pheo", "color": "red"},
        {"text": "MEN 2B: Mucosal Neuromas", "color": "amber"}
      ],
      "anchor": "<strong>MEN syndromes</strong> partition into <strong>MEN 1 (3 Ps: Pituitary, Parathyroid, Pancreas)</strong> versus <strong>MEN 2A and 2B</strong>, both carrying medullary thyroid carcinoma and <strong>pheochromocytoma</strong> — demanding pre-op metanephrine exclusion before any surgery.",
      "blocks": [
        {
          "type": "table",
          "headers": ["MEN 1 (Wermer, chr 11q13)", "MEN 2A (Sipple, RET chr 10)", "MEN 2B (RET chr 10)"],
          "rows": [
            ["<strong>Pituitary adenoma</strong> (check acromegaly airway)<br><strong>Parathyroid hyperplasia</strong> (check Ca²⁺/PTH)<br><strong>Pancreatic tumors</strong> (insulinoma, gastrinoma)", "<strong>Parathyroid hyperplasia</strong><br><strong>Medullary thyroid carcinoma (MTC)</strong><br><strong>Pheochromocytoma</strong>", "<strong>Mucosal neuromas</strong> (lips, tongue, GI — difficult intubation!)<br><strong>Medullary thyroid carcinoma (MTC)</strong><br><strong>Pheochromocytoma</strong>"]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "Mandatory Preoperative Pheochromocytoma Rule",
          "tone": "red",
          "ordered": false,
          "items": [
            "<span class='inline-trap'>⚠️ Lethal Hypertensive Crisis Trap:</span> In MTC, MEN 2A, or MEN 2B, <strong>NEVER go to theatre without ruling out pheochromocytoma first</strong> (plasma/urine metanephrines)!"
          ]
        }
      ]
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • High-Risk Massive PE",
      "title": "Post-TKR Refractory Shock (BP 86/45) — Best Diagnostic Test",
      "pills": [
        {"text": "Correct: B (Echocardiography)", "color": "teal"},
        {"text": "BP 86/45 After 1 L Fluid", "color": "red"},
        {"text": "Too Unstable for CTPA", "color": "amber"}
      ],
      "vignette": "A <strong>52-year-old female</strong> presents 5 days post-TKR with sudden dyspnea, chest pain, hypoxia, tachycardia, and <strong>BP 86/45 mmHg despite 1 L Hartmann's solution</strong>. Which is the most suitable diagnostic test?",
      "options": [
        {"text": "a. Troponin", "correct": false},
        {"text": "b. Echocardiography ✓", "correct": true},
        {"text": "c. D-dimers", "correct": false},
        {"text": "d. CTPA", "correct": false},
        {"text": "e. V/Q scan", "correct": false}
      ],
      "answerLabel": "✅ Answer: B — Immediate Bedside Echocardiography",
      "answerIntro": "Refractory shock (<strong>BP 86/45 mmHg</strong> despite 1 L fluid) defines <strong>unstable / high-risk massive PE</strong>, making transport to radiology unsafe.",
      "answerItems": [
        "<strong>Algorithm:</strong> When CTPA is unavailable or the patient is too unstable to transfer, perform immediate <strong>bedside echo for RV overload</strong>.",
        "<strong>RV Overload Present:</strong> Proceed to immediate PE-specific primary reperfusion (<strong>thrombolysis or embolectomy</strong>).",
        "<strong>RV Overload Absent:</strong> Search for alternative causes of shock."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Wrong",
      "wrongItems": [
        "<strong>a (Troponin):</strong> Prognostic marker only (rises with RV microinfarction); does not confirm PE or guide emergency reperfusion.",
        "<strong>c (D-dimers):</strong> Universally elevated and non-specific 5 days post-TKR.",
        "<strong>d (CTPA) &amp; e (V/Q scan):</strong> Require transporting an unstable, hypotensive patient out of resuscitation."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Clinical Case • Intermediate-High Risk (Submassive) PE",
      "title": "Post-ORIF Submassive PE (Normotensive + RV Strain)",
      "pills": [
        {"text": "BP 110/46 (Stable)", "color": "teal"},
        {"text": "RV Strain = Submassive", "color": "amber"},
        {"text": "Rx: Enoxaparin 1.5 mg/kg SC", "color": "blue"},
        {"text": "NO Thrombolysis", "color": "red"}
      ],
      "vignette": "<strong>55F</strong> 1 week post-ankle ORIF develops chest pain and SOB: <strong>RR 30, SpO₂ 93% (15 L O₂), HR 117, BP 110/46 mmHg</strong>. ECG shows <strong>T-inversion in lead III</strong>; TTE shows <strong>↑ PA pressure &amp; RV strain</strong>.<br><strong>Question:</strong> Most appropriate immediate management?",
      "answerLabel": "✅ Answer: Immediate Therapeutic Enoxaparin 1.5 mg/kg SC (a)",
      "answerIntro": "Despite RV strain on ECG and TTE (<strong>submassive / intermediate-high risk PE</strong>), her <strong>BP is 110/46 mmHg (hemodynamically stable)</strong> — so systemic thrombolysis is NOT indicated.",
      "answerItems": [
        "<strong>Immediate Anticoagulation:</strong> Start therapeutic LMWH (<strong>enoxaparin 1.5 mg/kg SC OD</strong> or 1 mg/kg BD; or UFH if renal failure/imminent rescue lysis) with close ICU monitoring."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Interventions Are Wrong",
      "wrongItems": [
        "<strong>Alteplase 50 mg IV (c):</strong> <span class='inline-trap'>⚠️ Major Bleeding Trap!</span> Systemic thrombolysis bleeding risk (GI bleed, hemorrhagic stroke — especially 1 week post-op) outweighs benefit unless shock or cardiac arrest occurs.",
        "<strong>Warfarin (d):</strong> Far too slow to therapeutic anticoagulation and causes transient hypercoagulability initially.",
        "<strong>Aspirin + Clopidogrel (e):</strong> Antiplatelet therapy for ACS, ineffective for venous pulmonary thromboembolism."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "PE Diagnosis & Labs",
      "title": "Acute Pulmonary Embolism: Clinical Features, ECG, ABG & Biomarkers",
      "pills": [
        {"text": "ECG: S1Q3T3 + V1–V4 T-Inv", "color": "red"},
        {"text": "ABG: ↓ PaO₂ + ↓ PaCO₂", "color": "blue"},
        {"text": "D-Dimer 90% / Trop I 45%", "color": "amber"}
      ],
      "anchor": "<strong>Acute Pulmonary Embolism</strong> presents with sudden dyspnea, chest pain, and collapse when &gt; 50% of the pulmonary bed occludes, showing <strong>S1Q3T3 and V1–V4 T-inversion</strong> on ECG plus <strong>hypoxemia with hypocapnia</strong> on ABG.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Modality", "Key Acute PE Findings"],
          "rows": [
            ["<strong>Clinical</strong>", "Sudden dyspnea, circulatory collapse, pleuritic chest pain, tachypnea, central cyanosis; large embolus → obstructive shock &amp; sudden death (>50% pulmonary bed occlusion → ↑ RV afterload → septal bowing → ↓ LV preload)."],
            ["<strong>ECG</strong>", "<strong>S1Q3T3</strong> (deep S in I, Q in III, inverted T in III — ~15–25% sensitive) • <strong>RAD &amp; RBBB (V1)</strong> • <strong>RV strain &amp; T-wave inversion V1–V4</strong> (more sensitive than S1Q3T3; sinus tachycardia is commonest overall)."],
            ["<strong>ABG</strong>", "<strong>Hypoxemia</strong> (V/Q mismatch) + <strong>hypocapnia</strong> (hyperventilation → respiratory alkalosis)."],
            ["<strong>Biomarkers</strong>", "<strong>D-dimer</strong> (↑ in ~90%; low-probability rule-out) • <strong>BNP</strong> • <strong>Troponin I</strong> (↑ in ~45% → RV microinfarction, worse prognosis)."]
          ],
          "highlightRows": [1]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec08_p21_i1.jpg",
          "caption": "Classic acute PE 12-lead ECG: S1Q3T3, Right Axis Deviation (RAD), RBBB (V1), and RV strain with V1–V4 T-wave inversion."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "PE Imaging",
      "title": "Acute Pulmonary Embolism Imaging: CTPA, V/Q Scan, Echo & Angiography",
      "pills": [
        {"text": "Stable 1st Line: CTPA", "color": "teal"},
        {"text": "V/Q = Perfusion Defects", "color": "blue"},
        {"text": "Unstable: Bedside Echo", "color": "red"}
      ],
      "anchor": "<strong>CTPA</strong> directly visualizes pulmonary artery filling defects in stable patients, <strong>V/Q scanning</strong> reveals normal ventilation with wedge-shaped perfusion defects, and <strong>echocardiography</strong> detects bedside RV strain in unstable shock.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Imaging Test", "Characteristic Findings & Clinical Role"],
          "rows": [
            ["<strong>Chest X-Ray</strong>", "Often normal/unremarkable, or focal oligemia (<strong>Westermark sign</strong>)."],
            ["<strong>CT Pulmonary Angiography (CTPA)</strong>", "<strong>First-line in stable PE:</strong> Axial scan directly shows intraluminal contrast <strong>filling defects</strong> in main/lobar pulmonary arteries."],
            ["<strong>V/Q Lung Scan</strong>", "Normal uniform ventilation + <strong>wedge-shaped peripheral perfusion defects</strong> (V/Q mismatch). Preferred in contrast allergy, severe renal failure, or pregnancy (if CXR normal)."],
            ["<strong>Pulmonary Angiography</strong>", "Historical gold standard; essential if <strong>pulmonary embolectomy</strong> is planned."],
            ["<strong>Echocardiography</strong>", "Bedside RV dilation/strain, raised PA pressure, McConnell's sign (first-line in unstable shock)."]
          ],
          "highlightRows": [1, 4]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec08_p22_i1.jpg",
          "caption": "CTPA showing left pulmonary artery contrast filling defect (white arrow) alongside V/Q scan demonstrating mismatched peripheral perfusion defects (blue arrows)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "PE Treatment",
      "title": "Non-Massive vs. Massive PE Management & Long-Term Anticoagulation",
      "pills": [
        {"text": "Non-Massive: O₂ + LMWH", "color": "teal"},
        {"text": "Oral Anticoag ≥ 6 Months", "color": "blue"},
        {"text": "Massive: Alteplase 50 mg IV", "color": "red"},
        {"text": "Guard RV (No Blind Bolus)", "color": "amber"}
      ],
      "anchor": "<strong>Non-massive PE</strong> is treated with 100% O₂, immediate LMWH, and <strong>≥ 6 months of oral anticoagulation</strong>, whereas <strong>massive PE</strong> adds vasopressor/inotropic support, systemic thrombolysis (<strong>alteplase 50 mg IV</strong>/streptokinase), or embolectomy.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Non-Massive PE",
            "ordered": false,
            "items": [
              "<strong>Immediate:</strong> <strong>100% O₂</strong> + therapeutic <strong>LMWH</strong>.",
              "<strong>Maintenance:</strong> Oral anticoagulation for <strong>at least 6 months</strong>."
            ]
          },
          "right": {
            "label": "Massive (High-Risk) PE",
            "ordered": false,
            "items": [
              "<strong>Hemodynamic / Inotropic:</strong> Careful fluids (<span class='inline-trap'>⚠️ avoid aggressive boluses — RV overfilling bows septum leftward, crushing LV preload into arrest!</span>) + <strong>norepinephrine / dobutamine</strong>.",
              "<strong>Thrombolytics:</strong> <strong>Streptokinase</strong> or <strong>Alteplase 50 mg IV</strong>.",
              "<strong>Surgical / Mechanical:</strong> <strong>Pulmonary embolectomy</strong> if life-threatening (or lysis failed/contraindicated); <strong>IVC filter</strong> if anticoagulation strictly contraindicated or PE recurs despite adequate anticoagulation."
            ]
          }
        }
      ]
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Myasthenia Gravis Crisis",
      "title": "Differentiating Myasthenic Crisis vs. Cholinergic Crisis",
      "pills": [
        {"text": "Correct: E (All the Above)", "color": "teal"},
        {"text": "Cholinergic = SLUDGE + Miosis", "color": "red"},
        {"text": "Secure Airway Before Tensilon", "color": "amber"}
      ],
      "vignette": "A patient with <strong>Myasthenia Gravis</strong> develops acute progressive weakness and impending respiratory failure. How do you differentiate <strong>myasthenic crisis</strong> from <strong>cholinergic crisis</strong>?",
      "options": [
        {"text": "A. GI symptoms (cramps, nausea, diarrhea)", "correct": false},
        {"text": "B. Pupillary exam for miosis", "correct": false},
        {"text": "C. Tensilon (edrophonium) test", "correct": false},
        {"text": "D. Excessive sweating", "correct": false},
        {"text": "E. All the above ✓", "correct": true}
      ],
      "answerLabel": "✅ Answer: E — All the Above (Clinical Muscarinic Signs + Cautious Tensilon)",
      "answerIntro": "Cholinergic crisis from AChE-inhibitor overdose manifests with muscarinic <strong>SLUDGE</strong> signs (GI cramps, miosis, excessive sweating), while Tensilon transiently improves myasthenic crisis but worsens cholinergic crisis.",
      "answerItems": [
        "<strong>Myasthenic Crisis (Under-treated):</strong> Triggered by infection, stress, surgery, or missed dose • No muscarinic signs • Tensilon transiently improves strength • Rx: Airway/ventilation + resume/adjust meds, <strong>PLEX / IVIG</strong>.",
        "<strong>Cholinergic Crisis (Over-treated):</strong> Excessive pyridostigmine/AChE-i • <strong>SLUDGE</strong> (Salivation, Lacrimation, Urination, Defecation, GI cramps, Emesis) + <strong>miosis, sweating, bradycardia</strong> • Tensilon worsens weakness &amp; bradycardia • Rx: Airway/ventilation + stop AChE-i + <strong>Atropine</strong>."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Individual Options Alone Are Incomplete & Tensilon Trap",
      "wrongItems": [
        "<strong>A, B, C, or D Alone:</strong> All four parameters contribute together to bedside differentiation; no single sign should be relied on in isolation.",
        "<strong>Tensilon Without Secured Airway:</strong> <span class='inline-trap'>⚠️ Fatal Trap!</span> Never give edrophonium to an unintubated patient in impending respiratory failure without airway &amp; resuscitation equipment immediately ready — cholinergic crisis can precipitate apnea or asystole."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Neuromuscular Pharmacology",
      "title": "Myasthenia Gravis: The Succinylcholine vs. Non-Depolarizing NMB Paradox",
      "pills": [
        {"text": "↓ 70–80% Functional nAChRs", "color": "blue"},
        {"text": "Succinylcholine = RESISTANT", "color": "amber"},
        {"text": "NDMRs = SENSITIVE (10–50% Dose)", "color": "red"}
      ],
      "anchor": "<strong>Myasthenia Gravis patients</strong> exhibit a classic neuromuscular blocker paradox — <strong>resistant (insensitive) to depolarizing agents (succinylcholine)</strong> due to 70–80% nAChR loss, yet <strong>markedly sensitive to non-depolarizing NMBs</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["NMB Class", "MG Patient Response", "Receptor Mechanism & Dosing Rule"],
          "rows": [
            ["<strong>Depolarizing</strong><br>(Succinylcholine)", "<span class='k-blue'>RESISTANT / Insensitive</span>", "~<strong>70–80% loss of functional post-junctional nAChRs</strong> means fewer receptors to depolarize → requires larger doses (<strong>~1.5–2 mg/kg</strong>) &amp; increases risk of <strong>Phase II block</strong>."],
            ["<strong>Non-Depolarizing</strong><br>(Rocuronium, Atracurium, Vecuronium)", "<span class='k-warn'>Markedly SENSITIVE</span>", "Reduced safety margin means <strong>10–50% of standard intubating dose</strong> causes profound, prolonged paralysis. <span class='inline-pearl'>★ Many MG patients can be intubated NMB-free (propofol + remifentanil/sevoflurane); if needed, use reduced doses + quantitative TOF and reverse rocuronium with sugammadex (avoids risky neostigmine).</span>"]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Topic", "Key Cutoffs, Drug Doses & Classic Viva Answers"],
      "rows": [
        ["<strong>SIRS &amp; Sepsis</strong>", "<strong>SIRS (≥ 2 of 4 '2R, TL'):</strong> Temp &gt;38 or &lt;36°C • HR &gt;90 • RR &gt;20 (PaCO₂ &lt;32) • WBC &gt;12k, &lt;4k, &gt;10% bands.<br><strong>qSOFA (≥ 2):</strong> SBP &lt;100 • RR &gt;20 (≥22 Sepsis-3) • GCS ≤14. <strong>Shock:</strong> Pressor for MAP &gt;65 + Lactate &gt;2 mmol/L. <strong>MOF:</strong> A-R-D-S + Cardiac."],
        ["<strong>Sepsis Resuscitation</strong>", "<strong>Fluids:</strong> Balanced crystalloids <strong>250–500 mL</strong> boluses (dynamic indices). <strong>Targets:</strong> MAP 70–80 (pressor if &lt;65) • SpO₂ 94–98% (88–92% hypercapnic) • TV <strong>6 mL/kg PBW</strong> • Glucose <strong>144–180 mg/dL</strong>.<br><strong>Drugs:</strong> NE <strong>0.1–1.2 µg/kg/min</strong> • VP (slide typo 0.25–0.5 µg/kg/min; std <strong>0.01–0.03 U/min</strong>) • Hydrocortisone (200 mg/d) • NaHCO₃ if HCO₃⁻ &lt;5 or pH &lt;7.1 / AKI 2–3 • LMWH &gt; UFH."],
        ["<strong>Myotonic Dystrophy</strong>", "AD Na⁺/Cl⁻ channelopathy; <strong>distal &gt; proximal</strong>; triad (presenile cataracts, frontal baldness, OSA); heart block (<strong>12-lead ECG mandatory</strong>).<br><strong>Triggers:</strong> Succinylcholine (trismus/spasm), Neostigmine, K⁺, cold/shivering, cautery. <strong>Safe:</strong> Titrated propofol, Rocuronium + Sugammadex, normothermia, HDU/ICU."],
        ["<strong>PPCs &amp; I-COUGH</strong>", "<strong>Highest Risk:</strong> Abd aortic surgery • Upper abd <strong>19.7%</strong>, Esophagectomy <strong>18.9%</strong>, Lower abd <strong>7.7%</strong> • Duration &gt;3 h.<br><strong>Atelectasis (&lt;24 h):</strong> Fever, HR↑, RR↑, hypoxia, RLZ collapse. <strong>Pneumonia:</strong> Elderly, slower, consolidation.<br><strong>Smoking:</strong> <strong>12–24 h</strong> (↓COHb/nicotine) | <strong>4–6 wks</strong> (cilia regenerate). <strong>I-COUGH</strong> + NGT out &lt;24 h + PS mode."],
        ["<strong>Insulinoma &amp; MEN</strong>", "<strong>Rule of 10s:</strong> 90% benign, 10% malignant, 10% multiple, 10% MEN 1. <strong>Whipple:</strong> Symptoms + BG &lt;50 (insulin &gt;10) + relief. <strong>72-h fast</strong> before imaging (&lt;2 cm). Continue diazoxide/octreotide; serial BG; insulin normalizes &lt;20 min.<br><strong>MEN 1:</strong> Pituitary, Parathyroid, Pancreas | <strong>MEN 2A:</strong> Parathyroid, MTC, Pheo | <strong>MEN 2B:</strong> Neuromas, MTC, Pheo."],
        ["<strong>Pulmonary Embolism</strong>", "<strong>Unstable (86/45):</strong> Bedside Echo (RV strain → reperfusion). <strong>Stable + RV strain:</strong> Enoxaparin <strong>1.5 mg/kg SC</strong>; oral anticoag <strong>≥6 mo</strong>.<br><strong>Massive PE:</strong> NE/dobutamine (no blind bolus), Streptokinase / <strong>Alteplase 50 mg IV</strong>, embolectomy, IVC filter. ECG: <strong>S1Q3T3</strong>, RAD, RBBB, V1–V4 T-inv; ABG: ↓PaO₂, ↓PaCO₂."],
        ["<strong>Myasthenia Gravis</strong>", "<strong>Crisis:</strong> Cholinergic = SLUDGE + miosis + sweating + worsens on Tensilon (secure airway first!).<br><strong>NMBs:</strong> <strong>Resistant</strong> to Depolarizing (sux: 70–80% nAChR loss, 1.5–2 mg/kg) | <strong>Sensitive</strong> to Non-depolarizing (<strong>10–50% dose</strong>, TOF)."]
      ]
    }
  ]
};
