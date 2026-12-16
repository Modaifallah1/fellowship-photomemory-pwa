window.LEC_DATA = {
  "id": "lec07",
  "num": 7,
  "day": 1,
  "title": "Lecture 07: CVS Physiology, Valvular Heart Disease &",
  "subtitle": "Cardiopulmonary Bypass",
  "pages": [
    {
      "kind": "topic",
      "kicker": "Cardiac Anatomy",
      "title": "Major Heart Vessels, Coronary Ostia & Aortic Arch Branches",
      "pills": [
        {"text": "4 PVs → LA", "color": "blue"},
        {"text": "Sinuses = Coronary Ostia", "color": "red"},
        {"text": "Arch = 3 Great Vessels", "color": "teal"}
      ],
      "anchor": "<strong>Venous blood</strong> enters the heart via the venae cavae and four pulmonary veins, while arterial outflow exits via the pulmonary trunk and ascending aorta — whose arch branches into three head-and-upper-limb vessels.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Inflow Vessels",
            "ordered": false,
            "items": [
              "<strong>SVC &amp; IVC</strong> → Right Atrium (RA).",
              "<strong>4 Pulmonary Veins (R &amp; L)</strong> → Left Atrium (LA)."
            ]
          },
          "right": {
            "label": "Outflow Vessels & Branches",
            "ordered": false,
            "items": [
              "<strong>Pulmonary Trunk</strong> (from RV) → R &amp; L pulmonary arteries.",
              "<strong>Ascending Aorta</strong> (from LV): Gives off <strong>R &amp; L coronary ostia</strong> at the aortic sinuses; distal ascending aorta (proximal to brachiocephalic trunk) is the <strong>CPB arterial cannula site</strong>.",
              "<strong>Aortic Arch — 3 Great Vessels:</strong> (1) <strong>Brachiocephalic trunk</strong>, (2) <strong>Left common carotid</strong>, (3) <strong>Left subclavian</strong>. <span class='inline-trap'>⚠️ Do not confuse coronary ostia (ascending aorta) with the 3 arch branches!</span>"
            ]
          }
        },
        {
          "type": "card",
          "label": "★ Perioperative Arterial Line Relevance",
          "tone": "teal",
          "ordered": false,
          "items": [
            "Guides <strong>R vs L radial arterial line</strong> selection (coarctation, innominate clamping) and detects unequal pulses/BP in <strong>Type A aortic dissection</strong>."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pericardial Physiology",
      "title": "Pericardial Layers, Fluid Volume & Tamponade Compliance",
      "pills": [
        {"text": "Normal: 15–50 mL", "color": "teal"},
        {"text": "Acute Tamponade: 100–150 mL", "color": "red"},
        {"text": "Chronic Stretch: > 1–2 L", "color": "amber"}
      ],
      "anchor": "<strong>The pericardium</strong> is a double-walled fibroserous sac holding <strong>15–50 mL</strong> of lubricating serous fluid that protects, anchors, and prevents acute cardiac overfilling — where rapid accumulation of <strong>100–150 mL</strong> precipitates tamponade.",
      "blocks": [
        {
          "type": "card",
          "label": "Structure & 3 Core Functions",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Superficial Fibrous Pericardium:</strong> Tough, inelastic outer sac anchored to diaphragm &amp; great vessels.",
            "<strong>Deep Serous Pericardium (2 Layers):</strong> Parietal layer (lines fibrous sac) + Visceral / Epicardium (adheres to myocardium).",
            "<strong>3 Core Functions:</strong> Protects &amp; anchors the heart • prevents acute chamber overfilling • provides a low-friction surface (<strong>15–50 mL</strong> serous fluid)."
          ]
        },
        {
          "type": "table",
          "headers": ["Effusion Tempo", "Threshold Volume", "Hemodynamic Consequence"],
          "rows": [
            ["<strong>Acute Effusion</strong>", "<span class='k-warn'>100–150 mL</span>", "Inelastic fibrous sac cannot stretch → intrapericardial pressure spikes → equalization of diastolic pressures (<strong>RAP = RVEDP = PCWP = LVEDP</strong>) → tamponade. <span class='inline-trap'>⚠️ PPV &amp; propofol crash preload — keep HR, preload &amp; spontaneous breathing until drained!</span>"],
            ["<strong>Chronic Effusion</strong>", "<span class='k-blue'>&gt; 1–2 Liters</span>", "Gradual fibrous stretch delays tamponade until pericardial compliance limit is exceeded."]
          ],
          "highlightRows": [0]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cardiac Structure",
      "title": "Myocardial Wall Thickness, Laplace's Law & Coronary Perfusion",
      "pills": [
        {"text": "RV: 3–5 mm (~25 mmHg)", "color": "blue"},
        {"text": "LV: 10–12 mm (120 mmHg)", "color": "red"},
        {"text": "LV Subendocardium = Diastole ONLY", "color": "amber"}
      ],
      "anchor": "<strong>Myocardial wall thickness mirrors chamber pressure workload</strong> — making the LV (~<strong>10–12 mm</strong>) roughly three times thicker than the RV (~<strong>3–5 mm</strong>) and restricting LV subendocardial perfusion exclusively to diastole.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Chamber", "Wall & Geometry", "Pressure Load", "Coronary Flow & Failure Pattern"],
          "rows": [
            ["<strong>Atria</strong>", "Thin-walled", "Low pressure", "Receiving reservoirs &amp; primer pumps (atrial kick)."],
            ["<strong>Right Ventricle (RV)</strong>", "Moderately thin (<strong>3–5 mm</strong>), crescentic", "Low-resistance PA (~<strong>15–25/8 mmHg</strong>)", "Perfused in <strong>systole + diastole</strong>. Tolerates acute volume well, but <span class='inline-trap'>⚠️ fails rapidly with acute pressure overload (massive PE, HPV).</span>"],
            ["<strong>Left Ventricle (LV)</strong>", "Thickest (<strong>10–12 mm</strong>), concentric", "High SVR (<strong>120/80 mmHg</strong>)", "Subendocardium compressed in systole → perfused in <strong>diastole ONLY</strong>. Concentric LVH follows Laplace's law (<strong>Stress = [P × r] / 2h</strong>), normalizing wall stress while ↑ MVO₂ and impairing relaxation."]
          ],
          "highlightRows": [2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Valvular Anatomy",
      "title": "Heart Valves, Chordae Tendineae & Papillary Muscle Anchoring",
      "pills": [
        {"text": "S1 = AV Closure", "color": "blue"},
        {"text": "S2 = Semilunar Closure", "color": "teal"},
        {"text": "Post-Med Papillary = Single PDA/RCA", "color": "red"}
      ],
      "anchor": "<strong>Four cardiac valves</strong> enforce passive unidirectional flow along pressure gradients, with atrioventricular (AV) valves tethered by chordae tendineae and papillary muscles to prevent systolic eversion.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Valve Group", "Specific Valves & Flow", "Mechanism, Sound & Vulnerability"],
          "rows": [
            ["<strong>Atrioventricular (AV)</strong>", "<strong>Mitral (bicuspid):</strong> LA → LV<br><strong>Tricuspid:</strong> RA → RV", "Prevent backflow in <strong>systole</strong> (closure = <strong>S1</strong>). Anchored by chordae tendineae to papillary muscles (contract in systole to keep chordae taut, not pull valves open). <span class='inline-trap'>⚠️ Posteromedial papillary muscle has a single blood supply (PDA/RCA) → inferior MI rupture causes torrential MR!</span>"],
            ["<strong>Semilunar</strong>", "<strong>Aortic:</strong> LV → Aorta<br><strong>Pulmonary:</strong> RV → Pulm trunk", "Prevent backflow in <strong>diastole</strong> (closure = <strong>S2</strong>). Three pocket cusps; no chordae tendineae."]
          ],
          "highlightRows": [0]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec07_p05_i1.jpg",
          "caption": "Cardiac valves anatomy: AV valves (mitral, tricuspid with chordae/papillary muscles) & semilunar valves (aortic, pulmonary)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Electrophysiology",
      "title": "Cardiac Excitation Pathway & Autorhythmic Pacemaker Action Potentials",
      "pills": [
        {"text": "AV Node: 0.05 m/s (Slowest)", "color": "amber"},
        {"text": "Purkinje: 4 m/s (Fastest)", "color": "teal"},
        {"text": "Phase 0 = L-Type Ca²⁺", "color": "blue"}
      ],
      "anchor": "<strong>Cardiac impulses</strong> travel sequentially from the SA node through the AV node, bundle of His, bundle branches, and Purkinje fibers, driven by spontaneous <strong>Ca²⁺-mediated</strong> depolarization in autorhythmic pacemaker cells.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Excitation Sequence & Velocities",
            "ordered": true,
            "items": [
              "<strong>SA Node → Atria → AV Node:</strong> Physiological AV delay (<strong>~0.05 m/s</strong>, slowest) ensures complete atrial emptying.",
              "<strong>Bundle of His (AV Bundle):</strong> Only normal electrical bridge from atria to ventricles.",
              "<strong>R &amp; L Bundle Branches:</strong> Descend interventricular septum → apex.",
              "<strong>Purkinje Fibers:</strong> Fastest conduction (<strong>~4 m/s</strong>) spreading apex-to-base for synchronous ejection."
            ]
          },
          "right": {
            "label": "Autorhythmic Pacemaker Ionic Basis",
            "ordered": false,
            "items": [
              "<strong>Unstable Prepotential (Phase 4):</strong> Slow Na⁺ influx (<strong>If</strong>) + T-type Ca²⁺ brings membrane to threshold (<strong>−40 mV</strong>).",
              "<strong>Phase 0 Upstroke:</strong> <strong>L-type Ca²⁺ influx</strong> (NOT fast Na⁺ channels!).",
              "<strong>Phase 3 Repolarization:</strong> K⁺ efflux.",
              "<span class='inline-trap'>⚠️ Nodal Block Trap: Verapamil, diltiazem &amp; adenosine slow SA/AV nodes — never combine with β-blockers (risk of complete AV block)!</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ECG Waveform Basics",
      "title": "Surface ECG Waveforms, Hidden Atrial Repolarization & Lead Selection",
      "pills": [
        {"text": "P = Atrial Depol", "color": "blue"},
        {"text": "Lead II = P-Waves / AF", "color": "teal"},
        {"text": "Lead V5 = Anterolateral Ischemia", "color": "red"}
      ],
      "anchor": "<strong>On the surface ECG</strong>, the P wave reflects SA-triggered atrial depolarization, QRS reflects ventricular depolarization (masking atrial repolarization), and T reflects ventricular repolarization.",
      "blocks": [
        {
          "type": "table",
          "headers": ["ECG Event / Lead", "Physiological & Clinical Meaning"],
          "rows": [
            ["<strong>P Wave</strong>", "Atrial depolarization initiated by SA node (surface ECG cannot detect tiny SA node potential itself). <span class='inline-trap'>⚠️ Absent P waves + irregularly irregular R-R = Atrial Fibrillation → poorly tolerated in AS &amp; MS!</span>"],
            ["<strong>QRS Complex</strong>", "Ventricular depolarization — simultaneously <strong>masks atrial repolarization</strong> due to much larger ventricular voltage."],
            ["<strong>T Wave</strong>", "Ventricular repolarization."],
            ["<strong>Optimal Monitoring Leads</strong>", "<strong>Lead II:</strong> Best for P-waves &amp; arrhythmias • <strong>Lead V5 (V4/V5):</strong> Highest sensitivity for anterolateral ischemia."]
          ],
          "highlightRows": [0, 1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cardiac Cycle Mechanics",
      "title": "Isovolumetric Relaxation, Dicrotic Notch & Heart Rate Impact on Diastole",
      "pills": [
        {"text": "HR 75 = 0.8 s (Sys 0.3 / Dia 0.5)", "color": "blue"},
        {"text": "HR 150 = 0.4 s (Sys ~0.23 / Dia 0.17)", "color": "red"},
        {"text": "AS/MS Target HR: 60–75 bpm", "color": "teal"}
      ],
      "anchor": "<strong>The cardiac cycle</strong> spans all electrical and mechanical events from one systole to the next, where tachycardia dramatically slashes <strong>diastolic filling and coronary perfusion time</strong> while systole stays relatively fixed.",
      "blocks": [
        {
          "type": "card",
          "label": "Cycle Phases & Arterial Trace Landmarks",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Definition:</strong> End of one systole to end of next contraction = Electrical cycle (depol/repol) + Mechanical cycle (contraction/relaxation).",
            "<strong>Isovolumetric Relaxation (Early Diastole):</strong> Ventricles relax → pressure drops below aorta/PA → brief backflow snaps semilunar valves shut (<strong>S2</strong>) while AV valves remain closed (constant volume).",
            "<strong>Dicrotic Notch:</strong> Brief incisura/rise on aortic/arterial waveform as blood rebounds off closed aortic valve (slurred or lost in low SVR, AR, or overdamped art-lines)."
          ]
        },
        {
          "type": "table",
          "headers": ["Heart Rate", "Total Cycle", "Systole Duration", "Diastole Duration & Impact"],
          "rows": [
            ["<strong>HR 75 bpm</strong> (Normal)", "<strong>0.8 s</strong>", "≈ 0.3 s", "<strong>≈ 0.5 s</strong> — ample MV/AV filling &amp; LV subendocardial flow."],
            ["<strong>HR 150 bpm</strong> (Tachycardia)", "<strong>0.4 s</strong>", "~0.23–0.25 s (minimal drop)", "<span class='k-warn'>0.17 s (slashed!)</span> — starves ventricular filling (MS/AS) &amp; LV coronary perfusion (<strong>CPP = Ao DBP − LVEDP</strong>) while ↑ MVO₂."]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Guyton Venous Return",
      "title": "Stressed vs. Unstressed Volume & Mean Systemic Filling Pressure (MSFP)",
      "pills": [
        {"text": "65–70% Blood in Veins", "color": "blue"},
        {"text": "~70% Unstressed Reserve", "color": "amber"},
        {"text": "Normal MSFP ~7 mmHg", "color": "teal"}
      ],
      "anchor": "<strong>Unstressed volume</strong> (~70% of venous blood) fills compliant capacitance vessels at zero transmural pressure, whereas <strong>stressed volume</strong> stretches elastic walls to generate <strong>MSFP (~7 mmHg)</strong> — the upstream driving pressure for venous return.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Compartment", "Physiological Role", "Anesthetic Drug Shift"],
          "rows": [
            ["<strong>Unstressed Volume</strong><br>(Yellow lower compartment, ~70%)", "Fills systemic veins/venules (65–70% of blood volume) at zero transmural pressure → <strong>zero driving pressure</strong>.", "<strong>Propofol, volatiles &amp; neuraxial</strong> venodilate → shift stressed → unstressed → MSFP drops (<em>relative hypovolemia</em>)."],
            ["<strong>Stressed Volume</strong><br>(Blue upper compartment)", "Volume exceeding unstressed capacity stretches elastic walls → generates <strong>MSFP (~7 mmHg)</strong>.<br><strong>VR = (MSFP − RAP) / RVR</strong>", "<strong>Phenylephrine / Norepinephrine</strong> (small α₁ doses) venoconstrict → recruit unstressed reserve → stressed → restore VR without fluid overload!"]
          ],
          "highlightRows": [1]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec07_p09_i1.jpg",
          "caption": "Guyton vascular reservoir model: Stressed volume (blue) creates MSFP above Unstressed volume (yellow) to drive Venous Return toward RAP."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Valvular Heart Disease",
      "title": "Etiological Classification & Two Most Common Clinical Lesions",
      "pills": [
        {"text": "Congenital vs Acquired", "color": "blue"},
        {"text": "Top 2: MS & AS", "color": "red"},
        {"text": "Rheumatic (MS) / Calcific (AS)", "color": "amber"}
      ],
      "anchor": "<strong>Valvular heart diseases</strong> are classified as congenital or acquired, with <strong>Mitral Stenosis (MS)</strong> and <strong>Aortic Stenosis (AS)</strong> representing the two most common lesions encountered clinically.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Etiological Classification",
            "ordered": true,
            "items": [
              "<strong>Congenital:</strong> Valve atresia, congenital stenosis, malposition, or bicuspid aortic valve.",
              "<strong>Acquired:</strong> (a) Infective endocarditis, (b) <strong>Rheumatic heart disease</strong>, (c) <strong>Senile/degenerative calcification</strong>, (d) Myxomatous MV prolapse (MVP) → MR."
            ]
          },
          "right": {
            "label": "Clinical Frequency",
            "ordered": false,
            "items": [
              "<strong>Two Most Common Lesions:</strong> <strong>Mitral Stenosis (MS)</strong> &amp; <strong>Aortic Stenosis (AS)</strong>.",
              "<strong>Regional &amp; Age Pattern:</strong> Rheumatic heart disease dominates MS (and mixed lesions) in Egypt/developing regions; senile calcification (or early bicuspid calcification) dominates AS in older adults."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Preoperative Workup",
      "title": "Valvular Pre-op Assessment, ECHO Window & Mandatory Labs",
      "pills": [
        {"text": "ECHO ≤ 6 Months", "color": "teal"},
        {"text": "Focus: Creatinine Clearance", "color": "red"},
        {"text": "Check K⁺ & HGB/HCT", "color": "amber"}
      ],
      "anchor": "<strong>Valvular surgical candidates</strong> (including previously repaired valves for noncardiac surgery) require symptom-focused exam, an <strong>echocardiogram within 6 months</strong>, targeted organ-function labs, and strict hemodynamic/fluid control.",
      "blocks": [
        {
          "type": "card",
          "label": "Preoperative Evaluation, Labs & Intraoperative Principles",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Clinical + ECHO (≤ 6 Months):</strong> Assess dyspnea, angina, syncope, and NYHA class. <span class='inline-pearl'>★ Repeat ECHO immediately (&lt; 6 mo) if new/worsening symptoms or murmur appear — verify valve area, gradients, LVEF, LVESD/LVEDD, PASP &amp; RV function.</span>",
            "<strong>Mandatory Labs:</strong> <strong>HGB/HCT</strong>, <strong>Electrolytes (K⁺)</strong>, <strong>Liver function</strong>, <strong>Creatinine clearance</strong> (slide highlight), and <strong>Osmolality</strong>.",
            "<strong>General Intra-op Care:</strong> Pre-op optimization, meticulous optimal fluid balance, close hemodynamic monitoring, and strict avoidance of major CO drops or fluid shifts."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Risk Stratification",
      "title": "Four Intraoperative Predictors of Morbidity & Mortality in VHD",
      "pills": [
        {"text": "Thoracic/Up Abd: 2–3× Risk", "color": "amber"},
        {"text": "Duration > 3 Hours", "color": "blue"},
        {"text": "Emergency: 2–5× Risk", "color": "red"}
      ],
      "anchor": "<strong>Perioperative morbidity and mortality</strong> in valvular heart disease are governed by four intraoperative predictors: anesthetic hemodynamic control, surgical site, anesthesia duration <strong>&gt; 3 hours</strong>, and emergency timing.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Intraoperative Predictor", "High-Risk Condition / Target", "Quantified Risk & Mechanism"],
          "rows": [
            ["<strong>Choice of Anesthetic</strong>", "Hemodynamic stability", "Avoid <strong>significant hypotension</strong> and <strong>significant tachycardia</strong>."],
            ["<strong>Site of Surgery</strong>", "<strong>Thoracic &amp; upper abdominal</strong>", "<span class='k-warn'>2–3× higher risk</span> vs extremity surgery (neuroendocrine surge, third-spacing, ↓ FRC/diaphragm splinting, pain)."],
            ["<strong>Duration</strong>", "Prolonged anesthesia", "<span class='k-warn'>&gt; 3 hours</span> → ↑ morbidity &amp; mortality."],
            ["<strong>Emergency Surgery</strong>", "Unoptimized urgent cases", "<span class='k-warn'>2–5× greater risk</span> than elective surgery. <span class='inline-pearl'>★ For elective high-risk noncardiac surgery in severe symptomatic AS/MS, consider pre-op TAVR/SAVR or PBMV.</span>"]
          ],
          "highlightRows": [1, 3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "VHD Pathophysiology",
      "title": "Pressure vs. Volume Overload & Normal LV Pressure-Volume Loop",
      "pills": [
        {"text": "Stenotic = Pressure Load", "color": "red"},
        {"text": "Regurgitant = Volume Load", "color": "blue"},
        {"text": "Loop Width = SV (EDV − ESV)", "color": "teal"}
      ],
      "anchor": "<strong>Valvular lesions</strong> load the LV via pressure overload (AS, LA in MS) or volume overload (AR, MR), visualized on the counter-clockwise <strong>LV Pressure-Volume (P-V) loop</strong> whose width equals stroke volume.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Overload Patterns & Drug Determinants",
            "ordered": false,
            "items": [
              "<strong>Pressure Overload (AS; LA in MS):</strong> Tall, narrow loop (200+ mmHg, steep EDPVR).",
              "<strong>Volume Overload (AR, MR):</strong> Wide, right-shifted loop (large EDV; loss of true isovolumetric phases).",
              "<strong>Anesthetic Impact Determinants:</strong> Rhythm/rate, preload/afterload, contractility, SVR &amp; PVR."
            ]
          },
          "right": {
            "label": "Normal LV P-V Loop (Counter-Clockwise)",
            "ordered": true,
            "items": [
              "<strong>Filling (Bottom):</strong> MV opens → rapid/reduced filling → atrial kick → reaches <strong>EDV (ECV) &amp; LVEDP (Ped)</strong>; MV closes.",
              "<strong>Isovolumetric Contraction (Right):</strong> Constant EDV until LV pressure &gt; aortic.",
              "<strong>Ejection (Top):</strong> AV opens → EDV → ESV; AV closes at <strong>Pes</strong> (<strong>Width = SV = EDV − ESV</strong>).",
              "<strong>Isovolumetric Relaxation (Left):</strong> Constant ESV until LV pressure &lt; LA → MV reopens."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec07_p13_i1.jpg",
          "caption": "Normal LV Pressure-Volume Loop: Filling (ECV/Ped), Isovolumetric contraction, Ejection (SV = EDV − ESV, Pes), and Isovolumetric relaxation."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Aortic Stenosis",
      "title": "Aortic Stenosis Grading: Mean Gradient & Valve Area Cutoffs",
      "pills": [
        {"text": "Normal AVA: 2.5–3.5 cm²", "color": "teal"},
        {"text": "Severe: 40–50 / 0.8–1.0", "color": "amber"},
        {"text": "Critical: > 50 mmHg / < 0.8 cm²", "color": "red"}
      ],
      "anchor": "<strong>Normal aortic valve area (AVA) is 2.5–3.5 cm²</strong>; clinically, severe AS starts at mean gradients of <strong>40–50 mmHg</strong> (AVA <strong>0.8–1.0 cm²</strong>), progressing to <strong>critical AS (&gt; 50 mmHg, AVA &lt; 0.8 cm²)</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["AS Severity", "Mean Gradient (mmHg)", "Aortic Valve Area (cm²)"],
          "rows": [
            ["<strong>Mild</strong>", "&lt; 25", "≥ 1.5"],
            ["<strong>Moderate</strong>", "25–40", "1.0–1.5"],
            ["<strong>Severe</strong>", "40–50", "0.8–1.0"],
            ["<strong>Critical</strong>", "<span class='k-warn'>&gt; 50</span>", "<span class='k-warn'>&lt; 0.8</span>"]
          ],
          "highlightRows": [3]
        },
        {
          "type": "card",
          "label": "Guideline Nuance & Low-Flow Trap",
          "tone": "amber",
          "ordered": false,
          "items": [
            "<strong>Modern ACC/AHA &amp; ESC Cutoffs:</strong> Define severe AS as <strong>AVA ≤ 1.0 cm²</strong>, mean gradient <strong>≥ 40 mmHg</strong>, and <strong>Vmax ≥ 4.0 m/s</strong>.",
            "<span class='inline-trap'>⚠️ Low-Flow, Low-Gradient Trap: Never rule out severe AS simply because the mean gradient is &lt; 40 mmHg when LVEF/SV is low — verify AVA (&lt; 1.0 cm²) and dobutamine stress echo!</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Aortic Stenosis",
      "title": "Chronic AS Pathophysiology (LVPO), Chamber Pressures & AF Collapse",
      "pills": [
        {"text": "LV 220/25 mmHg Decomp", "color": "red"},
        {"text": "Atrial Kick = ~30% CO", "color": "amber"},
        {"text": "CO Drops 6 → 4 L/min", "color": "blue"}
      ],
      "anchor": "<strong>Chronic LV pressure overload (LVPO)</strong> builds concentric LVH with a stiff, noncompliant ventricle (LVEDP 25 mmHg), making <strong>atrial fibrillation</strong> catastrophic by eliminating the <strong>30% atrial kick</strong> and inducing tachycardia.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Stage", "LV (mmHg)", "Aorta (mmHg)", "LA / PV", "PA (mmHg)", "CO"],
          "rows": [
            ["<strong>Normal</strong>", "120/6", "120/80", "5", "15/5", "6 L/min"],
            ["<strong>Compensated AS</strong>", "220/8", "120/80", "8", "20/8", "6 L/min"],
            ["<strong>Decompensated AS + LVH</strong>", "<span class='k-warn'>220/25</span>", "120/80", "<span class='k-warn'>25</span>", "<span class='k-warn'>50/25</span>", "<span class='k-warn'>4 L/min</span>"]
          ],
          "highlightRows": [2]
        },
        {
          "type": "card",
          "label": "Why AF Collapses AS & Natural History Without AVR",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>LVPO Cascade:</strong> Chronic LVPO → concentric LVH → stiff LV → ↑ LVEDP + ↑ mass → ↑ MVO₂ (tolerated decades) → LV fails → CHF (LVEDP 25 backs up directly into LA 25 and PA 50/25).",
            "<strong>Why AF Is Catastrophic:</strong> (1) Loss of <strong>~30% atrial kick</strong> filling stiff LV; (2) Rapid HR slashes diastole &amp; CPP; (3) Acute pulmonary edema &amp; severe hypotension.",
            "<strong>Classic Survival Without AVR:</strong> Angina (~<strong>5 yr</strong>) → Syncope (~<strong>3 yr</strong>) → Dyspnea/CHF (~<strong>2 yr</strong>)."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec07_p15_i1.jpg",
          "caption": "Hemodynamic pressures & CO across Normal (6 L/min), Compensated AS (LV 220/8), and Decompensated AS + LVH (LV 220/25, PA 50/25, CO 4 L/min)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Aortic Stenosis",
      "title": "Severe AS Anesthetic Goals, Phenylephrine Rescue & Cardiac Arrest Trap",
      "pills": [
        {"text": "HR 60–75 bpm • Strict Sinus", "color": "teal"},
        {"text": "1st Pressor: Phenylephrine", "color": "blue"},
        {"text": "CPR Fails Across Tight Valve", "color": "red"}
      ],
      "anchor": "<strong>Severe AS has a low fixed cardiac output</strong> requiring full preload, maintained/high SVR, strict sinus rhythm (HR <strong>60–75 bpm</strong>), and prompt <strong>phenylephrine</strong> for hypotension — because cardiac arrest is virtually irreversible by external CPR.",
      "blocks": [
        {
          "type": "card",
          "label": "Hemodynamic Goals ('Low Fixed Cardiac Output') & Conduct",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Preload:</strong> <strong>Increased / Full</strong> (required to fill stiff hypertrophied LV).",
            "<strong>Afterload (SVR):</strong> <strong>Increased / Maintained</strong> — because SV is fixed, MAP = CO × SVR drops directly if SVR falls, collapsing <strong>CPP (= Ao DBP − 25)</strong>. Use <strong>Phenylephrine 1st-line</strong> (pure α₁ restores DBP without tachycardia).",
            "<strong>Rhythm &amp; Rate:</strong> <strong>Strict Sinus Rhythm</strong> (~30% atrial kick) at <strong>60–75 bpm</strong> — avoid hypotension, tachycardia, and bradycardia. Apply defibrillator pads pre-induction; cardiovert unstable SVT/new AF immediately!",
            "<strong>Induction &amp; Arrest Warning:</strong> Pre-induction arterial line + vasopressor primed; induce smoothly with <strong>etomidate or titrated fentanyl/midazolam</strong>. <span class='inline-trap'>⚠️ Lethal Arrest Trap: Sudden ↓ contractility or arrest is nearly always fatal because external chest compressions cannot push adequate CO across a critical stenotic valve!</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Acute Aortic Regurgitation",
      "title": "Acute AR: Etiology, Stiff LV Shock & Contraindication to IABP",
      "pills": [
        {"text": "IE / Dissection / TAVR / Trauma", "color": "red"},
        {"text": "LVEDP 40–50 mmHg", "color": "amber"},
        {"text": "Bridge HR 80–100 + ↓ SVR", "color": "teal"},
        {"text": "NO IABP / NO Heavy β-Blocker", "color": "red"}
      ],
      "anchor": "<strong>Acute Aortic Regurgitation</strong> dumps regurgitant volume into an unadapted normal-sized stiff LV (<strong>LVEDP 40–50 mmHg</strong>), causing premature MV closure, flash pulmonary edema, and cardiogenic shock demanding urgent surgery.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Etiology & Pathophysiology",
            "ordered": false,
            "items": [
              "<strong>Valve Etiology:</strong> Most often <strong>Infective Endocarditis (IE)</strong>.",
              "<strong>Aortic Etiology:</strong> <strong>Aortic Dissection</strong>, iatrogenic <strong>TAVR</strong> complication, blunt chest trauma.",
              "<strong>Unadapted Stiff LV:</strong> Unlike chronic AR (eccentric dilation over years), sudden backflow spikes <strong>LVEDP (40–50 mmHg)</strong> → premature MV closure, pulmonary edema &amp; low forward CO."
            ]
          },
          "right": {
            "label": "Urgent Management & Traps",
            "ordered": false,
            "items": [
              "<strong>Definitive Rx:</strong> Urgent TEE/TTE diagnosis + <strong>lifesaving urgent AVR</strong>.",
              "<strong>Bridge to OR:</strong> Target <strong>HR 80–100 bpm</strong> + <strong>↓ SVR</strong> (nitroprusside/nicardipine unless aortic dissection) + inotropes.",
              "<span class='inline-trap'>⚠️ Strictly Contraindicated: IABP (diastolic balloon inflation worsens aortic regurgitation!) and aggressive β-blockers (bradycardia prolongs diastole &amp; ↑ regurgitant volume).</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Mitral Stenosis",
      "title": "Mitral Stenosis Hemodynamics: Upstream Congestion vs. Underloaded LV",
      "pills": [
        {"text": "Target HR 60–75 bpm", "color": "teal"},
        {"text": "Guard PVR (Avoid HPV)", "color": "red"},
        {"text": "LV MVO₂ Not Major Threat", "color": "blue"}
      ],
      "anchor": "<strong>Mitral Stenosis (MS)</strong> obstructs LA emptying across a narrowed mitral orifice — threatening the <strong>upstream LA, pulmonary vascular bed, and RV</strong> while leaving the downstream LV chronically underloaded and fixed in stroke volume.",
      "blocks": [
        {
          "type": "card",
          "label": "Intraoperative Hemodynamic Goals in Mitral Stenosis",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Diastolic Filling Time:</strong> Strictly prevent tachycardia (target <strong>HR 60–75 bpm</strong>) to allow passive LA→LV flow.",
            "<strong>Preload:</strong> Adequate without overload — avoid BOTH hypovolemia (drops LA→LV gradient) AND fluid overload (pulmonary edema).",
            "<strong>Pulmonary Vasculature &amp; RV:</strong> Prevent pulmonary vasoconstriction (avoid <strong>hypoxia, hypercarbia, acidosis, hypothermia, pain, light anesthesia, N₂O</strong>) to prevent acute RV failure.",
            "<strong>Contractility, Afterload &amp; MVO₂:</strong> Maintain contractility and <strong>maintain SVR</strong> (downstream LV has fixed low SV); <strong>LV MVO₂ is NOT a major issue</strong> (unlike AS, LV is underloaded).",
            "<strong>Rhythm:</strong> Maintain sinus rhythm; in chronic AF, tightly control ventricular rate."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Mitral Stenosis Pharmacology",
      "title": "Mitral Stenosis Medications, Vasopressor Choice & Neuraxial Rules",
      "pills": [
        {"text": "Phenylephrine > Ephedrine", "color": "teal"},
        {"text": "Epidural > Spinal", "color": "blue"},
        {"text": "Avoid Ketamine & Oversedation", "color": "red"}
      ],
      "anchor": "<strong>Anesthetic pharmacology in MS</strong> continues HR-control drugs, corrects diuretic hypokalemia, avoids sedative hypercarbia and ketamine, favors <strong>phenylephrine</strong> and <strong>slowly titrated epidural</strong> over spinal, and blunts reversal tachycardia.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Pre-op & Post-op Precautions",
            "ordered": false,
            "items": [
              "<strong>Premedication:</strong> Low-dose opioids/BZDs only — <span class='inline-trap'>⚠️ extreme sensitivity causes hypercarbia/hypoxia → acute HPV &amp; RV crash!</span>",
              "<strong>Chronic Meds:</strong> Continue HR-control drugs (β-blockers, digoxin, diltiazem); fix diuretic-induced ↓ K⁺; continue anticoagulants for minor surgery or hold/bridge for major bleeding/regional.",
              "<strong>Post-op Risks:</strong> Respiratory depression (hypercarbia → RV failure), AF/tachycardia, pulmonary edema from third-space fluid mobilization."
            ]
          },
          "right": {
            "label": "Intra-op Drug & Technique Rules",
            "ordered": false,
            "items": [
              "<strong>Vasopressor:</strong> <strong>Phenylephrine &gt; Ephedrine</strong> (avoids β₁ tachycardia).",
              "<strong>Induction Agent:</strong> <strong>Avoid Ketamine</strong> (raises HR &amp; PVR).",
              "<strong>Neuraxial:</strong> <strong>Epidural &gt; Single-Shot Spinal</strong> (slow titration avoids abrupt preload/SVR drop &amp; reflex tachycardia).",
              "<strong>Reversal:</strong> Give neostigmine/anticholinergic <strong>slowly</strong> to blunt atropine/glycopyrrolate tachycardia."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Mitral Regurgitation",
      "title": "Mitral Regurgitation ('Faster, Fuller, Forward') & Obstetric Care",
      "pills": [
        {"text": "Target HR 80–90 bpm", "color": "teal"},
        {"text": "Low-Normal SVR", "color": "blue"},
        {"text": "Epidural/CSE Well Tolerated", "color": "amber"}
      ],
      "anchor": "<strong>Mitral Regurgitation (MR)</strong> thrives on <strong>\"Faster, Fuller, Forward\"</strong> physiology — maintaining HR <strong>80–90 bpm</strong>, full preload, and <strong>low-normal SVR</strong> to shrink the regurgitant fraction into the LA, making neuraxial analgesia well tolerated.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "General Anesthesia & Hemodynamics",
            "ordered": false,
            "items": [
              "<strong>Hemodynamic Target:</strong> HR <strong>80–90 bpm</strong> (avoid bradycardia, which increases regurgitant time/LV dilation), adequate preload, and <strong>low-normal SVR</strong> to promote forward flow. <span class='inline-pearl'>★ Remember: LVEF overestimates true forward LV function in MR!</span>",
              "<strong>Severe LV Dysfunction:</strong> Opioid-based GA preferred (minimal myocardial depression).",
              "<strong>Ventilation:</strong> Near-normal acid-base; sufficient expiratory time between breaths for venous return.",
              "<strong>Neuraxial:</strong> Spinal &amp; epidural well tolerated (avoid bradycardia)."
            ]
          },
          "right": {
            "label": "Pregnancy, Labor & Cesarean Section",
            "ordered": false,
            "items": [
              "<strong>Delivery Mode:</strong> No absolute delivery-mode restriction for mild-to-moderate MR.",
              "<strong>Pre-Labor:</strong> Diuretics and vasodilators as indicated.",
              "<strong>Labor &amp; CS:</strong> <strong>Epidural / CSE well tolerated</strong> — pain relief blunts catecholamine SVR spikes and ↓ SVR aids forward stroke volume.",
              "<strong>NYHA Class 3–4:</strong> General anesthesia may be required."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Mitral Valve Prolapse",
      "title": "Mitral Valve Prolapse (MVP): Guarding Preload & Preventing Click/MR",
      "pills": [
        {"text": "Guard Preload (Keep LV Full)", "color": "teal"},
        {"text": "Continue Antiarrhythmics", "color": "blue"},
        {"text": "Small LV = Earlier Prolapse", "color": "red"}
      ],
      "anchor": "<strong>Mitral Valve Prolapse (MVP)</strong> management rests on three rules: prevent preload reductions, continue perioperative antiarrhythmics, and apply MR hemodynamic principles — because a smaller LV cavity worsens leaflet prolapse.",
      "blocks": [
        {
          "type": "card",
          "label": "Three Core Rules & Paradoxical LV Mechanics",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Avoid Decrease in Preload:</strong> Maintain intravascular volume; <span class='inline-trap'>⚠️ Hypovolemia, standing, Valsalva, tachycardia, or high inotropy shrink LV cavity size so redundant leaflets prolapse earlier in systole → earlier midsystolic click, louder late-systolic murmur, worse MR &amp; arrhythmias!</span>",
            "<strong>Continue Antiarrhythmic Drugs:</strong> Never omit baseline antiarrhythmics perioperatively.",
            "<strong>Apply MR Hemodynamics:</strong> Mild ↓ SVR while avoiding bradycardia and sympathetic/contractility surges."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Perioperative Pharmacology",
      "title": "Chronic Cardiovascular Drugs (Continue vs. Hold) & 5 Protective Therapies",
      "pills": [
        {"text": "Continue BB & Statins", "color": "teal"},
        {"text": "Hold ACEi / Diuretics / Digoxin", "color": "red"},
        {"text": "5 Protective Therapies", "color": "blue"}
      ],
      "anchor": "<strong>On the morning of surgery</strong>, β-blockers, antiarrhythmics, antianginals, statins, and usually aspirin are continued, whereas <strong>ACE inhibitors, diuretics, digitalis, and oral hypoglycemics</strong> are held.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Continue Perioperatively",
            "ordered": false,
            "items": [
              "<strong>Antianginals &amp; Antihypertensives</strong> (except ACEi)",
              "<strong>Antiarrhythmics</strong>",
              "<strong>β-blockers &amp; Statins</strong>",
              "<strong>Aspirin</strong> (continued in most; held in select bleeding-risk centers)"
            ]
          },
          "right": {
            "label": "Discontinue (Day of Surgery)",
            "ordered": false,
            "items": [
              "<strong>ACE Inhibitors / ARBs:</strong> Blunt RAAS → catecholamine-resistant hypotension (often needs vasopressin).",
              "<strong>Diuretics:</strong> Risk hypovolemia &amp; hypokalemia.",
              "<strong>Digitalis:</strong> Narrow therapeutic index &amp; ↓ K⁺ toxicity (continue ONLY if needed for AF rate control in MS).",
              "<strong>Oral Hypoglycemics</strong>"
            ]
          }
        },
        {
          "type": "card",
          "label": "5 Protective Perioperative Therapies (Lecture List)",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>1. Antibiotic prophylaxis</strong> • <strong>2. Anticoagulation</strong> • <strong>3. Beta-blockade</strong> • <strong>4. Statins</strong> • <strong>5. Recombinant BNP (Nesiritide)</strong> (balanced vasodilation + natriuresis)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Infective Endocarditis",
      "title": "IE Prophylaxis Framework: Who, Which Procedures & Antibiotic Regimens",
      "pills": [
        {"text": "Target: Viridans Strep", "color": "teal"},
        {"text": "30–60 Min Pre-op", "color": "blue"},
        {"text": "Amoxicillin 2 g PO (50 mg/kg)", "color": "amber"}
      ],
      "anchor": "<strong>Infective Endocarditis (IE) prophylaxis</strong> answers three core questions: which lesions carry highest risk, which procedures generate significant bacteremia, and which antibiotic covers <strong>viridans streptococci</strong> 30–60 minutes pre-op.",
      "blocks": [
        {
          "type": "card",
          "label": "3 Main Questions Guiding IE Prophylaxis",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>1. Which Patients Have High Risk?</strong> Prosthetic valves or prosthetic valve repair (incl. TAVR), prior IE, unrepaired cyanotic CHD (or &lt; 6 months post-patch / residual defect), and cardiac transplant valvulopathy. <span class='inline-pearl'>★ Modern AHA/ESC guidelines exclude routine native MS/AS/MR/MVP alone.</span>",
            "<strong>2. Which Procedures Cause Significant Bacteremia?</strong> Dental gingival/periapical/oral mucosa perforation; respiratory mucosa biopsy/incision; infected skin/MSK/GI/GU procedures (NOT clean GI/GU procedures).",
            "<strong>3. Which Antibiotics Target Viridans Streptococci (30–60 min Pre-op; up to 2 h Post if Missed)?</strong><br>• <strong>Standard PO:</strong> <strong>Amoxicillin 2 g PO</strong> (child <strong>50 mg/kg</strong>).<br>• <strong>NPO (IV/IM):</strong> <strong>Ampicillin 2 g</strong> or <strong>Cefazolin / Ceftriaxone 1 g</strong>.<br>• <strong>Penicillin-Allergic:</strong> <strong>Cephalexin 2 g PO</strong> / <strong>Azithromycin or Clarithromycin 500 mg</strong> / <strong>Doxycycline 100 mg</strong> (or Cefazolin/Ceftriaxone/Vancomycin IV — <em>clindamycin removed for C. diff risk</em>)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Regional Anesthesia",
      "title": "Neuraxial Safety Matrix by Valvular Lesion",
      "pills": [
        {"text": "CONTRAINDICATED: Severe AS & HOCM", "color": "red"},
        {"text": "TOLERATED: MR & Chronic AR", "color": "teal"},
        {"text": "MS: Epidural > Spinal", "color": "amber"}
      ],
      "anchor": "<strong>Central neuraxial blockade</strong> causes abrupt sympathetic efferent loss, dropping venous return and SVR — making it <strong>strictly contraindicated in severe AS and HOCM</strong> while generally well tolerated in regurgitant lesions.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Lesion", "Neuraxial Status", "Mechanism & Monitoring Rule"],
          "rows": [
            ["<strong>Severe Aortic Stenosis (AS)</strong>", "<span class='k-warn'>STRICTLY CONTRAINDICATED</span>", "Sudden ↓ SVR drops Ao DBP against high LVEDP → myocardial ischemia &amp; irreversible cardiac arrest."],
            ["<strong>HOCM</strong>", "<span class='k-warn'>STRICTLY CONTRAINDICATED</span>", "↓ Preload + ↓ afterload narrows LVOT &amp; worsens systolic anterior motion (SAM)."],
            ["<strong>Mitral Stenosis (MS)</strong>", "<strong>Epidural &gt; Single-Shot Spinal</strong>", "Slow epidural titration preserves SVR &amp; HR; single-shot spinal triggers abrupt hypotension + reflex tachycardia."],
            ["<strong>MR &amp; Chronic AR</strong>", "<strong>Well Tolerated</strong>", "Controlled ↓ SVR enhances forward stroke volume (avoid bradycardia!). Monitor carefully with <strong>arterial line &amp; ECG</strong>."]
          ],
          "highlightRows": [0, 1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cardiopulmonary Bypass",
      "title": "Four Functions of CPB & Pre-Bypass Anesthetic Management",
      "pills": [
        {"text": "4 CPB Functions", "color": "blue"},
        {"text": "Heparin 300–400 U/kg", "color": "amber"},
        {"text": "ACT ≥ 400–480 s", "color": "red"},
        {"text": "Cardioplegia K⁺ 15–30 mEq/L", "color": "teal"}
      ],
      "anchor": "<strong>Cardiopulmonary Bypass (CPB)</strong> sustains systemic perfusion via four core circuit functions while pre-CPB management centers on full heparinization (<strong>ACT ≥ 400–480 s</strong>), cannulation, monitoring, and diastolic cardioplegic arrest.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "4 Major CPB Circuit Functions",
            "ordered": true,
            "items": [
              "<strong>Gas Exchange:</strong> O₂ &amp; CO₂ exchange (membrane oxygenator).",
              "<strong>Circulation:</strong> Systemic blood flow (roller or centrifugal pump).",
              "<strong>Thermoregulation:</strong> Systemic cooling &amp; rewarming (heat exchanger).",
              "<strong>Cardiac Diversion:</strong> Diverts venous blood to provide a <strong>bloodless surgical field</strong>."
            ]
          },
          "right": {
            "label": "Pre-CPB Anesthetic Management",
            "ordered": false,
            "items": [
              "<strong>Anticoagulation:</strong> <strong>Heparin 300–400 U/kg IV</strong> → verify <strong>ACT ≥ 400–480 s</strong> (recheck q30m); reverse post-CPB with slow protamine (~<strong>1 mg / 100 U</strong> heparin).",
              "<strong>Cannulation:</strong> Ascending aorta + RA / bicaval.",
              "<strong>Monitoring:</strong> Temp, ABG, ACT, depth, hemodynamics.",
              "<strong>Myocardial Protection:</strong> Hypothermia + crystalloid/blood cardioplegia (<strong>K⁺ 15–30 mEq/L</strong> arrests heart in diastole).",
              "<strong>Circuit Prep:</strong> Prime, de-air, confirm ACT before going on bypass."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "CPB Separation",
      "title": "10-Point Preparation for Separation-from-Bypass Checklist",
      "pills": [
        {"text": "NP Temp 36–37°C", "color": "amber"},
        {"text": "SvO₂ ≥ 70% • Hct 20–25%", "color": "blue"},
        {"text": "K⁺ 4.0–5.0 mEq/L", "color": "teal"},
        {"text": "VENTILATOR ON!", "color": "red"}
      ],
      "anchor": "<strong>Safe weaning from CPB</strong> demands systematic completion of the <strong>10-point separation checklist</strong> verifying surgical de-airing, normothermia, rhythm, adequate perfusion, corrected labs/electrolytes, live monitors, and active lung ventilation.",
      "blocks": [
        {
          "type": "card",
          "label": "10-Point CPB Weaning Checklist",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>De-airing &amp; Surgical Repair:</strong> Air evacuated (verify on TEE) &amp; hemostasis secured.",
            "<strong>Rewarming Completed:</strong> Nasopharyngeal <strong>36–37°C</strong>; Rectal/bladder <strong>≥ 35°C &amp; ≤ 37°C</strong> (&gt;37.5°C worsens brain injury; &lt;35°C causes coagulopathy &amp; afterdrop).",
            "<strong>Adequacy of Anesthesia &amp; Relaxation:</strong> Ensure awareness prevention &amp; NMB.",
            "<strong>Stable Rate &amp; Rhythm:</strong> Sinus rhythm or epicardial pacing (<strong>AAI / DDD / VVI</strong>) ready.",
            "<strong>Pump Flow &amp; Pressure:</strong> Flow keeps <strong>SvO₂ ≥ 70%</strong>; normothermic MAP.",
            "<strong>Metabolic Parameters:</strong> Normal ABG (pH/PaO₂/PaCO₂) • <strong>Hct 20–25%</strong> (O₂ delivery vs viscosity) • <strong>K⁺ 4.0–5.0 mEq/L</strong> • <strong>Normal iCa²⁺</strong> (citrate lowers iCa²⁺ → weak contractility).",
            "<strong>Monitors &amp; Catheters:</strong> Transducers re-zeroed; TEE unfrozen.",
            "<strong>Respiratory:</strong> Lungs re-expanded, exclude pneumothorax, drain pleural fluid, <strong>reinstitute mechanical ventilation (ON!)</strong> — <span class='inline-trap'>⚠️ Fatal Trap: Forgetting to turn the ventilator ON before weaning CPB causes rapid hypoxemia/arrest — verify chest rise &amp; EtCO₂!</span>",
            "<strong>IV Fluids Restarted:</strong> All lines unclamped and flowing.",
            "<strong>Vasoactive Drugs Prepared:</strong> Inotropes, vasopressors &amp; vasodilators primed on pumps."
          ]
        }
      ]
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Lesion / Topic", "Preload / SVR / HR Targets", "Key Cutoffs, Drugs & Viva Traps"],
      "rows": [
        ["<strong>Aortic Stenosis (AS)</strong>", "<strong>Preload:</strong> Full / ↑ • <strong>SVR:</strong> Maintain / ↑<br><strong>HR:</strong> 60–75 bpm, Strict Sinus (30% kick)", "Normal AVA <strong>2.5–3.5 cm²</strong> • Critical: <strong>AVA &lt; 0.8 cm², Mean Grad &gt; 50 mmHg</strong>. Phenylephrine 1st line. <span class='k-warn'>Neuraxial CONTRAINDICATED.</span> CPR ineffective."],
        ["<strong>Mitral Stenosis (MS)</strong>", "<strong>Preload:</strong> Balanced • <strong>SVR:</strong> Maintain<br><strong>HR:</strong> 60–75 bpm (preserve diastole; rate-control AF)", "Avoid ketamine; phenylephrine &gt; ephedrine; epidural &gt; spinal; slow reversal; avoid hypoxia/hypercarbia (↑ PVR → RV fail). LV MVO₂ OK."],
        ["<strong>Mitral Regurgitation (MR)</strong>", "<strong>Preload:</strong> Normal–Full • <strong>SVR:</strong> Low-Normal<br><strong>HR:</strong> 80–90 bpm (avoid bradycardia)", "Opioid GA if severe LV dysfunction; expiratory time for VR; spinal/epidural OK; pregnancy NYHA 3–4 may need GA. LVEF overestimates function."],
        ["<strong>Acute AR</strong>", "<strong>Preload:</strong> Full (urgent OR) • <strong>SVR:</strong> Reduce (unless dissection)<br><strong>HR:</strong> 80–100 bpm (avoid bradycardia)", "Causes: IE, dissection, TAVR, blunt trauma → LVEDP <strong>40–50 mmHg</strong>, flash edema, shock. <span class='k-warn'>IABP contraindicated.</span> Urgent AVR lifesaving."],
        ["<strong>MV Prolapse (MVP)</strong>", "<strong>Preload:</strong> Avoid drop • <strong>SVR:</strong> Low-Normal (like MR)<br><strong>Rhythm:</strong> Continue antiarrhythmics", "Small LV cavity (hypovolemia, tachycardia, Valsalva) worsens earlier systolic prolapse &amp; arrhythmias."],
        ["<strong>CPB &amp; Weaning</strong>", "<strong>Temp:</strong> NP 36–37°C, Rectal/Bladder 35–37°C<br><strong>Perf:</strong> SvO₂ ≥ 70%, Hct 20–25%, K⁺ 4.0–5.0 mEq/L", "Heparin <strong>300–400 U/kg</strong> → <strong>ACT ≥ 400–480 s</strong> • Cardioplegia K⁺ 15–30 mEq/L • Protamine ~1 mg/100 U • Normal iCa²⁺ &amp; ABG • Zeroed lines, TEE unfrozen, <strong>Ventilator ON!</strong>"],
        ["<strong>Must-Know Numbers &amp; Prophylaxis</strong>", "Pericardial fluid <strong>15–50 mL</strong> (tamponade <strong>100–150 mL</strong>)<br>ECHO <strong>≤ 6 mo</strong> • CrCl lab focus", "Risk: <strong>&gt; 3 hr</strong>, Thoracic/Up Abd <strong>2–3×</strong>, Emergency <strong>2–5×</strong> • IE: <strong>Amoxicillin 2 g PO</strong> (50 mg/kg) 30–60 min pre-op • Hold ACEi, diuretics, digitalis DOS."]
      ]
    }
  ]
};
