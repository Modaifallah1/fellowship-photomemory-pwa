window.LEC_DATA = {
  "id": "lec01",
  "num": 1,
  "day": 1,
  "title": "Lecture 01 — Mitral Stenosis, Status Epilepticus,",
  "subtitle": "Toxicology, DI/SIADH/CSWS, DVT & Post-Amputation",
  "pages": [
    {
      "kind": "case",
      "kicker": "Valvular Heart Disease • Pre-Op Assessment",
      "title": "Rheumatic Mitral Stenosis (MS) — Diagnosis & Severity Grading",
      "pills": [
        {
          "text": "Severe MVA < 1.0 cm²",
          "color": "red"
        },
        {
          "text": "Mean Grad > 10 mmHg",
          "color": "amber"
        },
        {
          "text": "PASP > 50 mmHg",
          "color": "red"
        },
        {
          "text": "TTE Before Surgery",
          "color": "teal"
        }
      ],
      "vignette": "<strong>42F</strong> scheduled for elective laparoscopic cholecystectomy: <strong>exertional dyspnea</strong>, HR 62 bpm, BP 110/70 mmHg, <strong>apical mid-diastolic murmur</strong>, and <strong>straightened left heart border on CXR</strong>.",
      "answerLabel": "✅ Diagnosis, Workup & Severity Grading",
      "answerIntro": "<strong>Diagnosis:</strong> Rheumatic <strong>Mitral Stenosis (MS)</strong>. Obtain a preoperative <strong>TTE</strong> to grade mitral valve area (MVA), mean transmitral gradient, and pulmonary artery systolic pressure (PASP).",
      "answerItems": [
        "<strong>Bedside, CXR &amp; ECG Clues:</strong> Mitral facies (malar flush), atrial fibrillation (AF), low-pitched apical mid-diastolic murmur • <strong>CXR:</strong> straightened left heart border (enlarged LA appendage), double right border, RA/RV enlargement in severe PH • <strong>ECG:</strong> P mitrale (broad notched P in lead II), biphasic P in V1, AF, or RVH (RAD + tall R in V1).",
        "<strong>Echocardiography &amp; Doppler:</strong> Thick immobile cusps, reduced MVA, dilated LA, and persistent LA–LV diastolic pressure gradient.",
        "<strong>ACC/AHA Severity Grading (MVA | Mean Gradient | PASP):</strong><br>• <strong>Normal:</strong> <strong>4.0–5.0 cm²</strong> | &lt; 2 mmHg | &lt; 30 mmHg<br>• <strong>Mild MS:</strong> &gt; 1.5 cm² | &lt; 5 mmHg | &lt; 30 mmHg<br>• <strong>Moderate MS:</strong> <strong>1.0–1.5 cm²</strong> | 5–10 mmHg | 30–50 mmHg<br>• <strong>Severe MS:</strong> <span class='k-warn'>&lt; 1.0 cm²</span> | <span class='k-warn'>&gt; 10 mmHg</span> | <span class='k-warn'>&gt; 50 mmHg</span> <span class='inline-pearl'>★ Consider pre-op balloon mitral valvotomy (PBMV) if symptomatic severe MS before elective non-cardiac surgery.</span>"
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Dangerous Pre-Op Errors to Avoid",
      "wrongItems": [
        "<strong>Proceeding to Elective Laparoscopy Without TTE:</strong> Unrecognized severe MS (&lt; 1.0 cm²) with severe pulmonary hypertension (PASP &gt; 50 mmHg) risks refractory flash pulmonary edema and cardiovascular collapse on induction or CO₂ insufflation.",
        "<strong>Operating on Symptomatic Severe MS Without Optimization:</strong> Elective non-cardiac surgery should be deferred for <strong>PBMV</strong> or valve intervention first whenever symptomatic severe MS is identified."
      ],
      "image": {
        "src": "assets/imgs/lec01_p02_i1.jpg",
        "caption": "Mitral stenosis CXR (straightened left heart border / enlarged LA appendage) and persistent LA–LV diastolic pressure gradient."
      }
    },
    {
      "kind": "topic",
      "kicker": "Valvular Heart Disease • OR Hemodynamics",
      "title": "Mitral Stenosis Cascade & Laparoscopic Cholecystectomy Goals",
      "pills": [
        {
          "text": "Target HR 60–70 bpm",
          "color": "teal"
        },
        {
          "text": "Atrial Kick 20–30%",
          "color": "blue"
        },
        {
          "text": "Lap IAP ≤ 10–12 mmHg",
          "color": "amber"
        },
        {
          "text": "No Ephedrine / Blind Fluids",
          "color": "red"
        }
      ],
      "anchor": "<strong>Mitral stenosis (MVA &lt; 1.5 cm²)</strong> imposes a fixed mechanical obstruction to LV filling — raising upstream LA pressure, AF risk, and PVR/PH while leaving a chronically unloaded LV with low cardiac output and zero tolerance for tachycardia or SVR drops.",
      "blocks": [
        {
          "type": "card",
          "label": "Hemodynamic Cascade",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Upstream Effects:</strong> Narrowed MV → ↑ LA pressure → LA dilation &amp; atrial fibrillation → ↑ PVR, pulmonary hypertension (PH), and RV overload.",
            "<strong>Downstream Effects:</strong> Chronically unloaded LV → low stroke volume / cardiac output (Qt) → reduced SVR tolerance."
          ]
        },
        {
          "type": "table",
          "headers": [
            "Parameter",
            "Intraoperative Target",
            "Drugs & Physiological Rationale"
          ],
          "rows": [
            [
              "<strong>Heart Rate</strong>",
              "<span class='k-num'>60–70 bpm</span> (slow-normal)",
              "Use <strong>esmolol / metoprolol</strong>; avoid ketamine, atropine, pancuronium. <span class='inline-pearl'>★ MV flow occurs only in diastole — tachycardia slashes diastolic filling exponentially → flash pulmonary edema + empty LV!</span>"
            ],
            [
              "<strong>Rhythm</strong>",
              "Preserve <strong>sinus rhythm</strong>",
              "Atrial kick supplies <strong>20–30% of LV filling</strong>; treat acute AF aggressively (<strong>amiodarone</strong> or synchronized <strong>DC shock</strong>)."
            ],
            [
              "<strong>SVR</strong>",
              "Maintain / avoid drops",
              "Treat hypotension early with <strong>phenylephrine</strong>; avoid high-dose propofol or dense neuraxial block. <span class='inline-trap'>⚠️ Never give ephedrine (β₁ tachycardia) or blind fluid boluses!</span>"
            ],
            [
              "<strong>PVR</strong>",
              "Prevent spikes",
              "Avoid hypoxia, hypercapnia, acidosis, hypothermia, pain, and high PEEP; during CO₂ laparoscopy keep <strong>IAP ≤ 10–12 mmHg</strong>."
            ],
            [
              "<strong>Preload</strong>",
              "Tight euvolemia",
              "Avoid fluid overload (precipitates pulmonary edema) AND hypovolemia (collapses transmitral gradient)."
            ],
            [
              "<strong>Contractility</strong>",
              "Preserve",
              "Cardio-stable induction (<strong>etomidate</strong> or <strong>fentanyl/midazolam</strong>)."
            ]
          ],
          "highlightRows": [
            0,
            2
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec01_p03_i1.jpg",
          "caption": "Mitral stenosis upstream (+PVR/PH) vs. downstream (unloaded LV, low Qt, ↓ SVR) hemodynamic cascade."
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Neurologic Emergency • Pediatric Crisis",
      "title": "Benzodiazepine-Refractory Pediatric Status Epilepticus",
      "pills": [
        {
          "text": "IV Phenytoin 18 mg/kg",
          "color": "teal"
        },
        {
          "text": "Infuse Over 30 Min",
          "color": "blue"
        },
        {
          "text": "0.9% NaCl Only",
          "color": "amber"
        },
        {
          "text": "216 mg for 12 kg",
          "color": "red"
        }
      ],
      "vignette": "<strong>Fit 2-year-old boy (12 kg)</strong>, febrile <strong>38°C</strong>, fitting continuously for <strong>20 minutes</strong> despite rectal diazepam 6 mg and rectal paraldehyde 4.8 mL. Breathing well on O₂, normal BP &amp; glucose, IV access secured.",
      "answerLabel": "✅ Next Drug & Escalation Protocol",
      "answerIntro": "Established convulsive status epilepticus refractory to 2 doses of benzodiazepine/paraldehyde: give <strong>IV Phenytoin 18 mg/kg (= 216 mg) over 30 minutes</strong>.",
      "answerItems": [
        "<strong>Infusion Safety:</strong> Dilute strictly in <strong>0.9% normal saline</strong> (precipitates in dextrose); infuse no faster than <strong>1 mg/kg/min</strong> (max <strong>50 mg/min</strong> in adults) with continuous ECG and BP monitoring for <strong>hypotension, bradycardia, and purple glove syndrome</strong>.",
        "<strong>Pediatric Escalation Ladder:</strong> <strong>0–5 min:</strong> Airway + O₂ + check glucose &amp; Ca²⁺/Mg²⁺/Na⁺ + 1st-line BZD (×2) → <strong>20 min:</strong> 2nd-line IV Phenytoin → <strong>&gt; 30 min:</strong> Refractory SE → RSI &amp; ICU.",
        "<strong>Modern APLS Alternatives:</strong> <strong>Levetiracetam 40–60 mg/kg IV</strong> or <strong>Phenobarbital 20 mg/kg IV</strong> are equally accepted 2nd-line agents."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Contraindicated or Premature",
      "wrongItems": [
        "<strong>Oral Diazepam / Midazolam / Paracetamol:</strong> Strictly contraindicated during active seizures due to high pulmonary aspiration risk and erratic absorption.",
        "<strong>Immediate Thiopental / Suxamethonium RSI:</strong> Reserved for refractory status (&gt; 30 min) or lost airway; this child is breathing spontaneously with normal SpO₂ and BP.",
        "<strong>Diluting Phenytoin in Dextrose:</strong> Causes immediate drug precipitation in the line and loss of therapeutic delivery."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Neuro-ICU • Seizure Emergencies",
      "title": "Convulsive (CSE) vs. Non-Convulsive Status Epilepticus (NCSE)",
      "pills": [
        {
          "text": "CSE Def: > 30 Min",
          "color": "red"
        },
        {
          "text": "Start Tx at 5 Min",
          "color": "amber"
        },
        {
          "text": "NCSE = cEEG Diagnosis",
          "color": "blue"
        }
      ],
      "anchor": "<strong>CSE</strong> is continuous or sequential seizures without full recovery lasting <strong>&gt; 30 minutes</strong> (emergency treatment begins at <strong>5 minutes</strong>), whereas <strong>NCSE</strong> is continuous EEG-proven seizure activity without visible convulsions.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "CSE Definition & Refractory Complications",
            "ordered": false,
            "items": [
              "<strong>Definition:</strong> &gt; 30 min continuous fits or sequential seizures without recovery (start AEDs at <strong>5 min</strong> since fits &gt; 5 min rarely self-abort) → Airway, O₂, IV AEDs, treat cause, ICU.",
              "<strong>Brain &amp; Temp:</strong> CNS excitotoxic neuronal injury, severe hyperthermia.",
              "<strong>Cardiopulmonary:</strong> Neurogenic/flash pulmonary edema, arrhythmias, CV collapse.",
              "<strong>Metabolic &amp; MSK:</strong> Rhabdomyolysis (hyperkalemia, AKI), severe metabolic acidosis, fractures."
            ]
          },
          "right": {
            "label": "NCSE Causes & ICU Management",
            "ordered": false,
            "items": [
              "<strong>Causes:</strong> Partially treated CSE, encephalitis, traumatic brain injury (TBI), post-cardiac arrest brain injury.",
              "<strong>Treatment:</strong> IV AEDs + continuous IV anesthetics (<strong>propofol, midazolam, or thiopental</strong>) titrated to seizure or <strong>burst-suppression on continuous EEG (cEEG)</strong>.",
              "<span class='inline-trap'>⚠️ Critical Trap: Never give NMBAs alone without cEEG — neuromuscular blockade masks visible jerking while excitotoxic brain injury continues!</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Toxicology • Toxidrome Case",
      "title": "Serotonin Syndrome (Citalopram Overdose)",
      "pills": [
        {
          "text": "Culprit: Citalopram",
          "color": "teal"
        },
        {
          "text": "Temp 38.6°C • HR 120",
          "color": "red"
        },
        {
          "text": "Hyperreflexia + Clonus",
          "color": "amber"
        }
      ],
      "vignette": "<strong>35M</strong> after drug overdose: <strong>confused, agitated, Temp 38.6°C, HR 120 bpm</strong>, BP 143/87 mmHg, RR 18, SpO₂ 97%, <strong>tremor, weakness, and marked hyperreflexia</strong>.",
      "answerLabel": "✅ Diagnosis & Hunter Criteria Confirmation",
      "answerIntro": "<strong>Culprit Drug &amp; Syndrome:</strong> <strong>Citalopram (SSRI) → Serotonin Syndrome</strong> (excess 5-HT triad: altered mental status + autonomic hyperactivity + neuromuscular hyperreflexia/tremor).",
      "answerItems": [
        "<strong>Hunter Serotonin Toxicity Criteria:</strong> Exposure to a serotonergic agent PLUS spontaneous clonus, OR inducible/ocular clonus with agitation or diaphoresis, OR <strong>tremor + hyperreflexia</strong>.",
        "<strong>Bedside Pearl:</strong> <span class='inline-pearl'>★ Lower-limb hyperreflexia and ankle clonus are the fastest bedside clues distinguishing serotonin toxicity.</span>"
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Overdose Agents Do Not Fit",
      "wrongItems": [
        "<strong>Paracetamol:</strong> Does not produce early hyperthermia (38.6°C), agitation, tremor, or hyperreflexia.",
        "<strong>Lorazepam (Benzodiazepine):</strong> Produces CNS/respiratory depression, hypothermia, hypotension, and hyporeflexia.",
        "<strong>Organophosphates:</strong> Cause cholinergic crisis — bradycardia, miosis, bronchorrhea, and fasciculations (SLUDGE + 3Bs).",
        "<strong>Amitriptyline (TCA):</strong> Causes anticholinergic signs (dry hot skin, mydriasis, urinary retention) plus QRS widening / terminal R in aVR."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Toxicology & Perioperative Pharmacology",
      "title": "SSRIs — Mechanism, Perioperative Continuation & Interactions",
      "pills": [
        {
          "text": "Continue Peri-Op",
          "color": "teal"
        },
        {
          "text": "No Pethidine / Tramadol",
          "color": "red"
        },
        {
          "text": "↑ Bleed w/ NSAID/Warfarin",
          "color": "amber"
        }
      ],
      "anchor": "<strong>SSRIs</strong> (citalopram, fluoxetine, sertraline; plus SNRI venlafaxine) block presynaptic <strong>5-HT reuptake</strong> and must be <strong>continued perioperatively</strong> while avoiding serotonergic triggers and monitoring platelet-mediated bleeding.",
      "blocks": [
        {
          "type": "card",
          "label": "3 Core Perioperative Anesthesia Rules for SSRIs",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Serotonin Syndrome Triggers:</strong> <span class='inline-trap'>⚠️ Never co-administer pethidine (meperidine), tramadol, methylene blue, linezolid, or MAOIs to patients on high-dose SSRIs.</span>",
            "<strong>Increased Bleeding Risk:</strong> Blockade of platelet 5-HT uptake impairs aggregation — increased surgical bleeding when combined with <strong>NSAIDs or warfarin</strong>.",
            "<strong>Continue Perioperatively:</strong> Abrupt cessation triggers discontinuation syndrome (dizziness, GI upset) and psychiatric relapse."
          ]
        },
        {
          "type": "card",
          "label": "Antidepressant Synapse Comparison",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>MAOIs:</strong> Block intraneuronal monoamine oxidase (MAOs) → massive presynaptic catecholamine/5-HT accumulation.",
            "<strong>TCAs:</strong> Block presynaptic NE and 5-HT reuptake (+ α/muscarinic/Na⁺-channel blockade).",
            "<strong>SSRIs:</strong> Selectively block presynaptic 5-HT reuptake."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec01_p07_i1.jpg",
          "caption": "Synaptic mechanisms of MAOIs, TCAs, and SSRIs (5-HT & NE reuptake blockade)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Toxicology • Differential Diagnosis",
      "title": "Serotonin Syndrome (SS) vs. Neuroleptic Malignant Syndrome (NMS)",
      "pills": [
        {
          "text": "SS < 24 h • Clonus",
          "color": "teal"
        },
        {
          "text": "NMS Days • Lead-Pipe",
          "color": "red"
        },
        {
          "text": "NMS: Dantrolene /↑↑ CK",
          "color": "amber"
        }
      ],
      "anchor": "Both <strong>SS</strong> and <strong>NMS</strong> present with hyperthermia, autonomic instability, and altered mentation, but <strong>SS</strong> strikes rapidly (&lt; 24 h) with hyperreflexia/clonus from 5-HT excess whereas <strong>NMS</strong> evolves over days with lead-pipe rigidity and markedly elevated CK from D₂ blockade.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Feature",
            "Serotonin Syndrome (SS)",
            "Neuroleptic Malignant Syndrome (NMS)"
          ],
          "rows": [
            [
              "<strong>Mechanism / Trigger</strong>",
              "5-HT ↑: SSRIs + MAOIs, tramadol, pethidine, linezolid",
              "D₂ ↓: Antipsychotics (D₂ blockade) or abrupt L-dopa withdrawal"
            ],
            [
              "<strong>Onset</strong>",
              "<span class='k-num'>Rapid (min to &lt; 24 h)</span>",
              "Slow (days to 2 weeks)"
            ],
            [
              "<strong>Neuromuscular Exam</strong>",
              "<strong>Hyperreflexia, ankle clonus, shivering</strong>",
              "<strong>Lead-pipe rigidity, hyporeflexia</strong>"
            ],
            [
              "<strong>Labs</strong>",
              "Mild CK elevation",
              "<span class='k-warn'>Markedly ↑↑ CK</span> (rhabdomyolysis)"
            ],
            [
              "<strong>Specific Therapy</strong>",
              "Stop triggers, benzodiazepines, <strong>cyproheptadine</strong>",
              "Stop offending agent, cooling, <strong>dantrolene, bromocriptine</strong>"
            ]
          ],
          "highlightRows": [
            2,
            4
          ]
        },
        {
          "type": "card",
          "label": "NMS 4-Quadrant Diagnostic Box & Differential Trap",
          "tone": "amber",
          "ordered": false,
          "items": [
            "<strong>Classic NMS Tetrad:</strong> Mental status changes + Lead-pipe rigidity + Fever + Autonomic instability.",
            "<strong>Differential Rule:</strong> Always exclude <strong>Malignant Hyperthermia</strong> in the OR/PACU (rapid ↑ EtCO₂ + volatile anesthetic or succinylcholine exposure)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Toxicology • Cardiac Toxicity",
      "title": "Tricyclic Antidepressant (TCA) Overdose — ECG & NaHCO₃ Antidote",
      "pills": [
        {
          "text": "QRS > 100 ms: Seizures",
          "color": "amber"
        },
        {
          "text": "QRS > 160 ms: VT / Arrest",
          "color": "red"
        },
        {
          "text": "NaHCO₃ 1–2 mmol/kg IV",
          "color": "teal"
        },
        {
          "text": "Target pH 7.45–7.55",
          "color": "blue"
        }
      ],
      "anchor": "<strong>TCA overdose</strong> causes anticholinergic toxicity, seizures, metabolic acidosis, and cardiac fast Na⁺-channel blockade — producing diagnostic <strong>QRS widening and terminal R wave in aVR</strong> treated urgently with <strong>IV sodium bicarbonate</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "4 Clinical Feature Clusters",
            "ordered": true,
            "items": [
              "<strong>Anticholinergic:</strong> Dry mouth, hot dry skin, ileus, urinary retention, mydriasis, pyrexia.",
              "<strong>Cardiovascular:</strong> Hypotension, sinus tachycardia, prolonged PR/QRS/QT, AV block, broad-complex VT/VF.",
              "<strong>CNS:</strong> Drowsiness, ataxia, divergent squint, hyperreflexia, seizures, coma.",
              "<strong>Metabolic:</strong> Metabolic acidosis (+ coexistent serotonergic features)."
            ]
          },
          "right": {
            "label": "12-Lead ECG Hallmarks & Cutoffs",
            "ordered": false,
            "items": [
              "<strong>Sinus tachycardia</strong> + <strong>1st° AV block (↑ PR)</strong>.",
              "<strong>QRS widening:</strong> <span class='k-warn'>&gt; 100 ms</span> predicts seizures; <span class='k-warn'>&gt; 160 ms</span> predicts VT / arrest.",
              "<strong>Axis / Lead Signature:</strong> <strong>Terminal R wave in aVR</strong> (&gt; 3 mm) + <strong>deep S wave in I &amp; aVL</strong>."
            ]
          }
        },
        {
          "type": "card",
          "label": "Antidote Mechanism & Fatal Flumazenil Trap",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>IV NaHCO₃ (1–2 mmol/kg):</strong> Serum alkalinization (<strong>pH 7.45–7.55</strong>) increases plasma protein binding (↓ free active TCA) while the Na⁺ bolus directly overcomes cardiac Na⁺-channel blockade.",
            "<strong>⚠️ Mixed Overdose Trap:</strong> NEVER give <strong>flumazenil</strong> if TCA co-ingestion is possible — removing BZD GABAergic protection precipitates intractable seizures!"
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec01_p09_i1.jpg",
          "caption": "12-lead ECG hallmarks of TCA toxicity: sinus tachycardia, ↑ PR, wide QRS, terminal R in aVR, and deep S in I/aVL."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Toxicology • Sedative vs. Cholinergic Crisis",
      "title": "Benzodiazepine Overdose vs. Organophosphorus (OP) Poisoning",
      "pills": [
        {
          "text": "OP: SLUDGE + 3Bs",
          "color": "red"
        },
        {
          "text": "Atropine = Dry Chest",
          "color": "teal"
        },
        {
          "text": "Pralidoxime Early",
          "color": "amber"
        }
      ],
      "anchor": "<strong>Benzodiazepines</strong> cause CNS/respiratory depression, hypotension, hypothermia, and hyporeflexia, whereas <strong>organophosphates</strong> inhibit acetylcholinesterase to trigger a muscarinic crisis (<strong>SLUDGE + 3Bs</strong>) and lethal nicotinic respiratory muscle paralysis.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Benzodiazepine Overdose",
            "ordered": false,
            "items": [
              "<strong>Core Triad + Reflexes:</strong> Respiratory depression, hypotension, hypothermia, and hyporeflexia.",
              "<strong>Supportive Care:</strong> Airway protection and ventilation (avoid flumazenil in chronic BZD dependence or mixed TCA co-ingestion)."
            ]
          },
          "right": {
            "label": "Organophosphorus (OP) Poisoning",
            "ordered": false,
            "items": [
              "<strong>Agents:</strong> Echothiophate (glaucoma drops), Sarin (nerve gas), TEPP (insecticide).",
              "<strong>Muscarinic — SLUDGE:</strong> <strong>S</strong>alivation, <strong>L</strong>acrimation, <strong>U</strong>rination, <strong>D</strong>efecation, <strong>G</strong>I upset/peristalsis, <strong>E</strong>mesis.",
              "<strong>Muscarinic — 3Bs:</strong> <strong>B</strong>radycardia/arrhythmia, <strong>B</strong>ronchospasm (+ bronchorrhea), <strong>B</strong>lurred vision &amp; miosis.",
              "<strong>Lethal Mechanism:</strong> Nicotinic blockade → <strong>respiratory muscle paralysis</strong>."
            ]
          }
        },
        {
          "type": "card",
          "label": "OP Antidote Protocol & Trap",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Atropine (Antimuscarinic):</strong> Titrate aggressively to <strong>clear chest / dry secretions</strong> — <em>NOT</em> pupil size! <span class='inline-trap'>⚠️ Atropine reverses ONLY muscarinic SLUDGE/3Bs and CANNOT reverse nicotinic respiratory muscle paralysis.</span>",
            "<strong>Oxime + Airway:</strong> Give <strong>Pralidoxime (2-PAM)</strong> early (before enzyme 'aging') to reactivate AChE and reverse nicotinic paralysis alongside early airway/ventilatory support."
          ]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Toxicology • Hepatic Antidote Case",
      "title": "Acute Paracetamol Overdose — Charcoal Window, NAPQI & NAC",
      "pills": [
        {
          "text": "Charcoal < 1 Hr",
          "color": "teal"
        },
        {
          "text": "Draw Level at 4 Hr",
          "color": "blue"
        },
        {
          "text": "10% → Toxic NAPQI",
          "color": "red"
        },
        {
          "text": "Adult Max 4 g/day",
          "color": "amber"
        }
      ],
      "vignette": "<strong>18F</strong> presents <strong>20 minutes</strong> after ingesting <strong>~50 paracetamol tablets</strong>. Alert with stable airway/breathing.",
      "answerLabel": "✅ Immediate Step, NAPQI Pathway & Transplant Criteria",
      "answerIntro": "Following ABC stabilization, administer <strong>oral activated charcoal immediately (&lt; 1 hour window)</strong> to minimize GI absorption, then draw a serum paracetamol level at <strong>4 hours post-ingestion</strong> and start <strong>IV N-acetylcysteine (NAC)</strong>.",
      "answerItems": [
        "<strong>Pharmacology &amp; Dosing:</strong> Central COX inhibitor with weak peripheral COX activity (no GI ulceration or bleeding); adult dose <strong>1 g (15–20 mg/kg)</strong>, max <strong>4 g/day</strong> (pediatric <strong>7.5–10 mg/kg</strong>).",
        "<strong>Metabolism &amp; NAPQI Toxicity:</strong> ~<strong>90%</strong> undergoes safe hepatic glucuronidation/sulfation; ~<strong>10%</strong> is metabolized by CYP P450 to toxic <strong>NAPQI</strong>. Overdose saturates safe pathways → glutathione depletion → free NAPQI binds hepatocyte proteins causing centrilobular liver necrosis.",
        "<strong>Full Treatment &amp; Transplant Criteria:</strong> ABCs → Activated charcoal (&lt; 1 h) → IV NAC (or oral methionine) to replenish glutathione → Liver transplant if fulminant failure meets <strong>King's College Criteria</strong> (<strong>pH &lt; 7.30</strong> after resuscitation, OR <strong>INR &gt; 6.5 + Cr &gt; 300 μmol/L + Grade III/IV encephalopathy</strong>)."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Approaches Fail",
      "wrongItems": [
        "<strong>Gastric Lavage or Induced Emesis:</strong> Inferior efficacy and higher aspiration/complication risk compared with activated charcoal within 1 hour.",
        "<strong>Interpreting a Serum Level Drawn &lt; 4 Hours Post-Ingestion:</strong> <span class='k-warn'>Classic trap!</span> Absorption is incomplete before 4 hours — wait for the 4-hour Rumack-Matthew nomogram level (unless presentation is &gt; 8 h or staggered overdose, where IV NAC starts immediately)."
      ],
      "image": {
        "src": "assets/imgs/lec01_p11_i1.jpg",
        "caption": "Paracetamol metabolism: 90% safe glucuronide/sulfate conjugation vs. 10% CYP P450 → NAPQI detoxified by glutathione/NAC."
      }
    },
    {
      "kind": "case",
      "kicker": "Neuro-ICU • Hyponatremia Case",
      "title": "Post-TBI Cerebral Salt Wasting Syndrome (CSWS)",
      "pills": [
        {
          "text": "Na⁺ 125 • Urine Osm 600",
          "color": "blue"
        },
        {
          "text": "Hypovolemic + ↑ Pressors",
          "color": "red"
        },
        {
          "text": "Rx: 0.9% NaCl IV",
          "color": "teal"
        }
      ],
      "vignette": "<strong>27M</strong> ventilated <strong>Day 5 post-head injury</strong>: <strong>Na⁺ 125 mmol/L</strong>, <strong>Hb 15 g/dL, Hct 44%, Urea 14 mmol/L</strong>, Plasma Osm 295 mOsm/L, <strong>Urine Osm 600 mOsm/L</strong>. Clinically <strong>dehydrated with rising vasopressor needs</strong>.",
      "answerLabel": "✅ Diagnosis & Decisive Volume Clue",
      "answerIntro": "<strong>Diagnosis:</strong> <strong>Cerebral Salt Wasting Syndrome (CSWS)</strong>. <strong>Immediate Treatment:</strong> <strong>IV infusion of 0.9% isotonic saline</strong> (add 1.8% or 3% hypertonic saline if severely symptomatic).",
      "answerItems": [
        "<strong>Proof of CSWS Over SIADH:</strong> Hyponatremia (Na⁺ 125) + hypertonic urine (600 mOsm/L) occurs in BOTH SIADH and CSWS — <strong>clinical volume status is the tie-breaker</strong>.",
        "<strong>Hemoconcentration Markers:</strong> Clinical dehydration, rising vasopressor requirement, elevated <strong>Hb (15)</strong>, <strong>Hct (44%)</strong>, <strong>Urea (14 mmol/L)</strong>, and normal-high plasma Osm (295) confirm intravascular depletion."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Fluid Restriction or Diuretics Are Lethal",
      "wrongItems": [
        "<strong>Fluid Restriction or Furosemide (Lasix) for Presumed SIADH:</strong> <span class='k-warn'>Fatal neuro-ICU trap!</span> Further depletes intravascular volume, worsening hypotension, cerebral hypoperfusion, and cerebral vasospasm."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Neuro-ICU • Electrolyte Disorders",
      "title": "TBI Dysnatremias — DI vs. SIADH vs. CSWS",
      "pills": [
        {
          "text": "DI = Hypernatremia",
          "color": "red"
        },
        {
          "text": "SIADH = Euvolemic",
          "color": "blue"
        },
        {
          "text": "CSWS = Hypovolemic",
          "color": "amber"
        },
        {
          "text": "Max ΔNa⁺ ≤ 8–10 / 24h",
          "color": "teal"
        }
      ],
      "anchor": "<strong>Diabetes Insipidus (DI)</strong> causes hypernatremic polyuria from ADH deficiency/resistance, whereas <strong>SIADH (euvolemic)</strong> and <strong>CSWS (hypovolemic)</strong> both present with hyponatremia and hypertonic urine.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Feature",
            "Diabetes Insipidus (DI)",
            "SIADH",
            "CSWS"
          ],
          "rows": [
            [
              "<strong>Mechanism</strong>",
              "↓ ADH (<strong>Central</strong>) or renal resistance (<strong>Nephrogenic</strong>)",
              "Inappropriate ↑ ADH → free water retention",
              "<strong>ANP / BNP</strong> release → renal Na⁺ &amp; water wasting"
            ],
            [
              "<strong>Volume Status</strong>",
              "<span class='k-warn'>Hypovolemic</span>",
              "<span class='k-blue'>Euvolemic</span>",
              "<span class='k-warn'>Hypovolemic</span>"
            ],
            [
              "<strong>Serum Na⁺</strong>",
              "<strong>Hypernatremia</strong>",
              "<strong>Hyponatremia</strong>",
              "<strong>Hyponatremia</strong>"
            ],
            [
              "<strong>Urine Profile</strong>",
              "Polyuria (dilute, low Osm)",
              "Hypertonic urine (+ high urine Na⁺)",
              "Hypertonic + ↑ urine volume + ↑ urine Na⁺"
            ],
            [
              "<strong>Treatment</strong>",
              "<strong>Central:</strong> Fluids + vasopressin (DDAVP)<br><strong>Nephrogenic:</strong> <strong>HCTZ + Amiloride</strong> <span class='inline-pearl'>★ Mild volume contraction ↑ proximal Na⁺/H₂O reabsorption, starving the collecting duct.</span>",
              "<strong>Fluid restriction</strong> + demeclocycline",
              "<strong>0.9% NaCl</strong>; if symptomatic: <strong>1.8% or 3% Saline</strong> (± diuretic)"
            ]
          ],
          "highlightRows": [
            1,
            4
          ]
        },
        {
          "type": "card",
          "label": "Safe Correction Rate & Post-Pituitary Trajectory",
          "tone": "amber",
          "ordered": false,
          "items": [
            "<strong>Safe ΔNa⁺ Ceiling:</strong> Maximum <strong>8–10 mmol/L per 24 hours</strong> — faster correction risks <strong>osmotic demyelination syndrome (ODS)</strong> in hyponatremia or cerebral edema in hypernatremia.",
            "<strong>Triphasic Pituitary Response:</strong> Classic post-pituitary surgery progression follows <strong>DI → SIADH → permanent DI</strong>."
          ]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Thromboembolism • Prophylaxis Case",
      "title": "Extended VTE Prophylaxis in Pelvic Cancer Surgery",
      "pills": [
        {
          "text": "IPC + LMWH × 28 Days",
          "color": "teal"
        },
        {
          "text": "Pelvic Cancer / THR Rule",
          "color": "amber"
        },
        {
          "text": "TAP Block Safe w/ LMWH",
          "color": "blue"
        }
      ],
      "vignette": "<strong>46F</strong> undergoing elective <strong>TAH + BSO for stage 1 endometrial cancer</strong> under GA + <strong>TAP block</strong> + PCA.",
      "answerLabel": "✅ Optimal Thromboprophylaxis Regimen",
      "answerIntro": "<strong>Answer:</strong> <strong>Mechanical prophylaxis (IPC / graduated compression stockings) PLUS LMWH continued for 28 days postoperatively</strong>.",
      "answerItems": [
        "<strong>Extended-Duration Rationale:</strong> Major abdominal or pelvic malignancy surgery (and total hip replacement) carries high post-discharge VTE risk requiring <strong>28 days</strong> of pharmacological prophylaxis.",
        "<strong>Multimodal Synergy:</strong> Mechanical compression paired with LMWH maximizes clot prevention without excess surgical bleeding.",
        "<strong>TAP Block Safety:</strong> Unlike a thoracic/lumbar epidural, a <strong>TAP block</strong> is a superficial fascial plane block with negligible neuraxial hematoma risk around LMWH."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Shorter or Single-Modality Regimens Fail",
      "wrongItems": [
        "<strong>Stopping LMWH at Day 3 or Hospital Discharge:</strong> Leaves the patient unprotected during the peak 4-week post-discharge hypercoagulable cancer window.",
        "<strong>Mechanical or Pharmacological Monotherapy Alone:</strong> Suboptimal compared with combined multimodal mechanical + LMWH prophylaxis in high-risk oncologic pelvic surgery."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Thromboembolism • Pathophysiology & Epidemiology",
      "title": "Virchow's Triad, DVT Diagnostics & Orthopedic VTE Statistics",
      "pills": [
        {
          "text": "20–40% Ortho DVT",
          "color": "amber"
        },
        {
          "text": "80% PE = Silent DVT",
          "color": "red"
        },
        {
          "text": "3–4% Sym. VTE Fatal",
          "color": "red"
        }
      ],
      "anchor": "Surgical DVT arises from <strong>Virchow's triad</strong> (↓ ATIII/hypercoagulability, venous stasis, vessel distortion) and is predominantly silent — <strong>80% of pulmonary emboli occur without prior clinical DVT signs</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Virchow's Triad & Diagnostic Tests",
            "ordered": false,
            "items": [
              "<strong>1. Blood Composition:</strong> ↓ Antithrombin III (ATIII) + surgery-induced hypercoagulability.",
              "<strong>2. Blood Flow (Stasis):</strong> Pre/postoperative immobilization &amp; pooling.",
              "<strong>3. Vessel Wall Injury:</strong> Femoral/popliteal vein twisting &amp; surgical retraction.",
              "<strong>Investigations:</strong> Venography (gold standard), I¹²⁵-fibrinogen uptake (misses pelvic veins), Doppler US (detects large thrombi)."
            ]
          },
          "right": {
            "label": "Orthopedic Epidemiology (THA/TKA)",
            "ordered": false,
            "items": [
              "<strong>Asymptomatic DVT:</strong> Occurs in <strong>20–40%</strong> of THA/TKA patients.",
              "<strong>Clinical Silence:</strong> Only <strong>1 in 8</strong> becomes symptomatic (~50% missed by Homans' sign/calf pain).",
              "<strong>Lethal Progression:</strong> <strong>80% of PE</strong> presents with NO prior leg signs; <strong>3–4%</strong> of symptomatic VTE = fatal PE. <span class='inline-trap'>⚠️ Never exclude DVT by physical exam alone!</span>"
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec01_p15_i1.jpg",
          "caption": "Orthopedic VTE cascade: 20–40% asymptomatic DVT, 1 in 8 symptomatic, 80% of PE silent beforehand, 3–4% fatal symptomatic VTE."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Thromboembolism • Drug Doses & Acute Rx",
      "title": "VTE Prophylaxis Regimens, ASRA Timing & Acute DVT Protocol",
      "pills": [
        {
          "text": "Enoxaparin 20–40 mg SC",
          "color": "teal"
        },
        {
          "text": "TKR ≥ 6d • THR ≥ 28d",
          "color": "blue"
        },
        {
          "text": "LMWH Gap: 12h / 4–6h",
          "color": "amber"
        },
        {
          "text": "No IPC in Acute DVT",
          "color": "red"
        }
      ],
      "anchor": "Effective VTE prevention pairs <strong>mechanical measures until discharge</strong> with tailored anticoagulants (LMWH or DOACs), while acute DVT requires immediate anticoagulation (or IVC filter / iliofemoral thrombectomy).",
      "blocks": [
        {
          "type": "card",
          "label": "Mechanical Prophylaxis (Until Discharge)",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "Early ambulation, adequate hydration, graduated elastic stockings, electrical calf stimulation, and intermittent pneumatic compression (IPC / SCD)."
          ]
        },
        {
          "type": "table",
          "headers": [
            "Prophylactic Drug",
            "Dose / Target",
            "Clinical Role & Duration"
          ],
          "rows": [
            [
              "<strong>Enoxaparin (LMWH)</strong>",
              "<span class='k-num'>20–40 mg SC/day</span>",
              "Highest prophylactic efficacy across general/pelvic/ortho surgery."
            ],
            [
              "<strong>Dabigatran / Rivaroxaban</strong>",
              "<strong>110–220 mg</strong> / <strong>10 mg PO</strong>",
              "Oral DOAC options: <strong>≥ 6 days (TKR)</strong>, <strong>≥ 28 days (THR)</strong>."
            ],
            [
              "<strong>Warfarin / Aspirin</strong>",
              "INR <strong>1.5–2.0</strong> / <strong>325 mg/day</strong>",
              "Alternative monitored or multimodal regimens."
            ]
          ],
          "highlightRows": [
            0
          ]
        },
        {
          "type": "card",
          "label": "Acute DVT Algorithm & Neuraxial Safety",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Distal / Femoropopliteal DVT:</strong> Immediate therapeutic anticoagulation.",
            "<strong>Anticoagulation Contraindicated:</strong> Place an <strong>IVC filter</strong>.",
            "<strong>Proximal Iliofemoral DVT:</strong> Catheter-directed thrombolysis, mechanical or surgical thrombectomy.",
            "<strong>ASRA Neuraxial Timing &amp; Trap:</strong> Hold prophylactic LMWH <strong>12 h</strong> (<strong>24 h</strong> if therapeutic) before neuraxial block or catheter removal; restart <strong>≥ 4–6 h</strong> after. <span class='inline-trap'>⚠️ Never apply IPC stockings/sleeves onto a leg with acute DVT (dislodges clot → massive PE)!</span>"
          ]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Chronic Pain • Amputation Clinic",
      "title": "Phantom Limb Pain (PLP) vs. Stump & Neuroma Pain",
      "pills": [
        {
          "text": "1st-Line: Gabapentin",
          "color": "teal"
        },
        {
          "text": "Onset < 1 Week",
          "color": "blue"
        },
        {
          "text": "Opioid-Resistant",
          "color": "red"
        }
      ],
      "vignette": "<strong>49M</strong>, right mid-humeral amputation <strong>3 years ago</strong>, now suffers <strong>burning and spasmodic pain localized in his missing right wrist</strong>.",
      "answerLabel": "✅ Diagnosis, 1st-Line Drug & 3-Way Amputation Pain Split",
      "answerIntro": "<strong>Diagnosis:</strong> <strong>Phantom Limb Pain (PLP)</strong> — burning, shooting, or cramping neuropathic pain perceived in the missing distal limb (onset typically <strong>&lt; 1 week</strong> post-amputation; driven by S1 cortical reorganization &amp; spinal wind-up). <strong>Initial Drug:</strong> <strong>Gabapentin</strong>.",
      "answerItems": [
        "<strong>1. Stump Pain:</strong> Localized at the residual limb due to infection, scar, or bony spur/irritation (poor muscle pad).",
        "<strong>2. Neuroma Pain:</strong> Abnormal axon sprouting at the transected nerve end producing sharp pain on local pressure/touch (positive Tinel sign).",
        "<strong>3. Phantom Limb Pain (PLP) vs. Phantom Sensation:</strong> Distal missing-limb pain (predictors: <strong>severe pre-op pain + severe post-op stump pain</strong>). <span class='inline-pearl'>★ Non-painful phantom sensation affects 80–90% of amputees and requires reassurance only.</span>",
        "<strong>Drug Response Profile:</strong> Responds to anticonvulsants (<strong>gabapentin/pregabalin</strong>), TCAs, and Na⁺-channel blockers."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Approaches Fail",
      "wrongItems": [
        "<strong>Strong Opioids Alone:</strong> PLP is notoriously opioid-resistant; escalating opioids drives tolerance and toxicity without relieving central reorganization.",
        "<strong>Mirror Therapy or CBT Monotherapy Alone:</strong> Valuable adjuncts, but pharmacologic stabilization with <strong>gabapentin</strong> is required as initial medical therapy."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Chronic Pain • Prevention & Rehab",
      "title": "Phantom Limb Pain — Prophylaxis & Multimodal Treatment",
      "pills": [
        {
          "text": "72h Perineural Cath",
          "color": "teal"
        },
        {
          "text": "IV Ketamine + Clonidine",
          "color": "blue"
        },
        {
          "text": "Mirror-Box Therapy",
          "color": "amber"
        }
      ],
      "anchor": "Preventing <strong>phantom limb pain</strong> centers on aggressive perioperative analgesia (<strong>72-hour perineural catheter</strong>, IV ketamine, epidural clonidine, early calcitonin), while established PLP combines neuropathic drugs with <strong>mirror-box cortical reset</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Perioperative Prophylaxis",
            "ordered": false,
            "items": [
              "<strong>Pre-Emptive &amp; Acute Control:</strong> Aggressive control of pre-op pain and acute post-op stump pain.",
              "<strong>Continuous Regional:</strong> <strong>Perineural catheter × 72 hours</strong> + immediate prosthesis fitting.",
              "<strong>Specific Adjuvants:</strong> <strong>IV ketamine</strong>, pre-op <strong>epidural clonidine</strong>, and early post-op <strong>calcitonin</strong> (acts via central 5-HT / β-endorphins)."
            ]
          },
          "right": {
            "label": "Established PLP Multimodal Plan",
            "ordered": false,
            "items": [
              "<strong>Pharmacotherapy:</strong> Anticonvulsants (<strong>gabapentin / pregabalin</strong>), TCAs, Na⁺-channel blockers, NMDA antagonists. <span class='inline-trap'>⚠️ Do not escalate strong opioids alone — PLP is opioid-resistant!</span>",
              "<strong>Non-Drug / Cortical Reset:</strong> <strong>Mirror-box (image-guided) therapy</strong> (intact-limb visual feedback 'unclenches' phantom spasms), TENS, acupuncture, physiotherapy, prosthesis, psychotherapy."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pharmacology • NMDA Antagonism",
      "title": "Ketamine — 'What's Old is New Again'",
      "pills": [
        {
          "text": "NMDA Block (PCP Site)",
          "color": "blue"
        },
        {
          "text": "Analgesia 0.1–0.2 mg/kg/h",
          "color": "teal"
        },
        {
          "text": "Induction 1–2 mg/kg IV",
          "color": "amber"
        },
        {
          "text": "Avoid in Severe MS / IHD",
          "color": "red"
        }
      ],
      "anchor": "<strong>Ketamine</strong> is a non-competitive <strong>NMDA-receptor antagonist</strong> that produces <strong>dissociative anesthesia</strong> while blocking central sensitization, spinal wind-up, and acute opioid tolerance/hyperalgesia.",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Domain",
            "Key Pharmacology & Clinical Roles"
          ],
          "rows": [
            [
              "<strong>Dissociative State</strong>",
              "Sedation + immobility + amnesia + marked somatic analgesia + profound environmental dissociation."
            ],
            [
              "<strong>NMDA Mechanisms</strong>",
              "Binds the <strong>PCP site</strong> inside open NMDA channels → blocks Ca²⁺ influx in dorsal horn wide dynamic range (WDR) neurons → prevents <strong>central sensitization &amp; spinal wind-up</strong> and partly reverses <strong>acute opioid tolerance / OIH</strong>."
            ],
            [
              "<strong>Dosing &amp; Uses</strong>",
              "<strong>IV induction:</strong> <strong>1–2 mg/kg</strong> • <strong>Analgesic infusion:</strong> <strong>0.1–0.2 mg/kg/h</strong> • <strong>Sub-anesthetic bolus:</strong> <strong>0.15–0.3 mg/kg</strong> (prevents delirium). Co-administered with LA, pre-emptive/multimodal analgesia, chronic/neuropathic pain."
            ],
            [
              "<strong>Hemodynamic Trap</strong>",
              "<span class='inline-trap'>⚠️ Sympathetic surge increases HR, BP, and SVR — strictly avoid in severe Mitral Stenosis and severe IHD!</span>"
            ]
          ],
          "highlightRows": [
            1,
            3
          ]
        }
      ]
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": [
        "Topic",
        "Must-Know Numbers, Cutoffs & First-Line Actions"
      ],
      "rows": [
        [
          "<strong>Mitral Stenosis</strong>",
          "Normal MVA <strong>4–5 cm²</strong>; Severe <span class='k-warn'>&lt; 1.0 cm²</span>, Mean Grad <strong>&gt; 10 mmHg</strong>, PASP <strong>&gt; 50 mmHg</strong> • Keep HR <strong>60–70</strong>, Sinus (20–30% kick), SVR up (<strong>phenylephrine</strong>; NO ephedrine/blind fluids), Lap IAP <strong>≤ 10–12 mmHg</strong>"
        ],
        [
          "<strong>Status Epilepticus</strong>",
          "CSE <strong>&gt; 30 min</strong> (treat at <strong>5 min</strong>); NCSE = <strong>cEEG</strong> burst-suppression (never NMBAs without cEEG) • BZD ×2 → <strong>IV Phenytoin 18 mg/kg</strong> over 30 min in <strong>0.9% NaCl</strong> (max 1 mg/kg/min / 50 mg/min) → RSI/ICU"
        ],
        [
          "<strong>SS vs. NMS</strong>",
          "<strong>SS:</strong> &lt; 24 h + clonus/↑ DTR → BZD + <strong>cyproheptadine</strong> • <strong>NMS:</strong> days + lead-pipe + ↑↑ CK → cooling + <strong>dantrolene + bromocriptine</strong> (rule out MH ↑ EtCO₂)"
        ],
        [
          "<strong>SSRIs / TCA / BZD / OP</strong>",
          "Continue SSRIs peri-op (no pethidine/tramadol/methylene blue; ↑ bleed w/ NSAID/warfarin) • <strong>TCA:</strong> QRS &gt;100/&gt;160 ms, terminal R in aVR → <strong>IV NaHCO₃ 1–2 mmol/kg</strong> (NO flumazenil!) • <strong>OP:</strong> SLUDGE + 3Bs → <strong>Atropine</strong> (dry chest) + <strong>Pralidoxime</strong>"
        ],
        [
          "<strong>Paracetamol</strong>",
          "Adult max <strong>4 g/day</strong> (1 g / 15–20 mg/kg; child 7.5–10) • 10% CYP450 → <strong>NAPQI</strong> → <strong>Activated charcoal &lt; 1 h</strong> + <strong>4-hr level</strong> + <strong>IV NAC</strong> (King's College: pH &lt; 7.30 or INR &gt; 6.5 + Cr &gt; 300 + Grade III/IV)"
        ],
        [
          "<strong>DI / SIADH / CSWS</strong>",
          "<strong>DI:</strong> ↑ Na⁺ polyuria (DDAVP central / HCTZ+amiloride nephrogenic) • <strong>SIADH:</strong> ↓ Na⁺ euvolemic (fluid restrict + demeclocycline) • <strong>CSWS:</strong> ↓ Na⁺ hypovolemic (<strong>0.9% NaCl</strong>, 1.8–3% if symptomatic) • Max ΔNa⁺ <strong>8–10 mmol/L/24h</strong>"
        ],
        [
          "<strong>DVT / VTE</strong>",
          "20–40% ortho DVT; <strong>80% PE = silent DVT</strong>; 3–4% sym. VTE fatal • IPC + <strong>Enoxaparin 20–40 mg × 28d</strong> (pelvic cancer/THR) or DOAC ≥6d TKR / ≥28d THR • LMWH neuraxial gap <strong>12h / 4–6h</strong> • Acute = anticoag / IVC filter (NO IPC)"
        ],
        [
          "<strong>Post-Amp &amp; Ketamine</strong>",
          "Stump vs. Neuroma vs. Phantom (&lt; 1 wk, distal, opioid-resistant) → <strong>Gabapentin</strong>, <strong>72h perineural cath</strong>, calcitonin, mirror box • <strong>Ketamine (NMDA):</strong> 1–2 mg/kg induction, <strong>0.1–0.2 mg/kg/h</strong> analgesia (avoid severe MS/IHD)"
        ]
      ]
    }
  ]
};
