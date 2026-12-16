window.LEC_DATA = {
  "id": "lec11",
  "num": 11,
  "day": 1,
  "title": "Lecture 11: CVS Physiology & Anesthesia for Ischemic",
  "subtitle": "Heart Disease (IHD)",
  "pages": [
    {
      "kind": "topic",
      "kicker": "Functional Cardiac Anatomy",
      "title": "Chamber Wall Thickness & Vulnerability",
      "pills": [
        {"text": "LV = Thickest (High SVR)", "color": "red"},
        {"text": "RV = Crescentic (Low PVR)", "color": "blue"},
        {"text": "LVH ↓ Subendo Reserve", "color": "amber"}
      ],
      "anchor": "<strong>Myocardial wall thickness</strong> directly mirrors the afterload pressure each chamber overcomes, creating divergent ischemic and failure profiles between the left and right ventricles.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Chamber", "Wall Anatomy & Load", "Physiological & Anesthetic Significance"],
          "rows": [
            ["<strong>Atria</strong>", "Thin-walled; low-pressure reservoir", "Delivers ventricular preload via passive filling plus late diastolic atrial kick."],
            ["<strong>Right Ventricle (RV)</strong>", "Moderately thick, crescentic; low-pressure, low-resistance pulmonary circuit", "Intolerant of acute PVR spikes (hypoxia, hypercapnia, high PEEP, pulmonary embolism) → rapid RV failure."],
            ["<strong>Left Ventricle (LV)</strong>", "Thickest, circular + thick IV septum; high-resistance systemic circuit", "Consumes the majority of myocardial O₂ → highest vulnerability to subendocardial ischemia during ↑ HR or ↓ BP. <span class='inline-pearl'>★ Concentric LVH raises MVO₂ while shrinking subendocardial perfusion reserve.</span>"]
          ],
          "highlightRows": [2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Coronary Anatomy",
      "title": "Arterial Territories, Venous Drainage & Papillary Supply",
      "pills": [
        {"text": "PDA ~85% from RCA", "color": "blue"},
        {"text": "Post-Med Papillary = Single PDA", "color": "red"},
        {"text": "Ant-Lat = Dual (LAD + LCX)", "color": "teal"}
      ],
      "anchor": "<strong>Coronary arteries</strong> originate from the aortic root to perfuse distinct myocardial territories and papillary muscles, while venous effluent returns primarily via the coronary sinus into the right atrium.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Vessel", "Origin / Course", "Myocardial Territory Supplied"],
          "rows": [
            ["<strong>Left Main (LCA)</strong>", "Aortic root → bifurcates into LAD &amp; LCX", "Majority of LV and anterior interventricular (IV) septum"],
            ["<strong>LAD</strong>", "Anterior interventricular groove", "Anterior 2/3 IV septum, anterior LV, <strong>anterolateral papillary muscle</strong>"],
            ["<strong>LCX</strong>", "Left AV groove → left (obtuse) marginal", "Lateral &amp; posterior LV, <strong>anterolateral papillary muscle</strong> (dual supply with LAD)"],
            ["<strong>RCA</strong>", "Right AV groove → right (acute) marginal", "Right atrium &amp; right ventricle (via acute marginal branch)"],
            ["<strong>PDA</strong>", "Posterior IV groove (<strong>~85% from RCA</strong>; right-dominant)", "AV node, posterior 1/3 IV septum, posterior 2/3 ventricles, <strong>posteromedial papillary muscle</strong> <span class='inline-trap'>⚠️ Single PDA supply → ruptures easily in inferior/posterior MI (acute severe MR); RCA/PDA MI also risks AV block &amp; RVMI (avoid NTG venodilation!).</span>"]
          ],
          "highlightRows": [4]
        },
        {
          "type": "card",
          "label": "Venous Drainage & Collateral Circulation",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Coronary Sinus (Post. AV Groove → RA):</strong> Drains great, middle, and small cardiac veins plus posterior vein of the LV.",
            "<strong>Anterior Cardiac Veins:</strong> Drain anterior RV directly into the right atrium.",
            "<strong>Inter-Coronary Anastomoses:</strong> Collateral networks that preserve distal perfusion during proximal epicardial stenosis or occlusion."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec11_p03_i1.jpg",
          "caption": "Major coronary arteries, marginal branches, & inter-coronary anastomoses."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Coronary Physiology",
      "title": "Transmural Distribution & Arteriolar Resistance",
      "pills": [
        {"text": "Resistance = Small Arteries / Arterioles", "color": "teal"},
        {"text": "CPP = AoDBP − LVEDP", "color": "red"},
        {"text": "Subendocardium = Diastole Only", "color": "amber"}
      ],
      "anchor": "<strong>Epicardial arteries</strong> act as surface conduits penetrating inward to the subendocardium, whereas <strong>small arteries and arterioles</strong> provide primary coronary vascular resistance via metabolic autoregulation.",
      "blocks": [
        {
          "type": "card",
          "label": "Transmural Flow, Resistance & Subendocardial Vulnerability",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Transmural Distribution:</strong> Epicardial arteries branch perpendicularly inward → subepicardium → mid-myocardium → subendocardium.",
            "<strong>Primary Resistance Vessels:</strong> Small arteries and arterioles account for most coronary vascular resistance, dynamically dilating or constricting to match MVO₂.",
            "<strong>Why Subendocardium Suffers First:</strong> Systolic LV wall pressure equals LV intracavitary pressure, halting subendocardial flow in systole so perfusion occurs almost solely in diastole (<strong>CPP = AoDBP − LVEDP</strong>). <span class='inline-trap'>⚠️ In IHD, distal arterioles are already maximally dilated at rest (reserve exhausted) — any tachycardia, hypotension, or ↑ LVEDP causes immediate subendocardial ischemia.</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Valve Mechanics",
      "title": "AV vs. Semilunar Valves & Unidirectional Flow",
      "pills": [
        {"text": "AV Close = Systole (S1)", "color": "blue"},
        {"text": "SL Close = Diastole (S2)", "color": "teal"},
        {"text": "Chordae = AV Only", "color": "amber"}
      ],
      "anchor": "<strong>Atrioventricular and semilunar valves</strong> are passive structures driven strictly by pressure gradients to enforce unidirectional blood flow across systole and diastole.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Atrioventricular (AV) Valves (Tricuspid & Mitral)",
            "ordered": false,
            "items": [
              "<strong>Location &amp; Timing:</strong> Positioned between atria and ventricles; close during ventricular systole (<strong>S1</strong>) as ventricular pressure exceeds atrial pressure.",
              "<strong>Anchoring Apparatus:</strong> <strong>Chordae tendineae</strong> tether leaflet edges to papillary muscles, preventing leaflet eversion/prolapse into the atria during systole."
            ]
          },
          "right": {
            "label": "Semilunar (SL) Valves (Aortic & Pulmonary)",
            "ordered": false,
            "items": [
              "<strong>Location &amp; Timing:</strong> Guard LV–aorta and RV–pulmonary trunk junctions; close at diastole onset (<strong>S2</strong>) to prevent arterial regurgitation.",
              "<strong>No Chordae or Papillary Muscles:</strong> Three pocket-like cusps passively catch early diastolic retrograde blood and snap shut."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cardiac Electrophysiology",
      "title": "Automaticity & Pacemaker Ca²⁺ Action Potential",
      "pills": [
        {"text": "Drift: −60 → −40 mV", "color": "blue"},
        {"text": "Upstroke = Fast Ca²⁺ Influx", "color": "teal"},
        {"text": "ARP = 250 ms (No Tetanus)", "color": "red"}
      ],
      "anchor": "<strong>Autorhythmic cardiac cells</strong> spontaneously depolarize from <strong>−60 mV to −40 mV</strong> threshold to fire a <strong>Ca²⁺-driven action potential</strong> protected by a <strong>250 ms absolute refractory period</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Cardiac Muscle Properties & 3 Pacemaker AP Phases",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Core Myocardial Properties:</strong> Nerve-modulated yet self-excitable (automaticity); functional syncytium (gap junctions); long <strong>250 ms absolute refractory period (ARP)</strong>; actin–myosin sliding contraction. <span class='inline-pearl'>★ The 250 ms ARP nearly equals mechanical contraction duration, preventing tetanus and guaranteeing diastolic ventricular filling.</span>",
            "<strong>1. Pacemaker Potential (−60 → −40 mV):</strong> Slow spontaneous drift via ↓ K⁺ permeability and slow funny Na⁺ entry.",
            "<strong>2. AP Upstroke (−40 → 0/+10 mV):</strong> Fast Ca²⁺ channels open → Ca²⁺ influx generates depolarization (<strong>Ca²⁺-mediated, not Na⁺</strong>). <span class='inline-pearl'>★ Verapamil &amp; diltiazem directly block SA/AV nodal Ca²⁺ channels, slowing HR and AV conduction.</span>",
            "<strong>3. Repolarization:</strong> ↓ Ca²⁺ permeability + ↑ K⁺ efflux returns membrane potential to −60 mV."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec11_p06_i1.jpg",
          "caption": "Pacemaker slow diastolic drift (−60 to −40 mV) & Ca²⁺-mediated action potential upstroke."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cardiac Conduction",
      "title": "6-Step Excitation Sequence, Rates & Delays",
      "pills": [
        {"text": "SA Node ~75/min", "color": "teal"},
        {"text": "AV Delay ~0.1 s", "color": "amber"},
        {"text": "Purkinje: Apex → Base", "color": "blue"}
      ],
      "anchor": "<strong>Normal cardiac excitation</strong> initiates in the SA node at <strong>~75 bpm</strong>, pauses <strong>~0.1 s</strong> at the AV node for atrial emptying, and propagates via His–Purkinje fibers from <strong>apex to base</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Six-Step Conduction Cascade",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>SA Node (Pacemaker):</strong> Located in the right atrium near the SVC junction; fires intrinsically at <strong>~75/min</strong>.",
            "<strong>Internodal Pathways:</strong> Rapidly conduct atrial depolarization across both atria.",
            "<strong>AV Node:</strong> Introduces a <strong>~0.1 second delay</strong> so atrial contraction completes ventricular filling before systole begins.",
            "<strong>Bundle of His (AV Bundle):</strong> Sole normal electrical bridge from atria to ventricles; bifurcates in the interventricular septum.",
            "<strong>Bundle Branches:</strong> Conduct impulses down the IV septum toward the cardiac apex.",
            "<strong>Purkinje Fibers:</strong> Rapidly arborize around the apex and upward toward the base → <strong>apex-to-base contraction</strong> squeezes blood upward into the aortic and pulmonary outflow tracts."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Autonomic Innervation",
      "title": "Sympathetic (T1–T4) vs. Parasympathetic (CN X)",
      "pills": [
        {"text": "Sympathetic: T1–T4 (Nodes + Vent)", "color": "red"},
        {"text": "Vagus CN X: Mainly SA & AV", "color": "blue"},
        {"text": "High Neuraxial = Unopposed Vagus", "color": "amber"}
      ],
      "anchor": "<strong>Extrinsic cardiac innervation</strong> balances medullary T1–T4 sympathetic stimulation of both nodes and ventricular myocardium against vagal (CN X) inhibition restricted primarily to the SA and AV nodes.",
      "blocks": [
        {
          "type": "table",
          "headers": ["System", "Origin & Pathway", "Anatomical Targets", "Net Cardiac Effects"],
          "rows": [
            ["<strong>Sympathetic</strong><br>(Stimulatory)", "Medullary cardioacceleratory center → <strong>T1–T4 spinal cord</strong> → sympathetic chain ganglia → cardiac nerves", "SA node, AV node, AND ventricular myocardium", "↑ HR (chronotropy), ↑ AV conduction (dromotropy), ↑ contractility (inotropy)"],
            ["<strong>Parasympathetic</strong><br>(Inhibitory)", "Medullary dorsal motor nucleus of vagus / cardioinhibitory center → <strong>Vagus nerve (CN X)</strong>", "Mainly SA &amp; AV nodes (minimal ventricular fibers)", "↓ HR, prolongs AV nodal delay <span class='inline-trap'>⚠️ High thoracic spinal/epidural blocks T1–T4 cardioaccelerators while sparing CN X → unopposed vagal tone causes severe bradycardia &amp; hypotension.</span>"]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ECG & Heart Sounds",
      "title": "ECG Waves, Intervals & S1/S2 Mechanical Correlates",
      "pills": [
        {"text": "PR = 0.16–0.2 s", "color": "blue"},
        {"text": "QT = 0.2–0.6 s", "color": "amber"},
        {"text": "S1 = AV Close | S2 = SL Close", "color": "teal"}
      ],
      "anchor": "<strong>The surface ECG</strong> tracks atrial depolarization (P), ventricular depolarization (QRS), and repolarization (ST–T), coupled mechanically to <strong>S1 ('Lub')</strong> and <strong>S2 ('Dup')</strong> valve closures.",
      "blocks": [
        {
          "type": "table",
          "headers": ["ECG / Acoustic Event", "Physiological Correlate", "Timing & Clinical Note"],
          "rows": [
            ["<strong>P wave</strong>", "SA node depolarization / atrial excitation", "Followed by <strong>P–Q (P–R) interval (~0.16–0.2 s)</strong> reflecting AV nodal delay. <span class='inline-pearl'>★ Slide notes SA depolarization, though surface ECG records the resulting atrial muscle wave triggered by SA firing.</span>"],
            ["<strong>QRS complex</strong>", "Ventricular depolarization (apex → base)", "Simultaneously masks atrial repolarization on surface leads."],
            ["<strong>S–T segment &amp; T wave</strong>", "Ventricular plateau (S–T) → ventricular repolarization (T)", "<strong>Q–T interval (~0.2–0.6 s)</strong> spans total ventricular depolarization through repolarization."],
            ["<strong>S1 ('Lub')</strong>", "Closure of AV valves (mitral &amp; tricuspid)", "Marks the onset of <strong>ventricular systole</strong>."],
            ["<strong>S2 ('Dup')</strong>", "Closure of semilunar valves (aortic &amp; pulmonary)", "Marks the onset of <strong>ventricular diastole</strong>."]
          ],
          "highlightRows": []
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Myocardial Metabolism",
      "title": "5 Essential Conditions for Cardiac Activity",
      "pills": [
        {"text": "Temp ~37°C", "color": "blue"},
        {"text": "MVO₂ ~10 mL/100g/min", "color": "red"},
        {"text": "O₂ Extraction 65–75%", "color": "amber"},
        {"text": "pH 7.35–7.45", "color": "teal"}
      ],
      "anchor": "<strong>Normal myocardial contraction</strong> requires strict normothermia, continuous aerobic metabolism, high basal oxygen delivery, balanced extracellular ions, and physiological arterial pH.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Condition", "Normal Requirement", "Pathophysiological Impact of Derangement"],
          "rows": [
            ["<strong>1. Temperature</strong>", "Optimal normothermia (<strong>~37 °C</strong>)", "Hypothermia causes bradycardia, Osborn J waves, and ventricular fibrillation below <strong>28–30 °C</strong>."],
            ["<strong>2. Metabolism</strong>", "Strictly <strong>aerobic</strong>", "Anaerobic switch rapidly depletes ATP and causes ischemic stunning/lactate buildup."],
            ["<strong>3. Oxygen Consumption (MVO₂)</strong>", "Resting <strong>~10 mL / 100 g / min</strong>", "With <strong>65–75% resting O₂ extraction</strong>, demand surges cannot rely on extraction and require ↑ coronary blood flow."],
            ["<strong>4. Isoionia</strong>", "Balanced extracellular <strong>Na⁺, K⁺, Ca²⁺, Mg²⁺</strong>", "Electrolyte shifts provoke malignant arrhythmias and alter excitation–contraction coupling."],
            ["<strong>5. Arterial pH</strong>", "<strong>7.35–7.45</strong>", "Acidosis depresses contractility &amp; catecholamine responsiveness (H⁺ competes with Ca²⁺ at troponin C)."]
          ],
          "highlightRows": [2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cardiac Cycle Mechanics",
      "title": "Atrial Filling, Ventricular Ejection & Dicrotic Notch",
      "pills": [
        {"text": "5 Venous Return Drivers", "color": "blue"},
        {"text": "1/2 SV in 1st 1/4 Systole", "color": "teal"},
        {"text": "Atrial Kick = 20–30% Fill", "color": "amber"}
      ],
      "anchor": "<strong>The cardiac cycle</strong> links 5 passive venous-return mechanisms to two-phase ventricular ejection and early diastolic semilunar valve rebound (dicrotic notch).",
      "blocks": [
        {
          "type": "card",
          "label": "4 Sequential Phases & Anesthetic Interactions",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Atrial Filling (5 Mechanisms):</strong> (a) <em>Vis a tergo</em> (residual LV driving pressure); (b) Negative intrathoracic pressure <span class='inline-trap'>⚠️ Reversed by IPPV/PEEP!</span>; (c) Downward A–V ring shift during ventricular systole; (d) Gravity; (e) Skeletal muscle pump <span class='inline-trap'>⚠️ Blunted by GA/neuraxial block!</span>.",
            "<strong>Ventricular Filling (Mid–Late Diastole):</strong> Passive rapid/slow filling across open AV valves, completed by late atrial systole (atrial kick). <span class='inline-pearl'>★ Atrial fibrillation abolishes atrial kick (~20–30% of LV filling in stiff ischemic hearts).</span>",
            "<strong>Ventricular Systole:</strong> AV closure (S1) → isovolumetric contraction (all valves shut) → <strong>Rapid ejection</strong> (<strong>1/2 of SV in 1st 1/4 of systole</strong>) → <strong>Slow ejection</strong> (<strong>remaining 1/2 of SV in next 2/4 of systole</strong>).",
            "<strong>Isovolumetric Relaxation &amp; Dicrotic Notch:</strong> Arterial backflow snaps SL valves shut (S2); brief aortic pressure incisura (<strong>dicrotic notch</strong>) reflects blood rebounding off the closed aortic valve."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Hemodynamics & Rate",
      "title": "Heart Rate Effect on Systole vs. Diastole",
      "pills": [
        {"text": "HR 75: Sys 0.3s | Dias 0.5s", "color": "blue"},
        {"text": "HR 150: Sys 0.2s | Dias 0.2s", "color": "red"},
        {"text": "IHD Target HR: 60–70 bpm", "color": "teal"}
      ],
      "anchor": "<strong>Tachycardia</strong> compresses the cardiac cycle disproportionately at the expense of <strong>diastole</strong>, delivering a dual ischemic hit by slashing coronary perfusion time while raising myocardial oxygen demand.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Heart Rate", "Total Cycle Length", "Systole Duration", "Diastole Duration", "Ischemic Consequence"],
          "rows": [
            ["<strong>Normal (~75 bpm)</strong>", "0.8 s", "~0.27–0.30 s", "~0.50–0.53 s", "Preserves ample diastolic subendocardial perfusion window"],
            ["<strong>Tachycardia (150 bpm)</strong>", "0.4 s", "~0.20 s (modest drop)", "<span class='k-warn'>~0.20 s (slashed &gt;60%)</span>", "<strong>Dual Hit:</strong> (1) ↓ O₂ Supply (LV perfuses in diastole); (2) ↑ O₂ Demand (more contractions/min). <span class='inline-pearl'>★ Keeping HR 60–70 bpm is the #1 hemodynamic priority in IHD.</span>"]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Venous Return & Flow",
      "title": "CO, Stroke Volume & Stressed vs. Unstressed Volume",
      "pills": [
        {"text": "CO = HR × SV (~5 L/min)", "color": "blue"},
        {"text": "SV = EDV − ESV", "color": "teal"},
        {"text": "VR = Pmsf − RAP", "color": "amber"}
      ],
      "anchor": "<strong>Cardiac output</strong> (~5 L/min) equals HR × SV, while venous return is governed by the gradient between <strong>Mean Systemic Filling Pressure (Pmsf)</strong> generated by stressed venous volume and right atrial pressure (RAP).",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Output & Volume Equations",
            "ordered": false,
            "items": [
              "<strong>Cardiac Output (CO):</strong> CO = HR × SV (resting <strong>~5 L/min</strong>).",
              "<strong>Cardiac Reserve:</strong> Maximum achievable CO minus resting CO.",
              "<strong>Stroke Volume (SV):</strong> SV = EDV − ESV (end-diastolic minus end-systolic volume)."
            ]
          },
          "right": {
            "label": "Venous Return Compartments",
            "ordered": false,
            "items": [
              "<strong>Unstressed Volume:</strong> Blood filling compliant veins without stretching walls (zero-pressure reservoir).",
              "<strong>Stressed Volume:</strong> Additional volume stretching venous walls → generates <strong>Pmsf</strong>; <strong>Venous Return = Pmsf − RAP</strong>.",
              "<span class='inline-pearl'>★ α₁-agonists (NE, phenylephrine) recruit unstressed → stressed volume (↑ Pmsf without fluid); propofol/neuraxial expands capacitance, dropping Pmsf.</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Stroke Volume Physiology",
      "title": "3 Determinants of SV & Frank-Starling Applications",
      "pills": [
        {"text": "Preload • Inotropy • Afterload", "color": "blue"},
        {"text": "Slow HR / Exercise → ↑ SV", "color": "teal"},
        {"text": "Flat Curve = Pulm Edema Risk", "color": "red"}
      ],
      "anchor": "<strong>Stroke volume</strong> is determined by preload, contractility, and afterload, following the <strong>Frank-Starling Law</strong> where end-diastolic fiber stretch increases systolic ejection up to an ischemic plateau.",
      "blocks": [
        {
          "type": "card",
          "label": "3 Determinants & Frank-Starling Behavior",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>3 Determinants of SV:</strong> (1) <strong>Preload</strong> (end-diastolic stretch / EDV); (2) <strong>Contractility</strong> (intrinsic inotropy independent of EDV); (3) <strong>Afterload</strong> (arterial back-pressure / systolic wall stress).",
            "<strong>Slow HR &amp; Exercise:</strong> ↑ venous return and longer diastolic filling time → ↑ EDV/sarcomere stretch → ↑ SV.",
            "<strong>Blood Loss &amp; Extreme Tachycardia:</strong> ↓ venous return or truncated diastolic filling time → ↓ EDV → ↓ SV.",
            "<span class='inline-trap'>⚠️ Failing/Ischemic Heart Trap:</span> On the flat portion of the Starling curve, excess fluid raises LVEDP and triggers pulmonary edema without raising SV — while simultaneously dropping CPP (AoDBP − LVEDP)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "IHD Classification",
      "title": "IHD Spectrum & Stable vs. Unstable vs. Prinzmetal Angina",
      "pills": [
        {"text": "Angina = 15 s – 15 min", "color": "blue"},
        {"text": "UA = Plaque Rupture (Defer OR)", "color": "red"},
        {"text": "Prinzmetal = Transient ST↑", "color": "amber"}
      ],
      "anchor": "<strong>Ischemic heart disease</strong> comprises angina pectoris (substernal discomfort lasting <strong>15 s–15 min</strong>), acute MI (STEMI/NSTEMI), chronic IHD with heart failure, and sudden cardiac death.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Feature", "Stable Angina", "Unstable ('Pre-infarction') Angina", "Variant / Prinzmetal Angina"],
          "rows": [
            ["<strong>Pathophysiology</strong>", "Fixed chronic stenosis + ↑ MVO₂ demand", "Plaque disruption + mural thrombus ± vasospasm", "Coronary vasospasm (unrelated to ↑ MVO₂)"],
            ["<strong>Trigger</strong>", "Exertion or emotion (predictable threshold)", "Less effort, crescendo pattern, often at rest", "At rest (independent of HR, BP, or exertion)"],
            ["<strong>Relief</strong>", "Rest or nitroglycerin within minutes", "Poorly relieved by rest; high AMI progression risk", "Promptly relieved by vasodilators (NTG / CCB)"],
            ["<strong>ECG Pattern</strong>", "Temporary ST-segment depression", "Normal, T-wave inversion, or ST depression", "<strong>Transient ST-segment elevation</strong>"]
          ],
          "highlightRows": [1]
        },
        {
          "type": "card",
          "label": "Surgical Triage Rule",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>⚠️ Active Cardiac Condition:</strong> Unstable angina is an active cardiac condition — always postpone elective non-cardiac surgery until stabilized and treated."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Perioperative Pathophysiology",
      "title": "Surgical Stress Cascade & O₂ Supply–Demand Mismatch",
      "pills": [
        {"text": "Skill > Specific Drugs", "color": "teal"},
        {"text": "Shivering ↑ MVO₂ 200–400%", "color": "red"},
        {"text": "↓ Delivery + ↑ Demand", "color": "amber"}
      ],
      "anchor": "<strong>Surgical trauma</strong> activates parallel inflammatory and neuroendocrine cascades that simultaneously cut myocardial O₂ delivery and spike MVO₂ — making anesthetic execution skill more decisive than drug choice.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Pathway A — ↓ O₂ Delivery (Inflammatory)",
            "ordered": false,
            "items": [
              "<strong>Hypercoagulability &amp; Plaque Rupture:</strong> Endothelial stress → coronary thrombosis / embolization.",
              "<strong>Vascular &amp; Systemic Hits:</strong> Coronary vasoconstriction, hypoxemia, ↓ hematocrit (bleeding), and hypotension → ↓ O₂ delivery."
            ]
          },
          "right": {
            "label": "Pathway B — ↑ O₂ Demand (Neuroendocrine)",
            "ordered": false,
            "items": [
              "<strong>Sympathetic &amp; Metabolic Surge:</strong> ↑ HR, ↑ BP, and catabolic stress drive MVO₂ higher.",
              "<strong>Postoperative Shivering:</strong> <span class='k-warn'>Increases O₂ consumption by 200–400%</span> during emergence — active warming &amp; anti-shivering prophylaxis are cardioprotective."
            ]
          }
        },
        {
          "type": "card",
          "label": "Context & Core Anesthetic Maxim",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Why More IHD Patients Present:</strong> Aging population, improved diagnostics catching silent CAD, and survivors of prior cardiac surgery.",
            "<strong>★ Core Maxim:</strong> <em>'The skill with which the anaesthetic is selected and delivered is more important than the drugs used.'</em>"
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec11_p16_i1.jpg",
          "caption": "Parallel inflammatory (↓ O₂ delivery) and neuroendocrine (↑ O₂ demand) surgical stress cascade."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Preoperative Evaluation",
      "title": "4 Cardiac Evaluation Goals & 5 ACC/AHA Questions",
      "pills": [
        {"text": "4 Eval Goals", "color": "blue"},
        {"text": "5 Stepwise Questions", "color": "teal"},
        {"text": "Active Condition = Defer", "color": "red"}
      ],
      "anchor": "<strong>Preoperative cardiac evaluation</strong> quantifies perioperative risk and intervention need through four objectives operationalized by <strong>five sequential ACC/AHA screening questions</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "4 Evaluation Goals",
            "ordered": true,
            "items": [
              "Identify cardiac risk from patient risk factors.",
              "Define disease severity via symptoms, physical exam, and targeted testing.",
              "Determine whether preoperative cardiac intervention is needed.",
              "Modify perioperative risk through medical &amp; anesthetic optimization."
            ]
          },
          "right": {
            "label": "5 Stepwise Clinical Questions",
            "ordered": true,
            "items": [
              "<strong>Active cardiac conditions?</strong> (UA, decompensated HF, significant arrhythmia, severe valvular disease → defer elective OR).",
              "<strong>Need for emergency surgery?</strong> (Bypasses cardiac testing → OR with maximal surveillance).",
              "<strong>Clinical risk factors present?</strong>",
              "<strong>Significant surgical cardiac risk?</strong>",
              "<strong>Good functional capacity without symptoms?</strong>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Preoperative Workup",
      "title": "Focused IHD History & 5 Core Laboratory Studies",
      "pills": [
        {"text": "Hgb / Hct (O₂ Capacity)", "color": "teal"},
        {"text": "K⁺ / Mg²⁺ / Ca²⁺", "color": "amber"},
        {"text": "Cr > 2 mg/dL = MACE Risk", "color": "red"}
      ],
      "anchor": "<strong>Preoperative IHD assessment</strong> pairs a targeted cardiopulmonary and revascularization history with five essential laboratory checks for oxygen-carrying capacity, electrolytes, hepatic status, and renal clearance.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Focused Preoperative History",
            "ordered": false,
            "items": [
              "<strong>Angina Profile:</strong> Duration, precipitating triggers, and relief pattern.",
              "<strong>Exercise Tolerance &amp; CAD Risk Factors:</strong> Baseline functional capacity.",
              "<strong>Cardiac Timeline:</strong> Prior MI (exact date/timing) and prior PCI/stents or CABG.",
              "<strong>Comorbidities &amp; Meds:</strong> CVA, COPD, diabetes, renal insufficiency; current cardiac &amp; antiplatelet drugs."
            ]
          },
          "right": {
            "label": "5 Core Laboratory Studies",
            "ordered": false,
            "items": [
              "<strong>Hemoglobin &amp; Hematocrit:</strong> Ensures adequate O₂-carrying capacity.",
              "<strong>Serum Electrolytes:</strong> K⁺, Mg²⁺, Ca²⁺ (prevent arrhythmias).",
              "<strong>Liver Function Tests (LFTs).</strong>",
              "<strong>Creatinine Clearance (eGFR):</strong> <span class='inline-pearl'>★ Slide typo prints 'Creatine clearance' — report creatinine clearance in viva; Cr &gt; 2 mg/dL independently predicts MACE.</span>",
              "<strong>Serum Osmolality.</strong>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Preoperative Optimization",
      "title": "4 Medical Targets Before Elective Surgery",
      "pills": [
        {"text": "DBP < 95 mmHg", "color": "red"},
        {"text": "BB / CCB / Nitrates", "color": "teal"},
        {"text": "Check K⁺/Mg²⁺ Post-Diuresis", "color": "amber"}
      ],
      "anchor": "<strong>Before elective surgery</strong>, stabilize four modifiable physiological targets: antianginal control, diastolic blood pressure under <strong>95 mmHg</strong>, heart failure decongestion, and glycemic optimization.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Optimization Pillar", "Preoperative Target & Therapy"],
          "rows": [
            ["<strong>1. Angina Control</strong>", "Optimize antianginals (beta-blockers, nitrates, calcium channel blockers)."],
            ["<strong>2. Blood Pressure</strong>", "Control hypertension targeting <strong>Diastolic BP &lt; 95 mmHg</strong> to protect coronary perfusion pressure."],
            ["<strong>3. Heart Failure (CHF)</strong>", "Decongest using diuretics + afterload reduction (ACEi/ARBs/vasodilators) + bedrest if indicated. <span class='inline-trap'>⚠️ Always recheck K⁺ and Mg²⁺ after diuresis — depletion triggers malignant arrhythmias!</span>"],
            ["<strong>4. Diabetes Mellitus</strong>", "Optimize preoperative blood glucose control."]
          ],
          "highlightRows": [1, 2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Functional Capacity",
      "title": "METs (Duke Activity Status Index) & 4-MET Cutoff",
      "pills": [
        {"text": "1 MET = 3.5 mL O₂/kg/min", "color": "blue"},
        {"text": "High Risk: < 4 METs", "color": "red"},
        {"text": "Stairs = ≥ 4–5 METs", "color": "teal"}
      ],
      "anchor": "<strong>One MET</strong> represents <strong>3.5 mL O₂/kg/min</strong> (resting consumption of a 40-year-old, 70-kg male), and inability to achieve <strong>≥ 4 METs</strong> predicts elevated perioperative cardiac complications.",
      "blocks": [
        {
          "type": "table",
          "headers": ["MET Level", "Representative DASI Activities", "Perioperative Risk"],
          "rows": [
            ["<strong>1–4 METs</strong><br>(Poor)", "Light housework; walk indoors; walk 1–2 blocks on level ground at 3–5 km/h", "<span class='k-warn'>High risk</span> of adverse cardiac outcomes"],
            ["<strong>5–9 METs</strong><br>(Moderate)", "Climb a flight of stairs or walk up a hill; walk &gt; 6 km/h; short run; golf, dancing, mountain walk", "<span class='k-num'>Adequate reserve</span> <span class='inline-pearl'>★ Bedside screen: climbing 1 flight of stairs or walking uphill symptom-free separates ≥ 4–5 METs from &lt; 4 METs.</span>"],
            ["<strong>&gt; 10 METs</strong><br>(Excellent)", "Strenuous sports (swimming, tennis, cycling); heavy labor", "Excellent functional capacity"]
          ],
          "highlightRows": [0]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ECG & Diagnostics",
      "title": "Preoperative 12-Lead ECG Indications & Ischemic Signatures",
      "pills": [
        {"text": "Pre-op ECG = Class IIa", "color": "blue"},
        {"text": "Q > 1/3 QRS (≥ 40 ms)", "color": "amber"},
        {"text": "Angina ST↓ > 1 mm", "color": "red"}
      ],
      "anchor": "<strong>A baseline 12-lead ECG</strong> carries a <strong>Class IIa indication</strong> in known CHD or significant structural heart disease (except low-risk surgery) to establish baseline morphology, though a normal tracing never excludes IHD.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Clinical Condition", "Diagnostic 12-Lead ECG Pattern"],
          "rows": [
            ["<strong>Old MI</strong>", "Pathologic Q waves in <strong>≥ 2 contiguous leads</strong>, amplitude <strong>&gt; 1/3 of QRS</strong> (<strong>≥ 40 ms</strong> wide)"],
            ["<strong>Angina Pectoris</strong>", "ST-segment depression <strong>&gt; 1 mm</strong> from baseline + reversible T-wave inversion"],
            ["<strong>Variant (Prinzmetal)</strong>", "Transient ST-segment elevation"],
            ["<strong>Acute MI Sequence</strong>", "<strong>(1)</strong> ↑ T-wave amplitude (hyperacute T) → <strong>(2)</strong> ST-segment elevation → <strong>(3)</strong> Q-wave formation + ST resolution"]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "Perioperative Caveat",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Baseline Reference Value:</strong> Essential in OR/PACU so acute intraoperative ST/T shifts can be separated from chronic abnormalities — while remembering a normal resting ECG never rules out IHD or unstable angina."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "ECG Morphology",
      "title": "3 ST-Depression Morphologies & Unstable Angina Strips",
      "pills": [
        {"text": "Planar / Down-Sloping = Ischemia", "color": "red"},
        {"text": "Up-Sloping = Least Specific", "color": "amber"},
        {"text": "Normal ECG ≠ Safe from UA", "color": "blue"}
      ],
      "anchor": "<strong>Planar and down-sloping ST depressions (≥ 1 mm)</strong> strongly signify myocardial ischemia, whereas up-sloping depression is least specific and unstable angina commonly shows normal tracings between pain episodes.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "3 ST-Segment Depression Shapes",
            "ordered": false,
            "items": [
              "<strong>Planar (Horizontal):</strong> Flat horizontal drop below baseline → <strong>highly specific for ischemia</strong>.",
              "<strong>Down-Sloping:</strong> Slopes downward from J-point into inverted/biphasic T wave → <strong>classic significant ischemia</strong> (or digoxin/strain).",
              "<strong>Up-Sloping:</strong> Rapid upward slope toward T wave → <strong>least specific</strong> (often rate-related unless <strong>≥ 1.5–2 mm at 80 ms post-J</strong>)."
            ]
          },
          "right": {
            "label": "3 Unstable Angina (UA) ECG Strips",
            "ordered": true,
            "items": [
              "<strong>Normal ECG:</strong> Common when pain-free <span class='inline-trap'>⚠️ Never exclude UA based on a single normal resting ECG!</span>",
              "<strong>Deep symmetric T-wave inversion.</strong>",
              "<strong>Horizontal or down-sloping ST depression (&gt; 1 mm):</strong> Higher NSTEMI progression risk."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec11_p21_i1.jpg",
          "caption": "Planar vs. down-sloping (true ischemia) vs. up-sloping ST-segment depression morphologies."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "STEMI Evolution",
      "title": "5 Chronological ECG Stages of Acute STEMI",
      "pills": [
        {"text": "Min–Hrs: Hyperacute T + ST↑", "color": "red"},
        {"text": "~1 Wk: Coronary T Wave", "color": "amber"},
        {"text": "Months: Permanent Q Scar", "color": "blue"}
      ],
      "anchor": "<strong>Acute transmural myocardial infarction (STEMI)</strong> progresses sequentially across five predictable ECG stages from hyperacute T waves and injury current to permanent Q-wave necrosis.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Stage", "Timeline", "ECG Findings & Electrophysiological Basis"],
          "rows": [
            ["<strong>1</strong>", "Baseline", "Normal P, QRS, isoelectric ST segment, upright asymmetric T wave"],
            ["<strong>2</strong>", "Minutes → Hours", "<strong>Hyperacute T waves</strong> (tall/peaked from subendocardial K⁺ efflux) + <strong>ST-segment elevation</strong> (transmural injury current)"],
            ["<strong>3</strong>", "Hours → 1 Day", "ST elevation resolves + T-wave inversion + <strong>pathologic Q wave</strong> (≥ 40 ms or &gt; 25% R; electrical window of full-thickness necrosis)"],
            ["<strong>4</strong>", "~1 Week", "Deep symmetric <strong>'Coronary T' inversion</strong> + persistent Q wave <span class='inline-trap'>⚠️ Persistent ST↑ or deep symmetric coronary T signals acute/recent ischemia — defer elective OR!</span>"],
            ["<strong>5</strong>", "Months", "ST &amp; T normalize; <strong>permanent pathologic Q wave</strong> remains (healed scar when paired with upright T)"]
          ],
          "highlightRows": [1, 3]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec11_p22_i1.jpg",
          "caption": "Chronological 5-stage ECG evolution of evolving STEMI."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cardiac Investigations",
      "title": "Exercise ECG, Echo, Nuclear Scans & Workup Pathway",
      "pills": [
        {"text": "5 Exercise ECG Contras", "color": "red"},
        {"text": "Thallium Sens: 75–90%", "color": "teal"},
        {"text": "Dobutamine = Viability", "color": "blue"}
      ],
      "anchor": "<strong>Non-invasive testing</strong> pairs functional screening (when not contraindicated) with resting echo and stress imaging to distinguish reversible ischemia or viable myocardium from fixed scar.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Modality", "Diagnostic Yield & Key Rules"],
          "rows": [
            ["<strong>Exercise ECG</strong>", "Evaluates ischemia &amp; functional capacity. <strong>5 Contraindications:</strong> <span class='k-warn'>(1) Severe AS, (2) Severe hypotension, (3) Acute myocarditis, (4) Uncontrolled HF, (5) Infective endocarditis</span> (syncope, edema, or septic emboli risk)."],
            ["<strong>Resting Echo</strong>", "Detects <strong>RWMAs</strong> (localizes lesions), global <strong>LVEF</strong> (prognosis), and <strong>LV thrombus</strong> (apical/anterior MI)."],
            ["<strong>Stress Echo</strong><br>(Dobutamine / Exercise)", "Separates viable (<strong>stunned</strong> = transient post-ischemic dysfunction; <strong>hibernating</strong> = chronic low-flow down-regulation) from nonviable infarct scar."],
            ["<strong>Nuclear Scan</strong><br>(Thallium / Tc)", "<strong>Reversible defect</strong> (stress only) = ischemia; <strong>Persistent defect</strong> (rest + stress) = prior MI. Positive in <strong>75–90%</strong> of significant CAD (false+ in women from breast attenuation)."]
          ],
          "highlightRows": [0]
        },
        {
          "type": "card",
          "label": "Testing Pathway (No Prior Revascularization)",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Stable CAD:</strong> Proceed to OR. <strong>↓ Exercise tolerance (&lt; 4 METs):</strong> Non-invasive stress test → if negative/persistent scar → OR; if <strong>positive/reversible ischemia</strong> → coronary angiography → weigh revascularization vs. surgery."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Cardiac Biomarkers",
      "title": "CK-MB Isoenzyme vs. Cardiac Troponin (T, I)",
      "pills": [
        {"text": "CK-MB: > 5% & > 2× ULN", "color": "blue"},
        {"text": "CK-MB Clears 36–48 h", "color": "amber"},
        {"text": "Troponin Stays Up to 2 Wks", "color": "teal"}
      ],
      "anchor": "<strong>Cardiac Troponin (T, I)</strong> offers superior sensitivity, specificity, and prolonged detection up to 2 weeks, while <strong>CK-MB</strong> clears by 36–48 hours to allow detection of early reinfarction.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Feature", "CK-MB Isoenzyme", "Cardiac Troponin (T, I)"],
          "rows": [
            ["<strong>Cutoff / Specificity</strong>", "<strong>&gt; 5% of total CK AND &gt; 2× ULN</strong>", "Highly cardiospecific &amp; more sensitive than CK"],
            ["<strong>Initial Rise</strong>", "4–6 hours", "4–8 hours (modern <strong>hs-cTn rises in 1–3 h</strong>; also rises in Type 2 MI, sepsis, PE, AKI)"],
            ["<strong>Peak</strong>", "24 hours", "~12–24 hours (prolonged plateau)"],
            ["<strong>Duration</strong>", "<span class='k-num'>36–48 hours</span> (ideal for spotting <strong>early reinfarction</strong>)", "<span class='k-num'>Up to 2 weeks</span> (useful for late MI diagnosis)"],
            ["<strong>Prognosis</strong>", "Predicts mortality", "Provides strong prognostic stratification"]
          ],
          "highlightRows": [3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Risk Stratification",
      "title": "6 RCRI Predictors, Surgical Risk & Pre-Op Algorithm",
      "pills": [
        {"text": "6 RCRI Factors (Cr > 2)", "color": "red"},
        {"text": "Low Surg Risk < 1% MACE", "color": "teal"},
        {"text": "RCRI ≥ 2 = Elevated Risk", "color": "amber"}
      ],
      "anchor": "<strong>The Revised Cardiac Risk Index (RCRI / Lee)</strong> scores six clinical/surgical predictors alongside procedure-specific MACE risk (&lt;1% vs. &gt;1%) to triage emergent, unstable, and stable surgical candidates.",
      "blocks": [
        {
          "type": "card",
          "label": "Six RCRI (Lee) Predictors (1 Point Each)",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>High-risk surgery:</strong> AAA repair, peripheral vascular, thoracotomy, major abdominal.",
            "<strong>IHD:</strong> Prior MI, positive stress test, angina, nitrate use, or ECG Q waves.",
            "<strong>CHF:</strong> History, pulmonary edema, PND, bilateral rales, S3 gallop, or CXR vascular redistribution.",
            "<strong>Cerebrovascular disease:</strong> Prior stroke or TIA.",
            "<strong>Insulin-dependent DM.</strong>",
            "<strong>Pre-op serum creatinine &gt; 2 mg/dL.</strong> <span class='inline-pearl'>★ RCRI 0–1 = &lt; 1% MACE; RCRI ≥ 2 = elevated risk where &lt; 4 METs warrants testing if management changes.</span>"
          ]
        },
        {
          "type": "table",
          "headers": ["Low-Risk Surgery (< 1% MACE)", "Higher-Risk Surgery (> 1% MACE)"],
          "rows": [
            ["Ambulatory, breast, cataract, endoscopic, superficial procedures", "Aortic/major vascular, emergent, head &amp; neck, intraperitoneal/intrathoracic, open urologic, orthopedic, prolonged cases with large fluid/blood shifts"]
          ],
          "highlightRows": []
        },
        {
          "type": "card",
          "label": "Preoperative Triage Algorithm",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Emergent/Urgent:</strong> Optimize rapidly &amp; proceed directly to OR. <strong>Elective Unstable CAD / Changed Status:</strong> Cardiology consultation. <strong>Stable Elective:</strong> Stratify by RCRI, METs, and surgical risk."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Timing & Revascularization",
      "title": "Emergency OR, Prophylactic PCI & 60-Day Post-MI Rule",
      "pills": [
        {"text": "AHA Post-MI Wait ≥ 60 Days", "color": "red"},
        {"text": "0–30d Reinfarct: 32.8%", "color": "amber"},
        {"text": "4 Revasc Exceptions", "color": "blue"}
      ],
      "anchor": "<strong>Emergency surgery</strong> proceeds directly (Class I), prophylactic revascularization adds no benefit in stable medically treated CAD absent four high-risk lesions, and elective surgery waits <strong>≥ 60 days post-MI</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Surgical Timing & Revascularization Rules",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Emergency Surgery (Class I):</strong> Proceed directly when surgical benefit outweighs waiting for extensive cardiac testing.",
            "<strong>Prophylactic Revascularization:</strong> NOT beneficial before vascular surgery in stable CAD on beta-blockers + aspirin + statins (CARP trial: PCI adds bleeding/delay without lowering MI or mortality) — <strong>4 Exceptions:</strong> (1) Unstable CAD, (2) Left main disease, (3) Aortic stenosis, (4) Severe LV dysfunction.",
            "<strong>Post-MI Elective Delay (AHA ≥ 60 Days):</strong> Reinfarction risk drops from <span class='k-warn'>32.8% (0–30 days)</span> to <span class='k-num'>5.9% (91–180 days)</span>; delay elective non-cardiac surgery <strong>≥ 60 days</strong> after acute MI."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Preoperative Pharmacology",
      "title": "Chronic Cardiac Medications: Continue vs. Hold",
      "pills": [
        {"text": "Statins = Continue (Class I)", "color": "teal"},
        {"text": "Proph. NTG = Class III (Avoid)", "color": "red"},
        {"text": "Clopidogrel = Stop 1 Wk (Non-Stent)", "color": "amber"}
      ],
      "anchor": "<strong>Perioperative medication management</strong> continues beta-blockers, statins, and aspirin for plaque and rate protection while holding ACE inhibitors, diuretics, digitalis, and oral hypoglycemics on the morning of surgery.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Drug Class", "Pre-Op Plan & Class", "Rationale & Timing"],
          "rows": [
            ["<strong>Beta-Blockers, Antianginals, Antiarrhythmics</strong>", "<strong>Continue</strong>", "Prevents rebound tachycardia, hypertension, and ischemia."],
            ["<strong>Statins</strong>", "<strong>Continue (Class I)</strong>; start vascular (Class IIa)", "Start 1–4 weeks prior; exert rapid pleiotropic effects (↑ endothelial NO, ↓ inflammation, stabilize plaques)."],
            ["<strong>Alpha-2 Agonists</strong>", "Consider", "Alternative when beta-blockers are not tolerated (blunts sympathetic surge)."],
            ["<strong>Prophylactic NTG</strong>", "<span class='k-warn'>Not recommended (Class III)</span>", "No morbidity/mortality benefit and risks hypotension; reserve strictly for active ischemia, HTN, or pulmonary congestion."],
            ["<strong>ACE Inhibitors</strong>", "<strong>Hold morning of surgery</strong>; restart (Class IIa)", "Prevents refractory intraoperative hypotension; restart ASAP post-op."],
            ["<strong>Aspirin</strong>", "<strong>Continue</strong> (institutional exceptions)", "Essential antiplatelet protection in CAD and coronary stents."],
            ["<strong>Clopidogrel</strong>", "<strong>Stop 1 week prior</strong> (non-stented)", "Restart ASAP post-op or after epidural catheter removal."],
            ["<strong>Diuretics, Digitalis, Oral Hypoglycemics</strong>", "<strong>Hold Day of Surgery (DOS)</strong>", "Prevents hypovolemia, K⁺ depletion, and intraoperative hypoglycemia."]
          ],
          "highlightRows": [1, 3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Perioperative Beta-Blockers",
      "title": "Safe Initiation (> 1 Week) & Post-Op Tachycardia Trap",
      "pills": [
        {"text": "Start > 1 Week Pre-Op", "color": "teal"},
        {"text": "Never Start on DOS (POISE)", "color": "red"},
        {"text": "Target HR 60–70 bpm", "color": "blue"}
      ],
      "anchor": "<strong>Perioperative beta-blockade</strong> requires continuing chronic therapy, initiating de novo low-dose titration <strong>&gt; 1 week preoperatively</strong> (never on day of surgery), and correcting hypovolemia or anemia before treating post-op tachycardia.",
      "blocks": [
        {
          "type": "card",
          "label": "Beta-Blocker Protocol & Safety Rules",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Chronic Users:</strong> Continue throughout the entire perioperative period.",
            "<strong>De Novo Initiation:</strong> Start cautiously at low dose <strong>&gt; 1 week prior</strong> — titrated to <strong>HR 60–70 bpm</strong> and BP. <span class='inline-trap'>⚠️ Never start fixed high-dose beta-blockers on the day of surgery (POISE Trial: severe hypotension, bradycardia, ischemic stroke, and ↑ mortality)!</span>",
            "<strong>Postoperative Tachycardia Rule:</strong> Monitor for hypotension/bradycardia; if tachycardia develops, investigate and treat <strong>hypovolemia, anemia, pain, or hypoxia first</strong> rather than blindly increasing beta-blocker dose."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "OR Crisis Preparedness",
      "title": "Pre-Induction Cardiac Standby Drugs & Equipment",
      "pills": [
        {"text": "Esmolol • NTG • SNP • CCBs", "color": "amber"},
        {"text": "Ephed • Phenyl • Inotropes", "color": "red"},
        {"text": "Defib + Pacer + Pumps", "color": "teal"}
      ],
      "anchor": "<strong>Before inducing an IHD patient</strong>, confirm immediate bedside availability of four standby drug classes alongside electrical cardioversion/pacing hardware and precision infusion pumps.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Ready-to-Infuse Emergency Drugs",
            "ordered": false,
            "items": [
              "<strong>Rate / Afterload / Anti-Ischemic:</strong> IV beta-blockers (<strong>esmolol</strong>), <strong>nitroglycerin (NTG)</strong>, <strong>sodium nitroprusside (SNP)</strong>, calcium channel blockers.",
              "<strong>Vasopressors &amp; Inotropes:</strong> Ephedrine, phenylephrine, dobutamine, epinephrine / norepinephrine.",
              "<strong>Antiarrhythmics:</strong> Amiodarone, lidocaine."
            ]
          },
          "right": {
            "label": "Mandatory Cardiac Hardware",
            "ordered": false,
            "items": [
              "<strong>Defibrillator:</strong> With external adhesive pads applied or immediately ready.",
              "<strong>Pacemaker Backup:</strong> Transcutaneous / transvenous pacing capability.",
              "<strong>Precision Syringe Pumps:</strong> Loaded and primed for vasoactive infusions."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Anesthetic Technique",
      "title": "Technique Choice, Regional vs. GA & MAC Analgesia Trap",
      "pills": [
        {"text": "Skill > Specific Technique", "color": "teal"},
        {"text": "MAC Poor Analgesia = ↑ 30d Mort", "color": "red"},
        {"text": "GA = Regional Cardiac Outcomes", "color": "blue"}
      ],
      "anchor": "<strong>Anesthetic skill</strong> supersedes technique selection (Local, Regional, Combined, GA, or MAC), with GA and regional yielding equivalent cardiac morbidity/mortality while inadequate analgesia under MAC causes peak 30-day mortality.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Modality", "Hemodynamic & Clinical Trade-Offs"],
          "rows": [
            ["<strong>MAC</strong><br>(Monitored Anesthesia Care)", "Selected in highest-risk CAD to limit drug burden — <span class='inline-trap'>⚠️ Fatal Trap: inadequate analgesia causes catecholamine surges, tachycardia, and the HIGHEST 30-day mortality!</span>"],
            ["<strong>Regional Anesthesia</strong>", "Superior stress-response blunting, ↓ DVT incidence, and better post-op analgesia; check anticoagulants and treat sympathectomy hypotension promptly with fluids + sympathomimetics."],
            ["<strong>GA vs. Regional Parity</strong>", "Postoperative cardiac morbidity and mortality do <strong>NOT differ significantly</strong> between GA and regional anesthesia."]
          ],
          "highlightRows": [0]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Airway & Induction",
      "title": "Premedication, Induction Agents & <15-Second Laryngoscopy",
      "pills": [
        {"text": "Etomidate Preferred", "color": "teal"},
        {"text": "Avoid Ketamine (↑ MVO₂)", "color": "red"},
        {"text": "Laryngoscopy < 15 s", "color": "amber"}
      ],
      "anchor": "<strong>Cardiac-safe induction</strong> combines gentle anxiolysis and continued beta-blockade with <strong>etomidate</strong> for poor LV reserve and laryngoscopy kept <strong>under 15 seconds</strong> with pharmacological blunting.",
      "blocks": [
        {
          "type": "card",
          "label": "3-Step Induction & Pressor-Blunting Protocol",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Premedication:</strong> Morphine, scopolamine, and/or benzodiazepine (avoid respiratory depression, hypoxia, or hypotension) + continue/give beta-blockers + supplemental O₂.",
            "<strong>Induction Agent:</strong> <strong>Etomidate</strong> is preferred in poor cardiac reserve; <span class='k-warn'>avoid Ketamine</span> (sympathetic surge spikes HR, BP, and MVO₂).",
            "<strong>Intubation &amp; Blunting:</strong> Succinylcholine or NDMR; keep direct laryngoscopy <strong>&lt; 15 seconds</strong> (sympathetic surge peaks at 30–45 s) + blunt with laryngotracheal/IV lidocaine, esmolol, fentanyl, or dexmedetomidine."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Volatile Pharmacology",
      "title": "Volatile Agents (Class IIa) & Coronary Steal Syndrome",
      "pills": [
        {"text": "Volatiles = Class IIa (No CHF)", "color": "teal"},
        {"text": "4 Steal Drugs (Iso/SNP/Ad/Dip)", "color": "red"},
        {"text": "Mito K_ATP Preconditioning", "color": "blue"}
      ],
      "anchor": "<strong>Volatile anesthetics</strong> hold a <strong>Class IIa recommendation</strong> in stable IHD without CHF for titratable MVO₂ reduction and ischemic preconditioning, while theoretical coronary steal from isoflurane has minimal net outcome impact.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Volatile Advantages",
            "ordered": false,
            "items": [
              "Favorable O₂ balance (↓ contractility &amp; ↓ afterload).",
              "Easily titratable &amp; deliverable via CPB.",
              "Rapid elimination.",
              "<span class='inline-pearl'>★ Activate mitochondrial K_ATP channels → ischemic preconditioning against reperfusion injury.</span>"
            ]
          },
          "right": {
            "label": "Volatile Disadvantages",
            "ordered": false,
            "items": [
              "Dose-dependent myocardial depression &amp; vasodilation (risks collapse in CHF / poor LV reserve).",
              "Hemodynamic swings, tachycardia, and SA nodal effects.",
              "Potential for coronary steal (isoflurane)."
            ]
          }
        },
        {
          "type": "card",
          "label": "Coronary Steal Syndrome Mechanism & Caveat",
          "tone": "amber",
          "ordered": false,
          "items": [
            "<strong>Mechanism &amp; 4 Culprit Drugs:</strong> <strong>Adenosine, dipyridamole, sodium nitroprusside (SNP), and isoflurane</strong> dilate normal coronary arterioles, dropping collateral driving pressure and diverting flow away from maximally dilated stenotic beds.",
            "<strong>Isoflurane Clinical Caveat:</strong> Although isoflurane can produce new ST–T depression via steal, net clinical outcome is largely unaffected because it simultaneously reduces SVR and MVO₂ while preserving cardiac output."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Relaxants & Severe LVF",
      "title": "Muscle Relaxants, Opioid Anesthesia & Safe Reversal",
      "pills": [
        {"text": "Vec / Roc / Cis = Safe", "color": "teal"},
        {"text": "Avoid Pancuronium", "color": "red"},
        {"text": "Severe LVF = Opioid Principal", "color": "blue"}
      ],
      "anchor": "<strong>In IHD</strong>, select hemodynamically neutral muscle relaxants (vecuronium, rocuronium, cisatracurium), rely on opioids as the principal anesthetic in severe LV dysfunction, and reverse safely before early extubation.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Category", "Agent / Approach", "Hemodynamic Profile & Rule"],
          "rows": [
            ["<strong>Preferred NMBAs</strong>", "<strong>Vecuronium, Rocuronium, Cisatracurium</strong>", "Cardiostable; devoid of significant histamine or autonomic effects."],
            ["<strong>Less Desirable NMBA</strong>", "Atracurium", "Histamine release → hypotension and reflex tachycardia."],
            ["<strong>Avoid NMBA</strong>", "<span class='k-warn'>Pancuronium</span>", "Vagolytic + sympathomimetic → tachycardia and ↑ MVO₂."],
            ["<strong>Severe LV Dysfunction</strong>", "<strong>Opioid-based anesthesia</strong>", "High-dose opioids serve as principal cardiostable anesthetic."],
            ["<strong>Reversal &amp; Extubation</strong>", "Anticholinesterase + anticholinergic", "Safe in IHD; early extubation desirable when standard criteria met. <span class='inline-pearl'>★ Pair neostigmine with glycopyrrolate (not atropine) to blunt abrupt reversal tachycardia.</span>"]
          ],
          "highlightRows": [2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Intraoperative Targets",
      "title": "O₂ Determinants, Hemodynamic Goals & 5 Preventive Rules",
      "pills": [
        {"text": "Keep HR & BP ±20%", "color": "teal"},
        {"text": "Slow • Sinus • Small LV", "color": "blue"},
        {"text": "Avoid ↓CO₂ / ↓Temp / Anemia", "color": "red"}
      ],
      "anchor": "<strong>Intraoperative IHD management</strong> keeps the heart <strong>slow, sinus, and small</strong> within <strong>±20% of awake HR and BP</strong>, while avoiding hypocapnia, hypothermia, anemia, and the deadly ischemic triad.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "MVO₂ & Coronary Flow Equations",
            "ordered": false,
            "items": [
              "<strong>MVO₂ Determinants:</strong> Wall tension + Contractility (+ HR).",
              "<strong>Coronary Blood Flow:</strong> Diastolic time, CPP (AoDBP − LVEDP), vascular tone, and intraluminal obstruction."
            ]
          },
          "right": {
            "label": "5 Intraoperative Preventive Rules",
            "ordered": true,
            "items": [
              "Avoid tachycardia.",
              "Keep <strong>HR and BP within ±20%</strong> of awake baseline.",
              "Avoid hyperventilation (<span class='k-warn'>hypocapnia → coronary vasoconstriction</span>).",
              "Maintain normothermia (prevent shivering).",
              "Correct anemia."
            ]
          }
        },
        {
          "type": "table",
          "headers": ["Parameter", "Intraoperative Target"],
          "rows": [
            ["<strong>Preload</strong>", "Keep heart small (↓ wall tension, ↑ CPP)"],
            ["<strong>Afterload</strong>", "Maintain; mild hypertension is better tolerated than hypotension"],
            ["<strong>Contractility</strong>", "Mild depression helpful if baseline LV function is adequate"],
            ["<strong>HR &amp; Rhythm</strong>", "Slow and sinus (preserves diastolic perfusion &amp; atrial kick)"],
            ["<strong>Monitoring</strong>", "Demand control alone is insufficient → actively monitor &amp; treat ischemia <span class='inline-trap'>⚠️ Deadliest triad: tachycardia (↓ diastole) + hypotension (↓ AoDBP) + overload (↑ LVEDP)!</span>"]
          ],
          "highlightRows": [3, 4]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Perioperative MI Epidemiology",
      "title": "PMI Incidence & 4 Intraoperative Risk Multipliers",
      "pills": [
        {"text": "Vascular PMI: 5–15%", "color": "red"},
        {"text": "Thor / Up-Abd: 2–3× Risk", "color": "amber"},
        {"text": "Duration > 3 h • Emerg 2–5×", "color": "blue"}
      ],
      "anchor": "<strong>Perioperative myocardial infarction (PMI)</strong> occurs in <strong>5–15% of elective high-risk vascular surgeries</strong> (higher in emergencies) as a cumulative result of baseline status, surgery, and intraoperative hemodynamics.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Intraoperative Predictor", "Impact on Perioperative MI Risk"],
          "rows": [
            ["<strong>Baseline Incidence</strong>", "<strong>5–15%</strong> in elective high-risk vascular surgery (cumulative product of patient status, surgery, surgeon skill, diagnostic criteria &amp; institutional care)."],
            ["<strong>Anesthetic Choice</strong>", "Goal: prevent significant hypotension and significant tachycardia."],
            ["<strong>Surgical Site</strong>", "Thoracic and upper abdominal surgery carry <strong>2–3× higher risk</strong> than extremity procedures."],
            ["<strong>Surgical Duration</strong>", "Operations lasting <strong>&gt; 3 hours</strong> increase morbidity and mortality."],
            ["<strong>Emergency Surgery</strong>", "Carries <strong>2–5× greater risk</strong> than comparable elective surgery."]
          ],
          "highlightRows": [0, 4]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "PMI Pathophysiology",
      "title": "Type 1 Plaque Rupture vs. Type 2 Supply–Demand Mismatch",
      "pills": [
        {"text": "Type 1: Plaque + Clot", "color": "red"},
        {"text": "Type 2: Supply–Demand", "color": "amber"},
        {"text": "HR > 80 bpm = #1 Post-Op Cause", "color": "blue"}
      ],
      "anchor": "<strong>Perioperative MI</strong> develops via two distinct mechanisms: <strong>Type 1 coronary plaque rupture</strong> exacerbated by postoperative hypercoagulability, or <strong>Type 2 O₂ supply–demand imbalance</strong> driven predominantly by tachycardia.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Mechanism", "Pathophysiology", "Predisposing Perioperative Factors"],
          "rows": [
            ["<strong>Type 1 ACS</strong><br>(Plaque Rupture)", "Rupture or erosion of unstable coronary plaque → occlusive thrombosis &amp; infarction", "Sympathetic surge (↑ HR/BP shear stress); post-op hypercoagulability: <strong>↑ fibrinogen, Factor VIII, vWF, α1-antitrypsin, ↑ platelet reactivity</strong>; <strong>↓ protein C, antithrombin III &amp; fibrinolysis</strong>."],
            ["<strong>Type 2</strong><br>(Supply–Demand)", "Sustained O₂ imbalance → subendocardial ischemia &amp; necrosis", "<span class='k-warn'>Tachycardia (HR &gt; 80 bpm) = #1 postoperative cause</span>; hypotension, hypertension, anemia, hypoxemia, hypercarbia, coronary vasoconstriction."]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "PMI Crisis Recognition",
      "title": "Why Intraoperative MI Is Silent & 3-Pillar Diagnosis",
      "pills": [
        {"text": "75% Intraop MIs Silent", "color": "red"},
        {"text": "GA ST↓ May Be ≤ 1 mm", "color": "amber"},
        {"text": "New Murmur = Papillary Dysf.", "color": "blue"}
      ],
      "anchor": "<strong>Because 75% of intraoperative MIs lack chest pain</strong>, classic ST shifts, or Q waves under GA (~50% of all PMIs are asymptomatic), detection relies on unexplained shock, subtle ECG changes, and biomarkers.",
      "blocks": [
        {
          "type": "card",
          "label": "3 Diagnostic Pillars Under General Anesthesia",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>1. Clinical Clues:</strong> Unexplained HR/BP swings, desaturation, sudden pulmonary edema, vasopressor-refractory shock, poor perfusion/discolored skin, or a new cardiac murmur. <span class='inline-trap'>⚠️ New murmur + pulmonary edema + refractory shock = acute MI with papillary muscle dysfunction/rupture until proven otherwise!</span>",
            "<strong>2. ECG Clues:</strong> New LBBB, arrhythmias, axis/R/U wave shifts, or ST/T shifts — <span class='k-warn'>ST depression may be ≤ 1 mm under GA</span>.",
            "<strong>3. Biochemistry:</strong> Rising serum lactate, CK/CK-MB, and Cardiac Troponin."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Coronary Stents & DAPT",
      "title": "Stent Types, Mandatory DAPT & Premature Cessation Mortality",
      "pills": [
        {"text": "~5% PCI Need OR < 1 Yr", "color": "blue"},
        {"text": "< 6 Wks Stop = Up to 71% Mort.", "color": "red"},
        {"text": "BMS 4–6w • Bio 6m • DES ≥ 12m", "color": "teal"}
      ],
      "anchor": "<strong>Roughly 5% of PCI patients</strong> require non-cardiac surgery within 1 year; stopping DAPT within the first 6 weeks carries up to <strong>71% cardiovascular mortality</strong> due to rebound platelet activation plus surgical hypercoagulability.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Stent Type", "Key Biology", "Mandatory DAPT Regimen & Duration"],
          "rows": [
            ["<strong>BMS</strong> (Bare-Metal)", "Higher neointimal hyperplasia &amp; early thrombosis", "Clopidogrel load <strong>300–600 mg</strong>, then <strong>ASA 150 mg + Clopidogrel 75 mg for 4–6 weeks</strong>"],
            ["<strong>Bioabsorbable</strong>", "Bioresorbable scaffold", "<strong>DAPT for 6 months</strong>"],
            ["<strong>DES</strong> (Drug-Eluting)", "Antiproliferative polymer delays endothelialization of thrombogenic struts", "<strong>DAPT for ≥ 1 year (12 months)</strong>"],
            ["<strong>All Stents</strong>", "Lifelong secondary prevention", "<strong>Low-dose aspirin lifelong</strong> (prasugrel more potent; clopidogrel more predictable)"]
          ],
          "highlightRows": [2]
        },
        {
          "type": "card",
          "label": "Dual-Hit Pathogenesis of Premature DAPT Cessation",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>Up to 71% Mortality (&lt; 6 Weeks):</strong> Stopping DAPT combines <strong>(1) Rebound prothrombosis</strong> (↑ COX-1/TXA₂, ↑ platelet adhesion, prothrombotic inflammation) + <strong>(2) Surgical stress response</strong> (↑ platelets/procoagulants/cytokines, ↓ fibrinolysis)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Stent Risk & Bridging",
      "title": "Hemorrhagic vs. Thrombotic Risk, Emergency DAPT & Bridging",
      "pills": [
        {"text": "Emerg < 6m: Keep Both DAPT", "color": "red"},
        {"text": "Emerg > 6m: Keep ASA Only", "color": "amber"},
        {"text": "Bridge = GPIIb/IIIa (No Heparin)", "color": "teal"}
      ],
      "anchor": "<strong>Continue DAPT</strong> whenever surgical bleeding risk permits; for emergency surgery, split management at the <strong>6-month mark</strong> and bridge high-risk interruptions strictly with <strong>GPIIb/IIIa inhibitors</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "A. Hemorrhagic Risk Assessment",
            "ordered": false,
            "items": [
              "Planned surgery &amp; anesthetic technique?",
              "Surgical urgency / safely delayable?",
              "Expected bleeding risk &amp; surgical alternatives?",
              "Consequences of closed-space bleeding (brain, spine, posterior eye)?"
            ]
          },
          "right": {
            "label": "B. Thrombotic Risk Assessment",
            "ordered": false,
            "items": [
              "Stent placement date &amp; type (BMS vs. DES)?",
              "Number &amp; location (left main, bifurcation)?",
              "Prior stent thrombosis?",
              "Current DAPT &amp; duration; DM, CKD, or low LVEF?"
            ]
          }
        },
        {
          "type": "card",
          "label": "Emergency Rule & Bridging Therapy",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>General &amp; Emergency Split:</strong> Continue DAPT whenever bleeding permits. In emergencies: <strong>DAPT &lt; 6 months → keep BOTH ASA + clopidogrel</strong>; <strong>DAPT &gt; 6 months → stop clopidogrel, continue ASA</strong>.",
            "<strong>Bridging Therapy:</strong> When clopidogrel or both agents must stop in high-risk patients, bridge with short-acting <strong>GPIIb/IIIa inhibitors (tirofiban or eptifibatide)</strong> to displace fibrinogen and block aggregation; restart oral DAPT ASAP post-op. <span class='inline-trap'>⚠️ Never bridge coronary stents with heparin — heparin blocks coagulation factors (thrombin/FXa), NOT platelet-driven stent thrombosis!</span>"
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Stents & Neuraxial Anesthesia",
      "title": "Platelet Cutoffs, Indwelling Epidural Trap & Thrombosis",
      "pills": [
        {"text": "Spinal ≥ 50,000 / mcL", "color": "blue"},
        {"text": "Epidural ≥ 80,000 / mcL", "color": "amber"},
        {"text": "No Indwelling Epidural Catheters", "color": "red"}
      ],
      "anchor": "<strong>GA or regional anesthesia</strong> may be used in stented patients with platelet thresholds of <strong>50,000/mcL (spinal)</strong> and <strong>80,000/mcL (epidural)</strong>, while indwelling epidural catheters are avoided because emergency PCI for stent thrombosis mandates systemic anticoagulation.",
      "blocks": [
        {
          "type": "card",
          "label": "Blood Prep, Neuraxial Rules & Stent Thrombosis Presentation",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Blood &amp; Platelet Prep:</strong> Crossmatch blood if major bleeding expected; consider preoperative platelet transfusion for essential emergency high-bleed or neuraxial surgery on DAPT.",
            "<strong>Platelet Cutoffs:</strong> <strong>50,000/mcL</strong> for spinal; <strong>80,000/mcL</strong> for epidural — <span class='inline-trap'>⚠️ Adequate platelet count does NOT guarantee normal platelet function on DAPT!</span>",
            "<strong>Avoid Indwelling Epidural Catheters:</strong> Postoperative MI or acute stent thrombosis requires emergency PCI (heparin + potent antiplatelets), creating severe risk of neuraxial hematoma during catheter use/removal.",
            "<strong>Acute Stent Thrombosis Presentation:</strong> Typically presents as <strong>acute STEMI</strong> → urgent cardiology consultation and early PCI reperfusion."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Revascularization Timing",
      "title": "Elective Surgery After CABG, POBA, BMS & DES (14-30-180-365)",
      "pills": [
        {"text": "POBA: > 14 Days", "color": "blue"},
        {"text": "BMS: ≥ 30 Days (4–6 Wks)", "color": "teal"},
        {"text": "DES: 365 d (Class I) / 180 d (IIb)", "color": "red"}
      ],
      "anchor": "<strong>Elective non-cardiac surgery timing</strong> follows the <strong>14–30–180–365 day ladder</strong> after balloon angioplasty (POBA), BMS, and DES, while stable patients <strong>&lt; 5 years post-CABG</strong> may proceed directly.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Prior Revascularization", "Elective Timing & Antiplatelet Rule"],
          "rows": [
            ["<strong>CABG</strong>", "If <strong>&lt; 5 years</strong> and clinically stable → <strong>proceed to surgery</strong>."],
            ["<strong>POBA</strong> (Balloon Angioplasty)", "<strong>&lt; 14 days:</strong> Delay elective surgery • <strong>&gt; 14 days:</strong> Proceed with <strong>aspirin</strong>."],
            ["<strong>BMS</strong> (Bare-Metal Stent)", "Optimal delay <strong>≥ 30 days (4–6 weeks)</strong> with minimal antiplatelet therapy (continue aspirin)."],
            ["<strong>DES</strong> (Drug-Eluting Stent)", "<strong>≤ 4–6 wks:</strong> Delay elective (<strong>Class I</strong>); if urgent → continue DAPT unless bleeding &gt; thrombosis (Class I).<br><strong>30–365 days:</strong> Wait <strong>365 days (Class I)</strong>; may proceed at <strong>180 days (Class IIb)</strong> if surgical delay risk exceeds stent thrombosis risk.<br><strong>&gt; 365 days:</strong> Continue aspirin &amp; restart P2Y12 ASAP if stopped (Class I)."]
          ],
          "highlightRows": [3]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec11_p41_i1.jpg",
          "caption": "Revascularization timing flowchart for CABG, POBA, BMS, and DES prior to non-cardiac surgery."
        }
      ]
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Category / Concept", "High-Yield Numbers, Cutoffs, Doses & Rules"],
      "rows": [
        ["<strong>Conduction &amp; Electrophysiology</strong>", "SA ~<strong>75/min</strong> • AV delay ~<strong>0.1 s</strong> • <strong>250 ms</strong> ARP (prevents tetanus) • Pacemaker drift <strong>−60 → −40 mV</strong>; upstroke = <strong>Ca²⁺ influx</strong> • Sympathetic <strong>T1–T4</strong> vs Vagus <strong>CN X</strong> • PR <strong>0.16–0.2 s</strong> • QT <strong>0.2–0.6 s</strong>"],
        ["<strong>Metabolism, Cycle &amp; Flow</strong>", "MVO₂ <strong>~10 mL/100g/min</strong> • Rest extraction <strong>65–75%</strong> • pH <strong>7.35–7.45</strong> • Temp <strong>~37°C</strong> (VF &lt; 28–30°C) • Rapid ejection = <strong>1/2 SV in 1st 1/4 systole</strong> • CO <strong>~5 L/min</strong> • CPP = <strong>AoDBP − LVEDP</strong> • VR = <strong>Pmsf − RAP</strong>"],
        ["<strong>Coronary &amp; Papillary Trap</strong>", "PDA (~<strong>85% RCA</strong>) supplies AV node + <strong>posteromedial papillary</strong> (single supply) • Anterolateral = dual (<strong>LAD + LCX</strong>) • Avoid NTG in RVMI"],
        ["<strong>Angina, ECG &amp; METs</strong>", "Angina <strong>15 s–15 min</strong> (UA = active, defer OR) • Pre-op ECG <strong>Class IIa</strong> • Old MI: Q in ≥2 leads <strong>&gt; 1/3 QRS (≥ 40 ms)</strong> • ST↓ <strong>&gt; 1 mm</strong> (planar/down-sloping) • <strong>1 MET = 3.5 mL/kg/min</strong>; high-risk <strong>&lt; 4 METs</strong> • Pre-op <strong>DBP &lt; 95 mmHg</strong>"],
        ["<strong>STEMI Stages &amp; Biomarkers</strong>", "<strong>5 Stages:</strong> Baseline → Min–hrs Hyperacute T + ST↑ → Hrs–1d T inv + Q → ~1 wk Coronary T → Mos Permanent Q • <strong>CK-MB:</strong> &gt;5% &amp; &gt;2× ULN (4–6h, peak 24h, clears <strong>36–48h</strong>) • <strong>Troponin:</strong> 4–8h (hs-cTn 1–3h), stays <strong>up to 2 wks</strong>"],
        ["<strong>RCRI, Timing &amp; Pre-Op Meds</strong>", "<strong>6 RCRI</strong> (Cr &gt; 2 mg/dL) • Low surg &lt; 1% MACE • Post-MI reinfarct <strong>32.8% (0–30d) → 5.9% (91–180d)</strong>; AHA wait <strong>≥ 60 d</strong> • Keep BB (start <strong>&gt; 1 wk</strong>, HR <strong>60–70</strong>, never DOS/POISE) &amp; Statins (<strong>Class I</strong>, 1–4 wks) • Proph NTG <strong>Class III</strong> • Hold ACEi/Diuretics/OHA AM • Stop non-stent Clopidogrel <strong>1 wk</strong>"],
        ["<strong>Intraop Goals &amp; PMI</strong>", "Skill &gt; technique • MAC poor analgesia = highest 30d mortality • Etomidate yes / Ketamine no • DL <strong>&lt; 15 s</strong> • Volatiles <strong>Class IIa</strong> (Steal: isoflurane, SNP, adenosine, dipyridamole) • Vec/Roc/Cis yes, <strong>no Pancuronium</strong> • HR/BP <strong>±20%</strong> • Shivering ↑ MVO₂ <strong>200–400%</strong> • Vascular PMI <strong>5–15%</strong> (<strong>75% silent</strong>, GA ST↓ ≤ 1 mm, <strong>HR &gt; 80 #1</strong>; Thor/UpAbd 2–3×, &gt;3h, Emerg 2–5×)"],
        ["<strong>Stents, Bridging &amp; Neuraxial</strong>", "<strong>14–30–180–365:</strong> CABG &lt;5y; POBA <strong>14d</strong>; BMS <strong>30d</strong> (Clop 300–600 → ASA 150+Clop 75 × 4–6w); Bio <strong>6m</strong>; DES <strong>180d (IIb) / 365d (I)</strong> • &lt;6w stop = <strong>71% mort</strong> • Emerg &lt;6m keep both / &gt;6m ASA only • Bridge: <strong>Tirofiban/Eptifibatide (NO heparin)</strong> • Plt <strong>50k spinal / 80k epidural</strong>; no indwelling epidural cath"]
      ]
    }
  ]
};
