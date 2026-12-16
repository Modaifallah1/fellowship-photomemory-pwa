window.LEC_DATA = {
  "id": "lec16",
  "num": 16,
  "day": 1,
  "title": "Anesthesia for Thoracic Aortic Surgery",
  "subtitle": "Prof. Dr. Maged Salah (M.D.) • Cardiothoracic Anesthesia • Egyptian Fellowship Part 3 Cram-Friendly Visual Viva",
  "pages": [
    {
      "kind": "topic",
      "kicker": "Aortic Pathology & Definitions",
      "title": "True Aneurysm vs. Pseudoaneurysm vs. Aortic Dissection",
      "pills": [
        {"text": "True ≥ 50% (All 3 Layers)", "color": "blue"},
        {"text": "False = 0 Layers", "color": "red"},
        {"text": "Dissection Splits Media", "color": "amber"}
      ],
      "anchor": "<strong>Thoracic aortic lesions</strong> are classified by wall-layer integrity (intima, media, adventitia) and degree of permanent dilatation above normal diameter (ascending <strong>~2.8–3.2 cm</strong>, descending <strong>~2.0–2.5 cm</strong>).",
      "blocks": [
        {
          "type": "table",
          "headers": ["Entity", "Exact Definition", "Wall Layers Involved", "Key Morphological & Hemodynamic Features"],
          "rows": [
            ["<strong>True Aneurysm</strong>", "Permanent dilatation <strong>≥ 50%</strong> over original diameter", "<strong>All 3 layers</strong> (intima, media, adventitia)", "Saccular (asymmetric) or Fusiform (circumferential)."],
            ["<strong>Pseudoaneurysm</strong><br>(False Aneurysm)", "Rupture through all aortic layers", "<span class='k-warn'>Zero aortic layers</span>; contained solely by blood, thrombus &amp; extravascular tissue", "High delayed rupture risk at <em>any</em> size (trauma, anastomotic, or infective)."],
            ["<strong>Aortic Dissection</strong>", "Intimal tear with bleeding into media", "<strong>Splits media longitudinally</strong>", "Creates true &amp; false lumens separated by intimal flap; shear stress (<em>dP/dt</em>) drives retrograde tamponade/AR/coronary occlusion or antegrade malperfusion."]
          ],
          "highlightRows": [1, 2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Classification & Acute Complications",
      "title": "DeBakey (I–III) & Stanford (A–B) Dissections",
      "pills": [
        {"text": "DeBakey I (A) = 60%", "color": "red"},
        {"text": "DeBakey II (A) = 10–15%", "color": "amber"},
        {"text": "DeBakey III (B) = 25–30%", "color": "blue"}
      ],
      "anchor": "<strong>DeBakey (I–III) and Stanford (A–B)</strong> classify aortic dissection by origin and longitudinal extent, separating proximal Type A surgical emergencies from distal Type B medical cases.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Stanford", "DeBakey", "Anatomical Extent", "Freq.", "Primary Management"],
          "rows": [
            ["<strong>Type A</strong><br>(Proximal)", "<strong>Type I</strong>", "Ascending aorta → beyond arch into descending", "<strong>60%</strong>", "<span class='k-warn'>Emergency surgery</span>"],
            ["<strong>Type A</strong><br>(Proximal)", "<strong>Type II</strong>", "Confined to ascending aorta", "<strong>10–15%</strong>", "<span class='k-warn'>Emergency surgery</span>"],
            ["<strong>Type B</strong><br>(Distal)", "<strong>Type III</strong>", "Distal to left subclavian artery", "<strong>25–30%</strong>", "Medical (anti-impulse) unless complicated"]
          ],
          "highlightRows": [0, 1]
        },
        {
          "type": "card",
          "label": "Acute Dissection Complications & Tamponade Trap",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Fenestration &amp; AR:</strong> Re-entry tears connect true and false lumens; retrograde root dissection prolapses aortic valve commissures causing acute <strong>aortic regurgitation (AR)</strong>, plus RCA ostial occlusion and cardiac tamponade.",
            "<strong>Malperfusion:</strong> Spiraling false lumen along left posterolateral aorta classically compresses the <strong>left renal artery</strong> (AKI/HTN) and <strong>left common iliac artery</strong> (pulse deficit / limb ischemia).",
            "<span class='inline-trap'>⚠️ Type A Hemopericardium Trap:</span> Never perform routine pericardiocentesis unless peri-arrest — sudden decompression spikes BP and triggers fatal aortic re-rupture; go straight to OR!"
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec16_p03_i1.jpg",
          "caption": "DeBakey I–III & Stanford A/B aortic dissection classifications, frequencies, and branch complications."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Natural History & Mortality",
      "title": "Untreated Aneurysm (> 6 cm) vs. Untreated Dissection",
      "pills": [
        {"text": "> 6 cm: 14.1% / yr Risk", "color": "amber"},
        {"text": "Dissection 48 h: 50% Mort (~1%/h)", "color": "red"},
        {"text": "Surgical Dissection Mort ~30%", "color": "teal"}
      ],
      "anchor": "<strong>Untreated large thoracic aneurysms (&gt; 6 cm) and acute aortic dissections</strong> carry dismal survival under Laplace wall-stress escalation (<em>Wall Tension = P × r / thickness</em>), justifying high-risk emergency repair.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Untreated DA & TA Aneurysms > 6 cm",
            "ordered": false,
            "items": [
              "<strong>Annual Catastrophe Rate:</strong> <strong>14.1% / year</strong> risk of rupture, dissection, or death.",
              "<strong>5-Year Conservative Survival:</strong> Only <strong>10–20%</strong>."
            ]
          },
          "right": {
            "label": "Untreated Acute Dissection vs. Surgery",
            "ordered": false,
            "items": [
              "<strong>2-Day (48 h) Mortality:</strong> Up to <strong>50% (~1% / hour)</strong>.",
              "<strong>6-Month Mortality:</strong> Approaching <strong>90%</strong> (false lumen rupture → hemorrhage / tamponade).",
              "<strong>Surgical Benchmark:</strong> Overall surgical mortality for acute dissection is <strong>~30%</strong> (best option for proximal lesions)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Surgical Indications",
      "title": "4 Main Indications & Diameter Cutoffs for Thoracic Repair",
      "pills": [
        {"text": "Growth > 1 cm / yr", "color": "amber"},
        {"text": "General Cutoff > 6.5 cm", "color": "red"},
        {"text": "CTD Cutoff > 6.0 cm", "color": "blue"}
      ],
      "anchor": "<strong>Thoracic aortic repair</strong> is indicated whenever rupture or dissection hazard outweighs operative risk — triggered by acute catastrophe, compressive symptoms, rapid expansion, or critical aortic diameter.",
      "blocks": [
        {
          "type": "card",
          "label": "Four Lecture Indications for Repair",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Rupture or acute dissection:</strong> Especially Stanford Type A or complicated Type B.",
            "<strong>Symptomatic enlargement:</strong> Chest/back pain or compression of adjacent mediastinal structures.",
            "<strong>Rapid expansion:</strong> Enlargement <strong>&gt; 1 cm/year</strong> or rapid interval growth.",
            "<strong>Critical absolute diameter:</strong> <strong>&gt; 6.5 cm</strong> (general/degenerative thoracic aneurysm) or <strong>&gt; 6.0 cm in connective tissue disease</strong> (Marfan, Loeys–Dietz, Ehlers–Danlos). <span class='inline-pearl'>★ Quote the exact lecture numbers (&gt;6.5 / &gt;6.0 cm) first; if asked about modern ACC/AHA/ESC guidelines, add earlier ascending repair thresholds (≥5.5 cm general, ≥5.0 cm Marfan, ≥4.5 cm Loeys–Dietz).</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Preoperative Assessment",
      "title": "Functional Reserve, Mediastinal Compression & Neuro Baseline",
      "pills": [
        {"text": "Stridor = Airway Collapse Risk", "color": "red"},
        {"text": "Dysphagia = TOE Hazard", "color": "amber"},
        {"text": "Hoarseness = Ortner Left RLN", "color": "blue"}
      ],
      "anchor": "<strong>Focused preoperative evaluation</strong> assesses cardiopulmonary METs reserve, mediastinal mass-effect signs, baseline neurological deficits, and vascular comorbidities before induction.",
      "blocks": [
        {
          "type": "card",
          "label": "4-Domain Preoperative Evaluation",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Functional Capacity:</strong> Exercise tolerance (METs) and cardiorespiratory reserve.",
            "<strong>Mediastinal Compression Warnings:</strong><br>• <strong>Stridor / dyspnea:</strong> Tracheal or left mainstem bronchus compression (induction/paralysis can cause dynamic subglottic airway collapse — standard ETT may fail and left DLT may require fiberoptic guidance).<br>• <strong>Dysphagia:</strong> Esophageal compression (aspiration risk &amp; TOE caution).<br>• <strong>Hoarseness:</strong> Left recurrent laryngeal nerve palsy (<strong>Ortner's syndrome</strong>).<br><span class='inline-trap'>⚠️ Never force a TOE probe or left-sided DLT against resistance when dysphagia or stridor is present — inspect CT imaging first!</span>",
            "<strong>Baseline Neurological Exam:</strong> Document prior stroke or lower-limb motor/sensory deficits prior to DHCA or lumbar CSF drainage.",
            "<strong>Cardiovascular &amp; Renal History:</strong> Angina, prior MI, CVA, or renal impairment."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Preoperative Investigations",
      "title": "Bloods, Imaging (CTA / TTE / CXR) & Risk Testing",
      "pills": [
        {"text": "CTA = Gold Standard", "color": "teal"},
        {"text": "Target Hb ≥ 100–120 g/L", "color": "blue"},
        {"text": "Clotting Before CSF Drain", "color": "red"}
      ],
      "anchor": "<strong>Preoperative thoracic aortic workup</strong> combines cross-matched bloods and coagulation checks before CSF drainage with multi-modality aortic imaging and cardiorespiratory risk stratification.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Investigation", "Specific Preoperative Purpose"],
          "rows": [
            ["<strong>Bloods</strong> (CBC, U&amp;E, LFTs, clotting, glucose, cross-match)", "Baseline Hb (target <strong>≥ 100–120 g/L</strong>), renal/hepatic malperfusion, baseline <strong>clotting/platelets before lumbar CSF drain</strong>, and cross-matched blood products."],
            ["<strong>ECG</strong>", "Myocardial ischemia (coronary ostia involvement), LVH from chronic HTN, and arrhythmias."],
            ["<strong>PA &amp; Lateral CXR</strong>", "Mediastinal widening, tracheal shift/compression, pleural effusion, calcified aortic knob."],
            ["<strong>PFTs</strong>", "Essential if thoracotomy / one-lung ventilation (<strong>OLV</strong>) is planned for descending aortic repair."],
            ["<strong>CT Aorta (CTA)</strong>", "<span class='k-num'>Gold standard:</span> exact diameter, extent (DeBakey/Crawford), branch-vessel &amp; airway/esophageal compression (prevents unexpected airway collapse or failed DLT)."],
            ["<strong>TTE</strong>", "Aortic root size, AR severity, LV/RV function, pericardial effusion/tamponade."],
            ["<strong>Coronary Angiography</strong>", "Screens CAD needing concomitant CABG (<span class='inline-trap'>⚠️ Avoided/cautious in acute Type A dissection if it delays OR or risks rupture!</span>)."]
          ],
          "highlightRows": [4, 6]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Ascending & Root Surgery",
      "title": "Proximal AXC vs. Root Replacement & Mandatory TOE",
      "pills": [
        {"text": "Prox AXC ≈ AV Surgery", "color": "blue"},
        {"text": "Root = Coronary Reimplant", "color": "amber"},
        {"text": "Pre- & Post-CPB TOE Mandatory", "color": "teal"}
      ],
      "anchor": "<strong>Ascending aortic repair</strong> with the cross-clamp proximal to the innominate artery preserves cerebral flow and parallels aortic valve surgery, whereas <strong>aortic root replacement</strong> requires coronary ostial reimplantation and vigilance for button kinking.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Surgical & Arterial Line Rules",
            "ordered": false,
            "items": [
              "<strong>AXC Proximal to Innominate:</strong> Uninterrupted cerebral perfusion on standard CPB → mirrors aortic valve (AV) anesthesia.",
              "<strong>Aortic Root Replacement:</strong> Excises root/sinuses → requires coronary artery reimplantation (Bentall or valve-sparing).",
              "<span class='inline-pearl'>★ Acute Type A Line &amp; AR Tip:</span> Place arterial line in right radial (or bilateral radials); avoid LV overdistension or high-dose inotropes pre-CPB if severe AR exists."
            ]
          },
          "right": {
            "label": "Mandatory Perioperative TOE",
            "ordered": false,
            "items": [
              "<strong>Pre-CPB TOE:</strong> Evaluates root/ascending anatomy, intimal flap, AV/AR severity, pericardial tamponade, and biventricular function.",
              "<strong>Post-CPB TOE:</strong> Confirms prosthetic/repaired valve function, adequate de-airing, and ventricular wall motion (<span class='inline-trap'>⚠️ New RWMAs or ST shifts at CPB weaning demand immediate inspection for coronary button kinking, tension, or air embolism!</span>)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Aortic Arch Surgery",
      "title": "CPB Cannulation, Dual Arterial Lines & Bilateral NIRS",
      "pills": [
        {"text": "R Axillary Graft (SACP)", "color": "teal"},
        {"text": "R/Bilat Radial + Femoral Lines", "color": "blue"},
        {"text": "NIRS Drop >20% / <50% = Alert", "color": "red"}
      ],
      "anchor": "<strong>Aortic arch repair</strong> interrupts cerebral blood flow, demanding full CPB + DHCA, specialized venous/arterial cannulation (often right axillary graft), dual upper/lower arterial lines, and bilateral cerebral NIRS.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "CPB Cannulation Options",
            "ordered": false,
            "items": [
              "<strong>Venous Cannulation:</strong> Right atrium (RA) or femoral vein.",
              "<strong>Arterial Cannulation:</strong> Femoral artery or <strong>right axillary artery</strong> (direct or via end-to-side vascular graft to prevent distal arm ischemia and enable SACP)."
            ]
          },
          "right": {
            "label": "Anesthetic & Neuro-Cardiac Monitoring",
            "ordered": false,
            "items": [
              "<strong>Dual Arterial Lines:</strong> <strong>Right radial (or both radials) + femoral arterial line</strong> (<span class='inline-pearl'>★ During R axillary SACP with innominate clamped, R radial tracks cerebral perfusion pressure while L radial falls to zero and femoral tracks lower body</span>).",
              "<strong>Airway &amp; Access:</strong> Standard intubation + large-bore IV access.",
              "<strong>Neuro &amp; Cardiac:</strong> Bilateral cerebral oximetry <strong>NIRS</strong> (slide: INVOS L 66 / R 55), standard hemodynamics, and TEE. <span class='inline-trap'>⚠️ Sudden unilateral NIRS drop (&gt; 20% from baseline or rSO₂ &lt; 50%) signals cannula malposition, unilateral malperfusion, or low flow — check pump flow, head position, and cannula immediately!</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cerebral Protection",
      "title": "DHCA (14–20 °C) vs. Moderate Hypothermia (20–28 °C)",
      "pills": [
        {"text": "DHCA 14–20 °C: 20–30 min", "color": "blue"},
        {"text": "Mod 20–28 °C: 10–20 min", "color": "amber"},
        {"text": "CMRO₂ ↓ 6–7% per 1 °C", "color": "teal"}
      ],
      "anchor": "<strong>Hypothermic circulatory arrest</strong> suppresses cerebral metabolic O₂ demand (CMRO₂ drops <strong>~6–7% per °C</strong>, reaching ~15–20% baseline at 18 °C) to provide a bloodless arch field within strict temperature-dependent safe arrest windows.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Strategy", "Core Temp Target", "Safe Unperfused Arrest Time", "Monitoring & Rewarming Rules"],
          "rows": [
            ["<strong>DHCA</strong><br>(Deep Hypothermic Circulatory Arrest)", "<span class='k-num'>14–20 °C</span>", "<span class='k-num'>20–30 minutes</span> (&gt; 30–40 min sharply raises stroke/neuro injury)", "Track <strong>nasopharyngeal / tympanic temperature</strong> for brain cooling/rewarming (bladder/rectal lags); never overshoot <strong>&gt; 37 °C</strong> on rewarming."],
            ["<strong>Moderate Hypothermia</strong>", "<strong>20–28 °C</strong>", "<strong>10–20 minutes</strong>", "Topical head cooling (ice or cold-water jacket) may add safety margin, though no objective evidence shows outcome benefit."]
          ],
          "highlightRows": [0]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Adjunctive Cerebral Perfusion",
      "title": "Modest Hypothermia + Antegrade (SACP) vs. Retrograde (RCP)",
      "pills": [
        {"text": "SACP: 10–15 mL/kg/min (50–70 mmHg)", "color": "teal"},
        {"text": "RCP: Backward via SVC", "color": "blue"},
        {"text": "Extends Safe Arch > 30 min", "color": "amber"}
      ],
      "anchor": "<strong>Pairing modest hypothermia</strong> with continuous selective antegrade (<strong>SACP</strong>) or retrograde cerebral perfusion (<strong>RCP</strong>) shortens CPB cooling/rewarming times (cutting coagulopathy &amp; SIRS) while extending safe arch arrest beyond <strong>30 minutes</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Selective Antegrade (SACP)",
            "ordered": false,
            "items": [
              "<strong>Technique:</strong> Direct cannulation of arch vessel ostia (innominate / LCCA) or continuous flow via right axillary graft with innominate clamped.",
              "<strong>Physiology:</strong> Delivers physiological antegrade flow (<strong>10–15 mL/kg/min at 50–70 mmHg</strong> in R radial) — standard for complex repairs &gt; 30–40 min."
            ]
          },
          "right": {
            "label": "Retrograde Cerebral (RCP)",
            "ordered": false,
            "items": [
              "<strong>Technique:</strong> Cold oxygenated blood perfused backward via the <strong>SVC cannula</strong> while the aortic arch is open.",
              "<strong>Benefits:</strong> Flushes air/atheromatous debris and maintains uniform brain cooling despite venous shunting."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec16_p11_i1.jpg",
          "caption": "Retrograde cerebral perfusion via SVC (left) and selective antegrade cerebral perfusion via arch ostia (right)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Descending & Thoracoabdominal Aorta",
      "title": "Corkscrew Positioning, LHB vs. CPB+DHCA & Crawford Extents",
      "pills": [
        {"text": "Shoulders 60° / Hips 30°", "color": "blue"},
        {"text": "LHB: LA → Distal Ao (No Oxy)", "color": "teal"},
        {"text": "Arch Involved → Full CPB + DHCA", "color": "red"}
      ],
      "anchor": "<strong>Open descending / thoracoabdominal aortic (TAAA) repair</strong> uses a modified right lateral ('corkscrew') position and selects <strong>Left Heart Bypass (LHB)</strong> whenever clamping distal to the left subclavian preserves cerebral flow.",
      "blocks": [
        {
          "type": "card",
          "label": "Positioning & Perfusion Strategy",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Positioning:</strong> Modified right lateral decubitus with <strong>shoulders at 60°</strong> and <strong>hips rotated back at 30°</strong> (permits simultaneous left thoracotomy + abdominal/femoral access).",
            "<strong>Full CPB with DHCA Required When:</strong> Aortic arch involvement OR inability to place cross-clamp distal to the left subclavian artery.",
            "<strong>LHB Practicable When:</strong> No cerebral perfusion interruption (clamp safely distal to left subclavian). Circuit: oxygenated blood drained from <strong>left atrium → centrifugal pump</strong> (no oxygenator, lower heparin) → returned to <strong>distal descending aorta / femoral artery</strong> + selective visceral/renal catheters (unloads LV above clamp while perfusing cord/viscera below).",
            "<span class='inline-pearl'>★ Crawford TAAA Extents (I–IV):</span> I (L subclavian → suprarenal) • II (L subclavian → bifurcation; <strong>highest paraplegia risk</strong>) • III (&lt; T6 → bifurcation) • IV (below diaphragm → bifurcation)."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec16_p12_i1.jpg",
          "caption": "Left Heart Bypass circuit (LA drainage → centrifugal pump → distal aorta & selective visceral lines)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Open DA Anesthesia",
      "title": "Monitors, Lung Isolation (DLT) & Declamping Shock Prep",
      "pills": [
        {"text": "DLT (Collapse Left Lung)", "color": "blue"},
        {"text": "Femoral + R Radial Art Lines", "color": "teal"},
        {"text": "Declamp = ↓SVR + Washout", "color": "red"}
      ],
      "anchor": "<strong>Open descending thoracic aortic anesthesia</strong> pairs one-lung isolation (DLT) and dual above/below-clamp arterial lines with mild hypothermia, massive transfusion gear, and proactive preparation for declamping shock.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Monitoring, Airway & Blood Setup",
            "ordered": false,
            "items": [
              "<strong>Monitors:</strong> Standard ASA + <strong>Femoral arterial line + R radial line</strong> (above clamp) + BIS &amp; NIRS + TOE.",
              "<strong>Airway:</strong> <strong>Double-lumen tube (DLT)</strong> to collapse left lung for surgical exposure.",
              "<strong>Access &amp; Blood Conservation:</strong> Large-bore IV access, cell saver, and rapid infusion systems.",
              "<strong>Temperature:</strong> Mild hypothermia (neuro/cord protection without severe coagulopathy)."
            ]
          },
          "right": {
            "label": "Cross-Clamp vs. Declamping Shock",
            "ordered": false,
            "items": [
              "<strong>AXC On:</strong> ↑ SVR / ↑ LV afterload, ↑ CVP &amp; ↑ intrathecal pressure (ITP) → vasodilate / unload via LHB.",
              "<strong>Declamping Release:</strong> <span class='k-warn'>Profound hypotension</span> from abrupt ↓ SVR + lower-body sequestration + lactic acid/K⁺ washout depressing myocardium → preload fluids, gradual clamp release, and prepare vasopressors (noradrenaline/phenylephrine) + Ca²⁺/HCO₃⁻."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Endovascular Aortic Repair",
      "title": "TEVAR Anesthesia, Controlled Hypotension & Cord Protection",
      "pills": [
        {"text": "GA / Spinal / Epidural / Local", "color": "blue"},
        {"text": "TEE: Wire & Endoleaks", "color": "teal"},
        {"text": "Long Stent = CSF Drain + MEPs", "color": "amber"}
      ],
      "anchor": "<strong>TEVAR anesthesia</strong> spans local/sedation, neuraxial, or general anesthesia — selecting GA and formal spinal cord protection whenever TEE, apnea breath-holds, iliac conduits, or long-segment stent coverage are needed.",
      "blocks": [
        {
          "type": "card",
          "label": "TEVAR Anesthesia & Protective Measures",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Anesthetic Options:</strong> General, Spinal, Epidural, or Local anesthesia with sedation (choose GA when TEE, breath-holds, iliac conduits, or MEPs are required).",
            "<strong>Cardiovascular Monitoring:</strong> Invasive arterial line ± CVP + optional <strong>TEE</strong> (guidewire position, endoleaks, LV function).",
            "<strong>Deployment Hemodynamics:</strong> Brief controlled hypotension (rapid ventricular pacing, adenosine, or esmolol) during proximal stent deployment prevents 'windsock' distal migration.",
            "<strong>Cord &amp; Neuro Protection (Long Stent Coverage):</strong> May require formal spinal cord protection, lumbar CSF pressure monitoring / drainage, and neuromonitoring (MEPs / SSEPs)."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec16_p14_i1.jpg",
          "caption": "TEVAR catheter deployment and endovascular stent exclusion of descending thoracic aortic aneurysm."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Spinal Cord Perfusion Anatomy",
      "title": "Cord Arterial Supply, Artery of Adamkiewicz & Clamp Ischemia",
      "pills": [
        {"text": "1 ASA (Anterior 2/3 Motor)", "color": "red"},
        {"text": "Adamkiewicz: T8–L2 (Left)", "color": "teal"},
        {"text": "AXC → ↓Flow + ↑CVP/ITP", "color": "amber"}
      ],
      "anchor": "<strong>One anterior spinal artery (anterior 2/3 motor)</strong> and two posterolateral spinal arteries (posterior 1/3 sensory) depend on segmental feeders led by the <strong>Great Radicular Artery of Adamkiewicz (T8–L2, usually left)</strong> — making motor paraplegia far more common than sensory loss.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Longitudinal & Segmental Feeders",
            "ordered": false,
            "items": [
              "<strong>Longitudinal Trunks:</strong> 1 anterior spinal artery (ASA: anterior 2/3 motor) + 2 posterolateral spinal arteries (posterior 1/3 sensory).",
              "<strong>Top → Bottom Feeders:</strong> Vertebral &amp; cervical radicular (costocervical trunk) → thoracic radicular (intercostals) → <strong>Great radicular artery of Adamkiewicz (T8–L2, usually left; main thoracolumbar feeder)</strong> → infrarenal radicular (lumbar) + pelvic/iliac collaterals."
            ]
          },
          "right": {
            "label": "Vicious Cycle of AXC Cord Ischemia",
            "ordered": true,
            "items": [
              "AXC reduces distal arterial flow while simultaneously raising <strong>CVP and ITP</strong> → collapses perfusion pressure.",
              "Temporary or permanent collateral interruption causes primary ischemia → reperfusion injury.",
              "Spinal edema, hyperemia, and inflammation inside the rigid vertebral canal spike <strong>↑↑ ITP</strong> → secondary ischemic vicious cycle."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec16_p15_i1.jpg",
          "caption": "Spinal cord longitudinal trunks and segmental radicular feeders including the Artery of Adamkiewicz."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Paraplegia Risk & Protection",
      "title": "Paraplegia Incidence (4–16%), 7 Risk Factors & 3 Shields",
      "pills": [
        {"text": "Paraplegia Rate: 4–16%", "color": "red"},
        {"text": "7 Risk Factors", "color": "amber"},
        {"text": "Seq AXC • MEPs • CSF Drain", "color": "teal"}
      ],
      "anchor": "<strong>Spinal cord injury (paraplegia)</strong> complicates <strong>4–16% of thoracic aortic surgeries</strong>, driven by anatomical extent and ischemia duration and countered by sequential clamping, neuromonitoring, and CSF drainage.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "7 Risk Factors for Cord Ischemia",
            "ordered": true,
            "items": [
              "Extent of aneurysm (e.g., Crawford Type II).",
              "Longer aortic cross-clamp (AXC) duration.",
              "Emergency surgery.",
              "Previous distal aortic surgery.",
              "Severe atherosclerosis.",
              "Perioperative hypotension.",
              "Advanced age &amp; diabetes mellitus."
            ]
          },
          "right": {
            "label": "3 Protective Interventions",
            "ordered": true,
            "items": [
              "<strong>Sequential clamping + reimplantation</strong> of intercostal and lumbar vessels (moves distal clamp stepwise down aorta to minimize each segment's ischemic time).",
              "<strong>Neurophysiological monitoring:</strong> MEPs &amp; SSEPs.",
              "<strong>Lumbar CSF drainage:</strong> Lowers intrathecal pressure (ITP) to raise spinal cord perfusion pressure (SCPP)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "CSF Drainage Protocol",
      "title": "SCPP Formula, Drain Timing & Exact Routine Targets",
      "pills": [
        {"text": "SCPP = MAP − ITP (Target 70)", "color": "teal"},
        {"text": "ITP 10–15 (<15) | MAP > 80", "color": "blue"},
        {"text": "Max Drain ≤ 20 mL/h!", "color": "red"}
      ],
      "anchor": "<strong>Spinal Cord Perfusion Pressure (SCPP = MAP − ITP)</strong> is defended by draining CSF at L3–L4/L4–L5 (<strong>ITP 10–15 mmHg, ≤ 20 mL/h</strong>) while supporting <strong>MAP &gt; 80 mmHg</strong> with noradrenaline to target <strong>SCPP 70 mmHg</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Timing Debate, Exact Targets & Over-Drainage Trap",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Site &amp; Timing (L3–L4 or L4–L5):</strong> Usually sited <strong>after GA induction &amp; invasive lines</strong> (small direct cord/root trauma risk, avoids hypertensive aneurysm rupture during painful awake placement). Some place <strong>before induction</strong> so the awake patient reports paresthesia/radicular pain on contact and gives an immediate baseline neuro exam (strictly avoid HTN spikes!).",
            "<strong>Routine Targets:</strong> <strong>ITP 10–15 mmHg (&lt; 15 mmHg)</strong> • <strong>Drain rate up to 20 mL/h</strong> • <strong>SCPP 70 mmHg</strong> • <strong>MAP &gt; 80 mmHg</strong> (e.g., noradrenaline).",
            "<strong>Escalation Rules:</strong> If ITP stays ≥ 15 mmHg despite drainage → increase MAP further. If cord ischemia appears → raise SCPP &amp; MAP in <strong>5 mmHg increments</strong>.",
            "<span class='inline-trap'>⚠️ Subdural Hematoma Trap:</span> Never over-drain (&gt; 20 mL/h) or drop ITP rapidly without deficit — tears bridging subdural veins causing catastrophic intracranial/subdural hematoma or bloody CSF!"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Neuromonitoring",
      "title": "MEPs vs. SSEPs: Pathways, Drug Rules & Surgical Guidance",
      "pills": [
        {"text": "MEPs = Anterior Motor (Primary)", "color": "teal"},
        {"text": "Zero NMBAs for MEPs!", "color": "red"},
        {"text": "SSEPs = Posterior + MCA/ACA", "color": "blue"}
      ],
      "anchor": "<strong>Motor Evoked Potentials (MEPs)</strong> directly monitor vulnerable anterior motor tracts (requiring TIVA and no continuous NMBAs), while <strong>SSEPs</strong> track dorsal sensory columns and cortical MCA/ACA perfusion.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Feature", "Motor Evoked Potentials (MEPs)", "Somatosensory Evoked Potentials (SSEPs)"],
          "rows": [
            ["<strong>Pathway Monitored</strong>", "<strong>Anterior spinal cord descending motor tracts</strong>", "<strong>Posterior sensory columns + MCA/ACA cortex</strong>"],
            ["<strong>Technique</strong>", "Subdermal motor cortex stimulation → peripheral muscle contraction", "Mixed peripheral nerve stimulation → cortical/subcortical signal"],
            ["<strong>Clinical Role</strong>", "<strong>Primary / preferred</strong> for anterior cord; with sequential clamping, identifies intercostal/lumbar vessels to reimplant &amp; sets minimum MAP", "Used less frequently / adjunctively"],
            ["<strong>Anesthetic Drug Effect</strong>", "<span class='k-warn'>Abolished by NMBAs</span>; volatile-sensitive → maintain <strong>TIVA (propofol + remifentanil)</strong> or ≤ 0.5 MAC volatile and avoid continuous NMBAs post-intubation", "<strong>Resistant to NMBAs</strong>; attenuated by high-dose volatiles"]
          ],
          "highlightRows": [3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Intra-Op Cord Rescue",
      "title": "MEP/SSEP Drop (> 50%) — 3–5 Minute Rescue Protocol",
      "pills": [
        {"text": "Trigger: > 50% Amplitude Drop", "color": "red"},
        {"text": "Act Within 3–5 Minutes", "color": "amber"},
        {"text": "MAP >80 • Ao >60 • Hb ≥100", "color": "teal"}
      ],
      "anchor": "<strong>A &gt; 50% fall in MEP/SSEP amplitude</strong> (slide graphic also flags &gt; 75% critical alert) demands decisive surgical and hemodynamic rescue within <strong>3–5 minutes</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "4 Immediate Rescue Actions (Within 3–5 Minutes)",
          "tone": "red",
          "ordered": true,
          "items": [
            "<strong>Reimplant intercostal arteries</strong> into the aortic graft.",
            "<strong>Raise pressures:</strong> <strong>MAP &gt; 80 mmHg</strong> AND <strong>distal aortic pressure &gt; 60 mmHg</strong>.",
            "<strong>Optimize O₂ carrying capacity:</strong> Transfuse to <strong>Hb ≥ 100 g/L (10 g/dL)</strong>.",
            "<strong>Decompress canal:</strong> Drain lumbar CSF up to <strong>20 mL/h</strong>. <span class='inline-pearl'>★ Simultaneously exclude non-ischemic causes: unilateral leg loss from femoral cannula ischemia, recent NMBA/propofol bolus, or deep hypothermia!</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Post-Op ICU & Delayed Deficit",
      "title": "72-Hour Monitoring & The COPS Rescue Protocol",
      "pills": [
        {"text": "Continue ≤ 72 h Post-Op", "color": "blue"},
        {"text": "COPS: ITP < 5 | MAP > 90", "color": "red"},
        {"text": "Hb > 120 g/L | SCPP > 80", "color": "teal"}
      ],
      "anchor": "<strong>Neuromonitoring, ITP, and CSF drainage</strong> continue for <strong>up to 72 hours postoperatively</strong> with serial proximal/distal leg exams — escalating immediately to the <strong>COPS protocol</strong> if any neurological deficit appears.",
      "blocks": [
        {
          "type": "table",
          "headers": ["COPS Step", "Immediate Action & Escalated Rescue Targets (vs. Routine)"],
          "rows": [
            ["<strong>C — CSF Drain Status</strong>", "Patent drain → <strong>lie flat, keep ITP &lt; 5 mmHg</strong> (escalated from &lt; 15). No drain sited → urgent post-op lumbar CSF drain can reverse delayed deficits."],
            ["<strong>O — Optimize O₂ Delivery</strong>", "Supplemental O₂ (or intubate/ventilate): <strong>SpO₂ &gt; 95%</strong>, <strong>Hb &gt; 120 g/L (12 g/dL)</strong> (from ≥ 100), <strong>Cardiac Index (CI) &gt; 2.5 L/min/m²</strong>."],
            ["<strong>P / S — Patient Status</strong><br>(MAP, CPP, Cognition)", "Target <span class='k-warn'>SCPP &gt; 80 mmHg</span> (from 70) and <span class='k-warn'>MAP &gt; 90 mmHg</span> (from &gt; 80). <span class='inline-trap'>⚠️ Always perform a clamp trial at 48–72 h with normal coagulation/platelets before pulling a CSF drain to prevent epidural hematoma!</span>"]
          ],
          "highlightRows": [0, 2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hemostasis & TEG",
      "title": "Coagulopathy Drivers & 5 Classic TEG Patterns",
      "pills": [
        {"text": "Long R → FFP / Protamine", "color": "blue"},
        {"text": "Narrow MA → Plts / Cryo", "color": "amber"},
        {"text": "↑ LY30 → TXA / Aprotinin", "color": "red"}
      ],
      "anchor": "<strong>Thoracic aortic coagulopathy</strong> stems from platelet/factor dysfunction, thrombin activation, hypothermia, hyperfibrinolysis, and heparin — managed rapidly with cell salvage, factor concentrates, and point-of-care <strong>TEG</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["TEG Tracing Pattern", "Key Parameter Abnormality", "Targeted Hemostatic Therapy"],
          "rows": [
            ["<strong>1. Normal</strong>", "Normal R, K, α-angle, MA, LY30", "Inspect for surgical bleeding."],
            ["<strong>2. Anticoagulant / Factor Deficiency</strong>", "Prolonged <strong>R time</strong>", "<strong>FFP / PCC</strong> (or <strong>protamine</strong> if residual heparin)."],
            ["<strong>3. Platelet Inhibition / Hypofibrinogenemia</strong>", "Low α-angle, prolonged K, narrow <strong>MA</strong>", "<strong>Platelets &amp;/or Cryoprecipitate / Fibrinogen</strong>."],
            ["<strong>4. Hyperfibrinolysis</strong>", "Teardrop taper; <strong>↑ LY30</strong>", "<strong>Tranexamic acid (TXA) / aprotinin</strong>."],
            ["<strong>5. Hypercoagulable</strong>", "Short R, steep α-angle, wide MA", "High thrombosis risk → postoperative DVT prophylaxis. <span class='inline-trap'>⚠️ rFVIIa Trap: Never give rFVIIa before correcting acidosis, hypothermia, platelets, and fibrinogen — risks catastrophic graft thrombosis or stroke!</span>"]
          ],
          "highlightRows": [1, 2, 3]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec16_p21_i1.jpg",
          "caption": "Five classic Thromboelastography (TEG) tracings guiding targeted blood component and antifibrinolytic therapy."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Consent Benchmarks",
      "title": "Major Morbidity (16%) & Operative Mortality (8–10% vs. 30%)",
      "pills": [
        {"text": "16% Major Morbidity", "color": "red"},
        {"text": "8–10% Elective Mortality", "color": "amber"},
        {"text": "~30% Dissection Mortality", "color": "blue"}
      ],
      "anchor": "<strong>Thoracic aortic aneurysm surgery</strong> carries an expected <strong>16% major adverse outcome rate</strong> and <strong>8–10% elective operative mortality</strong> (rising to ~30% in acute emergency dissection) — vital benchmarks for informed consent.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "16% Major Adverse Outcomes",
            "ordered": true,
            "items": [
              "<strong>Renal failure</strong> requiring dialysis at discharge.",
              "<strong>Stroke.</strong>",
              "<strong>Permanent paraplegia or paraparesis.</strong>"
            ]
          },
          "right": {
            "label": "Operative Mortality Benchmarks",
            "ordered": false,
            "items": [
              "<strong>Elective Thoracic Aneurysm Repair:</strong> <strong>8–10%</strong>.",
              "<strong>Emergency Acute Aortic Dissection:</strong> <strong>~30%</strong>."
            ]
          }
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "High-Risk Pregnancy Case",
      "title": "Pregnant CTD Patient with 7 cm TA Aneurysm: Elective vs. Urgent CS",
      "pills": [
        {"text": "7 cm > 6.0 cm CTD Cutoff", "color": "red"},
        {"text": "Elective SBP 100–120 mmHg", "color": "teal"},
        {"text": "NO Ergometrine / Bolus Oxytocin", "color": "amber"}
      ],
      "vignette": "<strong>30-year-old pregnant female</strong> (3rd trimester: +40–50% CO &amp; estrogen/progesterone medial weakening) with <strong>connective tissue disease (CTD)</strong> and a <strong>7 cm long-segment thoracoabdominal (TA) aneurysm</strong> presenting for Cesarean section. Compare <strong>ELECTIVE</strong> vs. <strong>URGENT</strong> CS management.",
      "answerLabel": "✅ Answer: Multidisciplinary Hybrid-OR Plan (Elective vs. Urgent CS)",
      "answerIntro": "A <strong>7 cm TA aneurysm exceeds the 6.0 cm CTD rupture threshold</strong> — requiring a cardiac/hybrid OR, multidisciplinary team, and strict anti-impulse shear-stress control.",
      "answerItems": [
        "<strong>A. ELECTIVE CS (Stable):</strong> Cardiac/hybrid OR with CT surgeon, perfusionist (CPB/LHB), cell saver, rapid infuser, neonatology • CTA/MRI/TTE, baseline neuro exam, crossmatch, β-blocker control; 2 large-bore IVs, pre-induction <strong>R radial + femoral art lines</strong>, CVP, TEE ± NIRS • Opioid-blunted modified RSI GA (or carefully titrated graded epidural/CSE ONLY if no anticoagulation/impending repair); maintain <strong>SBP 100–120 mmHg</strong> (labetalol/esmolol/nicardipine) + left uterine displacement • Post-delivery ICU anti-impulse control → staged postpartum TA repair.",
        "<strong>B. URGENT CS (Pain, Expansion, Dissection, or Rupture):</strong> Massive transfusion protocol (MTP) + hybrid OR emergency GA CS immediately followed by aortic repair (LHB or CPB/DHCA) • Blunted RSI with ETT (DLT or bronchial blocker for thoracotomy phase), pre-induction arterial line (if no delay) + immediate post-induction TEE • Full heparinization after delivery (watch uterine bleeding — B-Lynch / packing / hysterectomy if needed) + full spinal cord protection.",
        "<strong>Uterotonic Choice:</strong> <strong>Slow low-dose oxytocin infusion ONLY</strong>."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Three Classic Lethal Traps in Pregnant Aortic Aneurysm",
      "wrongItems": [
        "<strong>Ergometrine:</strong> <span class='k-warn'>Fatal trap!</span> Triggers severe hypertensive vasoconstriction and immediate aortic rupture.",
        "<strong>Rapid IV Oxytocin Bolus (or Prolonged SNP):</strong> Rapid oxytocin bolus causes abrupt vasodilation, hypotension, and reflex tachycardia/<em>dP/dt</em> surge; prolonged sodium nitroprusside risks fetal cyanide toxicity.",
        "<strong>Neuraxial Block Before Imminent CPB/LHB:</strong> Risks catastrophic epidural hematoma if full systemic heparinization for urgent aortic repair is needed."
      ],
      "image": null
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Parameter / Category", "Exact Lecture Cutoff, Target, Formula & Fact"],
      "rows": [
        ["<strong>Definitions &amp; Classifications</strong>", "True aneurysm: <strong>≥ 50%</strong> over original diameter (all 3 layers) • Pseudo: 0 layers • Dissection: splits media<br><strong>DeBakey I (60%, Type A)</strong> • <strong>II (10–15%, Type A)</strong> • <strong>III (25–30%, Type B)</strong> • Malperfusion: L renal &amp; L common iliac; no pericardiocentesis in Type A"],
        ["<strong>Natural History &amp; Repair Cutoffs</strong>", "Untreated &gt; 6 cm: <strong>14.1%/yr</strong> risk, 5-yr survival 10–20% • Untreated dissection: <strong>50% @ 48 h (~1%/h)</strong>, ~90% @ 6 mo, surgery ~30%<br>Elective repair: growth <strong>&gt; 1 cm/yr</strong> • diameter <strong>&gt; 6.5 cm</strong> (general) or <strong>&gt; 6.0 cm</strong> (CTD) • Outcomes: <strong>16% morbidity</strong>, <strong>8–10% mortality</strong>"],
        ["<strong>Arch, DHCA, SACP &amp; LHB</strong>", "R axillary graft + R/bilat radial + femoral art lines + NIRS (&gt;20% drop or rSO₂ &lt;50%)<br><strong>DHCA (14–20 °C): 20–30 min</strong> • Mod (20–28 °C): 10–20 min • SACP (10–15 mL/kg/min @ 50–70 mmHg) or RCP via SVC<br><strong>Open DA:</strong> Corkscrew (shoulders <strong>60°</strong>, hips <strong>30°</strong>), DLT, LHB (LA → distal Ao, no O₂ator) vs CPB+DHCA if arch involved"],
        ["<strong>Spinal Cord &amp; CSF Drain</strong>", "1 ASA (ant 2/3 motor) + Artery of Adamkiewicz (<strong>T8–L2, left</strong>) • Paraplegia <strong>4–16%</strong> (7 risks, 3 shields)<br><strong>SCPP = MAP − ITP</strong> • Routine: ITP <strong>10–15 (&lt;15) mmHg</strong>, SCPP <strong>70 mmHg</strong>, MAP <strong>&gt; 80 mmHg</strong>, drain <strong>≤ 20 mL/h</strong> (L3–4/L4–5, <strong>≤ 72 h</strong>)"],
        ["<strong>MEPs/SSEPs &amp; COPS Rescue</strong>", "MEPs (anterior motor, <strong>NO NMBAs</strong>, TIVA) • <strong>&gt; 50% drop → act in 3–5 min:</strong> reimplant intercostals, <strong>MAP &gt; 80</strong>, <strong>distal Ao &gt; 60</strong>, <strong>Hb ≥ 100 g/L</strong>, CSF 20 mL/h<br><strong>COPS (Deficit):</strong> Flat, <strong>ITP &lt; 5 mmHg</strong>, SpO₂ &gt; 95%, <strong>Hb &gt; 120 g/L</strong>, CI &gt; 2.5, <strong>SCPP &gt; 80</strong>, <strong>MAP &gt; 90 mmHg</strong>"],
        ["<strong>TEG &amp; Pregnant CTD Case</strong>", "TEG: Long R → FFP/PCC/protamine • Narrow MA → Plts/Cryo • ↑ LY30 → TXA/aprotinin (no premature rFVIIa)<br>Pregnant 7 cm CTD: Hybrid OR, <strong>SBP 100–120 mmHg</strong>, <strong>slow oxytocin only</strong> (NO ergometrine / oxytocin bolus / neuraxial if CPB)"]
      ]
    }
  ]
};
