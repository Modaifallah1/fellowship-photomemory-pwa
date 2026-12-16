window.LEC_DATA = {
  "id": "lec04",
  "num": 4,
  "day": 1,
  "title": "Lecture 04 — Understanding Vital Signs in High-Risk",
  "subtitle": "Surgical Patients",
  "pages": [
    {
      "kind": "topic",
      "kicker": "ICU Physiology • Core Vital Signs",
      "title": "Homeostasis, 5 Core ICU Vital Signs & Significance Rule",
      "pills": [
        {
          "text": "5 Core ICU Vital Signs",
          "color": "blue"
        },
        {
          "text": "V/S #1: Neuro / Pain",
          "color": "teal"
        },
        {
          "text": "Persistent = Disturbance",
          "color": "red"
        }
      ],
      "anchor": "<strong>Homeostasis</strong> maintains the internal physiological environment within a narrow range, and any <strong>significant, persistent vital sign abnormality</strong> signals active homeostatic failure rather than benign artifact.",
      "blocks": [
        {
          "type": "card",
          "label": "The 5 Core ICU Vital Signs (Read as an Integrated Pattern)",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Consciousness / Sedation / Pain:</strong> Neurological &amp; comfort status <span class='inline-pearl'>★ Sits at #1 because cerebral perfusion &amp; sympathetic drive reflect DO₂ vs. VO₂ — agitation or obtundation frequently precedes BP collapse!</span>",
            "<strong>Pulse Rate / SpO₂%:</strong> Heart rate, cardiac rhythm, and oxygenation.",
            "<strong>Arterial Blood Pressure (ABP):</strong> Organ perfusion pressure.",
            "<strong>Respiratory Rate &amp; Pattern:</strong> Ventilation and work of breathing.",
            "<strong>Temperature:</strong> Thermoregulation &amp; sepsis marker."
          ]
        },
        {
          "type": "card",
          "label": "Significance & Pattern Rule",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Transient vs. Persistent:</strong> Transient dips may be artifact; a <strong>significant and persistent</strong> abnormality demands full workup and intervention.",
            "<strong>Integrated Reading:</strong> Always interpret vital signs together (BP + HR + mentation + periphery + urine output + lactate) — never as isolated cuff/monitor numbers."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Neurological Assessment",
      "title": "AVPU Rapid Triage & Glasgow Coma Scale Mapping",
      "pills": [
        {
          "text": "A=15 • V=13",
          "color": "teal"
        },
        {
          "text": "P=8 • U=6",
          "color": "red"
        },
        {
          "text": "GCS ≤ 8 → Intubate",
          "color": "red"
        }
      ],
      "anchor": "The 4-tier <strong>AVPU</strong> bedside scale maps directly onto approximate <strong>Glasgow Coma Scale scores (15 down to 6)</strong> — with a drop to <strong>P (GCS 8)</strong> marking loss of protective airway reflexes.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "AVPU Category",
            "Bedside Clinical Response",
            "Approx. GCSS",
            "Airway Action"
          ],
          "rows": [
            [
              "<strong>A — Awake</strong>",
              "Spontaneously awake &amp; alert",
              "<span class='k-num'>15</span>",
              "Intact airway reflexes"
            ],
            [
              "<strong>V — Verbal</strong>",
              "Responds only to verbal stimulus",
              "<span class='k-blue'>13</span>",
              "Close monitoring"
            ],
            [
              "<strong>P — Pain</strong>",
              "Responds only to painful stimulus",
              "<span class='k-warn'>8</span>",
              "<strong>Airway red flag (GCS ≤ 8 → intubate / protect)</strong>"
            ],
            [
              "<strong>U — Unresponsive</strong>",
              "No response to any stimulus",
              "<span class='k-warn'>6</span>",
              "Immediate airway protection"
            ]
          ],
          "highlightRows": [
            2,
            3
          ]
        },
        {
          "type": "card",
          "label": "Formal GCS & Post-Op Trap",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Follow-Up Scoring:</strong> Transition to formal GCS (E1–4, V1–5, M1–6 = <strong>3–15</strong>) in non-intubated patients.",
            "<strong>⚠️ Residual Anesthesia Trap:</strong> Never attribute post-op <strong>P (GCS 8)</strong> to residual anesthesia without immediately verifying airway patency, SpO₂, PaCO₂, blood glucose, and hemodynamics!"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ICU Sedation • PADIS Window",
      "title": "Richmond Agitation-Sedation Scale (RASS +4 to -5)",
      "pills": [
        {
          "text": "Spontaneous Target: 0",
          "color": "teal"
        },
        {
          "text": "MV Target: 0 to -1 (-2)",
          "color": "blue"
        },
        {
          "text": "10-Sec Eye Contact Rule",
          "color": "amber"
        },
        {
          "text": "Avoid Deep -4 / -5",
          "color": "red"
        }
      ],
      "anchor": "<strong>RASS</strong> spans <strong>+4 (combative) to -5 (unarousable)</strong>; target <strong>0</strong> in spontaneously breathing patients and <strong>0 to -1 (light -1 to -2)</strong> on mechanical ventilation, strictly avoiding deep sedation (-4/-5) outside specific indications.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Score",
            "Term",
            "Bedside Description"
          ],
          "rows": [
            [
              "<strong>+4</strong>",
              "Combative",
              "Violent; immediate danger to staff"
            ],
            [
              "<strong>+3</strong>",
              "Very agitated",
              "Pulls/removes tubes or catheters; aggressive"
            ],
            [
              "<strong>+2</strong>",
              "Agitated",
              "Frequent nonpurposeful movement / ventilator dyssynchrony"
            ],
            [
              "<strong>+1</strong>",
              "Restless",
              "Anxious/apprehensive; non-aggressive movement"
            ],
            [
              "<strong>0</strong>",
              "<span class='k-num'>Alert &amp; calm</span>",
              "Spontaneously pays attention to caregiver (<strong>Spontaneous Target</strong>)"
            ],
            [
              "<strong>-1</strong>",
              "<span class='k-num'>Drowsy</span>",
              "Sustained (<strong>&gt; 10 sec</strong>) eye contact to voice (<strong>MV Preferred Target: 0 to -1</strong>)"
            ],
            [
              "<strong>-2</strong>",
              "Light sedation",
              "Brief (<strong>&lt; 10 sec</strong>) eye contact to voice (acceptable light MV target)"
            ],
            [
              "<strong>-3</strong>",
              "Moderate sedation",
              "Movement (no eye contact) to voice"
            ],
            [
              "<strong>-4</strong>",
              "<span class='k-warn'>Deep sedation</span>",
              "No voice response; movement to physical stimulus"
            ],
            [
              "<strong>-5</strong>",
              "<span class='k-warn'>Unarousable</span>",
              "No response to voice or physical stimulation"
            ]
          ],
          "highlightRows": [
            4,
            5
          ]
        },
        {
          "type": "card",
          "label": "Deep Sedation Harm & Valid Exceptions",
          "tone": "amber",
          "ordered": false,
          "items": [
            "<strong>Why Avoid -4 / -5:</strong> Prolongs mechanical ventilation, triggers delirium, depresses BP, and increases mortality.",
            "<strong>Valid -4 / -5 Exceptions:</strong> Severe ARDS on NMBAs/prone ventilation, refractory raised ICP, status epilepticus, and targeted temperature management (TTM)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Neuro-ICU Differential",
      "title": "Acute ICU Altered Consciousness — '3 S' & Surgical Causes",
      "pills": [
        {
          "text": "3 S: Sepsis / Seizure / Stroke",
          "color": "red"
        },
        {
          "text": "TURP = ↓ Na⁺ Coma",
          "color": "amber"
        },
        {
          "text": "Long-Bone = Fat Embolism",
          "color": "blue"
        }
      ],
      "anchor": "The 3 leading causes of acute ICU altered consciousness are the <strong>'3 S' — Sepsis, Seizure, and Stroke</strong> — paired with operation-specific neurological complications.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Surgical Procedure",
            "Specific Neurological Complications"
          ],
          "rows": [
            [
              "<strong>Cardiac surgery</strong>",
              "Stroke, delirium, brachial plexus injury, phrenic nerve injury"
            ],
            [
              "<strong>Carotid vascular</strong>",
              "Stroke, cranial nerve injuries (RLN, IX, XII, VII), seizures"
            ],
            [
              "<strong>Aortic vascular</strong>",
              "Stroke, <strong>paraplegia</strong> (spinal cord ischemia)"
            ],
            [
              "<strong>Peripheral vascular</strong>",
              "Delirium"
            ],
            [
              "<strong>Heart transplant</strong>",
              "Stroke"
            ],
            [
              "<strong>Liver transplant</strong>",
              "Encephalopathy, seizures (tacrolimus/cyclosporine/PRES), CNS infection, ICH, GBS, central pontine myelinolysis (CPM from rapid Na⁺ shift)"
            ],
            [
              "<strong>Renal transplant</strong>",
              "Stroke, CNS infection, femoral neuropathy"
            ],
            [
              "<strong>Urologic (TURP)</strong>",
              "<strong>Seizures &amp; coma</strong> (acute dilutional hyponatremia — TURP syndrome from hypotonic glycine/sorbitol)"
            ],
            [
              "<strong>ENT surgery</strong>",
              "RLN injury, stroke, delirium"
            ],
            [
              "<strong>Ortho — Spine</strong>",
              "Myelopathy, radiculopathy, epidural abscess, meningitis"
            ],
            [
              "<strong>Ortho — Hip/Knee &amp; Long-bone</strong>",
              "Delirium (<strong>fat embolism</strong>)"
            ]
          ],
          "highlightRows": [
            2,
            5,
            7
          ]
        },
        {
          "type": "card",
          "label": "Agitation Sedation Trap",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>⚠️ Exclude Reversible Drivers Before Sedating RASS +2/+3:</strong> Always check hypoxemia, hypercapnia, hypoglycemia, sepsis, stroke, urinary retention, TURP hyponatremia, and fat embolism first!"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ICU Comfort & Analgosedation",
      "title": "Pain Scoring — Conscious (NRS) vs. Mechanically Ventilated",
      "pills": [
        {
          "text": "NRS 1–3 / 4–6 / 7–10",
          "color": "teal"
        },
        {
          "text": "MV: VAS & Faces (0–10)",
          "color": "blue"
        },
        {
          "text": "BPS ≥ 5 / CPOT ≥ 3",
          "color": "amber"
        }
      ],
      "anchor": "Conscious ICU patients self-report via the <strong>0–10 Numerical Rating Scale (NRS)</strong>, interactive ventilated patients use <strong>VAS or Faces scales</strong>, and non-communicative sedated patients require behavioral tools (<strong>BPS / CPOT</strong>).",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Conscious & Interactive MV Scales",
            "ordered": false,
            "items": [
              "<strong>NRS (Conscious, 0–10):</strong> <strong>0</strong> None • <strong>1–3</strong> Mild • <strong>4–6</strong> Moderate • <strong>7–10</strong> Severe pain.",
              "<strong>VAS (MV / Non-Verbal, 0–10):</strong> Shaded continuum from No pain (0) to Worst pain ever (10).",
              "<strong>Faces Pain Scale (0–10):</strong> 0 No pain → 1 Very mild → 2 Discomforting → 3 Tolerable → 4 Distressing → 5 Very distressing → 6 Intense → 7 Very intense → 8 Utterly horrible → 9 Excruciating unbearable → 10 Unimaginable unspeakable."
            ]
          },
          "right": {
            "label": "Deeply Sedated / Non-Communicative",
            "ordered": false,
            "items": [
              "<strong>BPS (Behavioral Pain Scale, 3–12):</strong> Significant pain <strong>≥ 5</strong>.",
              "<strong>CPOT (Critical-Care Pain Observation Tool, 0–8):</strong> Significant pain <strong>≥ 3</strong>.",
              "<strong>Analgosedation Rule:</strong> <span class='inline-pearl'>★ Always treat pain first before escalating sedatives!</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pulse Rate & Hemodynamics",
      "title": "Postoperative Tachycardia — 3 Mechanistic Classes & Causes",
      "pills": [
        {
          "text": "CO = HR × SV",
          "color": "blue"
        },
        {
          "text": "Compensatory CI < 2.2",
          "color": "red"
        },
        {
          "text": "Reactionary CI ≥ 2.5",
          "color": "amber"
        },
        {
          "text": "Top 3 = Bleeding ×3",
          "color": "red"
        }
      ],
      "anchor": "Perioperative <strong>O₂-debt</strong> drives morbidity and mortality; because <strong>CO = HR × SV</strong>, sinus tachycardia signals stress across <strong>3 mechanistic types</strong> — with <strong>bleeding occupying the top 3 causes</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Tachycardia Type",
            "Mechanism",
            "Cardiac Index (Normal 2.5–4.0)"
          ],
          "rows": [
            [
              "<strong>1. Compensatory</strong>",
              "↓ Stroke Volume (↓ DO₂) in hemorrhage/tamponade; HR rises to defend CO",
              "<span class='k-warn'>CI &lt; 2.2 L/min/m²</span>"
            ],
            [
              "<strong>2. Reactionary</strong>",
              "SIRS (↑ VO₂) / hyperdynamic metabolic demand (early sepsis, fever, pain)",
              "Normal or <strong>&gt; 2.5 L/min/m²</strong>"
            ],
            [
              "<strong>3. Drug-Induced</strong>",
              "Sympathomimetics, anticholinergics, bronchodilators",
              "Variable"
            ]
          ],
          "highlightRows": [
            0
          ]
        },
        {
          "type": "card",
          "label": "Differential Priority Order (Examiner Gold Answer)",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Top 3 Causes:</strong> <strong>1. Bleeding • 2. Bleeding • 3. Bleeding</strong>",
            "<strong>Then Exclude:</strong> Hypovolemia/dehydration • Myocardial dysfunction • Sepsis • Fever • Hypoxemia • PE • Severe anemia • Anxiety/delirium/agitation • Withdrawal (opiates, alcohol) • Thyrotoxicosis • Sympathomimetics."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pulse Rate • Crisis & Traps",
      "title": "Sinus Tachycardia Beta-Blocker Trap & The 'Lethal Trio'",
      "pills": [
        {
          "text": "> 110 bpm Ominous (Elderly)",
          "color": "red"
        },
        {
          "text": "NEVER Blind β-Blocker!",
          "color": "red"
        },
        {
          "text": "Exception: Thyrotoxicosis",
          "color": "teal"
        },
        {
          "text": "Lethal Trio = Arrest Risk",
          "color": "amber"
        }
      ],
      "anchor": "<strong>Never treat unexplained sinus tachycardia with an IV beta-blocker</strong> — abolishing compensatory HR crashes cardiac output in occult hemorrhage or tamponade, with <strong>thyrotoxicosis</strong> as the classic exception.",
      "blocks": [
        {
          "type": "card",
          "label": "Beta-Blocker Rule & Lethal Trio Protocol",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Elderly / CAD Risk:</strong> Sinus tachycardia <strong>&gt; 110 bpm</strong> in elderly/CAD patients slashes diastole and triggers subendocardial ischemia — yet giving esmolol before confirming adequate preload, perfusion, O₂, and analgesia destroys CO (= HR × SV) and precipitates arrest!",
            "<strong>Classic Exception:</strong> <strong>Thyrotoxicosis / thyroid storm</strong> (β-blockers blunt adrenergic hypersensitivity &amp; T4→T3 conversion).",
            "<strong>The 'Lethal Trio':</strong> <strong>Tachycardia + Hypotension + Tachypnea</strong> = impending cardiovascular collapse / arrest → immediate ABC resuscitation + bedside POCUS."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Perioperative Arrhythmia",
      "title": "Perioperative Atrial Fibrillation (AF) — Rates, Triggers & Control",
      "pills": [
        {
          "text": "Atrial 400–500 / min",
          "color": "blue"
        },
        {
          "text": "Ventricular 140–180 / min",
          "color": "red"
        },
        {
          "text": "Atrial Kick 15–30%",
          "color": "amber"
        }
      ],
      "anchor": "<strong>Perioperative AF</strong> fires at <strong>400–500/min atrially</strong> with a <strong>140–180/min ventricular response</strong> — slashing diastolic filling time, atrial kick, and coronary perfusion to risk pulmonary edema or MI.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Triggers & Hemodynamic Impact",
            "ordered": false,
            "items": [
              "<strong>High Sympathetic Tone:</strong> Stress, hypovolemia, pain, drugs, hypoxemia.",
              "<strong>Sudden ↓ Venous Return:</strong> Valsalva maneuver or positive pressure ventilation (PPV).",
              "<strong>Less Common Triggers:</strong> PE, myocardial ischemia, new sepsis, ↓ K⁺ / ↓ Mg²⁺, acid–base shifts.",
              "<strong>Hemodynamic Collapse:</strong> ↓ Diastolic time + loss of <strong>15–30% atrial kick</strong> + ↓ coronary perfusion → <strong>pulmonary edema &amp;/or MI</strong>."
            ]
          },
          "right": {
            "label": "Urgency of Rate Control",
            "ordered": false,
            "items": [
              "<strong>Ventricular Rate Control Is Mandatory:</strong>",
              "<strong>Cardiac Patients:</strong> <span class='k-warn'>Urgent</span> rate/rhythm control (poorly tolerated).",
              "<strong>Non-Cardiac Patients (Stable):</strong> <span class='k-blue'>Non-urgent</span> — correct K⁺/Mg²⁺, volume, pain, and hypoxia first.",
              "<strong>Hemodynamically Unstable:</strong> Immediate synchronized <strong>DC cardioversion</strong>."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pulse Oximetry • ICU Targets",
      "title": "Hypoxemia Definition, Safe SpO₂ Window & Clinical Exceptions",
      "pills": [
        {
          "text": "Hypoxemia: SpO₂ < 90% RA",
          "color": "red"
        },
        {
          "text": "Standard Target: 92–96%",
          "color": "teal"
        },
        {
          "text": "Hypercapnic: 88–92%",
          "color": "amber"
        },
        {
          "text": "Chronic COPD: 80–85%",
          "color": "blue"
        }
      ],
      "anchor": "<strong>Hypoxemia</strong> is <strong>SpO₂ &lt; 90% on room air</strong> (or O₂ needed for ≥ 92%, or <strong>S/F ≤ 315</strong>); the standard critically ill target is <strong>92%–96% at the lowest FiO₂</strong>, lowered in hypercapnic risk, ARDS, and chronic COPD.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Patient Population",
            "Target SpO₂%",
            "Clinical Rationale & Mechanism"
          ],
          "rows": [
            [
              "<strong>Standard critically ill</strong> (no CO₂ risk)",
              "<span class='k-num'>92% – 96%</span>",
              "Prevents hypoxemia (&lt; 92%) &amp; hyperoxia (&gt; 96%) at lowest FiO₂"
            ],
            [
              "<strong>Hypercapnic failure risk</strong>",
              "<strong>88% – 92%</strong>",
              "Avoids worsening hypercapnia / CO₂ narcosis (blunted hypoxic drive, Haldane effect, loss of HPV)"
            ],
            [
              "<strong>ARDS</strong>",
              "<strong>88% – 95%</strong> (88% ok)",
              "Minimizes barotrauma &amp; O₂ toxicity from high FiO₂ / PEEP"
            ],
            [
              "<strong>Chronic hypoxia</strong> (COPD, OHS, R→L shunt)",
              "<strong>80% – 85%</strong> tolerable",
              "Hypoxic respiratory drive dependence"
            ],
            [
              "<strong>SpO₂ &gt; 96% (97–100%)</strong>",
              "Accepted ONLY if",
              "Breathing room air OR documented <strong>PaO₂ &lt; 200 mmHg</strong>"
            ]
          ],
          "highlightRows": [
            0,
            1
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Oxygen Toxicity • Physiology",
      "title": "Hyperoxia Harm, SpO₂ ≥ 98% Blind Spot & Evolutionary Paradox",
      "pills": [
        {
          "text": "Harm: P/F ≤ 300 or PaO₂ > 200",
          "color": "red"
        },
        {
          "text": "SpO₂ ≥ 98% Blind Spot",
          "color": "amber"
        },
        {
          "text": "No Defense vs Hyperoxia",
          "color": "blue"
        }
      ],
      "anchor": "Both <strong>hypoxemia (P/F ≤ 300)</strong> and <strong>hyperoxia (PaO₂ &gt; 200 mmHg)</strong> increase mortality; because humans evolved defenses strictly against hypovolemia and hypoxemia, <strong>hypervolemia and hyperoxia are iatrogenic</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Why SpO₂ > 96% Harms & The Evolutionary Paradox",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Zero Gain &gt; 96%:</strong> Non-hypoxemic patients gain no benefit from supplemental O₂; above SpO₂ 96% (PaO₂ &gt; 80 mmHg), high FiO₂/PEEP causes only toxicity.",
            "<strong>SpO₂ ≥ 98% Blind Spot:</strong> On the flat upper ODC, SpO₂ ≥ 98% hides extreme hyperoxia — PaO₂ may be <strong>≥ 200 mmHg (up to 700 mmHg on FiO₂ 1.0)</strong>!",
            "<strong>Hyperoxic Injury Mechanisms:</strong> Absorption atelectasis, ROS alveolar-capillary injury, coronary &amp; cerebral vasoconstriction (worsening regional DO₂ in ACS/post-arrest), and higher mortality at PaO₂ &gt; 200–300 mmHg.",
            "<strong>Evolutionary Paradox:</strong> Humans evolved physiological defenses for <strong>hypovolemia and hypoxemia</strong> — NOT hypervolemia or hyperoxia."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Oxygen Delivery Physiology",
      "title": "The DO₂ Equation, Low-SpO₂ Compensation & 2 Failure Modes",
      "pills": [
        {
          "text": "Normal DO₂ ≈ 1000 mL/min",
          "color": "teal"
        },
        {
          "text": "CaO₂ ≈ 20 mL/dL × CO 5 L",
          "color": "blue"
        },
        {
          "text": "Fails: Fixed CO or AMI",
          "color": "red"
        }
      ],
      "anchor": "<strong>DO₂ = CaO₂ × CO = [(Hb × 1.34 × SaO₂) + (PaO₂ × 0.003)] × (SV × HR) ≈ 1000 mL/min</strong>; hypoxemia is compensated by raising <strong>cardiac output</strong>, which fails when CO is fixed or myocardial VO₂ surges cannot be tolerated.",
      "blocks": [
        {
          "type": "card",
          "label": "Determinants, Math & Failure of Compensation",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Formula &amp; Math:</strong> Hb 15 × 1.34 × 0.98 ≈ 19.7 + (100 × 0.003 = 0.3) = <strong>20 mL O₂/dL × 5 L/min = 1000 mL/min</strong> (raising Hb 7→14 boosts DO₂ far more than PaO₂ 100→500; O₂-debt = ↓ DO₂ and/or ↑ VO₂).",
            "<strong>Major Determinants:</strong> <strong>SpO₂% (SaO₂%), Hemoglobin, and Cardiac Output (CO)</strong>.",
            "<strong>Physiological Compensation for Low SpO₂%:</strong> Increase CO (↑ SV and/or ↑ HR).",
            "<strong>2 Conditions Where Compensation Fails:</strong><br>1. <strong>Unable to ↑ CO:</strong> Fixed low CO (severe AS/MS, severe LV failure, tamponade, heavy β-blockade).<br>2. <strong>Unable to tolerate ↑ CO:</strong> <strong>Myocardial infarction / ischemia (MI)</strong> — tachycardia/high CO spikes myocardial VO₂."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Oxygen Transport • Curve & Ratios",
      "title": "Oxyhemoglobin Dissociation Curve (ODC), Knee 90/60 & P/F–S/F",
      "pills": [
        {
          "text": "ODC Knee: 90% / 60 mmHg",
          "color": "red"
        },
        {
          "text": "Normal P50 = 27 mmHg",
          "color": "blue"
        },
        {
          "text": "≤90%: PaO₂ = SaO₂ − 30",
          "color": "teal"
        }
      ],
      "anchor": "The <strong>ODC</strong> pivots at the <strong>90% SaO₂ / 60 mmHg PaO₂ 'knee'</strong> (with normal <strong>P50 = 27 mmHg</strong>) — shifting left or right with 4 variables (<strong>pH, PaCO₂, Temp, 2,3-DPG</strong>) and tracking P/F to S/F ratios.",
      "blocks": [
        {
          "type": "card",
          "label": "Left vs. Right ODC Shifts & Bedside Formula",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Left Shift (↑ Hb affinity, ↓ tissue unloading):</strong> ↓ Temp, ↓ 2,3-DPG (stored blood), ↓ [H⁺] (alkalosis / ↓ PaCO₂), carbon monoxide (CO).",
            "<strong>Right Shift (↓ Hb affinity, ↑ tissue unloading — Bohr effect):</strong> ↑ Temp, ↑ 2,3-DPG, ↑ [H⁺] (acidosis / ↑ PaCO₂).",
            "<strong>Quick PaO₂ Rule (at SaO₂ ≤ 90%):</strong> <strong>PaO₂ ≈ SaO₂ − 30</strong>."
          ]
        },
        {
          "type": "table",
          "headers": [
            "SpO₂%",
            "PaO₂ (mmHg)",
            "Clinical Stage / Correlation",
            "P/F Ratio",
            "S/F Ratio"
          ],
          "rows": [
            [
              "<strong>100%</strong>",
              "700 (100% O₂)",
              "No SpO₂–PaO₂ correlation (flat hyperoxia blind spot)",
              "300",
              "315"
            ],
            [
              "<strong>97.5%</strong>",
              "100",
              "Normal arterial oxygenation",
              "200",
              "235"
            ],
            [
              "<strong>95%</strong>",
              "80",
              "&lt; 95% / &lt; 80 = Mild hypoxemia",
              "150",
              "180"
            ],
            [
              "<strong>90%</strong>",
              "<span class='k-warn'>60</span>",
              "<strong>&lt; 90% / &lt; 60 = Moderate hypoxemia (ODC Knee)</strong>",
              "100",
              "150"
            ],
            [
              "<strong>80%</strong>",
              "50",
              "&lt; 80% / &lt; 50 = Cyanosis",
              "—",
              "—"
            ],
            [
              "<strong>75%</strong>",
              "40",
              "&lt; 75% / &lt; 40 = Severe hypoxemia",
              "—",
              "—"
            ],
            [
              "<strong>50%</strong>",
              "<span class='k-blue'>27</span>",
              "<strong>P50</strong> (no correlation &lt; 75%)",
              "—",
              "—"
            ]
          ],
          "highlightRows": [
            3,
            6
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec04_p13_i1.jpg",
          "caption": "Oxyhemoglobin Dissociation Curve (ODC): P50 = 27 mmHg, 90%/60 knee, and left vs. right shift determinants."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Oxygen Physiology • Supply Dependency",
      "title": "Critical DO₂ (4-Stage Shift) & Why SpO₂ Misses Hypoventilation",
      "pills": [
        {
          "text": "Healthy Crit DO₂ ≈ 300 mL/m",
          "color": "teal"
        },
        {
          "text": "Below Crit → ↑ Lactate",
          "color": "red"
        },
        {
          "text": "PetCO₂ / PaCO₂ Mandatory",
          "color": "amber"
        }
      ],
      "anchor": "Below <strong>Critical DO₂ (~300 mL/min healthy)</strong>, O₂ extraction maxes out and VO₂ turns supply-dependent (anaerobic ↑ lactate) — shifting right and up across HF, anemia, and MODS — while <strong>SpO₂ has ZERO correlation with ventilation</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Critical DO₂ 4-Stage Shift (Right & Up)",
            "ordered": true,
            "items": [
              "<strong>Healthy subjects:</strong> Lowest Critical DO₂ (~300 mL/min), steepest O₂ER.",
              "<strong>Heart failure (HF):</strong> Flatter O₂ER slope → higher Critical DO₂.",
              "<strong>Anemia + Heart failure:</strong> Further flattening → higher threshold.",
              "<strong>Anemia + HF + MODS:</strong> ↑ resting VO₂ + microcirculatory dysoxia → highest Critical DO₂ (minimal reserve before lactic acidosis)."
            ]
          },
          "right": {
            "label": "SpO₂ vs. Ventilation Standard of Care",
            "ordered": false,
            "items": [
              "<strong>No SpO₂–Ventilation Correlation:</strong> Continuous <strong>PetCO₂ and/or PaCO₂</strong> monitoring is mandatory in all critically ill patients.",
              "<span class='inline-trap'>⚠️ Deadly Post-Op Trap: An opioid-sedated patient on 4 L/min O₂ can display SpO₂ 99% while severely hypoventilating at PaCO₂ 85 mmHg right up to arrest!</span>"
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec04_p14_i1.jpg",
          "caption": "Critical DO₂ curve: progressive rightward/upward shift from Healthy → HF → Anemia+HF → Anemia+HF+MODS."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hypoxemia Workup",
      "title": "Hypoxemia Algorithm — Alveolar Gas Equation, CXR/LUS, Echo & ScvO₂",
      "pills": [
        {
          "text": "1st Split: P(A-a)O₂",
          "color": "blue"
        },
        {
          "text": "Normal A-a = Hypovent.",
          "color": "teal"
        },
        {
          "text": "Wide A-a → CXR → Echo → ScvO₂",
          "color": "amber"
        }
      ],
      "anchor": "Diagnose low SpO₂/PaO₂ systematically by calculating <strong>P(A-a)O₂</strong> via the alveolar gas equation: a <strong>normal gradient proves hypoventilation</strong>, whereas a <strong>wide gradient</strong> isolates shunt or V/Q mismatch via CXR/LUS, Echo, and ScvO₂%.",
      "blocks": [
        {
          "type": "card",
          "label": "Stepwise Hypoxemia Algorithm",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Alveolar Gas Equation:</strong> <strong>PAO₂ = FiO₂(BP − PH₂O) − (PaCO₂ / RQ)</strong> → <strong>P(A-a)O₂ = PAO₂ − PaO₂</strong>.",
            "<strong>Normal P(A-a)O₂:</strong> ↓ PAO₂ (<strong>Hypoventilation</strong>) → check ↑ PaCO₂.",
            "<strong>Wide P(A-a)O₂:</strong> Shunt (low CO, cirrhosis, vasodilators, true anatomic shunt) vs. V/Q mismatch (ARDS, COPD):<br>• <strong>Check CXR / Lung US:</strong> Abnormal → parenchymal/pleural disease (ARDS, COPD, pneumonia, pulmonary edema).<br>• <strong>If CXR/LUS Normal → Echo:</strong> Rule out PE and Right-to-Left shunt (ASD); if absent → vasodilators or advanced cirrhosis (hepatopulmonary syndrome).<br>• <strong>Check ScvO₂%:</strong> ≥ 70% OK • <strong>&lt; 70% → check Hb &amp; CO</strong> (across any shunt, low CO or anemia drops venous O₂ and drags arterial PaO₂ down further)."
          ]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Clinical Calculation • Alveolar Gas Equation",
      "title": "Bedside P(A-a)O₂ Calculation (PaO₂ 48, PaCO₂ 80 on Room Air)",
      "pills": [
        {
          "text": "PAO₂ = 50 mmHg",
          "color": "blue"
        },
        {
          "text": "P(A-a)O₂ = 2 mmHg (Normal)",
          "color": "teal"
        },
        {
          "text": "Pure Hypoventilation",
          "color": "red"
        }
      ],
      "vignette": "Room-air postoperative patient (<strong>FiO₂ 0.21, BP 760, PH₂O 46, RQ 0.8</strong>) has <strong>PaO₂ 48 mmHg and PaCO₂ 80 mmHg</strong>. Determine the exact mechanism of hypoxemia.",
      "answerLabel": "✅ Step-by-Step Calculation & Diagnosis",
      "answerIntro": "<strong>Mechanism:</strong> <strong>Pure hypercapnic hypoventilation</strong> (normal room-air P(A-a)O₂ &lt; 10–15 mmHg or Age/4 + 4; completely excludes shunt and V/Q mismatch).",
      "answerItems": [
        "<strong>Step 1 — PAO₂:</strong> 0.21 × (760 − 46) − (80 / 0.8) = 150 − 100 = <strong>50 mmHg</strong>.",
        "<strong>Step 2 — P(A-a)O₂ Gradient:</strong> 50 − 48 = <strong>2 mmHg</strong> (Normal).",
        "<strong>Step 3 — Targeted Therapy:</strong> Restore alveolar ventilation immediately (naloxone, sugammadex/neostigmine, airway/ventilatory support) — not supplemental O₂ alone!"
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Blaming Pneumonia / PE / Shunt or Giving O₂ Alone Fails",
      "wrongItems": [
        "<strong>Assuming Intrapulmonary Shunt or V/Q Mismatch (ARDS/PE/Pneumonia):</strong> Any parenchymal or vascular shunt widens P(A-a)O₂ well above 15 mmHg — impossible with a 2 mmHg gradient.",
        "<strong>Giving Nasal O₂ Without Fixing Hypoventilation:</strong> Masks hypoxemia while PaCO₂ continues climbing above 80 mmHg toward hypercapnic coma and arrest."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Oxygen Therapy • Devices",
      "title": "5 Standard Oxygen Delivery Devices — Flow Rates & FiO₂%",
      "pills": [
        {
          "text": "NC 1–6 L → 24–44%",
          "color": "blue"
        },
        {
          "text": "NRB 10–15 L → 60–95%",
          "color": "teal"
        },
        {
          "text": "Venturi Fixed 24–55%",
          "color": "amber"
        }
      ],
      "anchor": "Standard oxygen interfaces range from variable-performance <strong>nasal cannulae (24–44%) and non-rebreathers (60–95%)</strong> to fixed-performance <strong>Venturi masks (24–55%)</strong> ideal for chronic hypercapnic risk.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "O₂ Delivery Device",
            "Flow Rate (L/min)",
            "Delivered FiO₂%",
            "Key Rule"
          ],
          "rows": [
            [
              "<strong>Nasal Cannula</strong>",
              "1 to 6 L/min",
              "24% to 44%",
              "Comfort; variable FiO₂ with minute ventilation"
            ],
            [
              "<strong>Simple Face Mask</strong>",
              "5 to 8 L/min",
              "40% to 60%",
              "Run at <strong>≥ 5 L/min</strong> to flush exhaled CO₂"
            ],
            [
              "<strong>Partial Rebreather</strong>",
              "6 to 10 L/min",
              "60% to 80%",
              "Reservoir bag without one-way expiratory valves"
            ],
            [
              "<strong>Non-Rebreather (NRB)</strong>",
              "<span class='k-num'>10 to 15 L/min</span>",
              "<span class='k-num'>60% to 95%</span>",
              "Highest standard mask FiO₂"
            ],
            [
              "<strong>Venturi Mask</strong>",
              "4 to 10 L/min",
              "<strong>24% to 55% (Fixed)</strong>",
              "Bernoulli entrainment — best for COPD/CO₂ retainers (target 88–92%)"
            ]
          ],
          "highlightRows": [
            3,
            4
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec04_p17_i1.jpg",
          "caption": "Comparison of standard oxygen delivery devices, flow rates (L/min), and delivered FiO₂% ranges."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Blood Pressure Physiology",
      "title": "Organ Perfusion Driving Gradient (ΔP = MAP − CVP = CO × SVR)",
      "pills": [
        {
          "text": "MAP − CVP = CO × SVR",
          "color": "blue"
        },
        {
          "text": "Normal CVP ≈ 0 mmHg",
          "color": "teal"
        },
        {
          "text": "High CVP → Organ Congestion",
          "color": "red"
        }
      ],
      "anchor": "By Ohm's hydraulic law (<strong>P = F × R</strong>), organ perfusion pressure equals <strong>MAP − CVP = CO × SVR</strong> — meaning elevated CVP acts as venous back-pressure that impairs organ perfusion even when MAP looks normal.",
      "blocks": [
        {
          "type": "card",
          "label": "Why Fluid Overload / High CVP Causes AKI",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Hydraulic Equation:</strong> <strong>ΔP = MAP − CVP = CO × SVR</strong> (vascular resistance R depends on vessel diameter, length, and blood viscosity).",
            "<strong>Optimum Organ Perfusion:</strong> Requires <strong>adequate/high MAP + low CVP</strong> (normal resting CVP ≈ <strong>0 mmHg</strong>).",
            "<strong>Venous Congestion Mechanism:</strong> Raising CVP from 2 to 18 mmHg via unnecessary fluids narrows renal perfusion pressure (MAP − CVP) and causes renal venous congestion and AKI even at an acceptable MAP."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hemodynamic Monitoring",
      "title": "NIBP vs. Invasive Arterial Pressure (IAP) & Distal Pulse Amplification",
      "pills": [
        {
          "text": "ABP < 95: NASP > IASP",
          "color": "red"
        },
        {
          "text": "Distal: ↑ SBP / ↓ DBP",
          "color": "amber"
        },
        {
          "text": "MAP Stays Constant",
          "color": "teal"
        }
      ],
      "anchor": "Below <strong>ABP 95 mmHg</strong>, non-invasive cuffs overestimate systolic BP (<strong>NASP &gt; IASP</strong>) making IAP mandatory; from aorta to dorsalis pedis, wave reflection raises SBP and lowers DBP while <strong>MAP remains nearly constant</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "NIBP vs. Invasive Arterial Pressure",
            "ordered": false,
            "items": [
              "<strong>ABP &lt; 95 mmHg:</strong> <strong>NASP &gt; IASP</strong> (oscillometric cuff over-reads systolic BP) → <strong>IAP preferred in hypotension</strong>.",
              "<strong>Comparable Metric:</strong> MAP agrees closely between NIBP and IAP.",
              "<strong>Vasoactive / Shock Caveat:</strong> Vasopressors, shock, and tachycardia magnify central-to-radial gradients (severe vasoconstriction can cause radial SBP to underestimate central aortic BP) → rely on <strong>MAP or femoral IAP</strong>."
            ]
          },
          "right": {
            "label": "Central → Peripheral Waveform Shift",
            "ordered": false,
            "items": [
              "<strong>Path:</strong> Aorta → Brachial → Radial → Femoral → Dorsalis Pedis.",
              "<strong>Systolic BP:</strong> Steeper upstroke and higher systolic peak distally.",
              "<strong>Diastolic BP &amp; Notch:</strong> Later, less sharp dicrotic notch and lower end-diastolic BP.",
              "<strong>MAP:</strong> Minimal change across the arterial tree."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec04_p19_i1.jpg",
          "caption": "Distal pulse wave amplification from central aorta to radial/dorsalis pedis: rising SBP, falling DBP, stable MAP."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Blood Pressure Targets",
      "title": "Choosing Your BP Target — MAP vs. DBP vs. SBP",
      "pills": [
        {
          "text": "MAP: All Critically Ill",
          "color": "teal"
        },
        {
          "text": "DBP: CAD / Aneurysm / Crisis",
          "color": "amber"
        },
        {
          "text": "SBP: ICH (< 140 mmHg)",
          "color": "red"
        }
      ],
      "anchor": "<strong>MAP</strong> is the primary perfusion target in virtually every critically ill patient, whereas <strong>DBP</strong> is specifically targeted in aneurysms, hypertensive crisis, and coronary ischemia, and <strong>SBP</strong> in intracerebral hemorrhage (ICH).",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "BP Metric",
            "Specific Clinical Indications",
            "Physiological Rationale"
          ],
          "rows": [
            [
              "<strong>MAP</strong>",
              "<span class='k-num'>Every critically ill patient</span>",
              "True steady-state organ perfusion pressure across vascular beds"
            ],
            [
              "<strong>DBP</strong>",
              "<strong>Vascular aneurysm • Hypertensive crisis • End-organ damage (coronary ischemia)</strong>",
              "Coronary Perfusion Pressure = <strong>DBP − LVEDP</strong>; DBP &gt; 110 causes fibrinoid necrosis"
            ],
            [
              "<strong>SBP</strong>",
              "<strong>Intracerebral hemorrhage (ICH)</strong>",
              "Hematoma expansion tracks peak systolic spikes (target &lt; 140 mmHg)"
            ]
          ],
          "highlightRows": [
            0
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Organ Autoregulation",
      "title": "70–60–50 Autoregulatory Lower Limits & Chronic HTN Shift",
      "pills": [
        {
          "text": "Kidney 70 mmHg (1st Hit)",
          "color": "red"
        },
        {
          "text": "Brain 60 mmHg (60–150)",
          "color": "blue"
        },
        {
          "text": "Heart 50 mmHg",
          "color": "teal"
        }
      ],
      "anchor": "Lower MAP autoregulatory limits follow the <strong>70–60–50 rule</strong> (Kidney <strong>70</strong>, Brain <strong>60</strong>, Heart <strong>50 mmHg</strong>); <strong>chronic hypertension shifts the curve rightward</strong>, and the kidney's steep slope makes oliguria the earliest warning.",
      "blocks": [
        {
          "type": "card",
          "label": "Organ Autoregulation & Rightward HTN Shift",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Lower MAP Limits:</strong> <strong>Kidney: 70 mmHg</strong> • <strong>Brain: 60 mmHg</strong> (normal plateau 60–150 mmHg) • <strong>Heart: 50 mmHg</strong>.",
            "<strong>Chronic Hypertension Shift:</strong> Entire curve shifts right (lower limit shifts from 60 toward <strong>~80–100+ mmHg</strong>; upper limit toward <strong>~180–200 mmHg</strong>) → a 'normal' MAP of 65 mmHg can cause renal/cerebral ischemia in chronic HTN!",
            "<strong>Why the Kidney Suffers First:</strong> The renal pressure–flow slope is steeper than brain or heart, causing the sharpest proportional flow drop during hypotension (<span class='inline-pearl'>★ Oliguria is often the first bedside sign of hypoperfusion</span>)."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec04_p21_i1.jpg",
          "caption": "Normal cerebral/organ autoregulation plateau (60–150 mmHg) vs. right-shifted curve in chronic hypertension."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Evidence-Based MAP Thresholds",
      "title": "Walsh et al. (2013) Harm Cutoffs, Individualized Targets & MAP 55",
      "pills": [
        {
          "text": "AKI: MAP < 60 (1–5 min)",
          "color": "amber"
        },
        {
          "text": "AMI: MAP < 55 (1–5 min)",
          "color": "red"
        },
        {
          "text": "HTN: >80% Base (75–80)",
          "color": "blue"
        },
        {
          "text": "MAP 55: Excl. Adrenal Insuff!",
          "color": "red"
        }
      ],
      "anchor": "<strong>Walsh et al. (33,330 cases)</strong> proved just <strong>1–5 minutes</strong> of MAP &lt; 60 increases AKI and &lt; 55 increases AMI — guiding individualized targets of <strong>65–70 mmHg</strong> (or <strong>&gt; 80% baseline / 75–80</strong> in chronic HTN).",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Threshold / Group",
            "MAP / BP Value",
            "Clinical Rule"
          ],
          "rows": [
            [
              "<strong>Intensivist Danger Limits</strong>",
              "<strong>MAP &lt; 65 mmHg</strong> • <strong>DBP &gt; 110 mmHg</strong>",
              "Organ ischemia (&lt; 65) vs. hypertensive crisis / end-organ injury (&gt; 110)"
            ],
            [
              "<strong>Walsh et al. (2013; 33,330 pts)</strong>",
              "<span class='k-warn'>&lt; 60 (AKI) • &lt; 55 (AMI)</span>",
              "Just <strong>1–5 minutes</strong> below threshold significantly raises post-op AKI / AMI"
            ],
            [
              "<strong>Standard High-Risk Surgical</strong>",
              "<span class='k-num'>65 – 70 mmHg</span>",
              "Default perioperative target"
            ],
            [
              "<strong>Chronic Hypertension</strong>",
              "<strong>&gt; 80% baseline</strong> (or <strong>75–80 mmHg</strong>)",
              "Accounts for right-shifted autoregulation"
            ],
            [
              "<strong>Permissive MAP 55 (No Pressor)</strong>",
              "<strong>55 mmHg</strong>",
              "<strong>ESRD on HD • Systolic HF • CCI • Bedridden</strong> — ONLY if alert, asymptomatic, &amp; <span class='k-warn'>adrenal insufficiency excluded!</span>"
            ]
          ],
          "highlightRows": [
            1,
            4
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hemodynamic Differential",
      "title": "Perioperative Hypotension Diagnostic Algorithm",
      "pills": [
        {
          "text": "Split 1: ↓ SVR vs ↓ CO",
          "color": "blue"
        },
        {
          "text": "Split 2: Pulm Edema?",
          "color": "amber"
        },
        {
          "text": "Split 3: Vol Responder?",
          "color": "teal"
        }
      ],
      "anchor": "Diagnose perioperative hypotension in 3 branches: separate <strong>↓ SVR (vasodilatory)</strong> from <strong>↓ CO</strong>, check for <strong>pulmonary edema (LV failure)</strong>, and test <strong>volume responsiveness</strong> to divide hypovolemia from RV/obstructive shock.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Profile & Branch",
            "Classification",
            "Differential Diagnosis"
          ],
          "rows": [
            [
              "<strong>↓ SVR</strong> <em>(Slide: Normal/low PP, ↓ SAP)</em>",
              "Vasodilatory / Distributive",
              "Sepsis • Medications • Mitochondrial dysfunction • Neurogenic • Adrenal insufficiency • Anaphylaxis • Liver failure • Vasoplegia"
            ],
            [
              "<strong>↓ CO</strong> <em>(Slide: Wide PP, ↓ DAP)</em> → <strong>Pulm Edema: YES</strong>",
              "<strong>LV Failure (LVF)</strong>",
              "Acute MI / myocardial ischemia"
            ],
            [
              "<strong>↓ CO</strong> → Pulm Edema: NO → <strong>Responder</strong>",
              "<strong>Hypovolemia</strong>",
              "Hemorrhage • Diuretics • Dehydration"
            ],
            [
              "<strong>↓ CO</strong> → Pulm Edema: NO → <strong>Non-Responder</strong>",
              "<span class='k-warn'>Impaired RV Output</span>",
              "Cardiac Tamponade • Massive PE • Tension Pneumothorax • RV Failure"
            ]
          ],
          "highlightRows": [
            1,
            3
          ]
        },
        {
          "type": "card",
          "label": "Pulse Pressure Clarification",
          "tone": "amber",
          "ordered": false,
          "items": [
            "Note that the lecture slide prints <em>(Normal/low PP, ↓ SAP)</em> under ↓ SVR and <em>(Wide PP, ↓ DAP)</em> under ↓ CO, whereas classical physiology pairs wide PP with vasodilation (↓ DBP) and narrow PP with low SV/CO — know the lecture's clinical branching (LVF vs. Responder vs. Non-responder) while keeping standard PP physiology clear."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Respiratory Assessment",
      "title": "Respiratory Rate, Pattern, 'A-Okay' Rule & Respiratory Failure",
      "pills": [
        {
          "text": "Normal RR 12–20 / min",
          "color": "teal"
        },
        {
          "text": "'A-Okay' Flat 16–18 / min",
          "color": "blue"
        },
        {
          "text": "RR Drop 32→14 = Fatigue!",
          "color": "red"
        }
      ],
      "anchor": "Assess <strong>rate (12–20/min), depth, and accessory muscle work</strong>: tachypnea/hyperventilation warns of impending <strong>Type 1 respiratory failure</strong>, whereas bradypnea (&lt; 12/min) signals <strong>Type 2 ventilatory failure</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "3-Part Assessment, 'A-Okay' Rule & Fatigue Trap",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>3 Components:</strong> (1) <strong>Rate:</strong> normal <strong>12–20 breaths/min</strong>; (2) <strong>Depth:</strong> normal, shallow, or deep; (3) <strong>Accessory muscle use / WOB</strong>.",
            "<strong>Bedside 'A-Okay' Rule:</strong> 'A patient lying flat (1–2 pillows) breathing comfortably with good chest excursions at <strong>16–18 breaths/min</strong> is \"A\" okay.'",
            "<strong>Hyperventilation (Tachypnea &gt; 20):</strong> Impending <strong>Type 1 respiratory failure</strong>.",
            "<strong>Bradypnea (&lt; 12/min):</strong> <strong>Type 2 respiratory failure</strong> (hypoventilation, exhaustion, opioids).",
            "<span class='inline-trap'>⚠️ Exhaustion Trap: RR falling from 32 to 14/min in a tiring asthmatic/COPD patient is NOT improvement — it is impending hypercapnic arrest!</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Temperature & ICU Sepsis",
      "title": "ICU Fever Surveillance (q6h) & > 38.3°C vs. > 39°C Algorithm",
      "pills": [
        {
          "text": "Check Adm + q6h",
          "color": "blue"
        },
        {
          "text": "> 38.3°C → 2× Blood Cult.",
          "color": "amber"
        },
        {
          "text": "> 39°C → Line/Sinus/C. diff",
          "color": "red"
        }
      ],
      "anchor": "Measure temperature on <strong>admission and every 6 hours</strong>; fever <strong>&gt; 38.3°C (101°F)</strong> mandates <strong>2 sets of blood cultures</strong> and source triage, escalating to line/sinus/<em>C. difficile</em> removal &amp; empirical ABx if <strong>&gt; 39°C (102°F)</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Stepwise ICU Fever Protocol (> 38.3°C / 101°F)",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Immediate Action (&gt; 38.3°C / 101°F):</strong> Draw <strong>2 sets of blood cultures</strong> + inspect for obvious infection source → if <strong>YES</strong>, run targeted diagnostics + start empirical antibiotics.",
            "<strong>No Obvious Source &amp; Temp 38.3–39°C:</strong> Evaluate <strong>non-infectious causes</strong> (alcohol withdrawal, pancreatitis, GI bleed, phlebitis, hematoma, transfusion reaction, acalculous cholecystitis) → observe <strong>48 hours</strong> (if resolves → STOP; if persists → enter &gt; 39°C arm).",
            "<strong>No Obvious Source &amp; Temp &gt; 39°C (102°F):</strong><br>• Central lines <strong>&gt; 48 hours</strong>? → <strong>Remove &amp; culture tip</strong>.<br>• Nasal tubes (NGT/ETT)? → <strong>Remove tubes &amp; CT sinuses</strong>.<br>• Diarrhea? → <strong>Stool WBC &amp; C. difficile assay</strong>.<br>• Start <strong>empirical ABx</strong> → observe 48 h → if persistent: consider <strong>antifungal therapy, DVT venography, abdominal imaging, or drug fever</strong>."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Integrated Bedside Thresholds",
      "title": "Abnormal ICU Vital Sign Cutoffs & Occult Shock Clues",
      "pills": [
        {
          "text": "SAP < 100 • MAP < 75",
          "color": "red"
        },
        {
          "text": "HR > 110 or < 50",
          "color": "amber"
        },
        {
          "text": "SI ≥ 1.0 • PAR > 10",
          "color": "blue"
        }
      ],
      "anchor": "Because vasoconstriction produces 'false-normal' cuff pressures and baseline hypotension mimics shock, pair the <strong>8 abnormal vital-sign cutoffs</strong> with <strong>CVP, ScvO₂, lactate, vasoactive drug need, SI, and PAR</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Abnormal Vital Sign & Index Cutoffs",
            "ordered": false,
            "items": [
              "<strong>Consciousness:</strong> Drowsy (<strong>RASS -1</strong>) or Restless (<strong>RASS +1</strong>)",
              "<strong>Heart Rate:</strong> <strong>&gt; 110/min</strong> or <strong>&lt; 50/min</strong>",
              "<strong>SpO₂%:</strong> <strong>&lt; 90%</strong> (room air)",
              "<strong>Systolic BP (SAP):</strong> <span class='k-warn'>&lt; 100 mmHg</span>",
              "<strong>Mean BP (MAP):</strong> <span class='k-warn'>&lt; 75 mmHg</span>",
              "<strong>Respiratory Rate:</strong> <strong>&gt; 20/min</strong> or <strong>&lt; 12/min</strong>",
              "<strong>Shock Index (HR / SBP):</strong> <strong>≥ 1.0</strong>",
              "<strong>PAR (HR × CVP / MAP):</strong> <strong>&gt; 10</strong>"
            ]
          },
          "right": {
            "label": "Clues Unmasking False-Normal / Subnormal ABP",
            "ordered": false,
            "items": [
              "<strong>Hypotension + need for vasoactive drugs.</strong>",
              "<strong>Elevated CVP (RAP).</strong>",
              "<strong>Abnormal ScvO₂%:</strong> <strong>&lt; 70%</strong> (low DO₂) or <strong>&gt; 80%</strong> (cytopathic/shunt).",
              "<strong>Elevated blood lactate.</strong>",
              "<strong>Elevated SI (≥ 1.0) &amp; Elevated PAR (&gt; 10).</strong>"
            ]
          }
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Clinical Case Stations 1 & 2",
      "title": "Identical ABP 90/55 mmHg — Opposite Perfusion States",
      "pills": [
        {
          "text": "Both ABP 90/55 (MAP 67)",
          "color": "blue"
        },
        {
          "text": "Pt A: Lactate 1 → Observe",
          "color": "teal"
        },
        {
          "text": "Pt B: Lactate 4 → Resuscitate",
          "color": "red"
        }
      ],
      "vignette": "Two post-op patients both have <strong>ABP 90/55 mmHg (MAP 67)</strong>:<br>• <strong>Patient A:</strong> Alert, HR 76 (SI 0.84), warm periphery, UO &gt; 0.5 mL/kg/h, lactate 1 mmol/L.<br>• <strong>Patient B:</strong> <strong>Cloudy sensorium, HR 110 (SI 1.22), cold periphery, UO &lt; 0.5 mL/kg/h (6h), lactate 4 mmol/L</strong>.",
      "answerLabel": "✅ Differential Management",
      "answerIntro": "<strong>Blood Pressure ≠ Perfusion!</strong> Identical MAP 67 mmHg requires completely opposite actions based on brain, skin, urine output, Shock Index, and lactate.",
      "answerItems": [
        "<strong>Patient A (SI 0.84, Lactate 1, Alert, Warm, UO OK):</strong> Intact end-organ perfusion → <strong>NO intervention</strong> (continue observation).",
        "<strong>Patient B (SI 1.22, Lactate 4, Cloudy, Cold, Oliguric):</strong> Overt decompensated shock → <strong>Immediate shock resuscitation</strong>."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Fatal Bedside Mistakes",
      "wrongItems": [
        "<strong>Treating the Cuff Number Alone in Patient A:</strong> Unnecessary fluids or vasopressors in a warm, alert, normolactatemic patient causes iatrogenic fluid overload or vasoconstriction.",
        "<strong>Reassuring Yourself with 'MAP 67' in Patient B:</strong> Delaying resuscitation when sensorium is cloudy, periphery is cold, UO &lt; 0.5, and lactate is 4 mmol/L guarantees progression to MODS."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Clinical Case Station 3",
      "title": "Occult Compensated Shock Masked by SAP 110 & Lactate 1.5",
      "pills": [
        {
          "text": "SI = 125/110 = 1.14 (> 1.0)",
          "color": "red"
        },
        {
          "text": "Check ScvO₂ < 70%",
          "color": "amber"
        },
        {
          "text": "Check CO₂-Gap > 6 mmHg",
          "color": "blue"
        }
      ],
      "vignette": "<strong>70 kg post-op patient</strong> is alert with <strong>HR 125 bpm, SAP 110 mmHg</strong>, <strong>pale/cold extremities</strong>, and <strong>lactate 1.5 mmol/L</strong>.",
      "answerLabel": "✅ Diagnosis & Next Confirmation Tests",
      "answerIntro": "<strong>Diagnosis:</strong> <strong>Occult compensated hypoperfusion (vasoconstricted shock)</strong> masked by a 'normal' SAP 110 and borderline lactate 1.5 — unmasked immediately by <strong>Shock Index = 125 / 110 = 1.14 (&gt; 1.0)</strong>.",
      "answerItems": [
        "<strong>Normal HR–SBP Physiology:</strong> With intact preload/contractility/afterload, ↑ HR raises SBP (<strong>SI ≤ 0.7</strong>); when HR exceeds SBP (<strong>SI &gt; 1.0</strong>), shock is approaching.",
        "<strong>Next Confirmation Tests:</strong><br>1. <strong>ScvO₂% &lt; 70%</strong> → confirms low DO₂.<br>2. <strong>P(cv−a)CO₂ gap &gt; 6 mmHg</strong> (normal 2–6 mmHg) → confirms sluggish low cardiac output (CO) by Fick's principle even before lactate surges!"
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Declaring 'Stable' Is Wrong",
      "wrongItems": [
        "<strong>Trusting Normal SAP 110 and Lactate 1.5 Despite HR 125 &amp; Cold Skin:</strong> Sympathetic vasoconstriction defends SAP until ~1.5 L loss, and lactate lags behind early microcirculatory hypoperfusion."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Clinical Case Station 4 • 4-Quadrant Matrix",
      "title": "Sepsis Diagnosis, SI 1.65 & 4-Quadrant PAR Matrix",
      "pills": [
        {
          "text": "SI = 140/85 = 1.65",
          "color": "red"
        },
        {
          "text": "Normal PAR 2.5–10 /min",
          "color": "blue"
        },
        {
          "text": "SI + PAR Separates Etiology",
          "color": "teal"
        }
      ],
      "vignette": "<strong>70 kg patient</strong> is <strong>confused and agitated</strong>, <strong>HR 140 bpm, SBP 85 mmHg, Temp 38.5°C, warm skin</strong>.",
      "answerLabel": "✅ Diagnosis, SI Calculation & 4-Quadrant SI vs. PAR Matrix",
      "answerIntro": "<strong>Diagnosis:</strong> <strong>Sepsis / Septic Shock</strong>. <strong>SI = 140 / 85 = 1.65</strong> (slide notes 145/85 = 1.65) — grades <em>severity</em> only, NOT etiology; pair with <strong>PAR = (HR × CVP) / MAP</strong> (normal <strong>2.5–10 beats/min</strong>; Marshall MODS score).",
      "answerItems": [
        "<strong>Green (SI &lt; 1 &amp; PAR &lt; 10):</strong> <strong>Normal CV Function</strong> — intact pump and vascular tone.",
        "<strong>Yellow Top-Left (SI &lt; 1 &amp; PAR &gt; 10):</strong> <strong>Abnormal Cardiac Function</strong> — high CVP relative to MAP/HR (pump/RV strain).",
        "<strong>Yellow Bottom-Right (SI &gt; 1 &amp; PAR &lt; 10):</strong> <strong>Abnormal Vascular Tone</strong> — shock with low CVP (hypovolemia or vasoplegia).",
        "<strong>Red Top-Right (SI &gt; 1 &amp; PAR &gt; 10):</strong> <strong>Abnormal CV Function</strong> — combined vascular collapse + cardiac failure (e.g., septic cardiomyopathy)."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Diagnostic Pitfalls",
      "wrongItems": [
        "<strong>Relying on Shock Index Alone to Choose Fluids vs. Inotropes:</strong> SI 1.65 cannot distinguish pure vasoplegia/hypovolemia (PAR &lt; 10) from coexisting septic myocardial dysfunction (PAR &gt; 10) — loading fluids blindly into Red Quadrant drives pulmonary edema."
      ],
      "image": {
        "src": "assets/imgs/lec04_p29_i1.jpg",
        "caption": "4-Quadrant bedside matrix plotting Shock Index (SI = 1.0 cutoff) vs. Pressure Adjusted Rate (PAR = 10 beats/min cutoff)."
      }
    },
    {
      "kind": "topic",
      "kicker": "Myocardial Injury & Fluid Challenge",
      "title": "Post-Op Asymptomatic MINS (> 30%) & Fluid-Challenge PAR Test",
      "pills": [
        {
          "text": "Asymp. MINS > 30%",
          "color": "red"
        },
        {
          "text": "Pure Hypovol PAR = 8",
          "color": "teal"
        },
        {
          "text": "Septic Myocard PAR = 16.7",
          "color": "red"
        }
      ],
      "anchor": "Asymptomatic postoperative myocardial injury occurs in <strong>&gt; 30% of noncardiac surgeries</strong> (SIRS-driven); tracking <strong>PAR after a fluid challenge</strong> separates pure hypovolemia (PAR ≤ 10) from septic myocardial dysfunction (PAR &gt; 10).",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Fluid Challenge Profile",
            "Bedside Numbers",
            "Calculated PAR = (HR × CVP) / MAP",
            "Action"
          ],
          "rows": [
            [
              "<strong>Pure Hypovolemia</strong>",
              "HR 120, CVP 4, MAP 60",
              "<span class='k-num'>(120 × 4) / 60 = 8 beats/min (≤ 10)</span>",
              "Tolerates preload restoration"
            ],
            [
              "<strong>Septic Myocardial Dysfunction</strong>",
              "HR 125, CVP 8, MAP 55",
              "<span class='k-warn'>16.7–18.2 beats/min (&gt; 10; slide cites 16.7)</span>",
              "<span class='inline-trap'>⚠️ STOP pushing fluids! Obtain Echo &amp; switch to pressor/inotrope support to avoid pulmonary edema &amp; ischemia.</span>"
            ]
          ],
          "highlightRows": [
            1
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ICU Prognostic Scoring",
      "title": "Sequential Organ Failure Assessment (SOFA) — 6 Organs (Max 24)",
      "pills": [
        {
          "text": "6 Systems • 0–4 Pts (Max 24)",
          "color": "blue"
        },
        {
          "text": "Sepsis-3: ΔSOFA ≥ 2",
          "color": "red"
        },
        {
          "text": "Track 48–72 h Trend",
          "color": "teal"
        }
      ],
      "anchor": "The <strong>SOFA score</strong> grades baseline organ dysfunction and tracks serial clinical response across <strong>6 systems (0–4 points each, max 24)</strong> — with acute <strong>ΔSOFA ≥ 2</strong> defining sepsis (&gt; 10% hospital mortality) under Sepsis-3.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Organ System",
            "1 Pt",
            "2 Pts",
            "3 Pts",
            "4 Pts"
          ],
          "rows": [
            [
              "<strong>Respiration (P/F)</strong>",
              "&lt; 400",
              "&lt; 300",
              "&lt; 200 (+ resp supp.)",
              "&lt; 100 (+ resp supp.)"
            ],
            [
              "<strong>Coagulation (Plt × 10³)</strong>",
              "&lt; 150",
              "&lt; 100",
              "&lt; 50",
              "&lt; 20"
            ],
            [
              "<strong>Liver (Bilirubin mg/dL)</strong>",
              "1.2–1.9",
              "2.0–5.9",
              "6.0–11.9",
              "≥ 12.0"
            ],
            [
              "<strong>CVS (MAP / μg/kg/min)</strong>",
              "MAP &lt; 70",
              "Dopa ≤ 5 or Dobut",
              "Dopa &gt; 5 / Epi ≤ 0.1 / NE ≤ 0.1",
              "Dopa &gt; 15 / Epi &gt; 0.1 / NE &gt; 0.1"
            ],
            [
              "<strong>CNS (GCS)</strong>",
              "13–14",
              "10–12",
              "6–9",
              "&lt; 6"
            ],
            [
              "<strong>Renal (Cr mg/dL / UO)</strong>",
              "1.2–1.9",
              "2.0–3.4",
              "3.5–4.9 or UO &lt; 500",
              "≥ 5.0 or UO &lt; 200"
            ]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "Serial Trend Pearl",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>48–72 Hour Trajectory:</strong> Serial ΔSOFA beats any isolated baseline score — rising SOFA flags failing therapy/source control, while falling SOFA confirms effective resuscitation."
          ]
        }
      ]
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": [
        "Parameter / Rule",
        "Exact Cutoff / Formula / Target",
        "Clinical Pearl / Exception"
      ],
      "rows": [
        [
          "<strong>5 Core ICU V/S &amp; AVPU</strong>",
          "1. Consciousness/Sedation/Pain • 2. HR/SpO₂ • 3. ABP • 4. RR • 5. Temp<br><strong>A=15 • V=13 • P=8 • U=6</strong>",
          "Persistent abnormality = disturbed homeostasis • P (GCS ≤ 8) = airway protection cutoff"
        ],
        [
          "<strong>RASS &amp; Pain Scales</strong>",
          "Spont: <strong>0</strong> • MV: <strong>0 to -1 (-2)</strong> • 10-sec rule (-1 vs -2)<br>NRS 1–3 / 4–6 / 7–10 • BPS ≥ 5, CPOT ≥ 3",
          "Avoid -4/-5 except ARDS+NMBA, ↑ ICP, status epilepticus, TTM • Analgosedation first"
        ],
        [
          "<strong>CNS '3 S' &amp; Tachycardia</strong>",
          "<strong>3 S:</strong> Sepsis, Seizure, Stroke (TURP ↓ Na⁺; Hip/Long-bone FES; Aortic paraplegia)<br>ST &gt; 110 elderly; Comp CI &lt; 2.2 vs React ≥ 2.5 • <strong>Top 3: Bleeding ×3</strong>",
          "NEVER give β-blocker for unexplained ST (Exception: <strong>Thyrotoxicosis</strong>) • Lethal Trio: Tachy + HypoBP + Tachypnea • AF: 400–500 / 140–180"
        ],
        [
          "<strong>SpO₂, Hyperoxia &amp; ODC</strong>",
          "Std <strong>92–96%</strong> • CO₂ risk <strong>88–92%</strong> • ARDS 88–95% • COPD 80–85%<br>ODC Knee <strong>90%/60</strong> • <strong>P50=27</strong> • ≤90%: PaO₂ = SaO₂−30",
          "Harm: P/F ≤ 300 or PaO₂ &gt; 200 (SpO₂ ≥ 98% blind spot) • Evolutionary paradox • 95/80, 90/60, 80/50, 75/40, 50/27"
        ],
        [
          "<strong>DO₂, Crit DO₂ &amp; A-a</strong>",
          "<strong>DO₂</strong> = [(1.34×Hb×SaO₂)+(0.003×PaO₂)]×CO ≈ 1000 mL/m • Crit DO₂ ≈ 300<br><strong>PAO₂</strong> = FiO₂(BP−PH₂O)−(PaCO₂/RQ)",
          "SpO₂ has ZERO vent link → PetCO₂/PaCO₂ mandatory • Normal A-a = hypoventilation; Wide = shunt/V-Q"
        ],
        [
          "<strong>Perfusion, IAP &amp; Autoreg</strong>",
          "<strong>MAP − CVP = CO × SVR</strong> • ABP &lt; 95: NASP &gt; IASP<br>Lower limits: <strong>Kidney 70, Brain 60, Heart 50</strong>",
          "Kidney steepest slope (oliguria 1st) • Chronic HTN shifts right (&gt; 80% / 75–80) • Walsh: &lt; 60 AKI, &lt; 55 AMI (1–5m)"
        ],
        [
          "<strong>SI, PAR, Fever &amp; SOFA</strong>",
          "<strong>SI = HR/SBP</strong> (≤ 0.7 norm, ≥ 1.0 abn) • <strong>PAR = (HR×CVP)/MAP</strong> (2.5–10 norm, &gt; 10 abn)<br>Fever q6h: &gt; 38.3°C (2×BC), &gt; 39°C (lines/sinus/C.diff)",
          "MINS &gt; 30% • Fluid challenge PAR &gt; 10 = septic myocardial dysfunction • <strong>SOFA:</strong> 6 organs, 0–4 (max 24), ΔSOFA ≥ 2 Sepsis-3"
        ]
      ]
    }
  ]
};
