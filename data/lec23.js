window.LEC_DATA = {
  "id": "lec23",
  "num": 23,
  "day": 3,
  "title": "Lecture 23 — CEA, Transplanted Heart, OLV, Pulmonary",
  "subtitle": "HTN, Ischemia & Pain",
  "pages": [
    {
      "kind": "case",
      "kicker": "CEA Pre-Op Case • Epidemiology & Indications",
      "title": "90% Carotid Stenosis Prior to CABG (Awake CEA)",
      "pills": [
        {"text": "Stenosis > 70% = CEA", "color": "red"},
        {"text": "Periop Stroke + MI ~5%", "color": "amber"},
        {"text": "1%/yr Death (> 75 yrs)", "color": "blue"},
        {"text": "Awake CEA Before CPB", "color": "teal"}
      ],
      "vignette": "<strong>68M scheduled for CABG</strong> is found to have <strong>90% right carotid stenosis</strong> on pre-op workup and is booked first for <strong>carotid endarterectomy (CEA) under local anesthesia</strong>.",
      "answerLabel": "✅ Answer: Epidemiology, Indications & Awake Rationale",
      "answerIntro": "Severe carotid stenosis (<strong>&gt; 70%</strong>) is an absolute indication for CEA even when asymptomatic, carrying a combined perioperative stroke + MI risk of <strong>~5%</strong>.",
      "answerItems": [
        "<strong>Mortality Burden:</strong> <strong>1%</strong> of people <strong>&gt; 75 years</strong> die per year from carotid artery disease.",
        "<strong>Indications for CEA:</strong> Severe stenosis <strong>&gt; 70%</strong> even if asymptomatic (plus symptomatic <strong>50–69%</strong> stenosis in fit surgical candidates).",
        "<strong>Surgical Principle:</strong> Longitudinal arteriotomy at CCA/ICA bifurcation → plaque removal → primary or patch closure restoring CBF.",
        "<strong>Why Awake CEA Before CABG:</strong> Non-pulsatile flow and low MAP on cardiopulmonary bypass risk <strong>watershed stroke</strong> distal to a 90% stenosis; awake CEA avoids GA hemodynamic swings and permits direct neurological testing."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Delaying CEA Until After/During Unprotected CPB Fails",
      "wrongItems": [
        "<strong>Proceeding Directly to CABG:</strong> Hypotension and non-pulsatile CPB perfusion across a 90% stenosis precipitate watershed cerebral infarction.",
        "<strong>Routine GA Without Shunt / Neuro Check:</strong> Masks acute clamp-induced hemispheric ischemia unless multimodal indirect monitoring is deployed."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Neurovascular Anatomy",
      "title": "Circle of Willis, Supplying Arteries & Skull Foramina",
      "pills": [
        {"text": "2 ICAs → Carotid Canal", "color": "teal"},
        {"text": "2 Vertebrals → Foramen Magnum", "color": "blue"},
        {"text": "ACom + PCom Collaterals", "color": "amber"},
        {"text": "> 50% Incomplete Ring", "color": "red"}
      ],
      "anchor": "<strong>The Circle of Willis</strong> forms the collateral arterial ring at the skull base fed by <strong>two internal carotid arteries (carotid canals)</strong> anteriorly and <strong>two vertebral arteries (foramen magnum)</strong> uniting as the basilar artery posteriorly.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Diagram #", "Labeled Vessel", "Diagram #", "Labeled Vessel"],
          "rows": [
            ["<strong>1</strong>", "Anterior cerebral artery (ACA)", "<strong>5</strong>", "Vertebral artery"],
            ["<strong>2</strong>", "Anterior communicating (ACom)", "<strong>6</strong>", "Anterior spinal artery"],
            ["<strong>3</strong>", "<strong>Superior cerebellar artery (SCA)</strong> <span class='inline-trap'>⚠️ Not PCA!</span>", "<strong>7</strong>", "Internal carotid artery (ICA)"],
            ["<strong>4</strong>", "Basilar artery", "<strong>8</strong>", "Posterior communicating (PCom)"]
          ],
          "highlightRows": [2]
        },
        {
          "type": "card",
          "label": "Additional Branches, Foramina & Clamp Significance",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Other Diagram Labels:</strong> Middle cerebral artery (MCA), <strong>ophthalmic artery</strong> (1st major intracranial ICA branch), pontine arteries (off basilar).",
            "<strong>Exact Skull Entry Foramina:</strong> ICAs enter via the <strong>carotid canal</strong> (petrous temporal bone — <span class='inline-trap'>⚠️ Do NOT say foramen lacerum; ICA passes superiorly above it after exiting the carotid canal!</span>); Vertebrals enter via the <strong>foramen magnum</strong>.",
            "<strong>Surgical Clamp Collaterals:</strong> Ipsilateral ICA clamping leaves hemispheric flow dependent on <strong>ACom &amp; PCom</strong>; an incomplete Circle (&gt;50% of people) causes rapid clamp ischemia."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec23_p03_i1.jpg",
          "caption": "Circle of Willis labeled 1–8 alongside MCA, ophthalmic artery, and pontine arteries."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pre-Op Assessment",
      "title": "CEA Comorbidities, Cerebrovascular Reserve & #1 Death",
      "pills": [
        {"text": "#1 Death = MI", "color": "red"},
        {"text": "TCD + CO₂/Acetazolamide", "color": "blue"},
        {"text": "Continue Aspirin", "color": "teal"}
      ],
      "anchor": "<strong>CEA candidates</strong> carry diffuse atherosclerosis across cerebral, coronary, and renal beds; <strong>myocardial infarction (MI)</strong> is the leading cause of post-CEA death, making cardiac screening and antiplatelet continuation mandatory.",
      "blocks": [
        {
          "type": "table",
          "headers": ["System / Drug", "Pre-Op Findings & Assessment", "Anesthetic / Surgical Implication"],
          "rows": [
            ["<strong>CNS (TIA / Stroke)</strong>", "History, angiography &amp; <strong>Transcranial Doppler (TCD)</strong> for: (1) baseline focal deficits &amp; (2) cerebrovascular reserve (rCBF pre/post <strong>acetazolamide or CO₂</strong>)", "Chronically hypoperfused arterioles are maximally dilated — failing to boost (or stealing) rCBF flags high clamp-ischemia risk."],
            ["<strong>CVS (IHD &amp; HTN)</strong>", "High CAD prevalence; screen ECG/echo/stress history", "<span class='k-warn'>MI is #1 cause of post-CEA death</span> — avoid HR/BP swings."],
            ["<strong>Resp / Endo / Renal</strong>", "COPD &amp; recurrent chest infections (smoking); DM, hypothyroidism, CKD (renovascular)", "Optimize pulmonary reserve, glucose, and renal function."],
            ["<strong>Medications</strong>", "<strong>Continue antiplatelets</strong> (aspirin, dipyridamole, clopidogrel), statins &amp; antihypertensives", "<span class='inline-pearl'>★ Do NOT stop low-dose aspirin — cuts thrombotic stroke without excess surgical bleeding.</span>"]
          ],
          "highlightRows": [1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Anesthetic Plan",
      "title": "CEA Anesthetic Options, GALA Trial & 3 Nerve Targets",
      "pills": [
        {"text": "GALA: 30d RA = GA", "color": "blue"},
        {"text": "Block C2–C4 + CN V3", "color": "teal"},
        {"text": "Surgeon Sheath: CN IX & X", "color": "amber"}
      ],
      "anchor": "<strong>CEA</strong> can be performed under local infiltration, superficial/deep cervical plexus block, GA, or rarely cervical epidural; regional awake CEA requires blocking <strong>C2–C4</strong> plus <strong>CN V3</strong> and surgeon infiltration of the <strong>carotid sheath (CN IX/X)</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "4 Anesthetic Options & GALA Evidence",
            "ordered": false,
            "items": [
              "<strong>Surgeon local infiltration</strong>.",
              "<strong>Superficial &amp; Deep Cervical Plexus Block (CPB):</strong> Most popular regional choice.",
              "<strong>General Anesthesia (GA)</strong>.",
              "<strong>Cervical Epidural:</strong> Rarely used (hypotension, bradycardia, respiratory compromise).",
              "<strong>★ GALA Trial:</strong> No overall 30-day stroke/MI/death difference between GA &amp; RA, but awake RA gives gold-standard cerebral monitoring and reduces shunt use."
            ]
          },
          "right": {
            "label": "Exact Nerves Blocked for Awake CEA",
            "ordered": true,
            "items": [
              "<strong>C2, C3, C4 (Cervical Plexus):</strong> Anterolateral neck skin &amp; muscles.",
              "<strong>Mandibular Nerve (CN V3):</strong> Submandibular border supplementation relieves superior jaw retractor pain.",
              "<strong>Carotid Sheath Infiltration (Surgeon):</strong> Blocks <strong>CN IX &amp; CN X</strong> (not covered by cervical plexus)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Regional Anatomy",
      "title": "Cervical Plexus Formation: '4R–3L–4B' & Erb's Point",
      "pills": [
        {"text": "C1–C4 Anterior Rami", "color": "blue"},
        {"text": "4R → 3L → 4B", "color": "teal"},
        {"text": "Erb's Point: Mid-Post. SCM", "color": "amber"},
        {"text": "Phrenic: C3–C4–C5", "color": "red"}
      ],
      "anchor": "<strong>The cervical plexus</strong> arises from the anterior rami of <strong>C1–C4</strong>: <strong>4 Roots</strong> unite into <strong>3 Loops</strong> giving <strong>4 cutaneous Branches</strong> emerging together at <strong>Erb's point</strong> along the posterior border of the SCM.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "4 Cutaneous Branches (Erb's Point Exit)",
            "ordered": true,
            "items": [
              "<strong>Lesser Occipital (C2):</strong> Occiput &amp; post-auricular scalp.",
              "<strong>Great Auricular (C2–C3):</strong> Angle of jaw, lower ear, side of head.",
              "<strong>Transverse Cervical (C2–C3):</strong> Anterior &amp; lateral neck skin.",
              "<strong>Supraclavicular (C3–C4):</strong> Lower neck, upper chest &amp; shoulder cape.",
              "<span class='inline-pearl'>★ One subcutaneous fan injection at Erb's point (midpoint of posterior SCM border) blocks all 4 cutaneous branches cleanly!</span>"
            ]
          },
          "right": {
            "label": "Deep Branches (Motor, Sympathetic, Phrenic)",
            "ordered": false,
            "items": [
              "<strong>Muscular:</strong> Strap muscles (ansa cervicalis), prevertebral muscles, SCM &amp; trapezius.",
              "<strong>Communicating:</strong> Sympathetic gray rami.",
              "<strong>Phrenic Nerve (C3, C4, C5):</strong> Diaphragm motor supply (ipsilateral block occurs frequently with deep CPB)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Regional Techniques",
      "title": "Superficial vs. Deep Cervical Plexus Block (Winnie & Moore)",
      "pills": [
        {"text": "Superficial: 10–15 mL SC", "color": "teal"},
        {"text": "Moore: C2–C4 (3–5 mL ea)", "color": "blue"},
        {"text": "Winnie: Single C4 (10–15 mL)", "color": "amber"},
        {"text": "Never Angle Cephalad!", "color": "red"}
      ],
      "anchor": "<strong>Superficial CPB</strong> places a subcutaneous fan behind the posterior SCM midpoint, whereas <strong>Deep CPB</strong> targets the C2–C4 transverse processes along the mastoid-to-C6 line via single-level (<strong>Winnie</strong>) or three-level (<strong>Moore</strong>) injection.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Feature", "Superficial CPB", "Deep CPB (Winnie / Moore)"],
          "rows": [
            ["<strong>Position</strong>", "Supine, head turned contralaterally", "Supine, head turned contralaterally"],
            ["<strong>Landmarks</strong>", "Midpoint of posterior border of SCM (upper/middle 1/3 junction, ~C4 / EJV level)", "Line from <strong>Mastoid process to C6 (Chassaignac's tubercle)</strong>; C2, C3, C4 TPs ~1.5 cm apart"],
            ["<strong>Technique &amp; Volume</strong>", "Subcutaneous fan cephalad &amp; caudad behind posterior SCM border (<strong>10–15 mL LA</strong>)", "<strong>Moore (3-level):</strong> C2, C3, C4 TPs (<strong>3–5 mL</strong> each)<br><strong>Winnie (1-level):</strong> Single C4 TP injection (<strong>10–15 mL</strong>) spreading along sheath"],
            ["<strong>Depth &amp; Needle Angle</strong>", "Superficial (<strong>&lt; 1–2 cm</strong>), strictly subcutaneous", "Deep (<strong>2–4 cm</strong>), angle slightly <strong>caudad &amp; medial</strong> <span class='inline-trap'>⚠️ NEVER aim cephalad — a missed TP enters the dural cuff or vertebral artery!</span>"]
          ],
          "highlightRows": [3]
        },
        {
          "type": "card",
          "label": "Clinical Equivalence",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>★ Superficial CPB + Surgeon LA Infiltration</strong> matches deep CPB efficacy while avoiding deep CPB's higher rates of vertebral artery puncture, total spinal anesthesia, and phrenic palsy."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec23_p07_i1.jpg",
          "caption": "Deep CPB landmarks: Mastoid process to C6 (Chassaignac's tubercle) line locating C2–C4 transverse processes behind SCM."
        }
      ]
    },
    {
      "kind": "mcq",
      "kicker": "Regional Complication MCQ",
      "title": "5-Minute Apnea & Collapse After Deep Cervical Plexus Block",
      "pills": [
        {"text": "Correct: C (Subarachnoid)", "color": "teal"},
        {"text": "5-Min Onset • BP 170→70", "color": "red"},
        {"text": "Phrenic Palsy 60–100%", "color": "amber"}
      ],
      "vignette": "<strong>70M</strong> undergoes right CEA under deep CPB (<strong>12 mL 0.5% levobupivacaine</strong>). <strong>5 min post-injection</strong> he develops dyspnea, apnea, and unconsciousness (no circumoral numbness). <strong>BP 170/84 → 70/44 mmHg</strong> (responds to fluids/ephedrine); ECG sinus 64 bpm; wakes intact at 1 h. Diagnosis?",
      "options": [
        {"text": "A. Vertebral artery injection", "correct": false},
        {"text": "B. Epidural block", "correct": false},
        {"text": "C. Subarachnoid block (Total Spinal Anesthesia) ✓", "correct": true},
        {"text": "D. Venous systemic LAST", "correct": false},
        {"text": "E. Right phrenic nerve palsy", "correct": false}
      ],
      "answerLabel": "✅ Answer & Deep CPB Complications: C — Subarachnoid Block (Total Spinal)",
      "answerIntro": "<strong>Why Total Spinal Fits:</strong> Dural root sleeves extend out to the cervical transverse processes — injecting 12 mL LA into a dural cuff causes ~5-minute CSF onset of apnea, unconsciousness, sympathectomy (170/84 → 70/44), sinus bradycardia/normocardia (64 bpm), and full recovery at 1 h.",
      "answerItems": [
        "<strong>4 Categories of Deep CPB Complications:</strong> (1) <strong>BVs:</strong> Vertebral artery injection, systemic LAST, cervical hematoma (airway compression); (2) <strong>Neuraxial:</strong> Total spinal, epidural, subdural block; (3) <strong>Nerves:</strong> <strong>Phrenic palsy (60–100%</strong> — cuts FVC/FEV₁ ~25–30%, <span class='inline-trap'>⚠️ contraindicated with contralateral phrenic palsy or severe COPD</span>), <strong>Horner's</strong> (stellate ganglion: ptosis, miosis, anhidrosis), <strong>RLN palsy</strong> (hoarseness/stridor); (4) <strong>Pleural:</strong> Pneumothorax (lower C4 approach)."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Wrong",
      "wrongItems": [
        "<strong>A (Vertebral Artery):</strong> Direct intra-arterial injection triggers <strong>immediate seizures in 0–10 seconds</strong>, not gradual 5-min apnea/coma.",
        "<strong>B (Epidural):</strong> Slower onset and preserves consciousness unless total spinal/subdural.",
        "<strong>D (Venous LAST):</strong> Peaks at 15–30 min with circumoral numbness/tinnitus and ventricular toxicity.",
        "<strong>E (Right Phrenic Palsy):</strong> Causes unilateral hemidiaphragm paresis, never unconsciousness or profound sympathectomy hypotension."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Intraoperative Crisis",
      "title": "Acute Confusion Upon Carotid Clamping in Awake CEA",
      "pills": [
        {"text": "1. Insert Carotid Shunt", "color": "red"},
        {"text": "2. ↑ MAP ≥ Baseline (+20%)", "color": "teal"},
        {"text": "100% O₂ + Normocapnia", "color": "blue"}
      ],
      "vignette": "During an <strong>awake CEA under cervical plexus block</strong>, the surgeon clamps the internal carotid artery and the patient suddenly becomes <strong>confused with reduced consciousness</strong>.",
      "answerLabel": "✅ Answer: Acute Clamp Ischemia Rescue Sequence",
      "answerIntro": "<strong>Pathophysiology:</strong> Acute ipsilateral cerebral hypoperfusion due to inadequate Circle of Willis collaterals. Ischemic brain loses autoregulation, making CBF linearly dependent on <strong>CPP = MAP − ICP</strong>.",
      "answerItems": [
        "<strong>Alert Surgeon → Insert Carotid Shunt Immediately:</strong> Place a temporary intraluminal bypass shunt across the clamped segment.",
        "<strong>Raise Systemic Blood Pressure:</strong> Give vasopressor (<strong>phenylephrine / metaraminol / ephedrine</strong>) + fluids to raise MAP (<strong>≥ baseline or +20%</strong>) to drive pressure-dependent ACom/PCom collateral flow.",
        "<strong>Supportive Care:</strong> Administer <strong>100% O₂</strong> and maintain <strong>normocapnia</strong>; convert to GA only if airway reflexes are lost or severe agitation persists despite shunting."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Delayed or Passive Approaches Fail",
      "wrongItems": [
        "<strong>Waiting Without Shunt or Pressors:</strong> Completes hemispheric ischemic infarction within minutes.",
        "<strong>Immediate Sedation / GA Before ↑ MAP &amp; Shunt:</strong> Induction hypotension worsens collateral collapse and delays restoration of CBF."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Cerebral Monitoring",
      "title": "CEA Neurological Monitoring: Awake RA vs. GA Modalities",
      "pills": [
        {"text": "Awake RA = Gold Standard", "color": "teal"},
        {"text": "Stump P < 40–50 mmHg", "color": "red"},
        {"text": "SjvO₂ < 50% • NIRS > 20%↓", "color": "amber"},
        {"text": "TCD > 50–70% Drop", "color": "blue"}
      ],
      "anchor": "<strong>Continuous awake clinical assessment</strong> under regional anesthesia is the gold standard for CEA cerebral monitoring, whereas <strong>GA</strong> relies on combining indirect perfusion and embolic monitors.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Mode", "Monitor", "Key Threshold & Clinical Detail"],
          "rows": [
            ["<strong>RA (Gold Std)</strong>", "<strong>Awake Clinical Exam</strong>", "Continuous test of: (1) <strong>Consciousness</strong>, (2) <strong>Speech</strong>, (3) <strong>Contralateral hand grip</strong> (squeeze toy/ball). Most sensitive &amp; reliable."],
            ["<strong>GA (Indirect)</strong>", "<strong>SjvO₂</strong>", "Jugular venous O₂ saturation; <strong>&lt; 50%</strong> flags global ischemia (can miss focal events)."],
            ["<strong>GA (Indirect)</strong>", "<strong>Distal Stump Pressure</strong>", "ICA back-pressure distal to clamp; <strong>&lt; 40–50 mmHg</strong> indicates shunt need."],
            ["<strong>GA (Indirect)</strong>", "<strong>Transcranial Doppler (TCD)</strong>", "MCA flow velocity (<strong>&gt; 50–70% drop</strong> = hypoperfusion) + real-time microemboli detection."],
            ["<strong>GA (Indirect)</strong>", "<strong>EEG, BIS &amp; SSEP</strong>", "Cortical slowing/attenuation or SSEP amplitude loss during ischemia."],
            ["<strong>GA (Indirect)</strong>", "<strong>Cerebral Oximetry (NIRS)</strong>", "Frontal rSO₂; <strong>&gt; 20% drop</strong> from baseline flags regional hypoperfusion."]
          ],
          "highlightRows": [0]
        },
        {
          "type": "card",
          "label": "Multimodal GA Strategy",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>★ Combine Monitors Under GA:</strong> No single GA monitor has 100% sensitivity/specificity — pairing <strong>TCD + NIRS</strong> (or EEG + stump pressure) captures both low-flow ischemia and plaque microemboli."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Post-Op Complications",
      "title": "Post-CEA Crises: Hyperperfusion, MI & Neck Hematoma",
      "pills": [
        {"text": "↑ BP → Hyperperfusion ICH", "color": "red"},
        {"text": "#1 Post-Op Death = MI", "color": "red"},
        {"text": "CN Palsy: 5–10%", "color": "amber"},
        {"text": "Open Clips Before ETT!", "color": "teal"}
      ],
      "anchor": "<strong>Post-CEA complications</strong> span labile hypertension (hyperperfusion syndrome/ICH), baroreceptor hypotension, MI (#1 cause of death), embolic stroke, airway-obstructing neck hematoma, cranial nerve injury, and carotid body loss.",
      "blocks": [
        {
          "type": "card",
          "label": "7 Postoperative CEA Complications & Emergency Rules",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Hypertension &amp; Hyperperfusion Syndrome:</strong> Unmasks chronically dilated dysautoregulated vessels → ipsilateral headache, seizures, focal deficit &amp; fatal <strong>intracerebral hemorrhage (ICH)</strong>.",
            "<strong>Hypotension:</strong> Carotid sinus baroreceptor unmasking post-plaque removal → risks graft thrombosis, watershed stroke &amp; MI (keep post-op BP tightly controlled).",
            "<strong>Myocardial Infarction (MI):</strong> <strong>#1 cause of post-CEA death</strong>.",
            "<strong>Stroke:</strong> Usually embolic (plaque/thrombus debris) or thrombotic occlusion.",
            "<strong>Bleeding / Neck Hematoma:</strong> Tight fascial compartment compresses trachea &amp; blocks venous/lymphatic drainage → glottic edema &amp; asphyxia. <span class='inline-trap'>⚠️ Neck Hematoma Stridor: Open surgical clips/sutures at bedside FIRST to decompress before attempting intubation!</span>",
            "<strong>Cranial Nerve Injury (5–10%, usually transient):</strong> <strong>CN XII</strong> (tongue deviation), <strong>CN X / RLN</strong> (hoarseness), <strong>CN VII marginal mandibular</strong> (lip droop), <strong>CN IX</strong> (dysphagia).",
            "<strong>Carotid Body Damage:</strong> Impairs/abolishes <strong>hypoxic ventilatory drive</strong> (critical after bilateral CEA → extreme sensitivity to opioids/sedatives)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Transplant Anesthesia",
      "title": "Heart Transplant Recipient: Denervated Physiology & Plan",
      "pills": [
        {"text": "Intrinsic HR: 90–110 bpm", "color": "blue"},
        {"text": "Preload-Dependent CO", "color": "teal"},
        {"text": "Silent Ischemia / MI", "color": "red"},
        {"text": "Biopsy = Gold Std Rejection", "color": "amber"}
      ],
      "anchor": "<strong>A transplanted heart</strong> is completely denervated — exhibiting resting tachycardia (<strong>90–110 bpm</strong>), strictly preload-dependent Frank-Starling CO, intact direct catecholamine receptors/coronary autoregulation, and <strong>silent ischemia</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Denervated Physiology",
            "ordered": false,
            "items": [
              "<strong>Resting Tachycardia (~90–110 bpm):</strong> Absent resting vagal tone.",
              "<strong>Preload-Dependent CO:</strong> No baroreceptor HR/contractility reflexes — stroke volume depends on Frank-Starling venous return.",
              "<strong>Preserved Direct Drugs &amp; Autoregulation:</strong> Intact α/β receptors (possible denervation hypersensitivity) &amp; coronary autoregulation.",
              "<strong>Silent MI:</strong> Absent afferent pain fibers → allograft vasculopathy presents without angina."
            ]
          },
          "right": {
            "label": "Pre-Op & Intra-Op Management",
            "ordered": false,
            "items": [
              "<strong>Pre-Op Assessment:</strong> NYHA / Echo EF; screen <strong>rejection</strong> (Echo + gold-standard <strong>endomyocardial biopsy</strong>) &amp; accelerated graft atherosclerosis.",
              "<strong>Immunosuppression Risks:</strong> Opportunistic infection (strict asepsis!), renal impairment (tacrolimus/cyclosporine), HTN, DM, marrow suppression, stress-dose steroids.",
              "<strong>Intra-Op Plan:</strong> All techniques usable (if neuraxial, preload &amp; titrate slowly!). Maintain preload + HR; use <strong>direct-acting drugs only</strong>. <span class='inline-pearl'>★ Reversal nuance: Neostigmine rarely slows a denervated heart, yet give glycopyrrolate/atropine to block peripheral salivation/bronchospasm (or use sugammadex).</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "mcq",
      "kicker": "Transplant Pharmacology MCQ",
      "title": "Intraoperative Bradycardia in a Heart Transplant Recipient",
      "pills": [
        {"text": "Correct: D (Isoprenaline)", "color": "teal"},
        {"text": "Atropine = 0% Effect", "color": "red"},
        {"text": "Pacing Pads Ready", "color": "amber"}
      ],
      "vignette": "<strong>60M with hypertension</strong> (orthotopic <strong>heart transplant 3 years ago</strong> for idiopathic cardiomyopathy) develops <strong>intraoperative bradycardia</strong> during inguinal hernia repair. Best drug?",
      "options": [
        {"text": "A. Glycopyrrolate", "correct": false},
        {"text": "B. Atropine", "correct": false},
        {"text": "C. Ephedrine", "correct": false},
        {"text": "D. Isoprenaline ✓", "correct": true},
        {"text": "E. Norephedrine", "correct": false}
      ],
      "answerLabel": "✅ Answer & Pharmacology: D — Isoprenaline (Direct β₁/β₂ Agonist)",
      "answerIntro": "<strong>Isoprenaline</strong> directly stimulates cardiac SA/AV β₁ receptors to restore heart rate and contractility (keep transcutaneous pacing pads ready; other effective direct agents include <strong>epinephrine, dobutamine, dopamine</strong> for HR/CO and <strong>phenylephrine/norepinephrine</strong> for pure SVR).",
      "answerItems": [],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Drugs Fail in a Denervated Heart",
      "wrongItems": [
        "<strong>A (Glycopyrrolate) &amp; B (Atropine):</strong> Antimuscarinic vagolytics have <strong>0% chronotropic effect</strong> because the heart lacks vagal innervation.",
        "<strong>C (Ephedrine):</strong> Primarily indirect (releases endogenous NE stores) — response is blunted/unreliable due to depleted myocardial NE stores.",
        "<strong>E (Norephedrine):</strong> Predominantly α/indirect vasoconstrictor — raises SVR without direct β₁ chronotropy."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Thoracic Anesthesia",
      "title": "One-Lung Ventilation: Absolute vs. Relative Indications",
      "pills": [
        {"text": "Giant Lung Cyst = Absolute", "color": "red"},
        {"text": "LUL Abscess = Left DLT", "color": "teal"},
        {"text": "Suction: DLT > Blocker", "color": "amber"}
      ],
      "anchor": "<strong>Absolute OLV indications</strong> protect the healthy lung from pus/blood contamination or control ventilation across major leaks/bullae, making both a <strong>giant unilateral lung cyst</strong> and a <strong>large LUL abscess</strong> absolute indications favoring a Left DLT.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Absolute OLV Indications", "Relative OLV Indications"],
          "rows": [
            ["<strong>1. Lung isolation:</strong> Infection (abscess, empyema), massive bleeding", "<strong>1. Thoracic aortic aneurysm (TAA)</strong> repair"],
            ["<strong>2. Ventilation control:</strong> Bronchopleural fistula (BPF), <strong>giant unilateral cyst/bulla</strong>, major airway disruption", "<strong>2. Lung resection</strong> (lobectomy / pneumonectomy)"],
            ["<strong>3. Unilateral BAL</strong> (pulmonary alveolar proteinosis)", "<strong>3. Anterior thoracic spine</strong> surgery"],
            ["<strong>4. Single-lung transplant</strong> &amp; <strong>5. VATS</strong>", "<strong>4. Esophageal surgery</strong>"]
          ],
          "highlightRows": [0, 1]
        },
        {
          "type": "card",
          "label": "High-Yield Exam Scenarios",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Strongest DLT Indication (TAA vs Giant Lung Cyst vs Lobectomy vs Esophagectomy vs Spine):</strong> <strong>Giant unilateral lung cyst</strong> (absolute indication — PPV risks overdistension, rupture &amp; tension pneumothorax; all others are relative).",
            "<strong>Large Left Upper Lobe Abscess for Drainage:</strong> <strong>Left-sided DLT</strong> (definitive isolation prevents pus spillage + wide lumens permit independent suctioning, whereas bronchial blockers have narrow channels that clog/dislodge)."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Thoracic Equipment",
      "title": "OLV Techniques & Right vs. Left Robert-Shaw DLT",
      "pills": [
        {"text": "Robert-Shaw: 35–41 F", "color": "blue"},
        {"text": "Women 37F • Men 39F", "color": "teal"},
        {"text": "LMB 5 cm vs RMB 2.5 cm", "color": "amber"},
        {"text": "Right DLT: RUL Slot", "color": "red"}
      ],
      "anchor": "<strong>OLV</strong> is most commonly achieved with a <strong>Robert-Shaw DLT (35–41 F)</strong>, favoring a <strong>Left DLT</strong> because the left main bronchus (~5 cm) gives a wide safety margin compared to the short (~2.5 cm) right main bronchus and variable RUL takeoff.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "3 OLV Airway Techniques",
            "ordered": true,
            "items": [
              "<strong>Double-Lumen Tube (DLT — Most Common):</strong> Ventilate either/both lungs + independent suction. <strong>Robert-Shaw</strong> (no carinal hook, D-lumens): <strong>35, 37 (women), 39 (men), 41 F</strong>.",
              "<strong>Single-Lumen ETT + Bronchial Blocker:</strong> Arndt, Cohen, EZ-Blocker (pediatrics, difficult airway, or already intubated / post-op ICU).",
              "<strong>Single-Lumen Endobronchial Tube:</strong> Rare / emergency use."
            ]
          },
          "right": {
            "label": "Left vs. Right DLT Structural Design",
            "ordered": false,
            "items": [
              "<strong>Left DLT (Preferred):</strong> LMB is <strong>~5 cm</strong> long; curves left with a simple cylindrical blue bronchial cuff.",
              "<strong>Right DLT:</strong> RMB is <strong>~2.5 cm</strong> long; curves right with a <strong>slotted / 'Murphy eye' donut- or S-shaped bronchial cuff</strong> aligned to ventilate the RUL bronchus.",
              "<strong>★ Mandatory Right DLT Indications:</strong> Left mainstem tumor/stent/compression, descending TAA compressing LMB, or left lung transplant."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Thoracic Equipment",
      "title": "3-Step Left DLT Check & Mandatory FOB Criteria",
      "pills": [
        {"text": "3-Step Clamp & Listen", "color": "teal"},
        {"text": "FOB Miss Rate: 30–40% Clinical", "color": "red"},
        {"text": "Re-Check After Lateral Turn!", "color": "amber"}
      ],
      "anchor": "<strong>Left DLT confirmation</strong> pairs a <strong>3-step cuff-and-clamp auscultation check</strong> with mandatory <strong>fiberoptic bronchoscopy (FOB)</strong> via the tracheal lumen, because clinical auscultation misses malposition in 30–40% of cases.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "3-Step Clinical Auscultation (Left DLT)",
            "ordered": true,
            "items": [
              "Inflate tracheal cuff → ventilate both → confirm <strong>bilateral breath sounds</strong>.",
              "Inflate bronchial cuff + clamp bronchial lumen (open port to air) → ventilate tracheal → confirm <strong>right-only breath sounds</strong>.",
              "Clamp tracheal lumen + unclamp bronchial lumen → confirm <strong>left-only breath sounds</strong>."
            ]
          },
          "right": {
            "label": "3 FOB Criteria (Via Tracheal Lumen)",
            "ordered": true,
            "items": [
              "<strong>Carina</strong> clearly visible.",
              "<strong>Bronchial tip</strong> entering left main bronchus.",
              "<strong>Top edge of blue bronchial cuff</strong> visible just below carina (neither herniating nor too deep).",
              "<span class='inline-trap'>⚠️ Never skip FOB after lateral positioning — turning the patient routinely shifts the DLT out or too deep!</span>"
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec23_p17_i1.jpg",
          "caption": "3-step Left DLT confirmation: both lungs ventilated, bronchial lumen clamped (right lung), tracheal lumen clamped (left lung)."
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Thoracic Ventilator Cases",
      "title": "OLV Protective Settings & High Peak Pressure (Paw 41)",
      "pills": [
        {"text": "OLV TV: 5–6 mL/kg IBW", "color": "teal"},
        {"text": "60 kg → TV 350 mL + PEEP 5", "color": "blue"},
        {"text": "Paw 41 → Cut TV First!", "color": "red"}
      ],
      "vignette": "<strong>Scenario A:</strong> <strong>67F (IBW 60 kg, normal PFTs)</strong> scheduled for VATS lobectomy.<br><strong>Scenario B:</strong> <strong>28M (60 kg)</strong> undergoing VATS pleurodesis develops <strong>Paw 41 cmH₂O</strong> during OLV (<strong>TV 600 mL, PEEP 5, RR 14, FiO₂ 0.8</strong>) with FOB-confirmed DLT position.",
      "answerLabel": "✅ Answer: Lung-Protective OLV & High-Paw Resolution",
      "answerIntro": "In both scenarios, delivering 600 mL (10 mL/kg) into a single lung causes volutrauma and barotrauma.",
      "answerItems": [
        "<strong>Scenario A (Optimal OLV Settings for 60 kg IBW):</strong> <strong>TV 350 mL (~5.8 mL/kg IBW)</strong>, <strong>PEEP 5 cmH₂O</strong> (prevents dependent atelectasis), RR 14/min, FiO₂ 0.8 (or lowest to keep SpO₂ ≥92%).",
        "<strong>Scenario B (Paw 41 cmH₂O, FOB Normal):</strong> <strong>Decrease tidal volume</strong> from 600 mL down to <strong>300–360 mL (5–6 mL/kg IBW)</strong> targeting Pplat &lt; 25–30 cmH₂O.",
        "<strong>High-Paw Checklist:</strong> (1) Verify DLT with FOB, (2) Suction blood/mucus, (3) Drop TV to 4–6 mL/kg IBW, (4) Exclude bronchospasm or contralateral pneumothorax."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Ventilator Changes Fail in Scenario B",
      "wrongItems": [
        "<strong>Dropping PEEP to 0:</strong> Worsens dependent-lung atelectasis and hypoxemia without fixing excessive 10 mL/kg tidal volume.",
        "<strong>Increasing RR:</strong> Shortens expiratory time and creates auto-PEEP, raising airway pressure further.",
        "<strong>Increasing FiO₂ Alone:</strong> Ignores ongoing barotrauma / volutrauma at Paw 41 cmH₂O."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Thoracic Crisis",
      "title": "OLV Hypoxemia: HPV, Shunt Risk & Stepwise Rescue",
      "pills": [
        {"text": "20–30% R→L Shunt", "color": "red"},
        {"text": "Right Lung = 55% CO", "color": "blue"},
        {"text": "CPAP / PEEP 5–10 cmH₂O", "color": "teal"},
        {"text": "BPF @ SaO₂ 85% → 100% O₂", "color": "amber"}
      ],
      "anchor": "<strong>OLV hypoxemia</strong> results from a <strong>20–30% R→L shunt</strong> through the collapsed operative lung (normally attenuated by <strong>HPV</strong>), while CO₂ clearance remains preserved via its linear dissociation curve.",
      "blocks": [
        {
          "type": "card",
          "label": "Pathophysiology, HPV Inhibitors & Baseline Shunt Risk",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>3 OLV Complications:</strong> (1) Hypoxia from shunting, (2) High airway pressure, (3) Failure of lung to deflate.",
            "<strong>Shunt &amp; HPV:</strong> Collapsed lung remains perfused (20–30% shunt) until blunted by <strong>HPV</strong> + surgical compression (↑ PVR). <strong>HPV Inhibitors:</strong> Volatiles &gt; 1 MAC, vasodilators (GTN/SNP), hypocapnia, hypothermia, excess dependent PEEP.",
            "<strong>CO₂ Preservation:</strong> Linear CO₂ dissociation curve lets dependent-lung ventilation eliminate CO₂ normally.",
            "<strong>Highest Desaturation Risk:</strong> Low pre-OLV PaO₂ (e.g., <strong>PaO₂ 187 mmHg on 100% O₂</strong> = large baseline shunt); <strong>Right thoracotomy</strong> desaturates more than left (right lung gets <strong>~55% CO</strong> vs ~45% left); COPD resists via auto-PEEP."
          ]
        },
        {
          "type": "two_col",
          "left": {
            "label": "Non-Ventilated (Operative) Lung",
            "ordered": false,
            "items": [
              "Periodic <strong>100% O₂</strong> inflation.",
              "<strong>CPAP 5–10 cmH₂O</strong> to collapsed lung.",
              "Continuous O₂ insufflation; early surgical clamping/ligation of ipsilateral PA."
            ]
          },
          "right": {
            "label": "Ventilated (Dependent) Lung & BPF Rule",
            "ordered": false,
            "items": [
              "<strong>First step:</strong> <strong>100% FiO₂ + FOB check</strong>.",
              "Optimize TV/RR &amp; apply <strong>PEEP 5–10 cmH₂O</strong> to ventilated lung.",
              "<strong>BPF Case (SaO₂ 85%, smooth DLT):</strong> Give <strong>100% FiO₂</strong> + FOB check <span class='inline-trap'>⚠️ Avoid CPAP/TLV until fistula is controlled! Outside BPF, alert surgeon &amp; resume TLV if refractory.</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Invasive Monitoring",
      "title": "PAC Chamber Pressures, Waveforms & PVR Formula",
      "pills": [
        {"text": "PA: 20/10 (mPAP 13–15)", "color": "blue"},
        {"text": "PCWP ~10 mmHg", "color": "teal"},
        {"text": "PVR = 100–150 (1–1.5 WU)", "color": "amber"}
      ],
      "anchor": "<strong>Pulmonary artery catheterization (PAC)</strong> tracks characteristic pressure step-ups from <strong>RA (~5)</strong> and <strong>RV (20/5)</strong> to <strong>PA (20/10)</strong> and <strong>PCWP (~10 mmHg)</strong>, enabling PVR calculation via <strong>[(mPAP − PCWP) / Qt] × 80</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Chamber / Vessel", "Normal Pressure (Slide)", "Waveform & Physiological Key"],
          "rows": [
            ["<strong>RA</strong>", "~5 mmHg (0–8)", "Atrial a, c, x, v, y waves"],
            ["<strong>RV</strong>", "20/5 mmHg", "Tall systolic peak, diastolic dip ~0–5, <strong>no dicrotic notch</strong>"],
            ["<strong>PA</strong>", "<span class='k-blue'>20/10 mmHg</span> (mPAP ~13–15)", "Same systolic peak, <strong>dicrotic notch</strong> (pulmonic closure), diastolic step-up to 10"],
            ["<strong>PCWP / LA</strong>", "<span class='k-num'>~10 mmHg</span>", "Damped a, x, v, y; reflects LVEDP (unless MS or PVOD)"],
            ["<strong>LV → Aorta</strong>", "120/10 → 120/80 mmHg", "Aortic dicrotic notch + diastolic runoff (80)"]
          ],
          "highlightRows": [2]
        },
        {
          "type": "card",
          "label": "PVR Formula & Normal Values",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Formula:</strong> <strong>PVR = [(mPAP − PCWP) / Qt] × 80</strong> (Qt in L/min; measured by PAC or Doppler Echo).",
            "<strong>Normal PVR:</strong> <strong>100–150 dynes·sec·cm⁻⁵</strong> = <strong>1–1.5 Wood units</strong> (1 Wood unit = 80 dynes·sec·cm⁻⁵)."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec23_p20_i1.jpg",
          "caption": "Normal PAC right-heart pressure progression (RA → RV → PA → PCWP) and corresponding left-heart waveforms (LA → LV → Aorta)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pulmonary Hypertension",
      "title": "PH Definition, mPAP Grading & 5 WHO Groups",
      "pills": [
        {"text": "mPAP > 25 (Update > 20)", "color": "red"},
        {"text": "PVR > 300 dyn·s·cm⁻⁵", "color": "amber"},
        {"text": "Severe > 55 mmHg", "color": "red"},
        {"text": "5 WHO Groups", "color": "blue"}
      ],
      "anchor": "<strong>Pulmonary hypertension (PH)</strong> is defined classically as resting <strong>mPAP &gt; 25 mmHg</strong> or <strong>PVR &gt; 300 dynes·sec·cm⁻⁵</strong> (severe &gt;50–55 mmHg or PVR &gt;500) and classified into <strong>5 WHO etiological groups</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Definition & mPAP Severity Grading",
            "ordered": false,
            "items": [
              "<strong>Classic Cutoff:</strong> Resting <strong>mPAP &gt; 25 mmHg</strong> OR <strong>PVR &gt; 300</strong> (severe if mPAP &gt;50 or PVR &gt;500). <span class='inline-pearl'>★ Guideline Update: Quote &gt;25 mmHg first, then note updated ESC/ERS criteria lowered resting PH to mPAP &gt; 20 mmHg.</span>",
              "<strong>Mild PH:</strong> mPAP <strong>25–40 mmHg</strong>.",
              "<strong>Moderate PH:</strong> mPAP <strong>41–55 mmHg</strong>.",
              "<strong>Severe PH:</strong> mPAP <strong>&gt; 55 mmHg</strong>."
            ]
          },
          "right": {
            "label": "5 WHO Etiological Groups",
            "ordered": true,
            "items": [
              "<strong>Group 1 — PAH:</strong> Idiopathic, heritable, drugs/toxins, CTD, congenital heart disease, HIV, portal HTN.",
              "<strong>Group 2 — Left Heart Disease:</strong> LV systolic/diastolic failure, mitral/aortic valve disease (high PCWP).",
              "<strong>Group 3 — Lung Disease / Hypoxia:</strong> COPD, ILD, OSA, chronic hypoxia.",
              "<strong>Group 4 — CTEPH:</strong> Chronic unresolved pulmonary thromboembolism.",
              "<strong>Group 5 — Multifactorial / Unclear:</strong> Hematologic (myeloproliferative, hemolytic anemia), sarcoidosis, metabolic."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "PH Diagnostics & Therapy",
      "title": "PH Workup, Severe TR Fused c-v Waves & Early vs. Late Rx",
      "pills": [
        {"text": "Syncope = Ominous Sign", "color": "red"},
        {"text": "TR: Giant Fused c-v (~75)", "color": "amber"},
        {"text": "RHC = Gold Std Confirm", "color": "teal"}
      ],
      "anchor": "<strong>Pulmonary hypertension</strong> presents with resting dyspnea, RV failure, and ominous exertional syncope, producing hilar PA enlargement on CXR, RAD/RVH on ECG, giant fused c-v waves in severe TR, and mandatory <strong>RHC confirmation</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Clinical, Imaging, Monitor Strips & Therapy",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Clinical &amp; JVP:</strong> Resting dyspnea + hypoxemia; RV failure (hepatomegaly, edema, ascites); <strong>Syncope = ominous prognosis</strong> (fixed PVR blocks exertional CO rise). Large 'a' wave (stiff RV); giant 'v' wave + holosystolic murmur = TR.",
            "<strong>CXR &amp; ECG:</strong> Prominent hilar vessels / main PA with peripheral pruning + cardiomegaly. ECG: RAD (deep S in I, tall R in III), RVH (tall R in V₁), RV strain (ST↓/TWI V₁–V₃).",
            "<strong>Hemodynamic Monitor Strips:</strong> Strip 1: PA 52/20 (31), PWP 18, CVP 12. Strip 2 (Severe TR + PH): PA 42/24 (34), PWP 34, <strong>CVP 29 mmHg, SpO₂ 89%, etCO₂ 52 mmHg</strong> with <strong>giant fused c-v / cannon waves (~75 mmHg)</strong> ('ventricularized' CVP). <span class='inline-pearl'>★ Fix SpO₂ 89% &amp; etCO₂ 52 first — hypoxia &amp; hypercapnia violently constrict pulmonary arterioles!</span>",
            "<strong>Echo &amp; RHC:</strong> Echo estimates PAP/RV/shunts; <strong>RHC is mandatory gold standard</strong> to confirm PH and test vasoreactivity.",
            "<strong>Early vs. Late Rx:</strong> Early → class-guided vasodilators (CCB if reactive, PDE-5i, ERA, prostacyclins, iNO). Late → fixed remodeling/RV failure (atrial septostomy / transplant)."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec23_p22_i1.jpg",
          "caption": "Monitor strip in severe TR + PH: PA 42/24 (34), PWP 34, CVP 29, SpO₂ 89%, etCO₂ 52, with giant fused c-v cannon waves reaching 75 mmHg."
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Hemodynamic Cath Cases",
      "title": "Idiopathic Pre-Capillary PH vs. Decompensated Cor Pulmonale",
      "pills": [
        {"text": "Case A: PA 45 / PAWP 9 → iPH", "color": "blue"},
        {"text": "Case B: PAWP 36 / BP 92/50", "color": "red"},
        {"text": "Case B: GTN + Dobutamine", "color": "teal"}
      ],
      "vignette": "<strong>Case A:</strong> Fit <strong>23M</strong> with progressive dyspnea: <strong>RA 4, RV 12, PA 45, PAWP 9, LA 5, LV 110/8, Aorta 110/70</strong>.<br><strong>Case B:</strong> <strong>37F in ICU</strong> hypotensive (<strong>BP 92/50, HR 110</strong>): <strong>RV 65/12, PA 80/30, PAWP 36 mmHg</strong>.",
      "answerLabel": "✅ Answer: Hemodynamic Diagnosis & Targeted ICU Therapy",
      "answerIntro": "",
      "answerItems": [
        "<strong>Case A (23M) — Idiopathic Pulmonary Hypertension (Pre-Capillary PH):</strong> High PA (45 mmHg) with normal PAWP (9) &amp; LA (5) rules out mitral disease; LV (110/8) = Aorta (110/70) rules out aortic stenosis.",
        "<strong>Case B (37F ICU) — Severe PH &amp; Cor Pulmonale → Nitroglycerine + Dobutamine:</strong> Dobutamine provides direct RV/LV inotropy while lowering PVR ('inodilator'), and nitroglycerine venodilates to offload extreme PAWP (36 mmHg) &amp; PA pressure.",
        "<strong>SICU MAP Guardrail:</strong> At BP 92/50, a hypertrophied RV (RVSP 65) relies on aortic root pressure for RCA flow — add <strong>norepinephrine + inhaled NO / epoprostenol</strong> if MAP drops &lt; 65 mmHg."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Drug Choices Fail in Case B",
      "wrongItems": [
        "<strong>Propranolol:</strong> Negative inotropy crashes the failing pressure-loaded RV.",
        "<strong>Furosemide Alone:</strong> Lacks direct RV inotropic support in acute cardiogenic shock (BP 92/50).",
        "<strong>Noradrenaline + GTN Alone:</strong> Raises SVR without direct β₁ RV inotropic rescue."
      ],
      "image": null
    },
    {
      "kind": "mcq",
      "kicker": "Intraoperative Monitoring MCQ",
      "title": "Most Sensitive Monitor of Myocardial Ischemia & Ischemic Cascade",
      "pills": [
        {"text": "Correct: B (TEE SWMA)", "color": "teal"},
        {"text": "1st Event: ↑ LVEDP", "color": "blue"},
        {"text": "Angina Masked Under GA", "color": "amber"}
      ],
      "vignette": "<strong>70M with T2DM, HTN, and IHD</strong> undergoes laparotomy for sigmoid colon carcinoma under GA. Which monitor is the <strong>MOST sensitive</strong> detector of intraoperative myocardial ischemia?",
      "options": [
        {"text": "A. 5-lead / CM5 ECG", "correct": false},
        {"text": "B. Transesophageal echocardiography (TEE) ✓", "correct": true},
        {"text": "C. Pulmonary artery catheter (PCWP)", "correct": false},
        {"text": "D. Dipyridamole-thallium scan", "correct": false},
        {"text": "E. Clinical angina assessment", "correct": false}
      ],
      "answerLabel": "✅ Answer & 5-Step Ischemic Cascade: B — TEE (SWMA)",
      "answerIntro": "<strong>TEE</strong> detects systolic <strong>segmental wall motion abnormalities (SWMA)</strong> within seconds of coronary hypoperfusion — long before surface ECG shifts or hypotension.",
      "answerItems": [
        "<strong>Step 1 — Diastolic Dysfunction / ↑ LVEDP:</strong> Earliest physiological event (PAC shows ↑ PCWP / V waves).",
        "<strong>Step 2 — Systolic SWMA (TEE #1):</strong> Hypokinesis / akinesis / dyskinesis + ↓ systolic wall thickening.",
        "<strong>Step 3 — ECG Changes:</strong> ST depression/elevation, T-wave inversion.",
        "<strong>Step 4 — Angina:</strong> Absent/masked under GA.",
        "<strong>Step 5 — Late Decompensation:</strong> CHF, hypotension, malignant arrhythmias."
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Other Options Are Inferior Intraoperatively",
      "wrongItems": [
        "<strong>A (ECG):</strong> Standard 5-lead / CM5 ECG misses ~20–25% of ischemic events and lags behind TEE.",
        "<strong>C (PCWP):</strong> Rises early with diastolic stiffness but lacks specificity (fluid overload, MR, PEEP confound it).",
        "<strong>D (Dipyridamole-thallium):</strong> Preoperative pharmacological stress imaging, not an intraoperative monitor.",
        "<strong>E (Clinical Angina):</strong> Completely masked by general anesthesia."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Myocardial Ischemia",
      "title": "4 Intra-Op Ischemia Detection Modalities & ECG/PAWP Trace",
      "pills": [
        {"text": "STE ≥ 1 mm • STD ≥ 0.5 mm", "color": "red"},
        {"text": "II + V4 + V5 = 95–96%", "color": "blue"},
        {"text": "PAWP 25–40 + Tall a & v", "color": "amber"}
      ],
      "anchor": "<strong>Intraoperative ischemia</strong> is recognized via unexplained hemodynamic collapse, surface ECG (Leads II &amp; V₅: <strong>STE ≥ 1 mm or STD ≥ 0.5 mm</strong>), TEE wall-motion abnormalities, and acute PAWP spikes with prominent 'a' and tall 'v' waves.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Modality", "Key Diagnostic Criteria & Yield"],
          "rows": [
            ["<strong>A. Hemodynamic</strong>", "Unexplained hypotension (cause or result), tachycardia, pulmonary congestion (↓ SpO₂, ↓ compliance, wheeze)."],
            ["<strong>B. ECG (Most Used)</strong>", "<strong>Leads II &amp; V₅</strong> automated ST analysis (V₅ alone ~75%, II+V₅ ~80%, <strong>II+V₄+V₅ ~95–96%</strong>, CM5 ~89%).<br><strong>Criteria:</strong> J-point <strong>STE ≥ 1 mm</strong> OR <strong>STD ≥ 0.5 mm</strong> and/or <strong>TWI ≥ 1 mm</strong>; new arrhythmias/LBBB."],
            ["<strong>C. Echo (TEE — Most Sensitive)</strong>", "New <strong>SWMA</strong> + decreased systolic wall thickening."],
            ["<strong>D. Invasive</strong>", "↑ PCWP + coronary sinus hypoxemia / acidosis. Tracing shows flat PAWP ~10 mmHg jumping to <strong>25–40 mmHg</strong> with prominent <strong>'a'</strong> (stiff LV) &amp; tall <strong>'v'</strong> waves (papillary muscle MR) + ischemic ST↓/TWI."]
          ],
          "highlightRows": [1, 2]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec23_p25_i1.jpg",
          "caption": "Baseline flat PAWP (~10 mmHg) vs. acute myocardial ischemia showing ST depression/TWI alongside PAWP surging to 25–40 mmHg with prominent 'a' and tall 'v' waves."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Myocardial Crisis",
      "title": "4-Step Intraoperative Myocardial Ischemia Protocol",
      "pills": [
        {"text": "0 & 4 Hr Troponin", "color": "blue"},
        {"text": "Least FiO₂ (No Hyperoxia)", "color": "amber"},
        {"text": "NO Thrombolytics!", "color": "red"},
        {"text": "Urgent PCI if STEMI", "color": "teal"}
      ],
      "anchor": "<strong>Acute intraoperative ischemia</strong> follows a 4-step protocol: confirm via 12-lead ECG, Echo, and 0/4h troponins; restore O₂ supply–demand balance; weigh surgical abortion; and refer early for <strong>PCI without thrombolysis</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "4-Step Intraoperative Ischemia Rescue",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Confirm Diagnosis:</strong> 12-lead ECG • TEE/TTE if unstable • Baseline + <strong>4-hour troponin</strong>.",
            "<strong>Optimize Myocardial O₂ Balance:</strong> Pause surgery temporarily. Hold low/normal HR, normal ABP, normal SpO₂ using the <strong>least FiO₂ possible</strong> (<span class='inline-pearl'>★ Excessive hyperoxia constricts coronaries &amp; adds free-radical injury</span>), normothermia, and avoid fluid overload. Give <strong>β-blockers</strong> (<span class='inline-trap'>⚠️ Never if hypotensive!</span>), <strong>aspirin (NGT)</strong>, and <strong>GTN infusion</strong>.",
            "<strong>Consider Abandoning Surgery (MDT):</strong> Weigh (i) instability, (ii) surgical urgency, (iii) rapid-stop feasibility; if continuing, an experienced surgeon finishes in shortest time.",
            "<strong>Consult Cardiologist:</strong> Emergent <strong>PCI</strong> for STEMI or instability. <span class='inline-trap'>⚠️ Thrombolysis is strictly contraindicated after surgical incision (fatal hemorrhage)!</span>"
          ]
        }
      ]
    },
    {
      "kind": "mcq",
      "kicker": "Pain Medicine MCQ",
      "title": "Post-Herpetic Neuralgia (HZO) vs. Trigeminal Neuralgia",
      "pills": [
        {"text": "Correct: E (PHN — V1)", "color": "teal"},
        {"text": "10 Wks • Steroids + COAD", "color": "red"},
        {"text": "Gabapentin / TCA / 5% Lido", "color": "blue"}
      ],
      "vignette": "<strong>83F</strong> presents with <strong>10 weeks of continuous severe burning left eye pain</strong>, a unilateral rash appearing 1 week after pain onset, and intermittent oral steroids for poorly controlled COPD (COAD). Most likely diagnosis?",
      "options": [
        {"text": "A. Trigeminal neuralgia", "correct": false},
        {"text": "B. Atypical facial pain", "correct": false},
        {"text": "C. Tic douloureux", "correct": false},
        {"text": "D. Polymyalgia rheumatica", "correct": false},
        {"text": "E. Post-herpetic neuralgia (PHN) ✓", "correct": true}
      ],
      "answerLabel": "✅ Answer & Differential: E — Post-Herpetic Neuralgia (Herpes Zoster Ophthalmicus)",
      "answerIntro": "Elderly age + steroid immunosuppression reactivated VZV along the ophthalmic (<strong>V1</strong>) division — causing continuous burning pain + allodynia outlasting a unilateral vesicular rash.",
      "answerItems": [
        "<strong>PHN vs. Trigeminal Neuralgia (TN):</strong> <strong>PHN</strong> = continuous burning + allodynia, thoracic or <strong>V1 eye</strong>, pain prodrome → unilateral vesicular rash, elderly/immunosuppressed; <strong>TN</strong> = brief (seconds) electric-shock paroxysms, usually <strong>V2/V3</strong>, NO skin rash, CN V vascular compression/MS.",
        "<strong>1st-Line PHN Therapy:</strong> <strong>Gabapentin / pregabalin</strong>, TCAs (caution elderly), SNRIs (duloxetine), or <strong>5% lidocaine patch</strong> (not in eye!). V₁ eye/nose-tip (Hutchinson's sign) needs urgent ophthalmology slit-lamp review; prevention = antivirals &lt; 72 h + zoster vaccine."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Options Are Wrong",
      "wrongItems": [
        "<strong>A (Trigeminal Neuralgia) &amp; C (Tic Douloureux):</strong> Same disorder — brief lancinating shocks in V2/V3 with trigger zones and NO vesicular rash.",
        "<strong>B (Atypical Facial Pain):</strong> Chronic non-dermatomal aching without vesicular rash or steroid trigger.",
        "<strong>D (Polymyalgia Rheumatica):</strong> Bilateral shoulder/hip girdle stiffness (± GCA jaw claudication), not unilateral burning eye pain with vesicles."
      ],
      "image": null
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Topic", "Key Numbers, Cutoffs, Formulas & First-Line Drugs"],
      "rows": [
        ["<strong>CEA &amp; Circle of Willis</strong>", "Indicated if <strong>&gt; 70%</strong> (even asymptomatic) • Periop stroke+MI <strong>~5%</strong> • 1%/yr death &gt;75 yr • <strong>#1 death: MI</strong> • Supply: 2 ICAs (<strong>carotid canal</strong>) + 2 Vertebrals (<strong>foramen magnum</strong>) • Blocks: C2–C4 + CN V3 + carotid sheath (CN IX/X) • GALA: 30d RA = GA."],
        ["<strong>Cervical Plexus Block</strong>", "<strong>4R–3L–4B</strong> (C1–C4: LO, GA, TC, SC at Erb's point) • Deep CPB (mastoid-to-C6): <strong>Winnie (C4, 10–15 mL)</strong> vs <strong>Moore (C2–C4, 3–5 mL ea)</strong> • Total spinal (~5 min apnea + ↓BP, no LAST) vs vertebral artery (0–10 sec seizure) • Phrenic palsy <strong>60–100%</strong>."],
        ["<strong>CEA Monitoring &amp; Post-Op</strong>", "Awake RA = gold std • GA: SjvO₂ &lt;50%, stump P <strong>&lt; 40–50 mmHg</strong>, TCD &gt;50–70%↓, NIRS &gt;20%↓ • Neck hematoma stridor → <strong>open clips at bedside FIRST</strong> • CN palsy 5–10% • Bilateral CEA loses hypoxic drive."],
        ["<strong>Transplanted Heart</strong>", "Denervated: resting HR <strong>90–110 bpm</strong>, preload-dependent CO, silent MI, rejection gold std = endomyocardial biopsy • Bradycardia DOC: <strong>Isoprenaline</strong> (direct β₁); atropine/glycopyrrolate 0% effect; ephedrine blunted."],
        ["<strong>OLV &amp; DLT</strong>", "Robert-Shaw: <strong>35, 37(F), 39(M), 41 F</strong> • LMB 5 cm vs RMB 2.5 cm (Right DLT has RUL slot) • OLV TV <strong>5–6 mL/kg IBW</strong>, PEEP 5 • Shunt <strong>20–30%</strong> (R lung 55% CO) • Hypoxia: 100% FiO₂, FOB, CPAP 5–10, PEEP 5–10."],
        ["<strong>PAC &amp; Pulm HTN</strong>", "Normal: RA 5, RV 20/5, <strong>PA 20/10 (mPAP 13–15)</strong>, PCWP 10 • <strong>PVR = [(mPAP−PCWP)/Qt]×80 = 100–150 (1–1.5 WU)</strong> • PH: mPAP <strong>&gt;25</strong> (&gt;20 update) or PVR &gt;300 (Mild 25–40, Mod 41–55, Sev &gt;55) • Severe TR: giant fused c-v (~75)."],
        ["<strong>Intraop Ischemia &amp; PHN</strong>", "Most sensitive: <strong>TEE (SWMA)</strong> • Cascade: ↑LVEDP → SWMA → ECG → Angina → CHF/↓BP • ECG II+V₅: STE ≥1, STD ≥0.5, TWI ≥1 mm • Rx: 12-lead/Echo/0&amp;4h Tn, least FiO₂, BB/ASA/GTN, <strong>PCI (NO tPA)</strong> • PHN: continuous V1 burning + rash → Gabapentin, TCA, 5% lidocaine."]
      ]
    }
  ]
};
