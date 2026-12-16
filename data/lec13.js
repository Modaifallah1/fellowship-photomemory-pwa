window.LEC_DATA = {
  "id": "lec13",
  "num": 13,
  "day": 1,
  "title": "Physiologically Difficult Airway (PDA) & Peri-Intubation Collapse",
  "subtitle": "Dr. Salah Elsherif, MD (Prof. Anesthesiology, Tanta University) • 27 April",
  "pages": [
    {
      "kind": "case",
      "kicker": "Opening Clinical Case • Resuscitate Before You Intubate",
      "title": "Post-Op Septic Shock, Hypoxemia & Acidosis",
      "pills": [
        {"text": "MAP 51.7 mmHg", "color": "red"},
        {"text": "DSI 3.31 (≥ 3)", "color": "red"},
        {"text": "SpO₂ 75%", "color": "amber"},
        {"text": "pH 7.30 (Winter 32±2)", "color": "blue"},
        {"text": "Ketamine 1 mg/kg + VL", "color": "teal"}
      ],
      "vignette": "<strong>78M diabetic</strong>, POD 2 colon cancer surgery: SOB, cloudy sensorium, pleuritic chest pain. <strong>Temp 38.5°C, HR 116, ABP 85/35 (MAP 51.7), RR 28, SpO₂ 92% (4 L NC) → drops to 75%</strong>.<br><strong>Labs/Imaging:</strong> CXR R consolidation; ECG sinus tach; <strong>TLC 16,000/mm³</strong>; <strong>glucose 280 mg/dl</strong> (80 U/d insulin); albumin 3.0 g/dl.<br><strong>ABG:</strong> <strong>pH 7.30</strong>, PaO₂ 70, <strong>PaCO₂ 30</strong>, <strong>HCO₃⁻ 16</strong>, BE -6. Airway exam normal (expected 1st-pass success).",
      "answerLabel": "✅ Answer & 4-Step Intubation Plan",
      "answerIntro": "<strong>Diagnosis:</strong> Physiologically Difficult Airway (post-op pneumonia, septic shock, hypoxemic failure, compensated metabolic acidosis — Winter's expected PaCO₂ = (1.5 × 16) + 8 ± 2 = <strong>32 ± 2 mmHg</strong>).",
      "answerItems": [
        "<strong>4 PDA Concerns:</strong> ↓ Reserve (hypoxemia/shock/acidosis) • Induction toxicity • Aspiration risk (post-op ileus, sepsis, cloudy sensorium) • Situational (urgent ward/ICU).",
        "<strong>Hemodynamics First:</strong> Fluids if responsive + early vasopressor infusion (<strong>MAP ≥ 65 / ADP ≥ 40</strong>; Diastolic Shock Index 116/35 = <strong>3.31 ≥ 3</strong>) + push-dose pressor ready (diluted adrenaline/phenylephrine/ephedrine).",
        "<strong>Preox &amp; Apneic O₂:</strong> Ramped/head-up → NIV/CPAP or HFNO (<strong>40–60 L/min</strong>) or tight 100% O₂; keep <strong>15 L/min NC or HFNO</strong> during laryngoscopy.",
        "<strong>Stable RSI + Vent:</strong> <strong>Ketamine 1 mg/kg or etomidate</strong> + <strong>SCh 1.5 mg/kg</strong> (or rocuronium <strong>0.9–1.2 mg/kg</strong>) + cricoid + <strong>VL 1st choice</strong>; post-ETT lung-protective PPV matching compensatory MV (avoid excess PEEP/peak pressure)."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Other Approaches Fail",
      "wrongItems": [
        "<strong>Standard Propofol (2 mg/kg) / Thiopental:</strong> <span class='k-warn'>Fatal trap!</span> Despite normal airway anatomy, sympatholysis + myocardial depression causes immediate peri-intubation arrest at MAP 51.7 mmHg.",
        "<strong>Intubating Before Pressors / Preox:</strong> Inducing at DSI ≥ 3 and SpO₂ 75% without active vasopressors &amp; apneic O₂ triggers rapid desaturation and arrest."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Core Concept",
      "title": "Physiologically Difficult Airway (PDA) & Airway Triad",
      "pills": [
        {"text": "3 Axes: Anat / Phys / Sit", "color": "blue"},
        {"text": "4 Types: H-H-A-R", "color": "red"},
        {"text": "3 Risks: Reserve / Drugs / Aspiration", "color": "amber"}
      ],
      "anchor": "<strong>A Physiologically Difficult Airway (PDA)</strong> carries high risk of cardiovascular collapse and cardiac arrest during or immediately after intubation and mechanical ventilation, <strong>independent of anatomical difficulty</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Airway Axis", "Key Features & Examples", "Primary Consequence"],
          "rows": [
            ["<strong>Anatomical</strong>", "Obesity, short/thick neck, ↓ mouth opening or neck mobility", "Difficult intubation, difficult BMV/LMA, CICV"],
            ["<strong>Physiological</strong>", "↓ Cardiopulmonary reserve (e.g., <span class='k-warn'>SpO₂ 80%, MAP 60 mmHg, HR 133, EtCO₂ 50</span>)", "Peri-intubation collapse, refractory desaturation, arrest"],
            ["<strong>Situational</strong>", "Acute, critically ill patient in ER / ICU / OR with equipment &amp; human-factor limits", "Delayed airway control, errors, ↑ morbidity &amp; mortality"]
          ],
          "highlightRows": [1]
        },
        {
          "type": "two_col",
          "left": {
            "label": "3 Core PDA Risk Factors",
            "ordered": true,
            "items": [
              "<strong>↓ Physiological reserve</strong>",
              "<strong>Adverse hemodynamic effects</strong> of induction drugs",
              "<strong>High risk of pulmonary aspiration</strong>"
            ]
          },
          "right": {
            "label": "4 PDA Phenotypes — \"H-H-A-R\"",
            "ordered": true,
            "items": [
              "<strong>H</strong>ypoxemia",
              "<strong>H</strong>ypotension / Shock",
              "<strong>A</strong>cidosis (severe metabolic)",
              "<strong>R</strong>ight ventricular dysfunction (RVD)"
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec13_p03_i1.jpg",
          "caption": "Difficult Airway Triad: Anatomical, Physiological (HR 133, SpO₂ 80%, MAP 60), & Situational factors."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pre-Op & Anatomical Assessment",
      "title": "Bedside Predictors: Intubation vs. Mask/LMA Ventilation",
      "pills": [
        {"text": "Sensitivity 38–67%", "color": "amber"},
        {"text": "Specificity 83–100%", "color": "teal"},
        {"text": "Neck > 40 cm (F) / > 42 cm (M)", "color": "red"}
      ],
      "anchor": "<strong>Bedside airway screening</strong> relies on combining multiple anatomical tests alongside physiological screening — single bedside tests have <strong>high specificity (83–100%)</strong> to flag trouble, but <strong>low sensitivity (38–67%)</strong> so a normal exam never rules out difficulty.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "5 Predictors of Difficult Intubation",
            "ordered": false,
            "items": [
              "<strong>Mallampati</strong> grade <span class='k-warn'>III or IV</span>",
              "<strong>Thyromental distance (TMD)</strong> <span class='k-warn'>&lt; 6 cm</span>",
              "<strong>Sternomental distance (SMD)</strong> <span class='k-warn'>&lt; 12 cm</span>",
              "<strong>Upper lip bite test (ULBT):</strong> inability to bite upper lip with lower incisors",
              "<strong>Inter-incisor gap</strong> <span class='k-warn'>&lt; 3 cm</span>"
            ]
          },
          "right": {
            "label": "3 Predictors of Difficult Mask/LMA (MOANS)",
            "ordered": false,
            "items": [
              "<strong>Upper airway pathology:</strong> internal or external (e.g., huge anterior neck mass)",
              "<strong>Neck circumference:</strong> <span class='k-warn'>&gt; 40 cm</span> (woman) or <span class='k-warn'>&gt; 42 cm</span> (man)",
              "<strong>Edentulous, facial hair (beard), or elderly</strong>"
            ]
          }
        },
        {
          "type": "table",
          "headers": ["Bedside Intubation Test", "Cutoff", "Sensitivity", "Specificity"],
          "rows": [
            ["<strong>Mallampati test</strong>", "Class III or IV", "39%", "86%"],
            ["<strong>Thyromental distance (TMD)</strong>", "&lt; 6 cm", "38%", "83%"],
            ["<strong>Upper lip bite test (ULBT)</strong>", "Cannot bite upper lip", "52%", "84%"],
            ["<strong>Sternomental distance (SMD)</strong>", "&lt; 12 cm", "62%", "<span class='k-num'>100%</span>"],
            ["<strong>Inter-incisor gap</strong>", "&lt; 3 cm", "<span class='k-num'>67%</span>", "<span class='k-num'>99%</span>"]
          ],
          "highlightRows": [4]
        },
        {
          "type": "card",
          "label": "Exam Rule",
          "tone": "amber",
          "ordered": false,
          "items": [
            "<strong>★ Combine Tests:</strong> High specificity means an abnormal test strongly predicts difficulty, while poor sensitivity misses cases if used alone."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ICU Airway Prediction",
      "title": "The MACOCHA Score",
      "pills": [
        {"text": "Cutoff > 2 = Difficult", "color": "red"},
        {"text": "Max Score = 12", "color": "blue"},
        {"text": "Sensitivity 73%", "color": "teal"},
        {"text": "4 Patient + 2 Physio + 1 Operator", "color": "amber"}
      ],
      "anchor": "<strong>The MACOCHA score</strong> is a <strong>12-point ICU difficult-intubation prediction tool</strong> combining 4 patient factors (9 pts), 2 pathophysiological factors (2 pts), and 1 operator factor (1 pt), with a <strong>score &gt; 2 (3–12)</strong> predicting difficult intubation.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Domain", "Letter", "Parameter", "Points"],
          "rows": [
            ["<strong>Patient (9 pts)</strong>", "<strong>M</strong>", "<strong>Mallampati Class III or IV</strong> <span class='inline-pearl'>Alone = 5 pts (already &gt; 2!)</span>", "<span class='k-warn'>5</span>"],
            ["Patient", "<strong>A</strong>", "<strong>Apnea syndrome</strong> (Obstructive Sleep Apnea / OSA)", "<span class='k-blue'>2</span>"],
            ["Patient", "<strong>C</strong>", "<strong>Cervical</strong> spine limited mobility", "1"],
            ["Patient", "<strong>O</strong>", "<strong>Opening</strong> of mouth <strong>&lt; 3 cm</strong>", "1"],
            ["<strong>Physio (2 pts)</strong>", "<strong>C</strong>", "<strong>Coma</strong> (<span class='k-warn'>GCS &lt; 8</span>)", "1"],
            ["Physiology", "<strong>H</strong>", "<strong>Hypoxemia</strong> (<span class='k-warn'>SpO₂ &lt; 80%</span>)", "1"],
            ["<strong>Operator (1 pt)</strong>", "<strong>A</strong>", "<strong>Anesthesiologist absence</strong> (non-anesthesiologist intubating)", "1"]
          ],
          "highlightRows": [0]
        },
        {
          "type": "card",
          "label": "Interpretation & Clinical Pearl",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Cutoff &gt; 2 (Score 3–12):</strong> Predicts difficult ICU intubation (<strong>Sensitivity = 73%</strong>; 12 = maximum difficulty).",
            "<strong>★ High-Yield Pearl:</strong> <strong>Mallampati III/IV alone scores 5 points</strong> (immediately &gt; 2). Even with Mallampati I (0 pts), <strong>OSA (2) + SpO₂ &lt; 80% (1) = 3</strong> triggers difficult-airway preparation!"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Environment & Human Factors",
      "title": "Situationally Difficult Airway",
      "pills": [
        {"text": "Site: OR / ER / ICU", "color": "red"},
        {"text": "3 Challenge Domains", "color": "amber"},
        {"text": "↑ Morbidity & Mortality", "color": "blue"}
      ],
      "anchor": "<strong>A Situationally Difficult Airway</strong> occurs during emergency intubation of an acutely, critically ill patient in the <strong>OR, ER, or ICU</strong> where infrastructure, equipment, and human-factor constraints compound physiological instability.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Domain", "Specific Constraints Driving Delayed Control & Errors"],
          "rows": [
            ["<strong>1. Infrastructure</strong>", "Poor lighting, cramped bed access, fixed headboard blocking head-of-bed positioning, and limited suction or O₂ outlets."],
            ["<strong>2. Equipment</strong>", "Missing immediate video-laryngoscope (VL), fiberoptic scope, rescue supraglottic airway (SGA), or waveform capnography."],
            ["<strong>3. Human Factors</strong>", "Operator fatigue, cognitive overload, junior intubator, poor team communication, and no verbalized backup plan."]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "Outcome & Countermeasures",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Clinical Outcome:</strong> Directly increases <strong>peri-intubation morbidity and mortality</strong> compared to controlled elective OR intubation.",
            "<strong>Countermeasures:</strong> Standardized emergency intubation checklists, pre-drawn push-dose vasopressors, and verbalizing <strong>Plan A / B / C / D</strong> before induction."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Airway Strategy",
      "title": "Stepwise General Approach to PDA",
      "pills": [
        {"text": "VL = 1st Choice", "color": "teal"},
        {"text": "NMBAs ↑ 1st-Pass", "color": "blue"},
        {"text": "3 Awake FOI Triggers", "color": "red"}
      ],
      "anchor": "<strong>The general PDA strategy</strong> pairs simultaneous 3-axis recognition and backup planning with pre-induction optimization, <strong>video-laryngoscopy (VL) as 1st choice</strong>, hemodynamically stable induction drugs + NMBAs, and selective awake FOI.",
      "blocks": [
        {
          "type": "card",
          "label": "6-Step PDA Protocol",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Recognize all 3 axes simultaneously:</strong> Anatomical, physiological, and situational factors.",
            "<strong>Team communication &amp; backup plan:</strong> Assign roles, verbalize <strong>Plan A/B/C/D</strong> (including surgical cricothyrotomy), prepare suction &amp; rescue pressors.",
            "<strong>Patient optimization:</strong> Preoxygenate (<strong>3–5 min or EtO₂ ≥ 92%</strong>) • RSI if aspiration risk • Hemodynamic optimization • <strong>VL = 1st choice</strong> to maximize 1st-pass success.",
            "<strong>Safe induction drugs:</strong> Use <strong>etomidate or ketamine</strong> in instability (hypotension, shock, RVD). If propofol is used, give a reduced dose and titrate slowly.",
            "<strong>Routine NMBAs:</strong> Improve 1st-attempt success. <span class='inline-trap'>⚠️ Never withhold NMBAs in non-awake RSI — avoiding paralysis causes bucking/laryngospasm! Go either fully awake OR full rapid paralysis.</span>",
            "<strong>Awake Fiberoptic Intubation (spontaneously breathing) — 3 Indications:</strong> (1) Expected <strong>CICV</strong>, (2) <strong>Refractory hypoxemia</strong>, (3) <strong>Severe metabolic acidosis</strong>."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec13_p07_i1.jpg",
          "caption": "Video-laryngoscopy (VL) is 1st choice in PDA to maximize 1st-pass success."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Circulation Before Intubation",
      "title": "Pre-Induction Hemodynamic Optimization & Pressor Triggers",
      "pills": [
        {"text": "MAP < 65 mmHg", "color": "red"},
        {"text": "ADP < 40 mmHg", "color": "red"},
        {"text": "DSI (HR/DBP) ≥ 3", "color": "red"},
        {"text": "Push-Dose Adrenaline 5–10 mcg", "color": "amber"}
      ],
      "anchor": "<strong>Pre-induction hemodynamic optimization</strong> uses bedside ultrasound (POCUS) to restrict fluids strictly to true hypovolemia, while starting early vasopressors for specific shock triggers, pulmonary vasodilators for RVD, or ECMO in refractory shock.",
      "blocks": [
        {
          "type": "card",
          "label": "1. Ultrasound & Targeted Fluids",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Bedside POCUS:</strong> Rapidly assess IVC/preload, LV/RV contractility, pericardial tamponade, and lung B-lines before giving any fluid.",
            "<strong>Fluid Resuscitation:</strong> Careful boluses <strong>ONLY in hypovolemic patients</strong> <span class='inline-trap'>⚠️ Avoid blind fluids in RVD or fluid intolerance!</span>"
          ]
        },
        {
          "type": "card",
          "label": "2. Four Triggers to Start Vasopressor Infusion Pre-Induction",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>MAP &lt; 65 mmHg</strong>",
            "<strong>Fluid intolerance:</strong> Pulmonary edema, RV dysfunction (RVD), or congested IVC",
            "<strong>Arterial Diastolic Pressure (ADP) &lt; 40 mmHg:</strong> Indicates severe vasoplegia",
            "<strong>Diastolic Shock Index (DSI = HR / DBP) ≥ 3:</strong> <span class='inline-trap'>⚠️ Diastolic pressure drives systemic tone &amp; LV coronary perfusion (shortened by tachycardia) — inducing at DSI ≥ 3 without active pressors risks arrest!</span>"
          ]
        },
        {
          "type": "card",
          "label": "3. Push-Dose & Advanced Rescue",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Push-Dose Vasopressors:</strong> Bolus of diluted <strong>adrenaline (5–10 mcg)</strong>, phenylephrine, or ephedrine to blunt induction hypotension.",
            "<strong>PH / RVD:</strong> Pulmonary vasodilators (<strong>inhaled NO</strong>, inhaled epoprostenol). <strong>Refractory Shock:</strong> Consider <strong>ECMO</strong> cannulation."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Airway Physiology",
      "title": "Preoxygenation Physiology, Ramping & Endpoints",
      "pills": [
        {"text": "De-N₂ FRC (~79% → O₂)", "color": "teal"},
        {"text": "3–5 Min Tidal Breathing", "color": "blue"},
        {"text": "Target EtO₂ ≥ 92%", "color": "amber"},
        {"text": "Ear = Sternal Notch", "color": "teal"}
      ],
      "anchor": "<strong>Preoxygenation</strong> de-nitrogenates the Functional Residual Capacity (<strong>FRC: ~79% N₂ → O₂</strong>) to reduce desaturation risk and prolong safe apnea time, performed for <strong>3–5 minutes</strong> or until <strong>EtO₂ ≥ 92%</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Positioning, Mask Seal & Endpoints",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Head-Up / Ramped Position:</strong> Align <strong>external auditory meatus (ear) horizontally to the sternal notch</strong> — increases FRC, relieves diaphragmatic pressure, and improves both oxygenation and glottic view.",
            "<strong>If Ramping Contraindicated (e.g., C-spine injury):</strong> Use <strong>Reverse Trendelenburg</strong> position.",
            "<strong>Tight-Fitting Facemask:</strong> Circuit delivering <strong>100% O₂</strong> with minimal leak to preserve high FiO₂.",
            "<strong>Duration / Endpoint:</strong> Minimum <strong>3–5 minutes</strong> tidal breathing OR end-tidal oxygen <strong>EtO₂ ≥ 92%</strong>."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec13_p09_i1.jpg",
          "caption": "Ramped position (Ear aligned to Sternal Notch) vs. Reverse Trendelenburg when C-spine precautions apply."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Oxygenation Techniques",
      "title": "Traditional vs. Advanced Preoxygenation & Apneic O₂",
      "pills": [
        {"text": "HFNO 40–60 L/min", "color": "blue"},
        {"text": "NIV + CPAP = Best for Shunt", "color": "teal"},
        {"text": "Apneic NC 15 L/min", "color": "amber"}
      ],
      "anchor": "<strong>Standard BVM/NRB masks</strong> fail in severe shunt or agitation, requiring <strong>HFNO (40–60 L/min)</strong>, <strong>NIV + CPAP</strong>, or <strong>DSI</strong> — paired with continuous <strong>apneic oxygenation (\"NO DESAT\")</strong> throughout laryngoscopy.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Method", "Flow / Technique", "Indication & Mechanism"],
          "rows": [
            ["<strong>Traditional</strong>", "BVM or NRB mask at <strong>10–15 L/min</strong> for 3–5 min", "Cooperative patients without severe shunt (NRB delivers &lt;100% FiO₂ at high inspiratory demand)."],
            ["<strong>HFNO</strong>", "Humidified O₂ at <span class='k-num'>40–60 L/min</span>", "Low PEEP (~<strong>2–5 cmH₂O</strong>), dead-space washout, continues seamlessly as apneic O₂ during intubation."],
            ["<strong>NIV + CPAP</strong>", "Tight mask + PEEP/CPAP (± PS)", "<strong>Best for ↑ shunt or ↓ FRC</strong> (ARDS, pulmonary edema, obesity) → alveolar recruitment."],
            ["<strong>DSI</strong>", "Low-dose ketamine or dexmedetomidine", "Agitated/delirious patients unable to tolerate preoxygenation masks."]
          ],
          "highlightRows": [1, 2]
        },
        {
          "type": "card",
          "label": "Apneic Oxygenation (\"NO DESAT\" / Minimize Apnea Time)",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Technique:</strong> Maintain <strong>15 L/min nasal cannula (NC)</strong> or <strong>HFNO (40–60 L/min)</strong> continuously during laryngoscopy.",
            "<strong>Physiology:</strong> Alveolar O₂ uptake (<strong>~250 mL/min</strong>) exceeds CO₂ efflux (<strong>~10–20 mL/min</strong>) → creates subatmospheric alveolar pressure that passively draws pharyngeal O₂ into the FRC → ↓ desaturation &amp; ↑ safe apnea time.",
            "<span class='inline-trap'>⚠️ Critical Trap:</span> Apneic O₂ <strong>fails if the upper airway is obstructed</strong> (maintain jaw thrust/blade lift) or if severe shunt is unrecruited (recruit with NIV/CPAP first!)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pharmacology & Protocol",
      "title": "Delayed Sequence Intubation (DSI) vs. Rapid Sequence Intubation (RSI)",
      "pills": [
        {"text": "DSI Ketamine 0.2 mg/kg", "color": "amber"},
        {"text": "DSI Preox 3 min", "color": "teal"},
        {"text": "RSI Ketamine 1.5 mg/kg", "color": "blue"},
        {"text": "SCh 1.5 mg/kg", "color": "red"}
      ],
      "anchor": "<strong>Delayed Sequence Intubation (DSI)</strong> is procedural sedation specifically to permit preoxygenation — flipping the RSI order by giving dissociative sedation <strong>BEFORE</strong> preoxygenation in agitated patients who fight the mask.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Phase", "Delayed Sequence Intubation (DSI)", "Rapid Sequence Intubation (RSI)"],
          "rows": [
            ["<strong>Target</strong>", "<strong>Agitated / delirious</strong> patient intolerant of preox mask / NIV", "Cooperative or obtunded patient at aspiration risk"],
            ["<strong>Step 1</strong>", "<strong>IV Ketamine 0.2 mg/kg increments</strong> to dissociation (calm, breathing) OR IV Dexmedetomidine", "<strong>Preoxygenation</strong> for <strong>3–5 minutes</strong>"],
            ["<strong>Step 2</strong>", "<strong>Preoxygenation for 3 minutes</strong> (mask / NIV / HFNO)", "<strong>IV Ketamine 1.5 mg/kg</strong> (or propofol ± fentanyl)"],
            ["<strong>Step 3</strong>", "<strong>IV Succinylcholine 1.5 mg/kg</strong>", "<strong>IV Succinylcholine 1.5 mg/kg</strong>"],
            ["<strong>Step 4</strong>", "Intubation", "Intubation"]
          ],
          "highlightRows": [1]
        },
        {
          "type": "card",
          "label": "★ Why 0.2 mg/kg Ketamine Works in DSI",
          "tone": "teal",
          "ordered": false,
          "items": [
            "At <strong>0.2 mg/kg increments</strong>, ketamine resolves mask-fighting agitation/delirium while <strong>preserving pharyngeal reflexes, spontaneous breathing, and sympathetic tone</strong> — allowing safe preoxygenation before paralysis."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pharmacology & Protocol",
      "title": "Intubation Triad, 6 Ps of Crash Induction & Sellick Protocol",
      "pills": [
        {"text": "Fentanyl 3–5 mcg/kg", "color": "blue"},
        {"text": "Roc 0.9 / Cis 0.15 / SCh 1.5", "color": "teal"},
        {"text": "Standby Adrenaline 5–10 mcg", "color": "red"}
      ],
      "anchor": "<strong>Safe emergency intubation</strong> balances unconsciousness, jaw relaxation, and pressor blunting via the <strong>6 Ps of RSI</strong>, tailored to stable, unstable, or arrested hemodynamics.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "1. Tracheal Intubation Triad (Doses)",
            "ordered": false,
            "items": [
              "<strong>Unconsciousness:</strong> Propofol <strong>1 mg/kg</strong> (reduced in PDA).",
              "<strong>Jaw Relaxation:</strong> Rocuronium <strong>0.9 mg/kg</strong>, Cisatracurium <strong>0.15 mg/kg</strong>, or SCh <strong>1.5 mg/kg</strong>.",
              "<strong>Blunt Pressor:</strong> Fentanyl <strong>3–5 mcg/kg</strong> ± Lidocaine <strong>1.5 mg/kg</strong> <em>(slide typo prints '3–5 mg/kg' — clinically mcg/kg)</em>."
            ]
          },
          "right": {
            "label": "2. The 6 Ps of Crash Induction",
            "ordered": true,
            "items": [
              "<strong>P</strong>reparation / Plan",
              "<strong>P</strong>reoxygenation",
              "<strong>P</strong>re-treatment",
              "<strong>P</strong>aralysis &amp; induction",
              "<strong>P</strong>rotection &amp; positioning (Sellick)",
              "<strong>P</strong>lacement with proof (EtCO₂)"
            ]
          }
        },
        {
          "type": "table",
          "headers": ["Hemodynamic Status", "Exact RSI / Sellick Sequence"],
          "rows": [
            ["<strong>Stable</strong>", "Preox → <strong>Propofol</strong> + (cricoid) + <strong>Fentanyl</strong> + <strong>SCh</strong> → ETT → Inflate cuff → Release cricoid → Confirm"],
            ["<strong>Unstable</strong>", "Preox → <strong>Ketamine 1 mg/kg</strong> + (cricoid) + <strong>SCh</strong> → ETT → Inflate cuff → Release cricoid → Confirm + <span class='k-warn'>Stand-by diluted adrenaline 5–10 mcg</span>"],
            ["<strong>Unconscious + Severe Shock / Arrest</strong>", "Preox → <strong>LMA or ETT directly</strong> (<strong>no induction drug</strong>) → Confirm position"]
          ],
          "highlightRows": [1]
        },
        {
          "type": "card",
          "label": "Sellick Pressure Rule",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>⚠️ Sellick Trap:</strong> Release cricoid pressure <strong>ONLY after cuff inflation AND EtCO₂ confirmation</strong> — but adjust or release immediately if it obscures the VL glottic view!"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ICU Phenotype Management",
      "title": "3 Main PDA Phenotypes: Mechanism & Targeted Strategy",
      "pills": [
        {"text": "Hypoxemia → NIV+PEEP / HFNO", "color": "teal"},
        {"text": "Shock/RVD → ↑PVR & Septal Shift", "color": "red"},
        {"text": "Acidosis → Match High MV", "color": "amber"}
      ],
      "anchor": "<strong>Each PDA phenotype</strong> decompensates through a distinct cardiopulmonary mechanism during induction or positive-pressure ventilation (PPV), demanding targeted recruitment, RV protection, or preservation of minute ventilation.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Phenotype", "Mechanism of Collapse", "Targeted Airway & Vent Strategy"],
          "rows": [
            ["<strong>1. Hypoxemia</strong>", "Intrapulmonary <strong>shunt</strong> &amp; <strong>V/Q mismatch</strong> blunt preoxygenation response", "<strong>PPV / NIV + recruitment</strong> (↓ shunt); <strong>HFNO / apneic O₂</strong>; <strong>awake FOI</strong> (spontaneous) if refractory"],
            ["<strong>2. Shock / RVD</strong>", "Induction → vasodilation/depression; <strong>PPV ↑ pleural P, TPP &amp; PVR</strong> → ↑ RV afterload &amp; ↓ venous return → <strong>leftward septal shift</strong> → ↓ LV fill, ↓ CO/coronary → <span class='k-warn'>PEA arrest</span>", "Fluids ONLY if dry; <strong>early pressors</strong>; <strong>pulmonary vasodilators (iNO)</strong> for RVD; <strong>etomidate or ketamine</strong>; <strong>low TV &amp; lowest effective PEEP</strong>"],
            ["<strong>3. Severe Acidosis</strong>", "Apnea or default vent abolishes hyperventilation → <span class='k-warn'>↑ PaCO₂ → pH crash, ↑ K⁺ &amp; arrest</span>", "<strong>Awake approach</strong> (spontaneous breathing); support with <strong>PS or CPAP</strong>; post-ETT set <strong>high MV to match compensation</strong>"]
          ],
          "highlightRows": [1]
        },
        {
          "type": "card",
          "label": "★ Ventricular Interdependence (Why RVD Crashes on PPV)",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "Positive pressure compresses alveolar capillaries (spiking <strong>PVR</strong>) while elevated pleural pressure drops <strong>RV preload</strong>. The dilated, pressure-overloaded RV shifts the interventricular septum leftward into the LV — collapsing LV filling, cardiac output, and coronary perfusion into <strong>PEA</strong>."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Special ICU & Neuro Settings",
      "title": "Critically Ill ICU vs. Neurocritical Airway Management",
      "pills": [
        {"text": "CV Instability: ICU > OR", "color": "red"},
        {"text": "CICV → Emergency Cric", "color": "amber"},
        {"text": "CPP = MAP − ICP", "color": "blue"},
        {"text": "Blunt Laryngoscopy Spike", "color": "teal"}
      ],
      "anchor": "<strong>ICU patients</strong> carry depleted reserve, aspiration risk, and higher cardiovascular instability than OR patients, while <strong>neurocritical patients</strong> additionally demand strict CPP preservation and pressor-response blunting.",
      "blocks": [
        {
          "type": "card",
          "label": "A. Critically Ill ICU Patients — 4 Core Issues",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Complex Physiology:</strong> ↓ Reserve, ↓ FRC, intrapulmonary shunt, V/Q mismatch, and metabolic acidosis.",
            "<strong>High Aspiration Risk:</strong> Full stomach and gastroparesis are frequent.",
            "<strong>Cardiovascular Instability:</strong> Significantly <strong>more common in the ICU than the OR</strong>.",
            "<strong>Rescue Readiness:</strong> Frequent rapid desaturation → immediate rescue oxygenation; perform <strong>emergency cricothyrotomy in CICV</strong>."
          ]
        },
        {
          "type": "card",
          "label": "B. Neurocritical Patients — 3 Core Goals",
          "tone": "teal",
          "ordered": true,
          "items": [
            "<strong>Maintain CPP (= MAP − ICP):</strong> Strictly prevent any induction hypotension.",
            "<strong>Prevent Secondary Brain Injury:</strong> Avoid hypoxia, <strong>hypercapnia</strong> (cerebral vasodilation → ↑ ICP), <strong>excessive hypocapnia</strong> (cerebral vasoconstriction → ischemia), hypotension, and hyperthermia.",
            "<strong>Blunt Pressor Response:</strong> <strong>Fentanyl (3–5 mcg/kg) ± Lidocaine (1.5 mg/kg)</strong> + gentle VL to prevent ICP spikes and herniation."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Airway Crisis",
      "title": "Bleeding Upper Airway Management",
      "pills": [
        {"text": "2× Rigid Large Suction", "color": "red"},
        {"text": "Sitting Position", "color": "teal"},
        {"text": "Fix Lethal Triad + TXA", "color": "amber"}
      ],
      "anchor": "<strong>A bleeding upper airway</strong> requires simultaneous <strong>mechanical clearance</strong> with dual rigid suction catheters and <strong>physiological correction</strong> of hypoxemia plus the lethal triad (acidosis, hypothermia, coagulopathy).",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "1. Mechanical Control (Obscured View)",
            "ordered": false,
            "items": [
              "<strong>2 Rigid Large-Bore Suction Catheters:</strong> Prepare 2 Yankauer / DuCanto catheters simultaneously in case one clogs.",
              "<strong>★ SALAD Technique:</strong> Park one rigid suction catheter in the <strong>left hypopharynx</strong> for continuous suction while inserting the VL.",
              "<strong>Positioning (↓ PaO₂):</strong> Keep patient <strong>sitting</strong> (if spine &amp; BP allow) so blood drains forward instead of pooling over the glottis."
            ]
          },
          "right": {
            "label": "2. Fix the Lethal Triad (↓ pH, ↓ Temp, ↓ ABP)",
            "ordered": false,
            "items": [
              "<strong>↓ ABP / Acidosis:</strong> Correct hypoperfusion with balanced blood products, fluids, and vasopressors.",
              "<strong>↓ Temp:</strong> Maintain normothermia via active warming and warmed IV fluids.",
              "<strong>Coagulopathy:</strong> Give IV antifibrinolytic (<strong>tranexamic acid / TXA</strong>) and correct coagulopathy (FFP/factors)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Special Populations",
      "title": "Obese, OSA & Pregnant Airway Challenges",
      "pills": [
        {"text": "Pregnant FRC ↓ 20%", "color": "red"},
        {"text": "Ear-to-Sternal-Notch Ramping", "color": "teal"},
        {"text": "Left Lateral Tilt + RSI", "color": "amber"}
      ],
      "anchor": "<strong>Obese, OSA, and pregnant patients</strong> combine redundant airway tissue or edema with cephalad diaphragmatic displacement — shrinking <strong>FRC below closing capacity</strong> supine while raising O₂ demand, causing rapid desaturation.",
      "blocks": [
        {
          "type": "card",
          "label": "Population-Specific Risks & Required Actions",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>1. Obese:</strong> ↓ FRC + ↑ O₂ consumption + redundant pharyngeal tissue → <strong>head elevation / ear-to-sternal-notch ramping</strong> + <strong>PEEP / CPAP preoxygenation</strong>.",
            "<strong>2. OSA (Obstructive Sleep Apnea):</strong> Difficult mask ventilation, early upper-airway collapse on sedation, and heightened sensitivity to opioids/sedatives.",
            "<strong>3. Pregnant:</strong> <strong>↓ FRC (20% lower)</strong> + ↑ O₂ consumption + mucosal edema + high aspiration risk (progesterone ↓ LES tone) + aortocaval compression → <strong>left lateral tilt + ramping + RSI</strong>."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec13_p16_i1.jpg",
          "caption": "Ramping (ear-to-sternal notch) for Obese/OSA & left uterine displacement for Pregnant patients."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Special Populations",
      "title": "Pediatric Airway Physiology & Risk Predictors",
      "pills": [
        {"text": "Age < 1 Year = Highest Risk", "color": "red"},
        {"text": "Infant VO₂ ~6–8 mL/kg/min (2× Adult)", "color": "amber"},
        {"text": "↓ FRC → Desats in Seconds", "color": "teal"}
      ],
      "anchor": "<strong>Children desaturate in seconds during apnea</strong> because low tidal volume (↓ TV), high respiratory rate (↑ RR), and high basal metabolic rate (↑ BMR) double O₂ consumption (<strong>↑ VO₂ ~6–8 mL/kg/min</strong> in infants &lt;1 yr) against a tiny <strong>FRC reserve</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "4 Physical Predictors",
            "ordered": true,
            "items": [
              "Long/overriding incisors, protruding mandible, or poor mouth opening",
              "High-arched or narrow palate",
              "Short or wide neck",
              "Limited head and neck mobility"
            ]
          },
          "right": {
            "label": "5 High-Risk Clinical Scenarios",
            "ordered": false,
            "items": [
              "<strong>Age &lt; 1 year</strong>",
              "<strong>Airway swelling</strong>",
              "<strong>Airway bleeding</strong>",
              "<strong>Airway infection</strong>",
              "<strong>Positioning difficulties</strong>"
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec13_p17_i1.jpg",
          "caption": "Pediatric airway physiology (↓ TV, ↑ RR, ↑ BMR → ↑ VO₂, ↓ FRC) & physical/clinical predictors."
        }
      ]
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 1",
      "title": "Refractory Hypoxemia — Oxygenation DURING Intubation",
      "pills": [
        {"text": "Correct: B (HFNO)", "color": "teal"},
        {"text": "SpO₂ 88% on NRB", "color": "red"},
        {"text": "Flow 40–60 L/min", "color": "blue"}
      ],
      "vignette": "A <strong>65-year-old male</strong> with severe hypoxemia remains at <strong>SpO₂ 88%</strong> despite preoxygenation with a non-rebreathing (NRB) mask. Which strategy is best to optimize oxygenation <strong>DURING</strong> intubation?",
      "options": [
        {"text": "A. Awake fiberoptic intubation (FOI)", "correct": false},
        {"text": "B. HFNO for apneic oxygenation ✓", "correct": true},
        {"text": "C. Increase FiO₂ to 100%", "correct": false},
        {"text": "D. Propofol rapid induction", "correct": false},
        {"text": "E. BMV with PEEP valve", "correct": false}
      ],
      "answerLabel": "✅ Answer & Why: B — HFNO for Apneic Oxygenation (40–60 L/min)",
      "answerIntro": "The stem specifically asks how to optimize oxygenation <strong>DURING intubation</strong> once NRB preoxygenation fails. High-flow nasal oxygen (<strong>HFNO</strong>) stays on throughout laryngoscopy, providing continuous apneic O₂ delivery, dead-space washout, and low-level PEEP (~2–5 cmH₂O).",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Answers Are Wrong",
      "wrongItems": [
        "<strong>A (Awake FOI):</strong> Requires topicalization &amp; cooperation and does not deliver high-flow continuous oxygenation during laryngoscopy; reserved for CICV / extreme shunt or severe acidosis.",
        "<strong>C (Increase FiO₂ to 100%):</strong> Already attempted via the NRB mask without reaching target SpO₂.",
        "<strong>D (Propofol rapid induction):</strong> Causes vasodilation, hemodynamic collapse, and worsens V/Q mismatch.",
        "<strong>E (BMV with PEEP valve):</strong> Stops as soon as laryngoscopy begins and risks gastric insufflation/aspiration. <em>(Note: NIV/CPAP is superior <strong>before</strong> laryngoscopy to recruit shunt, whereas <strong>B</strong> keeps oxygenating <strong>during</strong> intubation.)</em>"
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 2",
      "title": "Septic Shock Induction — Hemodynamically Neutral Agent",
      "pills": [
        {"text": "Correct: C (Etomidate) or B (Ketamine 1 mg/kg)", "color": "teal"},
        {"text": "Avoid Propofol / Midaz / Dex", "color": "red"}
      ],
      "vignette": "A <strong>70-year-old female in septic shock</strong> (<strong>hypotensive, unresponsive to fluids</strong>) requires emergency intubation. Which induction agent is most suitable?",
      "options": [
        {"text": "A. Propofol", "correct": false},
        {"text": "B. Ketamine ✓ (Slide 20)", "correct": true},
        {"text": "C. Etomidate ✓ (Most CV-neutral)", "correct": true},
        {"text": "D. Midazolam", "correct": false},
        {"text": "E. Dexmedetomidine", "correct": false}
      ],
      "answerLabel": "✅ Answer & Viva Nuance: Etomidate (C) vs. Ketamine (B)",
      "answerIntro": "",
      "answerItems": [
        "<strong>C — Etomidate (Preferred in Catecholamine-Depleted Shock):</strong> Most hemodynamically neutral induction agent; preserves SVR and myocardial contractility (single-dose adrenal suppression is clinically debated).",
        "<strong>B — Ketamine 1 mg/kg (Dr. Salah's Slide 20 Unstable Protocol):</strong> Supports BP via central sympathetic stimulation — <span class='inline-trap'>⚠️ Caution: in prolonged/catecholamine-depleted septic shock, ketamine's direct myocardial depressant effect can be unmasked!</span>",
        "<strong>Exam Strategy:</strong> State both mechanisms clearly — name <strong>Etomidate (C)</strong> for pure CV neutrality and <strong>Ketamine 1 mg/kg (B)</strong> per the lecture's unstable RSI protocol."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Answers Are Wrong",
      "wrongItems": [
        "<strong>A (Propofol):</strong> Profound arterial/venous vasodilation + myocardial depression → refractory arrest in septic shock.",
        "<strong>D (Midazolam):</strong> Significant hypotension in hypovolemic/vasoplegic shock + slow, unpredictable onset for RSI.",
        "<strong>E (Dexmedetomidine):</strong> Central α₂-agonism causes sympatholysis, bradycardia, and worsening hypotension (and does not provide rapid RSI anesthesia)."
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 3",
      "title": "Right Ventricular Dysfunction (mPAP 50 mmHg)",
      "pills": [
        {"text": "Correct: B (Inhaled NO)", "color": "teal"},
        {"text": "mPAP 50 mmHg = Severe PH/RVD", "color": "red"},
        {"text": "No Fluid Bolus / No High TV", "color": "amber"}
      ],
      "vignette": "A <strong>55-year-old male</strong> with <strong>right ventricular dysfunction (mPAP 50 mmHg)</strong> requires intubation. Which intervention is most critical to prevent peri-intubation collapse?",
      "options": [
        {"text": "A. Empiric fluid bolus", "correct": false},
        {"text": "B. Pulmonary vasodilators (e.g., iNO) ✓", "correct": true},
        {"text": "C. Rapid Sequence Intubation (RSI)", "correct": false},
        {"text": "D. Increase tidal volume", "correct": false},
        {"text": "E. Phenylephrine bolus", "correct": false}
      ],
      "answerLabel": "✅ Answer & Why: B — Pulmonary Vasodilators (Inhaled Nitric Oxide / iNO)",
      "answerIntro": "In severe pulmonary hypertension / RVD (mPAP 50 mmHg), inhaled NO selectively lowers <strong>pulmonary vascular resistance (PVR)</strong> and <strong>RV afterload</strong> without causing systemic hypotension — preventing acute RV distension and leftward septal shift into the LV.",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Answers Are Wrong",
      "wrongItems": [
        "<strong>A (Empiric fluid bolus):</strong> <span class='k-warn'>Lethal trap!</span> Overdistends the failing RV, worsens tricuspid regurgitation, shifts the septum into the LV, and precipitates PEA arrest.",
        "<strong>C (RSI):</strong> Abrupt apnea, hypercapnia, hypoxia, and PPV without pre-induction RV optimization spike PVR.",
        "<strong>D (Increase tidal volume):</strong> High tidal volume spikes transpulmonary pressure and compresses alveolar capillaries, sharply raising PVR.",
        "<strong>E (Phenylephrine bolus):</strong> Pure α₁-agonism can also raise PVR (norepinephrine or vasopressin are preferred systemic pressors in RVD, while iNO directly cuts PVR)."
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 4",
      "title": "Severe Metabolic Acidosis (pH 7.05) & Shock",
      "pills": [
        {"text": "Correct: A (Awake Spontaneous)", "color": "teal"},
        {"text": "pH 7.05 • MAP 55 mmHg", "color": "red"},
        {"text": "Never Give Bicarb or NMBAs Before ETT", "color": "amber"}
      ],
      "vignette": "A <strong>60-year-old woman</strong> with <strong>severe metabolic acidosis (pH 7.05)</strong> and <strong>hypotension (MAP 55 mmHg)</strong> requires intubation. What is the most appropriate intervention?",
      "options": [
        {"text": "A. Awake intubation w/ spontaneous vent ✓", "correct": true},
        {"text": "B. Propofol", "correct": false},
        {"text": "C. NaHCO₃ bolus", "correct": false},
        {"text": "D. BMV with high PEEP", "correct": false},
        {"text": "E. NMBAs", "correct": false}
      ],
      "answerLabel": "✅ Answer & Why: A — Awake Intubation with Spontaneous Ventilation",
      "answerIntro": "Preserves her <strong>life-saving compensatory hyperventilation (CO₂ blow-off)</strong> until the ETT is secured and the ventilator is immediately set to match her high minute ventilation.",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Answers Are Wrong",
      "wrongItems": [
        "<strong>B (Propofol):</strong> Causes catastrophic vasodilation at MAP 55 mmHg and abolishes respiratory drive.",
        "<strong>C (NaHCO₃ bolus):</strong> Reacts via <strong>H⁺ + HCO₃⁻ ↔ H₂O + CO₂</strong>; without high mechanical ventilation to exhale that extra CO₂, intracellular &amp; CSF acidosis worsen immediately while delaying airway control.",
        "<strong>D (BMV with high PEEP):</strong> Crashes venous return/BP in shock and risks gastric insufflation &amp; aspiration.",
        "<strong>E (NMBAs):</strong> <span class='k-warn'>Lethal trap!</span> Abolishes spontaneous hyperventilation before the tube is in → immediate CO₂ retention, pH collapse, hyperkalemia, and cardiac arrest."
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Exam MCQ • Example 5",
      "title": "Full Stomach & Gastroparesis (Aspiration Risk)",
      "pills": [
        {"text": "Correct: B (RSI with NMBAs)", "color": "teal"},
        {"text": "Stable Hemodynamics", "color": "blue"},
        {"text": "DSI = Preox Bridge Only", "color": "amber"}
      ],
      "vignette": "A critically ill patient with a <strong>full stomach and gastroparesis</strong> requires emergency intubation. He is <strong>agitated with stable hemodynamics</strong>. Which approach is best to minimize aspiration risk?",
      "options": [
        {"text": "A. Awake FOI", "correct": false},
        {"text": "B. RSI with NMBAs ✓", "correct": true},
        {"text": "C. Delayed Sequence Intubation (DSI)", "correct": false},
        {"text": "D. HFNO", "correct": false},
        {"text": "E. IV midazolam", "correct": false}
      ],
      "answerLabel": "✅ Answer & Why: B — Rapid Sequence Intubation (RSI) with NMBAs",
      "answerIntro": "With stable hemodynamics and a full stomach/gastroparesis, <strong>RSI with rapid NMBAs</strong> is the gold standard to seal the trachea as fast as possible while preventing bag-mask gastric insufflation, bucking/coughing, and vomiting.",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Answers Are Wrong",
      "wrongItems": [
        "<strong>A (Awake FOI):</strong> Topicalizing an agitated, combative patient's larynx abolishes protective gag/cough reflexes while gagging/agitation promotes active vomiting &amp; aspiration.",
        "<strong>C (DSI):</strong> Used strictly as a preoxygenation bridge when an agitated patient cannot tolerate a preox mask (ketamine → preox → <em>then</em> RSI with NMBAs). Because the stem asks directly how to minimize aspiration risk, <strong>RSI with NMBAs (B)</strong> is the direct anti-aspiration method.",
        "<strong>D (HFNO) &amp; E (IV midazolam):</strong> Neither seals or protects the airway against regurgitation; midazolam risks oversedation, airway obstruction, and aspiration."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Final Clinical Case • 6-Step ABG & Post-Ventilation Arrest",
      "title": "DKA Post-Intubation Refractory Asystole",
      "pills": [
        {"text": "pH 6.98 • PaCO₂ 15", "color": "red"},
        {"text": "AG 30 • ΔΔ = 1 (Pure)", "color": "red"},
        {"text": "K⁺ 6.0 • Glucose 750 • Lactate 20", "color": "amber"},
        {"text": "RR 32 → Vent RR 12 = Fatal", "color": "blue"}
      ],
      "vignette": "<strong>42M diabetic</strong>, POD 4 THA: lethargic, <strong>HR 118, SpO₂ 95% RA, ABP 85/50, Temp 37°C, RR 32</strong>.<br><strong>ABG &amp; Labs:</strong> <strong>pH 6.98</strong>, <strong>PaO₂ 120 RA</strong>, <strong>PaCO₂ 15</strong>, <strong>HCO₃⁻ 6</strong>, BE -22 | <strong>Na⁺ 132, K⁺ 6.0, Cl⁻ 96</strong>, <strong>Glucose 750 mg/dl</strong>, <strong>Lactate 20</strong>, <strong>Cr 2.5</strong>, <strong>Aceto-acetic acid &gt; 10 mmol/L</strong>.<br><strong>Event:</strong> Arrests 20 min later → intubated on default ventilator (<strong>TV 500 mL, RR 12, FiO₂ 0.5</strong>) → <strong>refractory asystole</strong>.",
      "answerLabel": "✅ Answer: Dr. Salah's 6-Step ABG Analysis & Prevention",
      "answerIntro": "",
      "answerItems": [
        "<strong>Clinical:</strong> DKA (glucose 750, aceto-acetic acid &gt; 10) + lactic acidosis (lactate 20) + AKI (Cr 2.5).",
        "<strong>O₂ &amp; Ketones:</strong> ↑ PaO₂ (120 RA) from Kussmaul hyperventilation (RR 32) &amp; Bohr effect; ↑ ketones → DKA.",
        "<strong>pH:</strong> ↓ pH <strong>6.98</strong> → Severe Acidosis.",
        "<strong>Winter's Formula:</strong> (1.5 × 6) + 8 ± 2 = <strong>17 ± 2 (15–19 mmHg)</strong>; actual PaCO₂ <strong>15</strong> → Pure compensatory hyperventilation.",
        "<strong>Anion Gap:</strong> 132 − (96 + 6) = <strong>30 mmol/L</strong> → Wide-AG Metabolic Acidosis.",
        "<strong>Delta-Delta:</strong> (30 − 12) / (24 − 6) = <strong>18 / 18 = 1</strong> → <strong>Pure wide-AG acidosis</strong> (no mixed NAGMA/alkalosis). <span class='inline-pearl'>★ Prevention: Aggressive DKA Rx + avoid apnea + match pre-intubation MV immediately (RR 24–30/min, TV 6–8 mL/kg IBW, avoid auto-PEEP) targeting PaCO₂ 15.</span>"
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Default Ventilation (TV 500 mL, RR 12) Caused Refractory Asystole",
      "wrongItems": [
        "<strong>Lost Compensatory MV:</strong> Default <strong>MV 6 L/min</strong> (500 mL × RR 12) failed Kussmaul RR 32 (PaCO₂ 15) → acute CO₂ retention.",
        "<strong>pH Crash &amp; ↑ K⁺:</strong> Rising PaCO₂ plunged pH &lt;&lt; 6.98 → myocardial depression, vasoplegia &amp; acute K⁺ surge atop <strong>K⁺ 6.0 mmol/L</strong>.",
        "<strong>PPV + Hypovolemia (ABP 85/50):</strong> Positive-pressure ventilation abruptly cut venous return in depleted DKA → refractory asystole."
      ],
      "image": null
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Parameter / Concept", "High-Yield Numbers, Cutoffs & Doses"],
      "rows": [
        ["<strong>Anatomical Difficult Intubation</strong>", "Mallampati III/IV (Sens <strong>39%</strong>, Spec <strong>86%</strong>) • TMD <strong>&lt; 6 cm</strong> (38%, 83%) • SMD <strong>&lt; 12 cm</strong> (62%, 100%) • Inter-incisor gap <strong>&lt; 3 cm</strong> (67%, 99%) • ULBT inability (52%, 84%)"],
        ["<strong>Difficult Mask / LMA Ventilation</strong>", "Neck circumference <strong>&gt; 40 cm (F)</strong> or <strong>&gt; 42 cm (M)</strong> • Upper airway mass/pathology • Edentulous, facial hair, elderly (<strong>MOANS</strong>)"],
        ["<strong>MACOCHA Score</strong><br>(Max 12, Sens 73%)", "Mallampati III/IV (<strong>5</strong>) • Apnea/OSA (<strong>2</strong>) • Cervical immobility (<strong>1</strong>) • Opening &lt; 3 cm (<strong>1</strong>) • Coma GCS &lt; 8 (<strong>1</strong>) • Hypoxemia SpO₂ &lt; 80% (<strong>1</strong>) • Anesthesiologist absent (<strong>1</strong>). <span class='k-warn'>Cutoff &gt; 2</span>"],
        ["<strong>Vasopressor Triggers</strong><br>(Pre-Induction)", "<strong>MAP &lt; 65 mmHg</strong> • Fluid intolerance • <strong>ADP &lt; 40 mmHg</strong> • <strong>Diastolic Shock Index (HR/DBP) ≥ 3</strong> • Stand-by diluted adrenaline <strong>5–10 mcg</strong> bolus"],
        ["<strong>Preoxygenation &amp; Apneic O₂</strong>", "<strong>3–5 min</strong> or <strong>EtO₂ ≥ 92%</strong> • Ear-to-sternal-notch ramping (Reverse Trendelenburg in C-spine injury) • Traditional 10–15 L/min • HFNO <strong>40–60 L/min</strong> • Apneic O₂ <strong>15 L/min NC</strong>"],
        ["<strong>DSI vs. RSI Drugs</strong>", "<strong>DSI:</strong> Ketamine <strong>0.2 mg/kg</strong> increments (or dexmedetomidine) → Preox 3 min → SCh <strong>1.5 mg/kg</strong><br><strong>RSI:</strong> Preox 3–5 min → Ketamine <strong>1–1.5 mg/kg</strong> (unstable) or Propofol <strong>1 mg/kg</strong> (stable) ± Fentanyl <strong>3–5 mcg/kg</strong> ± Lidocaine <strong>1.5 mg/kg</strong> → SCh <strong>1.5 mg/kg</strong> / Roc <strong>0.9 mg/kg</strong> / Cis <strong>0.15 mg/kg</strong>"],
        ["<strong>Awake FOI Indications in PDA</strong>", "1. Expected <strong>CICV</strong> • 2. <strong>Refractory hypoxemia</strong> • 3. <strong>Severe metabolic acidosis</strong>"],
        ["<strong>DKA ABG Formulas</strong>", "<strong>Winter's:</strong> PaCO₂ = (1.5 × HCO₃⁻) + 8 ± 2 • <strong>AG</strong> = Na⁺ − (Cl⁻ + HCO₃⁻) • <strong>ΔΔ</strong> = ΔAG / ΔHCO₃⁻ (1 = pure wide-AG acidosis)"]
      ]
    }
  ]
};
