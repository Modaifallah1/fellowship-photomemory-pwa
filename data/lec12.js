window.LEC_DATA = {
  "id": "lec12",
  "num": 12,
  "day": 3,
  "title": "Lecture 12: Neuromuscular Disorders, PO Pain,",
  "subtitle": "Pheochromocytoma, PONV & Parkinson's Disease",
  "pages": [
    {
      "kind": "topic",
      "kicker": "Myasthenia Gravis • Pathophysiology",
      "title": "MG Mechanism, Thymoma & Pre-Op Associated Screening",
      "pills": [
        {"text": "IgG vs Postsynaptic AChR", "color": "red"},
        {"text": "15% Thymoma (Chest CT)", "color": "amber"},
        {"text": "Check TFTs Pre-Op", "color": "blue"}
      ],
      "anchor": "<strong>Myasthenia gravis (MG)</strong> is an autoimmune neuromuscular junction (NMJ) disorder causing fluctuating skeletal muscle weakness and easy fatigability from <strong>IgG autoantibodies blocking/destroying postsynaptic nicotinic ACh receptors</strong>.",
      "blocks": [
        {
          "type": "card",
          "label": "Pathophysiology & Thymic Burden",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>3 Antibody Mechanisms Shrinking NMJ Safety Margin:</strong> (1) Complement-mediated postsynaptic lysis, (2) Accelerated receptor internalization (antigenic modulation), and (3) Direct ACh-binding-site blockade.",
            "<strong>Thymic Pathology:</strong> Approximately <strong>15%</strong> harbor an anterior mediastinal <strong>thymoma</strong> (and a larger proportion have thymic hyperplasia) — always link to a mandatory preoperative <strong>Chest CT</strong>."
          ]
        },
        {
          "type": "table",
          "headers": ["Organ System", "Associated Condition to Screen Pre-Op"],
          "rows": [
            ["<strong>Thymus</strong>", "Thymoma (<strong>15%</strong>) / thymic hyperplasia"],
            ["<strong>Endocrine</strong>", "Hyperthyroidism or hypothyroidism <span class='inline-pearl'>★ Always check TFTs — thyroid dysfunction acutely exacerbates myasthenic weakness.</span>"],
            ["<strong>Musculoskeletal</strong>", "Rheumatoid arthritis (RA), polymyositis"],
            ["<strong>Hematology</strong>", "Pernicious anemia"],
            ["<strong>Dermatology</strong>", "Psoriasis, vitiligo"]
          ],
          "highlightRows": [0, 1]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec12_p02_i1.jpg",
          "caption": "Normal NMJ transmission vs. Myasthenia Gravis (IgG blockade of postsynaptic ACh receptors)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Myasthenia Gravis • Diagnosis",
      "title": "Clinical Presentation & 4-Pillar Confirmation",
      "pills": [
        {"text": "~85% Ocular First", "color": "blue"},
        {"text": "80% Anti-AChR Ab+", "color": "teal"},
        {"text": "3 Hz EMG Decrement", "color": "red"}
      ],
      "anchor": "<strong>MG</strong> presents predominantly in women with paroxysmal exacerbations/remissions, a <strong>descending weakness march</strong>, and <strong>diurnal fatigability</strong> (improves with rest, worsens with exertion, e.g., normal 7:15 AM → diplopia/dysarthria later).",
      "blocks": [
        {
          "type": "card",
          "label": "Descending March",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Sequential Progression:</strong> Ocular first (<strong>~85%</strong>: ptosis &amp; diplopia) → facial/bulbar (dysarthria/slurred speech, dysphagia) → proximal limb &amp; respiratory muscles."
          ]
        },
        {
          "type": "table",
          "headers": ["Diagnostic Modality", "Confirmatory Finding & Clinical Caveat"],
          "rows": [
            ["<strong>Serology</strong>", "Anti-AChR antibodies positive in <strong>up to 80%</strong> (~20% seronegative often carry anti-MuSK or anti-LRP4 antibodies)."],
            ["<strong>EMG (3 Hz)</strong>", "Repetitive nerve stimulation at <strong>3 Hz</strong> → progressive <strong>decrement (&gt;10% drop) in CMAP</strong> amplitude due to depleted postsynaptic receptor pool."],
            ["<strong>Tensilon Test</strong>", "IV <strong>Edrophonium</strong> → rapid, transient improvement in ptosis &amp; smile. <span class='inline-trap'>⚠️ Keep atropine &amp; resuscitation gear ready (bradycardia, bronchospasm, syncope).</span>"],
            ["<strong>Imaging</strong>", "CXR &amp; Chest CT → anterior mediastinal thymoma (anterior to aortic arch)."]
          ],
          "highlightRows": [1]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec12_p03_i1.jpg",
          "caption": "3 Hz repetitive stimulation EMG (Normal vs. MG decrement vs. LEMS increment) & Chest CT thymoma."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Myasthenia Gravis • Therapy",
      "title": "4 Treatment Pillars & Pharmacology",
      "pills": [
        {"text": "Pyridostigmine Oral = 3 h", "color": "amber"},
        {"text": "PLEX / IVIG = Rapid Pre-Op", "color": "teal"},
        {"text": "Thymectomy", "color": "blue"}
      ],
      "anchor": "<strong>MG management</strong> rests on symptomatic anticholinesterases, chronic/acute immunomodulation, rapid antibody removal via plasmapheresis, and surgical thymectomy.",
      "blocks": [
        {
          "type": "card",
          "label": "Four Main Treatment Modalities",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Anticholinesterases (1st-line symptomatic):</strong> Inhibit AChE → ↑ NMJ ACh; <strong>pyridostigmine</strong> is standard (<strong>oral duration 3 hours</strong> — mind timing before morning OR or bridge with IV neostigmine if NPO); overdose precipitates <strong>cholinergic crisis</strong>.",
            "<strong>Immunomodulating Therapy:</strong> Corticosteroids 1st-line (<span class='inline-trap'>⚠️ High-dose steroids can paradoxically worsen weakness in weeks 1–2 before improving!</span>); steroid-sparing azathioprine, cyclosporine, or cyclophosphamide; IVIG for acute flares.",
            "<strong>Plasmapheresis (PLEX):</strong> Reserved for dysphagia / respiratory failure or to normalize pre-op muscle strength before surgery (PLEX &amp; IVIG peak within days to 2 weeks).",
            "<strong>Thymectomy:</strong> Resection of thymus for thymoma and selected generalized MG."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Myasthenia Gravis • Pre-Op Plan",
      "title": "Pre-Op Screen & Continuing vs. Stopping Pyridostigmine",
      "pills": [
        {"text": "Severe MG: Continue AChEI", "color": "teal"},
        {"text": "Mild Ocular: Stop Pre-Op", "color": "blue"},
        {"text": "Prolongs SCh & Ester LAs", "color": "red"}
      ],
      "anchor": "<strong>Preoperative MG preparation</strong> evaluates bulbar/respiratory reserve and associated cardiomyopathy, then individualizes anticholinesterase continuation strictly according to disease severity.",
      "blocks": [
        {
          "type": "card",
          "label": "Preoperative Optimization Screen",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Bulbar &amp; Respiratory:</strong> Assess dysphagia and cough strength (aspiration &amp; ventilatory failure risk).",
            "<strong>Cardiovascular:</strong> Screen for associated cardiomyopathy.",
            "<strong>Medical Control:</strong> Achieve maximal medical stabilization before elective surgery."
          ]
        },
        {
          "type": "table",
          "headers": ["Strategy", "Patient Profile", "Perioperative Risks & Pharmacology"],
          "rows": [
            ["<strong>Continue Peri-Op</strong>", "<strong>Severe generalized MG</strong> or large daily doses", "↑ vagal reflexes; bowel anastomosis disruption (hyperperistalsis); inhibits plasma butyrylcholinesterase → <strong>prolongs ester LAs</strong> (procaine, chloroprocaine, tetracaine) &amp; <strong>succinylcholine</strong>; overdose → cholinergic crisis."],
            ["<strong>Stop Pre-Op</strong>", "<strong>Mild localized</strong> (e.g., pure ocular MG)", "<span class='inline-trap'>⚠️ Never abruptly withhold pyridostigmine in advanced generalized/bulbar MG — precipitates preoperative myasthenic crisis!</span>"]
          ],
          "highlightRows": [0]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Myasthenia Gravis • Anesthesia",
      "title": "Intraoperative Agents & Muscle Relaxant Paradox",
      "pills": [
        {"text": "SCh = CONTRAINDICATED", "color": "red"},
        {"text": "NDNMB = 10–20% + TOF", "color": "amber"},
        {"text": "Volatiles ↓ Relaxant Need", "color": "teal"}
      ],
      "anchor": "<strong>MG anesthesia</strong> favors volatile agents (or propofol TIVA) without sedative premedication, strictly avoids <strong>succinylcholine</strong>, and omits or limits nondepolarizing NMBs to <strong>10–20%</strong> with TOF monitoring.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Phase / Agent", "MG Anesthetic Plan & Mechanism"],
          "rows": [
            ["<strong>Premedication</strong>", "Omit sedatives (respiratory depression); give aspiration prophylaxis if bulbar symptoms exist."],
            ["<strong>IV &amp; Volatile Agents</strong>", "Propofol is safe; a <strong>volatile-based anesthetic is most satisfactory</strong> (provides intrinsic muscle relaxation for intubation/surgery, cutting relaxant need)."],
            ["<strong>Neuraxial Anesthesia</strong>", "Safe, but <span class='inline-trap'>⚠️ avoid high sensory/motor levels (intercostal/accessory muscle paralysis → hypoventilation).</span>"],
            ["<strong>Succinylcholine</strong><br>(Depolarizing)", "<span class='k-warn'>CONTRAINDICATED:</span> Unpredictable — relative resistance (depleted AChRs required for depolarization), prolonged effect (if on AChEIs), or Phase II block."],
            ["<strong>Nondepolarizing NMBs</strong>", "<strong>Markedly sensitive</strong> (competitively block scarce remaining AChRs) → avoid if possible; if required, give <strong>10–20% of normal dose</strong> of short/intermediate agent + tight TOF stimulator + careful reversal."]
          ],
          "highlightRows": [3, 4]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Myasthenia Gravis • Post-Op & Pregnancy",
      "title": "Predictors of Prolonged Post-Op MV & Pregnancy Rules",
      "pills": [
        {"text": "Pyridostigmine > 750 mg/d (Best)", "color": "red"},
        {"text": "Duration > 6 Years", "color": "amber"},
        {"text": "Neonatal MG: 1–3 Weeks", "color": "blue"}
      ],
      "anchor": "<strong>Prolonged postoperative mechanical ventilation (MV)</strong> in MG is predicted by four Leventhal criteria — led by home pyridostigmine <strong>&gt; 750 mg/day</strong> — while maternal IgG transfer causes transient neonatal MG.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Leventhal Prolonged Post-Op MV Predictors",
            "ordered": true,
            "items": [
              "<strong>Home pyridostigmine &gt; 750 mg/day</strong> <span class='inline-pearl'>★ Single best MCQ predictor of prolonged intubation/MV.</span>",
              "<strong>Disease duration &gt; 6 years.</strong>",
              "<strong>Concomitant severe pulmonary disease.</strong>",
              "<strong>Pre-op Vital Capacity &lt; 2.9 L (&lt; 4 mL/kg):</strong> Always verify inspiratory force &amp; TOF prior to extubation."
            ]
          },
          "right": {
            "label": "Pregnancy & Neonatal Effects",
            "ordered": false,
            "items": [
              "<strong>Maternal Course:</strong> Weakness worsens during the <strong>last trimester and early postpartum period</strong>.",
              "<strong>Neonate:</strong> Develops <strong>transient neonatal myasthenia for 1–3 weeks</strong> from transplacental maternal IgG transfer."
            ]
          }
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "MG Post-Op Crisis Case",
      "title": "Post-Op PACU Weakness: Myasthenic vs. Cholinergic Crisis",
      "pills": [
        {"text": "Test: Edrophonium 2–10 mg IV", "color": "teal"},
        {"text": "Pyrido 440 mg/d + Neostigmine", "color": "red"},
        {"text": "SLUDGE = Cholinergic", "color": "amber"}
      ],
      "vignette": "<strong>45F with MG</strong> (home <strong>pyridostigmine 440 mg/day</strong>, prednisolone 10 mg/day) undergoes lap chole with <strong>vecuronium 0.05 mg/kg</strong>, is reversed with <strong>neostigmine/glycopyrrolate</strong> after TOF confirmation, and develops <strong>weakness and hypoventilation</strong> in PACU.",
      "answerLabel": "✅ Answer: Edrophonium (Tensilon) Test & Crisis Differentiation",
      "answerIntro": "First secure the airway and ventilation if hypoventilating, then administer <strong>edrophonium (2 mg IV test dose, up to 10 mg)</strong> to distinguish myasthenic from cholinergic crisis.",
      "answerItems": [
        "<strong>Myasthenic Crisis (Edrophonium Improves Ptosis/Smile &amp; Strength):</strong> Caused by severe generalized weakness (withheld AChEI or surgical/infection stress); muscarinic signs <strong>absent</strong> (normal/dilated pupils, dry) → needs additional AChEI.",
        "<strong>Cholinergic Crisis (Edrophonium Causes No Improvement or Worsening):</strong> Caused by excessive anticholinesterase → depolarizing receptor desensitization; prominent <strong>SLUDGE muscarinic signs</strong> (salivation, diarrhea, miosis, bradycardia) → stop AChEI, support airway, give <strong>atropine</strong>.",
        "<span class='inline-pearl'>★ Alternative Prevention:</span> Using sugammadex after rocuronium/vecuronium avoids neostigmine-precipitated cholinergic crisis."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Blindly Repeating Neostigmine / Pyridostigmine Fails",
      "wrongItems": [
        "<strong>Blind Extra AChEI in PACU:</strong> <span class='k-warn'>Dangerous trap!</span> Given her high baseline pyridostigmine (440 mg/day) plus recent neostigmine, she may already be in cholinergic crisis — extra AChEI worsens depolarizing paralysis and bradycardia.",
        "<strong>Testing Before Securing Ventilation:</strong> Giving edrophonium without first supporting oxygenation/airway in a hypoventilating patient risks hypoxic arrest."
      ],
      "image": {
        "src": "assets/imgs/lec12_p08_i1.jpg",
        "caption": "Edrophonium (Tensilon) test producing rapid transient improvement of ptosis and smile in myasthenic crisis."
      }
    },
    {
      "kind": "topic",
      "kicker": "NMJ Differential Diagnosis",
      "title": "Lambert-Eaton Myasthenic Syndrome (LEMS) vs. MG",
      "pills": [
        {"text": "Presynaptic Ca²⁺ Channels", "color": "red"},
        {"text": "Oat Cell Lung Ca + Autonomic", "color": "amber"},
        {"text": "Sensitive to BOTH NMBs", "color": "blue"}
      ],
      "anchor": "<strong>Lambert-Eaton Myasthenic Syndrome (LEMS)</strong> is a paraneoplastic autoimmune disorder targeting <strong>presynaptic P/Q-type voltage-gated Ca²⁺ channels</strong> (↓ ACh release), best separated clinically from MG by <strong>autonomic dysfunction</strong> and <strong>weakness improving with effort</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Feature", "Myasthenia Gravis (MG)", "LEMS (Myasthenic Syndrome)"],
          "rows": [
            ["<strong>Etiology &amp; Site</strong>", "Autoimmune • <strong>Postsynaptic</strong> NMJ", "Paraneoplastic • <strong>Presynaptic</strong> NMJ"],
            ["<strong>Antibodies</strong>", "Post-junctional ACh receptors", "<strong>Presynaptic Ca²⁺ channels</strong> (↓ ACh release)"],
            ["<strong>Associations</strong>", "Thymoma (15%), autoimmune diseases", "<strong>Oat cell / small cell lung Ca</strong>; <strong>autonomic dysfunction</strong> (dry mouth, orthostasis, constipation, impotence)"],
            ["<strong>Clinical March</strong>", "Descending (ocular first); <strong>worsens w/ effort</strong>", "Ascending (lower limbs first); <strong>improves w/ effort</strong> (Ca²⁺ buildup / post-tetanic potentiation)"],
            ["<strong>EMG</strong>", "Decremental CMAP at 3 Hz", "Low baseline CMAP → <strong>incremental response</strong>"],
            ["<strong>Muscle Relaxants</strong>", "Unpredictable/resistant to SCh; sensitive to NDNMB", "<span class='k-warn'>Marked sensitivity to BOTH depolarizing (SCh) &amp; nondepolarizing NMBs</span>"],
            ["<strong>Reversal &amp; Therapy</strong>", "Good neostigmine reversal • Pyridostigmine, steroids, PLEX, thymectomy", "<span class='k-warn'>Poor reversal</span> • <strong>Guanidine HCl</strong> (↑ ACh), immunosuppression, PLEX"]
          ],
          "highlightRows": [2, 5]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Postoperative Analgesia Case",
      "title": "TKR Analgesia in Severe COAD + Chronic Kidney Disease",
      "pills": [
        {"text": "Femoral + Sciatic + Paracetamol", "color": "teal"},
        {"text": "Up to 24 h Coverage", "color": "blue"},
        {"text": "No Opioids • No NSAIDs", "color": "red"}
      ],
      "vignette": "<strong>65M</strong> with <strong>severe COAD</strong> and <strong>elevated blood urea and creatinine (CKD)</strong> is scheduled for <strong>total knee replacement (TKR)</strong>. Select the optimal postoperative analgesia regimen and reject unsafe alternatives.",
      "answerLabel": "✅ Answer: Combined Femoral + Sciatic Block + Regular Paracetamol",
      "answerIntro": "Covers both anterior/medial (femoral) and posterior (sciatic) knee capsule innervation for <strong>up to 24 hours</strong>, while paracetamol is safe in both CKD and COAD.",
      "answerItems": [
        "<strong>Complete Sensory Blockade:</strong> Femoral nerve covers anteromedial knee; sciatic nerve covers posterior knee capsule.",
        "<strong>Organ-Safe Adjunct:</strong> Scheduled regular paracetamol provides multimodal opioid-sparing analgesia without respiratory depression or nephrotoxicity.",
        "<span class='inline-pearl'>★ Motor-Sparing Note:</span> Adductor canal + iPACK preserves quadriceps strength for early ambulation, though combined femoral–sciatic block is the classic fellowship exam regimen."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Alternative Regimens Are Unsuitable or Dangerous",
      "wrongItems": [
        "<strong>Paracetamol + Diclofenac:</strong> <span class='k-warn'>Contraindicated!</span> NSAIDs cause afferent arteriolar constriction and precipitate acute-on-chronic renal failure.",
        "<strong>IV Morphine Infusion / Intrathecal Morphine:</strong> High risk of <strong>opioid-induced ventilatory impairment (OIVI)</strong> in severe COAD PLUS neurotoxic <strong>morphine-6-glucuronide accumulation</strong> in CKD.",
        "<strong>Femoral Block + 0.5% Lignocaine Wound Infiltration Alone:</strong> Inadequate analgesia because it misses posterior knee innervation (sciatic nerve)."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Postoperative Pain Strategy",
      "title": "Timing, 4 Core Aims, Selection & 5 Multimodal Pillars",
      "pills": [
        {"text": "Preemptive = Best Control", "color": "teal"},
        {"text": "4 Core Aims (Prevent OIVI)", "color": "blue"},
        {"text": "Pt • Proc • Setting", "color": "amber"}
      ],
      "anchor": "<strong>Postoperative analgesia</strong> is selected by <strong>Patient, Procedure, and Setting</strong> (inpatient vs. outpatient), ideally started <strong>preemptively</strong> to restore physiology, blunt stress, prevent chronic pain, and avoid OIVI.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Timing Windows",
            "ordered": false,
            "items": [
              "<strong>Pre-Op ('Preemptive'):</strong> Best postoperative pain control.",
              "<strong>Intra-Op:</strong> Regional anesthesia / indwelling catheters.",
              "<strong>Post-Op:</strong> Scheduled maintenance + rescue."
            ]
          },
          "right": {
            "label": "4 Core Aims (Beyond Pain Score)",
            "ordered": true,
            "items": [
              "Return to <strong>normal physiologic state</strong>.",
              "↓ <strong>Neuroendocrine stress response</strong>.",
              "↓ <strong>Persistent (chronic) PO pain</strong>.",
              "↓ Opioid harm: <strong>OIVI</strong> (blunted CO₂/hypoxic drive &amp; airway obstruction) &amp; <strong>opioid substance use disorder</strong>."
            ]
          }
        },
        {
          "type": "table",
          "headers": ["Multimodal Category", "Specific Agents & Interventions"],
          "rows": [
            ["<strong>A. Opioid Analgesics</strong>", "Parenteral (conventional, IV bolus/infusion, PCA) &amp; non-parenteral (neuraxial epidural / intrathecal)"],
            ["<strong>A. Non-Opioid Analgesics</strong>", "NSAIDs, <strong>ketamine</strong> (NMDA receptor antagonist)"],
            ["<strong>B. Local Anesthetics</strong>", "Wound infiltration, peripheral nerve blocks, continuous catheters, neuraxial blocks"],
            ["<strong>C. Non-Pharmacologic</strong>", "TENS, physiotherapy, cryotherapy, acupuncture"],
            ["<strong>D. Psychological</strong>", "Preoperative education, reassurance, anxiety reduction"]
          ],
          "highlightRows": []
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Lower Limb Regional Anatomy",
      "title": "Lumbar & Sacral Plexuses + Adductor Canal (Saphenous) Block",
      "pills": [
        {"text": "Lumbar L1–L4 • Sacral L4–S4", "color": "blue"},
        {"text": "Saphenous = Purely Sensory", "color": "teal"},
        {"text": "Roof: Sartorius", "color": "amber"}
      ],
      "anchor": "<strong>Lower-limb regional anesthesia</strong> targets branches of the <strong>lumbar (L1–L4)</strong> and <strong>sacral (L4–S4)</strong> plexuses, with Hunter's adductor canal isolating the purely sensory saphenous nerve to spare quadriceps power.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Lumbar (L1–L4) & Sacral (L4–S4) Roots",
            "ordered": false,
            "items": [
              "<strong>L1 (+ T12 subcostal):</strong> Iliohypogastric &amp; ilioinguinal.",
              "<strong>L1–L2:</strong> Genitofemoral. <strong>L2–L3:</strong> Lateral femoral cutaneous.",
              "<strong>L2–L4:</strong> <strong>Femoral</strong> (post. div.) &amp; <strong>Obturator</strong> (ant. div.) around psoas major (QL posteriorly) → under inguinal ligament (<span class='inline-pearl'>★ Proximal femoral triangle lateral→medial: NAVEL</span>).",
              "<strong>L4–S3:</strong> <strong>Sciatic nerve</strong> (largest nerve). <strong>S2–S4:</strong> Pudendal nerve."
            ]
          },
          "right": {
            "label": "Adductor (Hunter's) Canal Block",
            "ordered": false,
            "items": [
              "<strong>Roof (Anteromedial):</strong> Sartorius.",
              "<strong>Lateral Wall:</strong> Vastus medialis.",
              "<strong>Posteromedial Floor:</strong> Adductor longus (&amp; magnus distally).",
              "<strong>Contents:</strong> Femoral artery/vein + <strong>saphenous nerve</strong> (purely sensory branch of femoral → preserves quadriceps strength for early ambulation)."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec12_p12_i1.jpg",
          "caption": "Adductor canal cross-section (Sartorius roof, Vastus medialis lateral, Adductor longus posteromedial)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Sciatic Nerve Block",
      "title": "Classic Posterior (Labat) Approach Landmarks",
      "pills": [
        {"text": "Sims Lateral Position", "color": "blue"},
        {"text": "PSIS • Gr. Trochanter • Hiatus", "color": "teal"},
        {"text": "3–5 cm Below Midpoint", "color": "amber"}
      ],
      "anchor": "<strong>The classic posterior Labat sciatic block</strong> positions the patient in the <strong>Sims lateral decubitus</strong> posture and triangulates three pelvic landmarks to reach the sciatic nerve exiting inferior to the piriformis.",
      "blocks": [
        {
          "type": "card",
          "label": "Positioning, Geometric Landmarks & Motor Endpoint",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Patient Position:</strong> Lateral decubitus (<strong>Sims position</strong>) with operative leg flexed at both hip and knee.",
            "<strong>Line 1:</strong> Draw from <strong>Posterior Superior Iliac Spine (PSIS)</strong> to <strong>Greater Trochanter</strong>.",
            "<strong>Line 2:</strong> Draw from <strong>Greater Trochanter</strong> to <strong>Sacral Hiatus</strong>.",
            "<strong>Needle Entry Point:</strong> Drop a perpendicular downward from the midpoint of Line 1 to intersect Line 2 (<strong>~3–5 cm inferior to Line 1 midpoint</strong>) → targets the sciatic nerve exiting the greater sciatic notch <strong>inferior to piriformis</strong>.",
            "<strong>Nerve Stimulation Confirmation:</strong> Foot dorsiflexion/eversion (common peroneal component) or plantarflexion/inversion (tibial component)."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec12_p13_i1.jpg",
          "caption": "Classic Labat posterior sciatic block landmarks (PSIS, Greater Trochanter, Sacral Hiatus)."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pheochromocytoma • Biology",
      "title": "Catecholamine 'DNA' Pathway, Adrenal Ratio & Rule of 10%",
      "pills": [
        {"text": "Normal: 85% Epi / 15% NE", "color": "blue"},
        {"text": "Pheo: Predominantly NE", "color": "red"},
        {"text": "Rule of 10% (MEN II / Malig)", "color": "amber"}
      ],
      "anchor": "<strong>Normally the adrenal medulla secretes 85% epinephrine and 15% norepinephrine</strong>, whereas 90% of pheochromocytomas are benign, unilateral, sporadic, NE-secreting adrenal tumors and 10% follow the 'Rule of 10%'.",
      "blocks": [
        {
          "type": "card",
          "label": "Synthesis ('DNA') & MAO/COMT Metabolism",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Synthesis ('DNA'):</strong> <strong>D</strong>opamine → <strong>N</strong>orepinephrine → <strong>A</strong>drenaline (Epinephrine).",
            "<strong>Metabolism:</strong> NE &amp; Epi → <strong>MAO &amp; COMT</strong> → <strong>Metanephrine</strong> (&amp; normetanephrine) → <strong>Vanillylmandelic acid (VMA)</strong>."
          ]
        },
        {
          "type": "table",
          "headers": ["90% (Typical Pheochromocytoma)", "10% (Exceptions — Rule of 10%)"],
          "rows": [
            ["Arise from <strong>adrenal glands</strong>", "<strong>Extra-adrenal</strong> paragangliomas (paravertebral sympathetic chain; mostly abdomen, esp. Organ of Zuckerkandl — lack cortisol-induced PNMT so secrete NE exclusively)"],
            ["<strong>Benign • Unilateral • Solitary</strong>", "<strong>Malignant • Bilateral • Multiple</strong>"],
            ["Secretes predominantly <strong>Norepinephrine</strong>", "Secretes <strong>Epinephrine</strong>"],
            ["<strong>Middle age • Sporadic</strong>", "<strong>Childhood • Associated with MEN II</strong>"]
          ],
          "highlightRows": []
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Occult Pheochromocytoma Case",
      "title": "Elective Septoplasty with Classic Triad & Diagnostic Workup",
      "pills": [
        {"text": "Most Sensitive: Serum Free Metanephrines", "color": "teal"},
        {"text": "Confirm: Clonidine Test", "color": "blue"},
        {"text": "Cancel Elective OR!", "color": "red"}
      ],
      "vignette": "<strong>57M</strong> scheduled for <strong>elective nasal septoplasty</strong> has <strong>paroxysmal hypertension</strong> accompanied by episodic <strong>headache, palpitations, and diaphoresis</strong>.",
      "answerLabel": "✅ Answer: Clinical Recognition, Most Sensitive Test & Workup",
      "answerIntro": "Suspect undiagnosed pheochromocytoma from the classic symptom triad and cancel elective surgery until biochemical screening, localization, and medical blockade are completed.",
      "answerItems": [
        "<strong>Full Clinical Picture:</strong> CVS (paroxysmal HTN, tachycardia, arrhythmias + headache/palpitations/diaphoresis triad, ↓ blood volume &amp; orthostatic hypotension, catecholamine cardiomyopathy &amp; CHF) + General (weight loss &amp; hyperglycemia).",
        "<strong>Single Most Sensitive Screening Test:</strong> <strong>Serum (plasma) free metanephrines</strong> (~97–99% sensitivity — tumors continuously metabolize catecholamines intracellularly via COMT even between surges; superior to urinary metanephrines, plasma/urinary catecholamines, or VMA).",
        "<strong>Confirmatory Test:</strong> <strong>Clonidine suppression test</strong> (suppresses NE in essential HTN; fails to suppress NE in pheochromocytoma).",
        "<strong>Localization &amp; Definitive Rx:</strong> Ultrasound, CT scan, and MRI → definitive <strong>surgical resection only after mandatory medical preparation</strong>."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Proceeding or Relying on Inferior Tests Fails",
      "wrongItems": [
        "<strong>Proceeding with Nasal Septoplasty:</strong> <span class='k-warn'>Fatal trap!</span> Topical nasal vasoconstrictors (epinephrine/oxymetazoline/cocaine) plus surgical stimulation can precipitate lethal hypertensive crisis and pulmonary edema.",
        "<strong>Ordering Urinary VMA First:</strong> Significantly lower sensitivity than plasma free metanephrines, risking missed diagnosis."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Pheo Pre-Op Blockade Case",
      "title": "Alpha-Blockade First → Adding Propranolol & α-Blocker Table",
      "pills": [
        {"text": "Next: Propranolol 30 mg BID", "color": "teal"},
        {"text": "α First (10–14 d) → β Second", "color": "red"},
        {"text": "Phenoxy Effect 24–48 h", "color": "amber"}
      ],
      "vignette": "<strong>52M with adrenal pheochromocytoma</strong> has taken <strong>phenoxybenzamine 40 mg BID for 10 days</strong>. Current vitals: <strong>HR 110–120 bpm</strong>, <strong>supine BP 146/86 mmHg</strong>, <strong>erect BP 110/68 mmHg</strong>.",
      "answerLabel": "✅ Answer: Add Propranolol 30 mg BID + Alpha-Blocker Pharmacology",
      "answerIntro": "Adequate α-blockade is established (controlled supine BP with expected non-collapse orthostatic drop), so now add a <strong>β-blocker (propranolol 30 mg BID; labetalol also useful)</strong> plus good hydration and anxiolytic premed.",
      "answerItems": [
        "<strong>Mandatory Sequence:</strong> <strong>1. α-Blockade FIRST (10–14 days)</strong> to lower BP/SVR and re-expand contracted blood volume (postpone elective OR until controlled) → <strong>2. β-Blockade SECOND</strong> strictly for persistent tachycardia (&gt;100–120 bpm) or arrhythmias.",
        "<strong>Phenoxybenzamine (Nonselective α):</strong> t½ <strong>24 h</strong> (effect persists <strong>24–48 h</strong> post-cessation until new α-receptors are synthesized); dose <strong>30–240 mg/day</strong> in 2–3 doses/d.",
        "<strong>Prazosin (Selective α₁ — Preferred):</strong> t½ <strong>2–3 h</strong>; dose <strong>2–24 mg/day</strong> in 4–6 doses/d.",
        "<strong>Doxazosin (Selective α₁):</strong> t½ <strong>20–22 h</strong>; dose <strong>1–16 mg/day</strong> once daily.",
        "<strong>Terazosin (Selective α₁):</strong> t½ <strong>12 h</strong>; dose <strong>1–20 mg/day</strong> in 1–2 doses/d. <span class='inline-pearl'>★ Selective α₁-blockers spare presynaptic α₂-receptors → less reflex tachycardia and shorter post-op refractory hypotension than phenoxybenzamine.</span>"
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Violating α-First Sequence Is Lethal",
      "wrongItems": [
        "<strong>Starting β-Blockers Before α-Blockers:</strong> <span class='k-warn'>Lethal trap!</span> Abolishes β₂-mediated peripheral vasodilation while leaving α₁-mediated vasoconstriction unopposed — triggering hypertensive crisis and acute heart failure.",
        "<strong>Proceeding to Surgery Without Controlling HR 110–120:</strong> Uncontrolled tachycardia risks perioperative ischemia and tachyarrhythmias during tumor manipulation."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Pheochromocytoma • Clearance Criteria",
      "title": "Roizen Optimization Targets Before Resection",
      "pills": [
        {"text": "Supine BP < 130/80*", "color": "teal"},
        {"text": "HR < 80 bpm", "color": "blue"},
        {"text": "Standing > 80/45", "color": "amber"},
        {"text": "Hct < 45%", "color": "red"}
      ],
      "anchor": "<strong>Roizen preoperative clearance criteria</strong> verify sustained α/β hemodynamic control, controlled mild orthostasis (proving receptor blockade), electrical stability, and <strong>hematocrit &lt; 45%</strong> confirming plasma volume restoration.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Optimization Criterion", "Target Value / Rule"],
          "rows": [
            ["<strong>Duration of BP Control</strong>", "Minimum <strong>3–5 days</strong> (up to <strong>10–14 days</strong> phenoxybenzamine until symptoms resolve)"],
            ["<strong>Supine Blood Pressure</strong>", "<strong>SBP &lt; 130 mmHg</strong> and <strong>DBP &lt; 80 mmHg</strong> (<em>*BP &lt;160/90 or &lt;156/90 mmHg for 48 h acceptable per some protocols</em>)"],
            ["<strong>Heart Rate</strong>", "<strong>&lt; 80 beats/min</strong>"],
            ["<strong>Orthostatic Hypotension</strong>", "Expected/present, but standing BP must stay <strong>&gt; 80/45 mmHg</strong> <span class='inline-trap'>⚠️ Complete absence of orthostasis is NOT a goal — mild orthostasis proves adequate α-blockade!</span>"],
            ["<strong>Arrhythmias &amp; ECG</strong>", "Ventricular arrhythmias (PVCs) <strong>&lt; 1 in 5 min</strong>; no ST–T wave changes"],
            ["<strong>Volume Expansion Marker</strong>", "<strong>Hematocrit &lt; 45%</strong> (hemodilution from restored plasma volume reversing chronic hemoconcentration)"]
          ],
          "highlightRows": [3, 5]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "MEN 2A Intra-Op Crisis Case",
      "title": "Post-Induction Surge (210/130) in Sipple Syndrome & MEN Table",
      "pills": [
        {"text": "210/130 = Occult Pheo", "color": "red"},
        {"text": "MEN 2A = PTH + MTC + Pheo", "color": "amber"},
        {"text": "IV SNP • Vein Clamp Flip", "color": "teal"}
      ],
      "vignette": "<strong>32F with Sipple syndrome (MEN 2A)</strong> scheduled for thyroidectomy develops severe hypertension (<strong>210/130 mmHg</strong>) immediately after anesthetic induction.",
      "answerLabel": "✅ Answer: Occult Pheochromocytoma, MEN Comparison & Intra-Op Rules",
      "answerIntro": "Sudden <strong>210/130 mmHg</strong> surge in MEN 2A signals an undiagnosed <strong>pheochromocytoma</strong> — which in MEN 2A/2B must always be excluded and resected <em>before</em> thyroidectomy.",
      "answerItems": [
        "<strong>MEN 1 (Wermer):</strong> Pituitary adenoma + Parathyroid hyperplasia + Pancreatic tumors.",
        "<strong>MEN 2A (Sipple):</strong> Parathyroid hyperplasia + Medullary thyroid carcinoma (MTC) + <strong>Pheochromocytoma</strong>.",
        "<strong>MEN 2B:</strong> Mucosal neuromas + Medullary thyroid carcinoma (MTC) + <strong>Pheochromocytoma</strong>.",
        "<strong>Intraoperative Pheo Protocol:</strong> (1) Deep anesthesia at laryngoscopy, intubation, and skin incision; (2) Short-acting IV vasodilator <strong>sodium nitroprusside (SNP)</strong> for hypertensive surges; (3) Close surgeon communication at tumor venous ligation (surges before clamping → abrupt hypotension after); (4) Invasive A-line, prehydration, and CVP/PAC if cardiomyopathy; (5) Strictly avoid β-blockade prior to α-antagonism."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Misinterpreting or Mis-Sequencing Is Dangerous",
      "wrongItems": [
        "<strong>Treating 210/130 Simply as Light Anesthesia:</strong> <span class='k-warn'>Dangerous trap!</span> Missing an occult pheo in MEN 2A risks malignant arrhythmias, intracranial hemorrhage, or pulmonary edema.",
        "<strong>Performing Thyroidectomy Before Pheo Resection / Giving Unopposed β-Blocker:</strong> Operating on MTC with an unblocked pheo or giving IV β-blocker without prior α-blockade leaves unopposed α₁ vasoconstriction hammering a depressed heart."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "Post-Pheo Recovery Case",
      "title": "Post-Resection Complications & Metabolic Glucose Flip",
      "pills": [
        {"text": "LEAST Likely: Hyperglycemia", "color": "red"},
        {"text": "Watch Hypoglycemia (24 h)", "color": "amber"},
        {"text": "50% Persistent HTN", "color": "blue"}
      ],
      "vignette": "<strong>58M</strong> is recovering in PACU/SICU immediately following <strong>laparoscopic pheochromocytoma resection</strong>. Identify which complication is <strong>LEAST likely</strong> and which crises must be anticipated.",
      "answerLabel": "✅ Answer: Hyperglycemia Is LEAST Likely — Anticipate Hypoglycemia & BP Swings",
      "answerIntro": "<strong>Hyperglycemia</strong> occurs preoperatively; tumor removal triggers the classic metabolic flip to <strong>rebound hypoglycemia</strong> alongside hemodynamic instability.",
      "answerItems": [
        "<strong>Hypoglycemia (NOT Hyperglycemia):</strong> Rebound hyperinsulinemia once α₂-mediated pancreatic β-cell suppression ends. <span class='inline-pearl'>★ Monitor serial capillary blood glucose for 24 hours — residual α/β-blockade masks adrenergic warning signs (tremor, tachycardia, sweating), leaving sedation as the sole clue!</span>",
        "<strong>Hypotension:</strong> Abrupt catecholamine withdrawal + residual α-blockade (phenoxybenzamine lasts 24–48 h) + relative hypovolemia.",
        "<strong>Persistent Hypertension (Up to 50%):</strong> Fluid overload, pain, autonomic instability, residual tumor, or inadvertent renal artery injury.",
        "<strong>Sedation / Delayed Emergence:</strong> Residual anesthetic/opioids combined with sudden loss of sympathetic arousal."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Expecting Hyperglycemia or Skipping Glucose Checks Fails",
      "wrongItems": [
        "<strong>Expecting Post-Op Hyperglycemia:</strong> Confuses the preoperative catecholamine-driven state (↓ insulin) with the postoperative post-ligation rebound state (↑ insulin).",
        "<strong>Attributing Post-Op Somnolence Solely to Residual Anesthesia:</strong> <span class='k-warn'>Critical trap!</span> Without 24-h fingerstick glucose checks, β-blocked neuroglycopenia presents silently as prolonged sedation."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "PONV Risk Stratification",
      "title": "CTZ Pathway, Apfel Score (10–80%) & Multifactorial Risks",
      "pills": [
        {"text": "CTZ: D2 • H1 • M1 • 5-HT3", "color": "blue"},
        {"text": "Apfel 0–4: 10% → 80%", "color": "red"},
        {"text": "22F Non-Smoker = 40%", "color": "teal"}
      ],
      "anchor": "<strong>PONV</strong> originates in the <strong>CTZ (area postrema)</strong> and vomiting center via <strong>D2, H1, M1, and 5-HT3 receptors</strong>, with baseline risk quantified by the 4-factor <strong>Apfel simplified score (10% to 80%)</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Apfel Predictor (1 pt each)", "Score (Factors)", "Predicted PONV Risk"],
          "rows": [
            ["Female gender", "0 factors", "<strong>10%</strong>"],
            ["Non-smoker <span class='inline-pearl'>★ Smoking induces CYP1A2 &amp; desensitizes CTZ nicotinic/DA pathways.</span>", "1 factor", "<strong>20%</strong>"],
            ["History of PONV or motion sickness", "<span class='k-num'>2 factors (e.g., 22F non-smoker, no Hx)</span>", "<span class='k-warn'>40%</span> (jumps to <strong>60%</strong> if post-op opioids given)"],
            ["Postoperative opioids", "3 / 4 factors", "<strong>60% / 80%</strong>"]
          ],
          "highlightRows": [2]
        },
        {
          "type": "two_col",
          "left": {
            "label": "Patient & Surgical Factors",
            "ordered": false,
            "items": [
              "<strong>Patient:</strong> Children, females, non-smoker, prior PONV, motion sickness.",
              "<strong>Surgical:</strong> Gynecological, ENT, abdominal, head &amp; neck, squint (strabismus); long duration; antibiotics."
            ]
          },
          "right": {
            "label": "Anesthetic & Post-Op Factors",
            "ordered": false,
            "items": [
              "<strong>Anesthetic:</strong> Opioids, etomidate, methohexital, N₂O, volatiles, neostigmine, neuraxial PONV.",
              "<strong>Post-Op:</strong> Pain, hypotension, hypoxia, early PO fluids, anxiety, rare intra-abdominal pathology."
            ]
          }
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "PONV Prophylaxis Case",
      "title": "Day-Case Stapedectomy with Prior PONV & Anti-Emetic Classes",
      "pills": [
        {"text": "Best Strategy: Propofol TIVA", "color": "teal"},
        {"text": "Middle Ear = H1 / M1", "color": "amber"},
        {"text": "Dexa = Prevention > Rx", "color": "blue"}
      ],
      "vignette": "<strong>35F with prior PONV</strong> is scheduled for <strong>day-case laser stapedectomy</strong>. Identify the single best anesthetic strategy to reduce her baseline PONV risk alongside receptor-targeted anti-emetics.",
      "answerLabel": "✅ Answer: Propofol TIVA + 6 Risk Reducers & Anti-Emetic Classes",
      "answerIntro": "<strong>Total intravenous anesthesia (TIVA) with propofol</strong> is the single best anesthetic choice — propofol exerts direct anti-emetic activity while avoiding volatile/N₂O emetogenic triggers in vestibular middle-ear surgery.",
      "answerItems": [
        "<strong>6 Ways to Cut Baseline Risk:</strong> (1) Regional anesthesia, (2) <strong>Propofol TIVA</strong> (best for day-case ENT), (3) Good oxygenation &amp; IV hydration, (4) Avoid N₂O &amp; volatile agents, (5) Minimize opioids &amp; neostigmine, (6) Good postoperative analgesia.",
        "<strong>4 Classical CTZ Receptor Classes:</strong> <strong>1. Anti-cholinergic (M₁):</strong> Scopolamine patch (L-hyoscine) • <strong>2. Anti-histamine (H₁):</strong> Cyclizine, promethazine (Phenergan) • <strong>3. Dopamine (D₂):</strong> Metoclopramide, domperidone (Motilium), haloperidol • <strong>4. 5-HT₃ antagonists:</strong> Granisetron, ondansetron, tropisetron.",
        "<strong>4 Additional Anti-Emetic Classes:</strong> <strong>A. Corticosteroid:</strong> Dexamethasone (prevention &gt; treatment; ~2 h genomic onset) • <strong>B. NK₁ antagonist:</strong> Aprepitant • <strong>C. Vitamin B₆:</strong> Vomiting of pregnancy • <strong>D. Lorazepam:</strong> Psychogenic nausea &amp; vomiting."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Volatile / N₂O Techniques Fail in High-Risk ENT Day-Case",
      "wrongItems": [
        "<strong>Volatile Inhalational Anesthesia ± N₂O:</strong> Compounds middle-ear vestibular H₁/M₁ stimulation with direct emetogenic volatile and N₂O pressure effects.",
        "<strong>High-Dose Opioids &amp; Unchecked Neostigmine:</strong> Directly stimulate CTZ opioid/cholinergic pathways and raise day-case PACU admission rates."
      ],
      "image": null
    },
    {
      "kind": "case",
      "kicker": "PONV Rescue & Neuraxial Case",
      "title": "Breakthrough PACU PONV vs. Epidural Morphine PONV",
      "pills": [
        {"text": "PACU Rescue: IV Promethazine", "color": "teal"},
        {"text": "Switch Class if < 6 h", "color": "red"},
        {"text": "Epidural PONV: Naloxone 5 μg/kg/h", "color": "amber"}
      ],
      "vignette": "<strong>Scenario A:</strong> <strong>30F</strong> develops PONV in PACU after knee arthroscopy despite <strong>ondansetron 4 mg IV</strong> 30 min pre-end.<br><strong>Scenario B:</strong> Immediate specific treatment for <strong>epidural morphine-induced PONV</strong>.",
      "answerLabel": "✅ Answer: Switch Class (Promethazine) & IV Naloxone 5 μg/kg/hr",
      "answerIntro": "For failed 5-HT₃ prophylaxis, switch receptor class to <strong>IV promethazine (H₁/anticholinergic)</strong>; for epidural morphine PONV, infuse <strong>IV naloxone 5 μg/kg/hr</strong>.",
      "answerItems": [
        "<strong>Scenario A — Breakthrough PACU PONV:</strong> Give <strong>IV promethazine</strong> (different receptor class).",
        "<strong>Scenario B — Epidural Morphine PONV:</strong> Continuous infusion of <strong>IV naloxone 5 μg/kg/hr</strong> selectively antagonizes supraspinal CTZ μ-receptors (reversing PONV and pruritus) while preserving segmental spinal analgesia."
      ],
      "answerOrdered": false,
      "wrongLabel": "❌ Why Other Rescue Drugs Fail",
      "wrongItems": [
        "<strong>Repeating Ondansetron (&lt; 6 hours):</strong> <span class='k-warn'>Ineffective trap!</span> Never repeat the same anti-emetic receptor class within 6 hours in PACU.",
        "<strong>IV Dexamethasone or Transdermal Scopolamine in PACU:</strong> Dexamethasone acts via slow (~2 h) genomic pathways (prevention &gt; rescue); scopolamine patch onset is far too slow transdermally.",
        "<strong>Oral Naloxone for Epidural PONV:</strong> Has ~0% systemic bioavailability due to extensive first-pass hepatic metabolism and fails."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Parkinson's Disease • Anti-Emetics",
      "title": "PD Neurochemistry, Clinical Signs & Safe vs. Unsafe Anti-Emetics",
      "pills": [
        {"text": "↓ Dopamine / ↑ ACh Striatum", "color": "blue"},
        {"text": "Safe: Ondansetron 4 mg / Domperidone", "color": "teal"},
        {"text": "Avoid Metoclop / Droperidol", "color": "red"}
      ],
      "anchor": "<strong>Parkinson's disease (PD)</strong> results from substantia nigra degeneration causing striatal <strong>dopamine depletion and relative ACh excess</strong> — making central D₂-blocking anti-emetics strictly contraindicated.",
      "blocks": [
        {
          "type": "card",
          "label": "Clinical Features & Medical/Surgical Therapies",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Classic Triad &amp; Signs:</strong> Mask-like expression, stooped posture, pill-rolling tremors, bradykinesia, muscle rigidity, shuffling propulsive gait, mental deterioration / depression.",
            "<strong>Therapies:</strong> Levodopa, dopamine agonists, anticholinergics, or surgery (ablative / deep brain stimulation [DBS])."
          ]
        },
        {
          "type": "table",
          "headers": ["Anti-Emetic Policy in PD", "Agents & Clinical Rationale"],
          "rows": [
            ["<span class='k-warn'>CONTRAINDICATED</span><br>(Cross BBB &amp; Block Central D₂)", "<strong>Metoclopramide, droperidol, phenothiazines (prochlorperazine)</strong> <span class='inline-trap'>⚠️ Trigger severe extrapyramidal akinesia and chest-wall rigidity!</span>"],
            ["<span class='k-num'>SAFE</span><br>(Prophylaxis &amp; Acute Rescue)", "<strong>Domperidone + Ondansetron</strong> for preventive regimen (domperidone stays peripheral at the CTZ outside the BBB); <strong>Ondansetron 4 mg IV</strong> for acute severe PACU PONV rescue (faster than slow-onset dexamethasone 8 mg)."]
          ],
          "highlightRows": [0]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec12_p23_i1.jpg",
          "caption": "Nigrostriatal DA/ACh imbalance, pharmacologic targets, and classic Parkinson's disease clinical features."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Parkinson's Disease • Peri-Op Rules",
      "title": "5 Core Anesthetic Considerations in Parkinson's Disease",
      "pills": [
        {"text": "Levodopa t½ = 1–3 h (Continue!)", "color": "red"},
        {"text": "No Halothane / Ketamine / Epi", "color": "amber"},
        {"text": "Rare SCh Hyperkalemia", "color": "blue"}
      ],
      "anchor": "<strong>Perioperative PD management</strong> revolves around unbroken levodopa continuation right up to induction, strict avoidance of central D₂ blockers and myocardial-sensitizing drugs, and readiness for GA hypotension.",
      "blocks": [
        {
          "type": "card",
          "label": "5 Golden Perioperative PD Rules",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Continue Anti-Parkinsonian Drugs Peri-Op:</strong> Levodopa has a short <strong>t½ of 1–3 hours</strong>; abrupt withdrawal worsens muscle rigidity interfering with ventilation. Give right before induction and resume post-op via NG tube (or bridge with transdermal rotigotine / IV apomorphine) if NPO.",
            "<strong>Avoid Central Dopamine Antagonists:</strong> Never administer phenothiazines, droperidol, or metoclopramide.",
            "<strong>Anticipate Induction Hypotension:</strong> Common during GA induction on chronic levodopa (peripheral DA conversion causes natriuresis/hypovolemia and depletes sympathetic NE stores).",
            "<strong>Avoid Arrhythmogenic Agents:</strong> Peripheral catecholamine conversion sensitizes myocardium → avoid <strong>halothane, ketamine, and epinephrine</strong>.",
            "<strong>Muscle Relaxants:</strong> Normal response to NDNMBs, though <strong>rare hyperkalemia after succinylcholine</strong> has been reported."
          ]
        }
      ]
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Topic", "High-Yield Numbers, Cutoffs, Drugs & Exam Rules"],
      "rows": [
        ["<strong>Myasthenia Gravis (MG)</strong>", "IgG vs postsynaptic AChR • <strong>15% thymoma</strong> (Chest CT) • Check TFTs • <strong>80% anti-AChR Ab+</strong> • ~85% ocular first • <strong>3 Hz EMG decrement</strong> • Oral pyridostigmine duration <strong>3 h</strong> • Neonatal MG <strong>1–3 wks</strong><br><strong>Post-op MV (Leventhal):</strong> <strong>Pyridostigmine &gt; 750 mg/day</strong> (best MCQ), duration &gt; 6 yrs, severe pulm disease, VC &lt; 2.9 L<br><strong>NMBs:</strong> <strong>SCh CONTRAINDICATED</strong> • NDNMBs <strong>10–20% + TOF</strong> • Crisis test: <strong>Edrophonium 2–10 mg IV</strong> (SLUDGE = cholinergic)"],
        ["<strong>LEMS</strong>", "Presynaptic <strong>Ca²⁺ channel Ab</strong> • Oat cell lung Ca • Autonomic dysfunction • Ascending weakness <strong>improves w/ effort</strong> • Incremental EMG • Sensitive to <strong>BOTH SCh &amp; NDNMBs</strong> • Poor reversal • Rx: <strong>guanidine HCl</strong>, immunosuppression, PLEX"],
        ["<strong>PO Pain &amp; Lower Limb Blocks</strong>", "Preemptive = best control • 4 Aims: normal physiology, ↓ stress, ↓ chronic PO pain, ↓ OIVI &amp; addiction<br><strong>COAD + CKD TKR:</strong> <strong>Femoral + Sciatic block + Paracetamol</strong> (up to <strong>24 h</strong>; no NSAIDs, no morphine)<br><strong>Adductor Canal:</strong> Sartorius roof, saphenous purely sensory • <strong>Labat Sciatic:</strong> Sims, PSIS–Gr. Troch–Sacral Hiatus (<strong>3–5 cm below midpoint</strong>, below piriformis)"],
        ["<strong>Pheochromocytoma &amp; MEN</strong>", "DNA synthesis • Normal gland: <strong>85% Epi / 15% NE</strong> • <strong>Rule of 10%</strong> (extra-adrenal, malig, bilat, Epi, child, MEN II, multiple) • Most sensitive: <strong>serum free metanephrines</strong> (~97–99%); Clonidine fails to suppress NE<br><strong>Prep (10–14 d):</strong> <strong>α-blocker FIRST</strong> (Phenoxybenzamine t½ <strong>24 h [lasts 24–48 h]</strong>, 30–240 mg/d; Prazosin 2–3 h, 2–24 mg/d; Doxazosin 20–22 h, 1–16 mg OD; Terazosin 12 h, 1–20 mg/d) → <strong>β-blocker SECOND</strong> (Propranolol 30 mg BID)<br><strong>Roizen Targets (3–5d+):</strong> BP <strong>&lt;130/80</strong> (*&lt;160/90), <strong>HR &lt;80</strong>, standing BP <strong>&gt;80/45</strong>, PVCs &lt;1/5m, no ST-T, <strong>Hct &lt;45%</strong> • MEN 2A (Sipple): PTH + MTC + Pheo • Post-op: Hypotension, <strong>HTN 50%</strong>, <strong>hypoglycemia</strong> (rebound insulin), sedation"],
        ["<strong>PONV</strong>", "CTZ: D₂, H₁, M₁, 5-HT₃ • <strong>Apfel (0–4):</strong> Female, non-smoker, prior PONV/motion, PO opioids → <strong>10%, 20%, 40%, 60%, 80%</strong><br>Best strategy: <strong>Propofol TIVA</strong> • PACU rescue: <strong>switch class (&lt;6h) → IV promethazine</strong> • Epidural morphine PONV: <strong>IV naloxone 5 μg/kg/hr</strong>"],
        ["<strong>Parkinson's Disease</strong>", "↓ DA / ↑ ACh striatum • Continue <strong>levodopa (t½ 1–3 h)</strong> • Avoid central D₂ blockers (metoclopramide, droperidol, phenothiazines) • Safe: <strong>ondansetron 4 mg IV, domperidone</strong> • Expect GA hypotension • Avoid halothane, ketamine, epinephrine • Rare SCh hyperkalemia"]
      ]
    }
  ]
};
