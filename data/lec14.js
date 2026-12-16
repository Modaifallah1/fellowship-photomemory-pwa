window.LEC_DATA = {
  "id": "lec14",
  "num": 14,
  "day": 3,
  "title": "Lecture 14: Management of Cancer Pain",
  "subtitle": "Dr. Ali Eissa • Cram-Friendly Visual Viva • Side Memory Circles & Clinical Diagrams",
  "pages": [
    {
      "kind": "topic",
      "kicker": "Epidemiology & Prognosis",
      "title": "Cancer Pain Burden & Biological Stress Protection",
      "pills": [
        {"text": "2/3 Have Significant Pain", "color": "red"},
        {"text": "80% > 2 Pain Types", "color": "amber"},
        {"text": "90% Medically Controllable", "color": "teal"}
      ],
      "anchor": "<strong>Unrelieved cancer pain</strong> starts early (not merely terminally), worsens survival via sympathetic/HPA-driven catabolism and immunosuppression, and is <strong>90% medically controllable</strong> with structured multidisciplinary care.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Epidemiological Reality",
            "ordered": false,
            "items": [
              "<strong>2/3 of cancer patients</strong> experience significant pain.",
              "<strong>40% of the remaining 1/3</strong> suffer severe pain <em>before</em> the terminal phase.",
              "<strong>80% of patients</strong> have <strong>&gt; 2 distinct pain types</strong> simultaneously.",
              "<strong>5–10% of pain</strong> arises from non-cancer causes (mechanical back pain, OA, herpes zoster, trigeminal neuralgia).",
              "<strong>90% medical control rate</strong> with multiprofessional input."
            ]
          },
          "right": {
            "label": "Why Early Control Improves Prognosis",
            "ordered": false,
            "items": [
              "<strong>Halts Catabolic HPA Surge:</strong> Prevents ↑ cortisol/catecholamines → protein catabolism (negative N₂ balance), poor wound healing, and depressed cell-mediated immunity.",
              "<strong>Restores Sleep &amp; Mood:</strong> Preserves sleep architecture and relieves depression.",
              "<strong>Improves Nutrition:</strong> Restores appetite and positive nitrogen balance.",
              "<strong>Prevents Wind-Up:</strong> Blocks central sensitization and refractory chronic pain."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Molecular Pathophysiology",
      "title": "Tumor–Nerve Crosstalk, Neoneurogenesis & Angiogenesis",
      "pills": [
        {"text": "Macrophages = 20–30% Mass", "color": "amber"},
        {"text": "NGF → TrkA / ET-1 → TRPV1", "color": "red"},
        {"text": "Not Purely Mechanical", "color": "blue"}
      ],
      "anchor": "<strong>Tumors actively generate pain</strong> (not purely via mechanical compression) by secreting algogenic cytokines, prostaglandins, endothelin-1, and neurotrophins that sprout new nerve fibers and recruit inflammatory macrophages.",
      "blocks": [
        {
          "type": "card",
          "label": "Tumor-Secreted Mediators & Downstream Signaling",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Prostaglandins (PGs):</strong> Directly sensitize peripheral nociceptor terminals.",
            "<strong>Cytokines &amp; Growth Factors:</strong> <strong>EGF, TGF, PDGF, and Endothelin-1 (ET-1)</strong> — ET-1 directly excites nociceptors and potentiates TRPV1.",
            "<strong>Neurotrophic Factors (e.g., NGF):</strong> Bind receptor tyrosine kinases (<strong>RTKs / TrkA</strong>) and neurotrophin receptors (<strong>NTRs</strong>) to drive: (1) <strong>Tumor axonogenesis (neoneurogenesis)</strong> sprouting sensory/sympathetic fibers into bone/pancreatic stroma → pain &amp; hyperalgesia; (2) <strong>Neurogenic inflammation</strong> recruiting macrophages (<strong>20–30% of tumor mass</strong>); (3) <strong>Neoangiogenesis</strong> (endothelial RTKs/NTRs) → tumor growth &amp; metastasis.",
            "<strong>Intracellular Signaling Cascade:</strong> G-proteins, PLCγ, cAMP, Ca²⁺, STAT, Wnt, PKC, PI3K, Akt, MAPK → proliferation, invasion, metastasis, and systemic immunosuppression."
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec14_p03_i1.jpg",
          "caption": "Tumor–nerve crosstalk driving neoneurogenesis, neoangiogenesis, macrophage infiltration, and invasion."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Neuro-Immunology",
      "title": "Antitumor Cytokine Cascade: Opioids vs. COX-2 Inhibitors",
      "pills": [
        {"text": "Opioids ↓ NK & CTLs", "color": "red"},
        {"text": "Cortisone Blocks CTLs", "color": "amber"},
        {"text": "COX-2 Restores CTLs", "color": "teal"}
      ],
      "anchor": "<strong>Antitumor immunity</strong> relies on a macrophage–helper T-cell–CTL and humoral B-cell cascade that is suppressed by pain, trauma, cortisone, and opioids — but preserved by <strong>COX-2 inhibitors</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Step / Modulator", "Key Mediators & Immune Cells", "Net Effect on Antitumor Immunity"],
          "rows": [
            ["<strong>Tumor → Macrophage</strong>", "Bradykinins, NGF, PGs, Serotonin recruit macrophages", "Releases pro-inflammatory <strong>IL-1, IL-6, TNF-α</strong>"],
            ["<strong>Cell-Mediated Arm</strong>", "<strong>IL-2, IFN-γ, TNF-β</strong> activate Cytotoxic T-cells (CTLs)", "Releases cytotoxin → tumor cell lysis"],
            ["<strong>Suppressor T-Cell Arm</strong>", "<strong>IL-4, IL-5, IL-6</strong>", "Downregulates / modulates T-cell activation"],
            ["<strong>Humoral (B-Cell) Arm</strong>", "IL-2, IFN-γ, TNF-β, IL-4, IL-5 → B-cells (CD19/20/22/40/52/80/86) → Plasma cells", "Produces immunoglobulins → opsonizes tumor cells for macrophages"],
            ["<strong>Trauma, Infection, Pain</strong>", "Neuroendocrine stress activation", "Disrupts &amp; suppresses cytokine cascade (Shavit et al. 1986: pain stress ↓ NK-cell activity)"],
            ["<strong>Opioids</strong>", "↓ IL-2, IFN-γ, TNF-β, IL-4, IL-5 &amp; Ig + HPA activation", "<span class='k-warn'>Immunosuppression</span> (↓ NK-cell cytotoxicity &amp; CTLs)"],
            ["<strong>Cortisone</strong>", "Blocks cytotoxic T-cell cascade", "<span class='k-warn'>Suppressed CTL immunity</span>"],
            ["<strong>COX-2 / NSAIDs</strong>", "Block tumor &amp; macrophage PGE₂ (which suppresses DCs, NK &amp; CTLs)", "<span class='k-num'>Activate Cytotoxic T-cells</span>; immune preservation acts as an anticancer adjuvant to improve prognosis"]
          ],
          "highlightRows": [5, 7]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Clinical Governance",
      "title": "3 Barriers to Pain Relief & Obsolete PRN Trap",
      "pills": [
        {"text": "3 Barrier Domains", "color": "blue"},
        {"text": "PRN = OBSOLETE", "color": "red"},
        {"text": "Scheduled Clock + Rescue", "color": "teal"}
      ],
      "anchor": "<strong>Undertreatment of cancer pain</strong> arises across three correctable domains — patient misconceptions, restrictive healthcare systems, and prescriber errors led by obsolete PRN dosing.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Barrier Category", "Specific Causes of Undertreatment"],
          "rows": [
            ["<strong>1. Patient Barriers</strong>", "• Fear of addiction, tolerance, and side effects.<br>• Denial of pain to avoid 'distracting' the oncologist from anticancer treatment.<br>• Stopping analgesics to use pain as a gauge of tumor progression."],
            ["<strong>2. Healthcare System Barriers</strong>", "• Restrictive opioid regulations limiting supply and prescribing.<br>• Lack of institutional focus on routine pain assessment."],
            ["<strong>3. Physician (Management) Barriers</strong>", "• Poor understanding of pain pathogenesis and opioid pharmacology; prescriber misconceptions.<br>• <span class='inline-trap'>⚠️ Prescribing PRN ('as required') analgesics is OBSOLETE for continuous cancer pain — creates painful breakthrough roller-coasters, HPA stress, wind-up, and higher total opioid use. Always prescribe scheduled around-the-clock dosing + IR rescue!</span>"]
          ],
          "highlightRows": [2]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pain Assessment",
      "title": "Best Assessor, 4-Domain 'Total Pain' & Validated Scales",
      "pills": [
        {"text": "Patient = Most Reliable", "color": "teal"},
        {"text": "4 Total Pain Domains", "color": "blue"},
        {"text": "NRS 0–10 (5 = Moderate)", "color": "amber"}
      ],
      "anchor": "<strong>The patient is the single most reliable pain assessor</strong> (clinicians underestimate, families overestimate), requiring holistic evaluation across all four domains of Cicely Saunders' <strong>'Total Pain'</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "4 Domains of 'Total Pain' & Scales",
            "ordered": true,
            "items": [
              "<strong>Physical:</strong> Nociceptive &amp; neuropathic generators.",
              "<strong>Functional:</strong> Mobility, sleep, ADLs.",
              "<strong>Psychosocial:</strong> Anxiety &amp; depression (opioids fail alone if untreated).",
              "<strong>Spiritual:</strong> Existential distress.",
              "<strong>Validated Scales:</strong> <strong>McGill Pain Questionnaire</strong> (multidimensional) • <strong>NRS</strong> (0–10; 5 = moderate) • <strong>VAS</strong> (10 cm line) • <strong>VRS</strong> (No pain → Mild → Moderate → Severe → Very severe → Worst possible)."
            ]
          },
          "right": {
            "label": "Focused History, Exam & Workup Rule",
            "ordered": false,
            "items": [
              "<strong>Pain Traits:</strong> Site, number of pains, intensity, radiation, timing, quality, aggravating/relieving factors.",
              "<strong>Etiology:</strong> Cancer vs. therapy (surgery/chemo) vs. comorbidity vs. paraneoplastic autoimmune neural syndromes.",
              "<strong>Drug/Psych:</strong> Prior analgesic responses; clinical anxiety/depression.",
              "<strong>Physical Exam:</strong> Inspection alone may clinch diagnosis (e.g., dermatomal Herpes zoster).",
              "<span class='inline-pearl'>★ Workup Rule: Never order investigations out of academic curiosity — order ONLY tests that change symptom management.</span>"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Pain Classification & Generators",
      "title": "4 Cancer Pain Types, Common Cascade & Hyperalgesia",
      "pills": [
        {"text": "80% Combined (> 2 Types)", "color": "amber"},
        {"text": "Shared Criterion: Hyperalgesia", "color": "red"},
        {"text": "Antidromic CGRP & SP", "color": "blue"}
      ],
      "anchor": "<strong>Cancer pain</strong> divides into nociceptive (somatic, visceral, bone), neuropathic, combined (~80% have &gt;2 types), and breakthrough pain — with <strong>hyperalgesia/allodynia</strong> as the single clinical criterion shared across all types.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "4 Cancer Pain Classifications",
            "ordered": true,
            "items": [
              "<strong>Nociceptive:</strong> Soft tissue <strong>somatic</strong> (well-localized, aching/throbbing) &amp; <strong>visceral</strong> (deep, squeezing, poorly localized, referred); <strong>bone metastasis</strong> (osteolysis, H⁺/ATP activating ASICs/TRPV1/P2X, periosteal stretch, microfractures).",
              "<strong>Neuropathic:</strong> Burning, shooting, electric-shock (nerve compression/infiltration/chemo/RT).",
              "<strong>Combined (Mixed):</strong> ~<strong>80%</strong> have &gt;2 mechanisms.",
              "<strong>Breakthrough Pain:</strong> Transient severe flare atop controlled baseline pain."
            ]
          },
          "right": {
            "label": "Common Generators & Antidromic Loop",
            "ordered": false,
            "items": [
              "<strong>Shared Criterion:</strong> <strong>Hyperalgesia</strong> across all types (feather touch feels like burning pain / allodynia).",
              "<strong>Ascending Cascade:</strong> Cancer + inflammatory cells + injury + osteolysis → noxious mediators (bradykinins, PGs, NGF, serotonin, ATP, H⁺) → nociceptors → 1° afferent (DRG) → spinal cord (2° afferent) → brain.",
              "<strong>Antidromic Loop:</strong> Releases <strong>CGRP &amp; Substance P</strong> → vasodilation, mast-cell degranulation &amp; <strong>neurogenic inflammation</strong>."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec14_p07_i1.jpg",
          "caption": "Common cancer pain generators cascade and antidromic CGRP/Substance P neurogenic inflammation."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "WHO Analgesic Ladder",
      "title": "5 Foundational WHO Rules & Step II → III Escalation",
      "pills": [
        {"text": "5 Rules (Oral • SR • Clock)", "color": "teal"},
        {"text": "Step 1 → Step 4 (+ NSAIDs)", "color": "blue"},
        {"text": "Never Switch Weak → Weak", "color": "red"}
      ],
      "anchor": "<strong>The WHO Analgesic Ladder</strong> mandates scheduled oral therapy, sustained-release maintenance post-titration, continuous adjuvants, and strict upward escalation — escalating directly from Step II failure to Step III.",
      "blocks": [
        {
          "type": "card",
          "label": "5 WHO Rules & 4-Step Modified Ladder",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Oral ('By mouth'):</strong> Preferred whenever GI tract is functional.",
            "<strong>Sustained-release formula:</strong> Convert once initial immediate-release (IR) titration establishes daily requirement.",
            "<strong>With an adjuvant:</strong> Anticonvulsant, antidepressant, steroids, etc., kept across all steps.",
            "<strong>By the clock ('O'clock'):</strong> Scheduled steady dosing — NEVER PRN.",
            "<strong>By the step ladder system (± NSAIDs &amp; adjuvants across ALL steps):</strong><br>• <strong>Step 1:</strong> Non-opioid (full-dose paracetamol ± NSAID) ± adjuvant.<br>• <strong>Step 2:</strong> Add weak opioid (full dose) ± non-opioid ± adjuvant.<br>• <strong>Step 3:</strong> Replace weak with strong opioid (morphine, methadone) ± non-opioid ± adjuvant.<br>• <strong>Step 4 (Modified/Interventional):</strong> Neural/neuromuscular blockade, PCA pumps, neuraxial systems ± adjuvants.<br><span class='inline-trap'>⚠️ Never switch laterally between weak opioids (e.g., codeine → tramadol) when optimum Step II fails — Step II has a ceiling; escalate straight to Step III!</span>"
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec14_p08_i1.jpg",
          "caption": "4-step WHO analgesic ladder with continuous NSAIDs and adjuvants across all steps."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "WHO Step I",
      "title": "Paracetamol vs. NSAIDs: Ceiling & GI/Renal/CV Risks",
      "pills": [
        {"text": "Paracetamol Max ~4 g/d", "color": "teal"},
        {"text": "NSAID ≥ 2 mo Bleed: 1/1,200", "color": "red"},
        {"text": "+ Omeprazole 20 mg/d", "color": "amber"}
      ],
      "anchor": "<strong>Paracetamol</strong> is the low-toxicity Step I cornerstone, whereas <strong>NSAIDs</strong> excel in inflammatory/bone pain and CTL preservation but exhibit an analgesic ceiling plus major GI, renal, and cardiovascular toxicities.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Feature", "Paracetamol (Acetaminophen)", "NSAIDs"],
          "rows": [
            ["<strong>Clinical Role</strong>", "Step I cornerstone; minimal toxicity at standard doses", "Potent for somatic, bone &amp; inflammatory pain + CTL immune preservation"],
            ["<strong>Ceiling Effect</strong>", "Yes (<strong>~4 g/day max</strong>; reduce in liver disease / malnutrition)", "Yes — analgesic ceiling (excess dose adds toxicity, not analgesia)"],
            ["<strong>GI Bleed Risk</strong>", "Minimal", "Gastric bleed after <strong>≥ 2 months oral NSAID = 1 in 1,200</strong> → mandate <strong>Omeprazole 20 mg/day</strong>. <span class='inline-trap'>⚠️ NSAID + systemic steroid raises GI bleed risk 15-fold!</span>"],
            ["<strong>Renal &amp; CV Risk</strong>", "Safe in mild–moderate CKD", "Block renal PGE₂/PGI₂ afferent dilation → AKI in CHF, hepatic cirrhosis/ascites, elderly, volume depletion; fluid retention → ↑ BP"]
          ],
          "highlightRows": [2, 3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "WHO Step II",
      "title": "Weak Opioids: Codeine, Tramadol Ceilings & Pitfalls",
      "pills": [
        {"text": "Tramadol Lec Max: 500 mg/d", "color": "amber"},
        {"text": "FDA/BNF Ceiling: 400 mg/d", "color": "red"},
        {"text": "Codeine = CYP2D6 Prodrug", "color": "blue"}
      ],
      "anchor": "<strong>Step II weak opioids</strong> (codeine, dihydrocodeine, dextropropoxyphene, tramadol) must be dosed to full therapeutic effect — never subtherapeutically — with a lecture tramadol limit of <strong>500 mg/day</strong>.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Codeine, Dihydrocodeine & Dextropropoxyphene",
            "ordered": false,
            "items": [
              "<strong>Full-Dose Principle:</strong> Codeine has a clear dose–response curve; never leave on subtherapeutic doses; if optimum dose fails → Step III.",
              "<strong>CYP2D6 Prodrug Caveat:</strong> ~10% of codeine converts to morphine — 7–10% poor metabolizers get 0% analgesia, while ultra-rapid metabolizers risk toxicity.",
              "<strong>Dextropropoxyphene:</strong> Withdrawn in many regions due to QT prolongation."
            ]
          },
          "right": {
            "label": "Tramadol & 2-Step Clinical Pearl",
            "ordered": false,
            "items": [
              "<strong>Route &amp; Mechanism:</strong> Weak μ-agonist + SNRI; oral preferred (IV available).",
              "<strong>Daily Ceiling:</strong> Cite lecture max <strong>500 mg/day</strong> AND FDA/BNF ceiling <strong>400 mg/day</strong> (<strong>300 mg/day if &gt; 75 yrs</strong>) due to seizure and serotonin toxicity risk.",
              "<span class='inline-pearl'>★ Modified 2-Step WHO Ladder:</span> In severe cancer pain, specialists frequently bypass Step II directly to low-dose morphine."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "WHO Step III Kinetics",
      "title": "Oral Morphine Formulations (IR / CR / SR) & Acute-on-Chronic Rule",
      "pills": [
        {"text": "No Analgesic Ceiling", "color": "teal"},
        {"text": "IR: 20m / 60m / q4h", "color": "blue"},
        {"text": "CR: q12h | SR: q24h (8.5h Pk)", "color": "amber"}
      ],
      "anchor": "<strong>Oral morphine (or diamorphine)</strong> is the Step III drug of choice because it has <strong>no analgesic ceiling</strong>; in acute-on-chronic pain flares, always switch from CR/SR back to normal-release (IR) morphine to re-titrate.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Oral Morphine Formulation", "Onset", "Peak Effect", "Dosing Interval & Available Strengths"],
          "rows": [
            ["<strong>Immediate Release (IR)</strong><br>(Solution / IR tablets)", "<span class='k-num'>20 min</span>", "<span class='k-num'>60 min</span>", "<strong>q4h</strong> — matches acute flares &amp; titration"],
            ["<strong>Controlled Release (CR)</strong>", "1–2 h", "4 h", "<strong>q12h</strong> (CR/SR tabs: <strong>15, 30, 60, 100, 200 mg</strong>; also parenteral ampoules)"],
            ["<strong>Sustained Release (SR)</strong>", "2–4 h", "<span class='k-warn'>8.5 h</span>", "<strong>q24h</strong> — far too slow for acute titration or acute-on-chronic flares"]
          ],
          "highlightRows": [0]
        }
      ]
    },
    {
      "kind": "case",
      "kicker": "Morphine Titration Protocol Case",
      "title": "Initiating & Titrating Oral Morphine in Severe Cancer Pain",
      "pills": [
        {"text": "NRS 8/10 (Opioid-Naive)", "color": "red"},
        {"text": "Start 10 mg IR q4h", "color": "teal"},
        {"text": "Check 30m → +30–50%", "color": "blue"},
        {"text": "Convert → CR q12h + 1/6th IR", "color": "amber"}
      ],
      "vignette": "<strong>Opioid-naive cancer patient</strong> with <strong>severe pain (NRS 8/10)</strong> and <strong>normal renal and GI function</strong> requires initiation and maintenance conversion of oral morphine.",
      "answerLabel": "✅ Answer: 4-Step Oral Morphine Titration Protocol",
      "answerIntro": "Titrate with immediate-release (IR) oral morphine q4h plus prophylactic osmotic laxatives, then convert the stabilized 24-hour total to controlled-release (CR) q12h.",
      "answerItems": [
        "<strong>1. Initial Dose:</strong> Start <strong>10 mg IR oral morphine q4h</strong> (+ Day-1 prophylactic osmotic laxative).",
        "<strong>2. Reassessment:</strong> Evaluate analgesic response at <strong>30 minutes</strong>.",
        "<strong>3. Titration Escalation:</strong> If pain persists, increase the 4-hourly dose by <strong>30–50%</strong> (e.g., 10 mg → 15 mg q4h).",
        "<strong>4. Maintenance Conversion (24 h):</strong> Sum total 24-h consumption (scheduled + rescues) → give as <strong>CR morphine q12h + 1/6th of total 24-h dose as IR rescue</strong>. <span class='inline-pearl'>★ Worked Example: 10 mg q4h (60 mg) + two 10 mg rescues = 80 mg/24h → Morphine CR 40 mg q12h + IR 10–15 mg PRN.</span>"
      ],
      "answerOrdered": true,
      "wrongLabel": "❌ Why Alternative Starts Are Dangerous",
      "wrongItems": [
        "<strong>Initiating Uncontrolled Pain with CR/SR Morphine or Fentanyl Patch:</strong> <span class='k-warn'>Dangerous stacking trap!</span> Delayed peaks (4–8.5 h or 36–48 h) provoke repeated redosing and delayed fatal respiratory depression.",
        "<strong>Prescribing PRN-Only IR Morphine Without a 4-Hourly Clock:</strong> Causes recurrent pain troughs, anxiety, and central wind-up."
      ],
      "image": null
    },
    {
      "kind": "topic",
      "kicker": "Oral Route Limits & CKD",
      "title": "Oral Metabolite Burden, Contraindications & Renal Dosing",
      "pills": [
        {"text": "CKD Start: 5–10 mg IR q4h+", "color": "red"},
        {"text": "M3G = Neurotoxic | M6G = Sedation", "color": "amber"},
        {"text": "Avoid CR/SR at eGFR < 30", "color": "blue"}
      ],
      "anchor": "<strong>First-pass hepatic metabolism</strong> converts oral opioids into renally excreted <strong>more ionized</strong> water-soluble glucuronides — requiring smaller doses and longer IR intervals in renal impairment and alternative routes when the GI tract fails.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Oral Route Trade-Offs & Contraindications",
            "ordered": false,
            "items": [
              "<strong>Metabolite Burden:</strong> Oral route is steady and easy if GI works, but hepatic first-pass yields more ionized metabolites → greater side-effect and renal clearance load.",
              "<strong>3 Contraindications to Oral Route:</strong> (1) Inability to swallow (dysphagia, unconsciousness); (2) Bowel obstruction; (3) Persistent N&amp;V or GI malabsorption."
            ]
          },
          "right": {
            "label": "Renal Impairment Protocol & Trap",
            "ordered": false,
            "items": [
              "<strong>IR &gt; CR/SR:</strong> Give <strong>normal-release (IR)</strong> morphine at smaller doses and longer intervals — start <strong>5–10 mg q4h</strong> and extend interval in severe CKD.",
              "<strong>Metabolite Toxicity:</strong> <strong>M3G</strong> (neuroexcitatory: myoclonus, seizures, hyperalgesia) and <strong>M6G</strong> (&gt; morphine μ-potency: prolonged sedation &amp; respiratory depression) accumulate.",
              "<span class='inline-trap'>⚠️ Bedtime Double-Dose Trap:</span> Lecture Slide 25 flags a double bedtime dose with '????' — at eGFR &lt; 30 mL/min, avoid SR morphine and blind double-dosing if drowsy/myoclonic; prefer <strong>hydromorphone, fentanyl, or methadone</strong> (Slide 35)."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Peripheral Mechanisms",
      "title": "Peripheral Opioid Receptors & Sigma-1 (σ₁) Receptor Brake",
      "pills": [
        {"text": "σ₁R Tonically Inhibits μ-OR", "color": "red"},
        {"text": "σ Ignores Endogenous EOPs", "color": "blue"},
        {"text": "σ₁ Antag Restores Analgesia", "color": "teal"}
      ],
      "anchor": "<strong>Tumor mediators</strong> upregulate peripheral opioid receptors on inflamed sensory nerves, where <strong>Sigma-1 (σ₁) receptors</strong> act as a tonic molecular brake causing hyperalgesia until released by σ₁ antagonism.",
      "blocks": [
        {
          "type": "card",
          "label": "Peripheral Opioid–Sigma-1 Crosstalk (Tejada et al., PNAS 2017)",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Peripheral Receptor Upregulation:</strong> PGs, cytokines, EGF, TGF, PDGF, and ET-1 induce peripheral opioid receptor expression on sensory nerve terminals in inflamed tumor tissue.",
            "<strong>Endogenous vs. Exogenous Ligands:</strong> Immune-derived endogenous opioid peptides (<strong>EOPs</strong>) activate peripheral opioid receptors; <strong>σ receptors are NOT activated by EOPs</strong> (targeted only by exogenous ligands).",
            "<strong>σ₁ Receptor Brake:</strong> Active σ₁R tonically inhibits peripheral opioid receptors → algogens produce hyperalgesia.",
            "<strong>σ₁R Antagonist Effect:</strong> Removes the σ₁R brake → restores EOP/opioid analgesia without central opioid toxicity → abolishes peripheral hyperalgesia."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Spinal OIH Mechanism",
      "title": "Microglial P2X4R → BDNF → ↓ KCC2 & Gabapentinoid Rescue",
      "pills": [
        {"text": "CSF-1 → P2X4R⁺ Microglia", "color": "red"},
        {"text": "BDNF → TrkB → ↓ KCC2", "color": "amber"},
        {"text": "Gabapentinoids Block α₂δ", "color": "teal"}
      ],
      "anchor": "<strong>Spinal morphine-induced hyperalgesia (OIH)</strong> arises when CSF-1 induces microglial <strong>P2X4 receptors</strong> that release <strong>BDNF</strong> to downregulate neuronal <strong>KCC2</strong>, causing GABA/glycine disinhibition — reversed by gabapentinoids.",
      "blocks": [
        {
          "type": "card",
          "label": "4-Step Spinal Microglial Cascade (Tsuda 2013; Ferrini Nat Neurosci 2013)",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Microglial Activation:</strong> Nerve injury / chronic morphine and <strong>CSF-1</strong> induce hypertrophy, proliferation, and <strong>P2X4R⁺ / IRF8⁺</strong> expression on spinal microglia.",
            "<strong>BDNF Release:</strong> Extracellular ATP activates microglial P2X4R → ↑ intracellular Ca²⁺ → releases <strong>BDNF</strong>.",
            "<strong>KCC2 Downregulation:</strong> BDNF binds neuronal <strong>TrkB</strong> on dorsal horn neurons → downregulates the K⁺–Cl⁻ cotransporter <strong>KCC2</strong>.",
            "<strong>Cl⁻ Disinhibition &amp; Rescue:</strong> Intracellular Cl⁻ accumulates → GABA_A and glycine lose hyperpolarizing inhibition → dorsal horn hyperexcitability (neuropathic pain &amp; OIH). <strong>Gabapentinoids (gabapentin/pregabalin)</strong> bind α₂δ subunits to block microglial Ca²⁺ influx → reverse microglial activation, reduce tolerance, and attenuate OIH. <span class='inline-pearl'>★ Spreading allodynic pain worsening despite escalating morphine = OIH (add gabapentinoid, rotate to methadone, or cut dose + nerve block).</span>"
          ]
        },
        {
          "type": "image",
          "src": "assets/imgs/lec14_p15_i1.jpg",
          "caption": "Spinal microglial P2X4R → BDNF → TrkB → ↓ KCC2 cascade driving OIH and gabapentinoid rescue."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Supraspinal & Tolerance",
      "title": "PAG–RVM (OFF/ON Cells) & Naloxone-Insensitive NOR System",
      "pills": [
        {"text": "OFF-Cells = ↑ 5-HT Analgesia", "color": "teal"},
        {"text": "ON-Cells = CCK Hyperalgesia", "color": "amber"},
        {"text": "NOR / NOP = Naloxone-Resistant", "color": "red"}
      ],
      "anchor": "<strong>Supraspinal opioids</strong> stimulate PAG enkephalinergic output to disinhibit serotonergic RVM <strong>OFF-cells</strong> and suppress CCK <strong>ON-cells</strong>, whereas chronic upregulation of the naloxone-insensitive <strong>N/OFQ–NOR</strong> system drives tolerance.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "PAG–RVM Descending Pathway",
            "ordered": false,
            "items": [
              "<strong>OFF-Cell Disinhibition:</strong> PAG neurons activate endogenous enkephalinergic neurons acting on RVM μ-receptors → inhibit GABAergic tone onto OFF-cells → <strong>↑ descending Serotonin (5-HT)</strong> → dorsal horn inhibition (<strong>Analgesia</strong>).",
              "<strong>ON-Cell Inhibition:</strong> Suppresses μ-bearing ON-cells that otherwise release <strong>cholecystokinin (CCK)</strong> → prevents CCK hyperalgesia."
            ]
          },
          "right": {
            "label": "Nociceptin Receptor (NOR / NOP) — McDonald 2014",
            "ordered": false,
            "items": [
              "<strong>Receptor &amp; Ligand:</strong> Opioid-related GPCR with CNS distribution matching classical ORs, yet <strong>INSENSITIVE to naloxone</strong>; endogenous ligand = <strong>Nociceptin / Orphanin FQ (N/OFQ)</strong>.",
              "<strong>Anti-Opioid Tolerance Driver:</strong> Suppresses OFF-cells and promotes ON-cell/CCK hyperalgesia — explaining diminishing returns of infinite morphine escalation alongside spinal BDNF."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec14_p16_i1.jpg",
          "caption": "PAG–RVM disinhibition of serotonergic OFF-cells and inhibition of CCK-releasing ON-cells."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Addiction Ethics & Tumor Biology",
      "title": "Substance Abuse, Tolerance vs. Dependence & MOR Tumor Link",
      "pills": [
        {"text": "Pain Protects vs Addiction", "color": "teal"},
        {"text": "Tolerance ≠ Dependence ≠ Addiction", "color": "blue"},
        {"text": "MNTX 10 mg/kg/d ↓ LLC Tumor", "color": "amber"}
      ],
      "anchor": "<strong>Cancer pain patients with substance abuse</strong> must receive equal analgesia because physical pain protects against psychological addiction, while preclinical methylnaltrexone data implicate <strong>MOR signaling</strong> in tumor growth.",
      "blocks": [
        {
          "type": "card",
          "label": "Addiction Definitions & Substance Abuse Rule",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>Equal Treatment Rule:</strong> Manage less opioid-responsive pains in substance-abusing cancer patients identically to non-abusers — never withhold analgesia.",
            "<strong>Pain Protects Against Addiction:</strong> True psychological addiction does NOT occur in cancer pain patients. <span class='inline-trap'>⚠️ Clarify Slide 30 in viva: addiction (compulsive craving/harm) does not occur because pain blunts reward, whereas <strong>tolerance</strong> (need ↑ dose) and <strong>physical dependence</strong> (withdrawal if stopped abruptly — requiring tapering) are normal physiology!</span>"
          ]
        },
        {
          "type": "card",
          "label": "μ-Opioid Receptor (MOR) & Tumor Growth (Mathew, Anesthesiology 2011)",
          "tone": "teal",
          "ordered": false,
          "items": [
            "<strong>Murine Lewis Lung Carcinoma (LLC):</strong> Continuous peripheral MOR blockade with <strong>methylnaltrexone (MNTX 10 mg/kg/day × 2 weeks)</strong> significantly inhibited tumor growth and metastasis — supporting MOR signaling's role in angiogenesis/progression and favoring opioid-sparing/regional strategies."
          ]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Opioid Rotation & Ratios",
      "title": "50% Cross-Tolerance Rule & Equianalgesic Conversion Table",
      "pills": [
        {"text": "Start New Opioid @ 50%", "color": "red"},
        {"text": "PO : IV Morphine = 30 : 10", "color": "blue"},
        {"text": "Hydromorphone = 5× IV Morphine", "color": "teal"}
      ],
      "anchor": "<strong>Opioid rotation</strong> is indicated for intolerable side effects or refractory pain, starting the new agent at <strong>~50% of the calculated equianalgesic dose</strong> due to incomplete cross-tolerance.",
      "blocks": [
        {
          "type": "card",
          "label": "Rotation Indications, 50% Rule & Phenanthrene Caveat",
          "tone": "neutral",
          "ordered": false,
          "items": [
            "<strong>2 Indications:</strong> (1) Intolerable side effects (constipation, N&amp;V, sedation); (2) Persistent pain / anticipated breakthrough.",
            "<strong>50% Reduction Rule (100% → 50%):</strong> Incomplete cross-tolerance arises from differences in (1) receptor affinities, (2) intrinsic activity, and (3) neurotoxic metabolites.",
            "<span class='inline-trap'>⚠️ Lecture Caveat (Slide 17):</span> <em>'Not from morphine to hydromorphone'</em> — both are structurally similar phenanthrene μ-agonists sharing cross-tolerance and glucuronide metabolites; switching class (fentanyl or methadone) works better for neurotoxicity/OIH."
          ]
        },
        {
          "type": "table",
          "headers": ["Opioid", "Equianalgesic Oral (PO) Dose", "Equianalgesic Parenteral (IV/SC) Dose"],
          "rows": [
            ["<strong>Morphine</strong> (Anchor)", "<strong>30 mg</strong>", "<strong>10 mg</strong> (3:1 ratio)"],
            ["<strong>Hydromorphone</strong>", "<strong>6 mg</strong>", "<strong>2 mg</strong> (3:1 PO:IV; <span class='k-num'>5× IV morphine</span>)"],
            ["<strong>Oxycodone</strong>", "<strong>20–30 mg</strong>", "NA"],
            ["<strong>Methadone</strong>", "<strong>10 mg</strong>", "<strong>10 mg</strong> (1:1)"],
            ["<strong>Levorphanol</strong>", "<strong>2–3 mg</strong>", "<strong>2 mg</strong>"],
            ["<strong>Codeine</strong>", "<strong>130 mg</strong>", "<strong>75 mg</strong>"],
            ["<strong>Fentanyl</strong>", "NA", "<strong>0.05 mg (50 μg)</strong>"]
          ],
          "highlightRows": [0, 1]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Parenteral & SC Infusions",
      "title": "Parenteral Indications & PO Morphine ↔ SC Diamorphine",
      "pills": [
        {"text": "Pain Alone ≠ Parenteral Trigger", "color": "red"},
        {"text": "PO Morphine ÷ 3 = SC Diamorph", "color": "teal"},
        {"text": "Stop Pump @ 1st CR Dose", "color": "amber"}
      ],
      "anchor": "<strong>Uncontrolled pain is NEVER an indication for parenteral opioids</strong> — reserve parenteral infusions strictly for GI failure, dividing 24-h oral morphine by <strong>3</strong> to calculate SC diamorphine.",
      "blocks": [
        {
          "type": "card",
          "label": "Indications & Golden Rule",
          "tone": "red",
          "ordered": false,
          "items": [
            "<strong>4 True Parenteral Indications:</strong> Inability to swallow • Persistent N&amp;V • GI obstruction • GI malabsorption.",
            "<strong>Golden Rule:</strong> <em>'Uncontrolled pain is NOT an indication for using the parenteral route.'</em>"
          ]
        },
        {
          "type": "two_col",
          "left": {
            "label": "PO Morphine → SC Diamorphine",
            "ordered": false,
            "items": [
              "<strong>Formula:</strong> Divide 24-h PO morphine by <strong>3</strong> (e.g., 90 mg/24h PO → <strong>30 mg/24h SC</strong>).",
              "<strong>Pain Controlled:</strong> Start SC syringe driver when next PO dose is due.",
              "<strong>Pain Uncontrolled:</strong> Start ASAP + immediate breakthrough diamorphine. <span class='inline-pearl'>★ Diamorphine is far more water-soluble than morphine (small SC volume, minimal irritation; converts rapidly to 6-MAM &amp; morphine in CNS).</span>"
            ]
          },
          "right": {
            "label": "SC Diamorphine → PO CR Morphine",
            "ordered": false,
            "items": [
              "<strong>Formula:</strong> Multiply daily SC diamorphine by <strong>2 or 3</strong> using CR morphine once stable.",
              "<span class='inline-trap'>⚠️ Pump Cutoff Trap:</span> Stop the SC infusion at the <strong>exact time the 1st CR oral dose is given</strong> — never leave running or stop 12 h early.",
              "<strong>Incident (Movement) Pain:</strong> Add non-opioids/adjuvants; consider radiotherapy, nerve blocks, or orthopedic stabilization."
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Transdermal Fentanyl",
      "title": "Fentanyl Patch Kinetics, Bridging & End-of-Life Care",
      "pills": [
        {"text": "Lag: 6–12 h (Bridge 8 h)", "color": "amber"},
        {"text": "Steady: 36–48 h | Change q72h", "color": "teal"},
        {"text": "50% Offset: 16 h Post-Removal", "color": "red"}
      ],
      "anchor": "<strong>Transdermal fentanyl</strong> (lipophilic pure μ-agonist) is restricted to stable, opioid-tolerant pain — lagging <strong>6–12 h</strong> at onset, peaking at steady state in <strong>36–48 h</strong>, changing every <strong>72 h</strong>, and decaying by 50% over <strong>16 h</strong> after removal.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Kinetic Phase / Clinical Rule", "Exact Timing & Protocol"],
          "rows": [
            ["<strong>Lag Time to Onset</strong>", "<strong>6–12 hours</strong>"],
            ["<strong>Initial Bridging</strong>", "Give normal-release oral morphine for <strong>8 hours</strong> (slide also notes SC pethidine; morphine preferred)"],
            ["<strong>Steady State</strong>", "Reached at <strong>36–48 hours</strong>"],
            ["<strong>Patch Replacement</strong>", "Every <strong>72 hours</strong>"],
            ["<strong>Offset After Removal</strong>", "Serum levels fall by <strong>50% in 16 hours</strong> due to persistent dermal depot"],
            ["<strong>End-of-Life &amp; Safety Caveats</strong>", "Leave existing patch <em>in situ</em> + give extra analgesia as IR PO morphine or SC diamorphine. <span class='inline-trap'>⚠️ Never use for acute titration! Fever or external heat accelerates absorption → fatal overdose; cachexia causes erratic uptake.</span>"]
          ],
          "highlightRows": [1, 4]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Alternative Step III & Contraindicated Opioids",
      "title": "Hydromorphone, Oxycodone, Methadone vs. Meperidine / Agonist-Antagonists",
      "pills": [
        {"text": "Oxycodone ↑ GABA_B (Neuro)", "color": "teal"},
        {"text": "Avoid Pethidine (Seizures)", "color": "red"},
        {"text": "No Agonist-Antagonists!", "color": "red"}
      ],
      "anchor": "<strong>Hydromorphone</strong> suits renal failure and <strong>oxycodone</strong> aids neuropathic pain via GABA_B upregulation, whereas <strong>meperidine</strong> and <strong>agonist-antagonists</strong> are strictly unsuitable in chronic cancer pain.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Agent / Class", "Pharmacology, Clinical Role & Viva Rules"],
          "rows": [
            ["<strong>Hydromorphone</strong>", "μ-agonist; <strong>5× more potent than IV morphine</strong>; PO or IV; preferred in renal insufficiency."],
            ["<strong>Oxycodone</strong>", "μ-agonist; equipotent to morphine; NR &amp; CR forms; effective in neuropathic pain via <strong>GABA_B receptor upregulation</strong> (Thibault 2014)."],
            ["<strong>Methadone &amp; Phenazocine</strong>", "Alternative Step III strong opioids (methadone adds NMDA antagonism; long, variable t½)."],
            ["<strong>Meperidine (Pethidine)</strong>", "<span class='k-warn'>NOT USED in chronic cancer pain:</span> short t½ + toxic normeperidine accumulation → CNS excitation and seizures."],
            ["<strong>Agonist-Antagonists</strong><br>(Buprenorphine Tamgesic SL, Butorphanol Stadol, Nalbuphine Nubaine)", "<span class='k-warn'>NOT SUITABLE for cancer pain</span> (state Dr. Eissa's firm viva rule): (1) Hallucinations (famous SE); (2) Injectable only (except Tamgesic SL); (3) Very short duration; (4) Analgesic ceiling &amp; <span class='inline-trap'>⚠️ precipitates acute opioid withdrawal if given for breakthrough pain atop μ-agonists!</span>"]
          ],
          "highlightRows": [3, 4]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Opioid Adverse Effects",
      "title": "Chronic Opioid Side Effects & Proactive Prevention",
      "pills": [
        {"text": "0 Tolerance to Constipation", "color": "red"},
        {"text": "Day-1 Osmotic Laxative", "color": "teal"},
        {"text": "Sedation Tolerates in 3–7 d", "color": "blue"}
      ],
      "anchor": "<strong>Chronic opioid side effects</strong> (tolerance, constipation, N&amp;V, sedation/dizziness, mast-cell rash, respiratory depression) demand Day-1 scheduled osmotic laxatives because constipation — unlike N&amp;V and sedation — <strong>never develops tolerance</strong>.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Side Effect & Tolerance", "Proactive Prevention & Treatment"],
          "rows": [
            ["<strong>Constipation</strong><br>(<span class='k-warn'>NEVER develops tolerance</span>; myenteric μ-receptors)", "Start <strong>around-the-clock osmotic laxative from Day 1</strong> and monitor like pain; if osmotic/stimulant laxatives fail, use peripheral μ-antagonists (<strong>methylnaltrexone, naloxegol</strong>) without reversing analgesia."],
            ["<strong>Nausea &amp; Vomiting</strong><br>(Tolerance in 3–7 d)", "Exclude secondary causes first (hypercalcemia, bowel obstruction, ↑ ICP, uremia) → treat with <strong>haloperidol, metoclopramide, or ondansetron</strong>."],
            ["<strong>Sedation / Dizziness</strong><br>(Tolerance in 3–7 d)", "Exclude excess dose or CKD accumulation → consider psychostimulants (<strong>methylphenidate, modafinil</strong>)."],
            ["<strong>Rash &amp; Resp. Depression</strong>", "Mast-cell histamine release causes rash; pain protects against addiction and blunts respiratory depression. For refractory toxicity → <strong>opioid rotation at 50% equianalgesic dose</strong>."]
          ],
          "highlightRows": [0]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Adjuvant Analgesics",
      "title": "Syndrome-Targeted Adjuvants: Bone, Obstruction & Neuropathy",
      "pills": [
        {"text": "Bone: Steroid/Bisphos/Sr-89", "color": "blue"},
        {"text": "GI Obs: Scopolamine + Octreotide", "color": "amber"},
        {"text": "Neuro: ACD / TCA / Mexiletine", "color": "teal"}
      ],
      "anchor": "<strong>Adjuvant drugs</strong> potentiate opioid analgesia, restore sleep, relieve anxiety, and smooth side effects — tailored specifically to bone metastasis, malignant bowel obstruction, and neuropathic syndromes.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Pain Syndrome", "Recommended Adjuvant Drugs & Mechanisms"],
          "rows": [
            ["<strong>Bone Metastasis</strong>", "• <strong>Corticosteroids</strong> (Dexamethasone)<br>• <strong>Bisphosphonates</strong> (Pamidronate, Alendronate) &amp; <strong>Calcitonin (Miacalcic)</strong> — inhibit osteoclast osteolysis (↓ H⁺)<br>• <strong>Radiopharmaceuticals:</strong> <strong>Strontium-89 (Sr-89)</strong>"],
            ["<strong>Intestinal Obstruction</strong>", "• <strong>Anticholinergics:</strong> Scopolamine (↓ colic &amp; secretions)<br>• <strong>Octreotide:</strong> ↓ peristalsis &amp; GI secretions (often allows NG removal) + subjective analgesia<br>• <strong>Corticosteroids:</strong> ↓ peritumoral bowel edema + subjective analgesia"],
            ["<strong>Neuropathic Pain</strong>", "• <strong>Anticonvulsants (ACDs):</strong> Gabapentinoids, Carbamazepine<br>• <strong>TCAs:</strong> Amitriptyline, Nortriptyline<br>• <strong>Mexiletine:</strong> Oral Na⁺-channel blocker silencing ectopic firing<br>• <strong>Corticosteroids</strong>"]
          ],
          "highlightRows": []
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Corticosteroids",
      "title": "Dexamethasone Potency (26× / 0 Salt) & Daily Dose Schedule",
      "pills": [
        {"text": "Dexa: 26× Anti-Inflam / 0 Salt", "color": "teal"},
        {"text": "Cord Comp: 16–32 mg/d", "color": "red"},
        {"text": "+ NSAID = 15× GI Bleed!", "color": "amber"}
      ],
      "anchor": "<strong>Dexamethasone</strong> is the cancer pain steroid of choice — providing <strong>26× cortisol anti-inflammatory potency with zero salt retention</strong> — acting via anti-cytokine, anti-edema, nerve-stabilizing, GABA/NMDA/P2X modulation, and NPY appetite pathways.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Steroid (vs. Cortisol = 1)", "Salt Retention", "Anti-Inflammatory", "HPA Suppression"],
          "rows": [
            ["<strong>Cortisol / Prednisolone</strong>", "1 / 0.75", "1 / 3", "1 / 4"],
            ["<strong>Methylprednisolone / Fludrocortisone</strong>", "0.5 / 125", "6.2 / 12", "4 / 12"],
            ["<strong>Dexamethasone (Betamethasone =)</strong>", "<span class='k-num'>0</span>", "<span class='k-num'>26</span>", "<span class='k-warn'>17</span> (taper prolonged courses)"]
          ],
          "highlightRows": [2]
        },
        {
          "type": "table",
          "headers": ["Clinical Indication (Specific vs. Nonspecific)", "Daily Dexamethasone Schedule"],
          "rows": [
            ["<strong>Spinal Cord Compression</strong>", "<span class='k-warn'>16–32 mg/day</span> (8–16 mg b.i.d.)"],
            ["<strong>SVC Obstruction</strong>", "<strong>16–24 mg/day</strong> (8 mg b.i.d.–t.i.d.)"],
            ["<strong>Raised ICP / Bowel Obstruction</strong>", "<strong>8–16 mg/day</strong>"],
            ["<strong>N&amp;V / Bone &amp; Neuropathic Pain</strong>", "<strong>4–8 mg/day</strong>"],
            ["<strong>Anorexia (Nonspecific)</strong>", "<strong>4 mg/day</strong> (or 10–20 mg prednisolone). <span class='inline-pearl'>★ Give in morning/early afternoon to prevent insomnia &amp; agitation.</span> <span class='inline-trap'>⚠️ NSAID + systemic steroid increases GI bleed 15-fold!</span>"]
          ],
          "highlightRows": [0, 4]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Polypharmacy",
      "title": "5 Major Cancer Pain Drug–Drug Interaction Classes",
      "pills": [
        {"text": "CYP Inducers ↓ Opioid", "color": "amber"},
        {"text": "CYP Inhibitors ↑ Toxicity", "color": "red"},
        {"text": "Anti-5HT / BZDs Blunt Analgesia", "color": "blue"}
      ],
      "anchor": "<strong>Cancer polypharmacy</strong> modifies opioid efficacy and toxicity across five distinct pharmacokinetic and pharmacodynamic interaction mechanisms.",
      "blocks": [
        {
          "type": "table",
          "headers": ["Interaction Class", "Drugs Involved (Lecture)", "Clinical Consequence"],
          "rows": [
            ["<strong>1. Protein Binding</strong>", "NSAIDs, Anticoagulants, Oral hypoglycemics, Fentanyl", "Albumin competition → ↑ free drug → overdose (bleeding, hypoglycemia, opioid toxicity)"],
            ["<strong>2. CYP Inducers (↑)</strong>", "Dexamethasone; Carbamazepine (Tegretol), Phenobarbital (Sominal), Phenytoin (Epanutin); Griseofulvin", "Accelerated opioid metabolism → <strong>↓ analgesic efficacy</strong>"],
            ["<strong>3. CYP Inhibitors (↓)</strong>", "SSRIs (Prozac / fluoxetine); Antifungals (Daktarin, Canesten, Nystatin); OCPs; Erythromycin", "Slower clearance → <strong>↑ serum levels &amp; toxicity</strong>"],
            ["<strong>4. Opioid Antagonists</strong>", "BZDs (Valium, Clonazepam, Midazolam — inhibit interneuron); Phenobarbitone; Agonist-antag (Nubaine, Butorphanol); Antiserotonergics (appetite drugs e.g. cyproheptadine)", "<span class='k-warn'>Blunt/reverse analgesia</span> (block RVM descending 5-HT OFF-cells or GABA interneuron). <span class='inline-trap'>⚠️ Avoid routine BZDs + opioids (antagonize analgesia + severe respiratory depression).</span>"],
            ["<strong>5. Opioid Potentiators</strong>", "TCAs (Amitriptyline, Nortriptyline); Major tranquilizers (Methotrimeprazine, Fluphenazine, Haloperidol, Pimozide)", "Enhance analgesia (+ sedation; valuable adjuvants &amp; antiemetics)"]
          ],
          "highlightRows": [3]
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Integrated Algorithm",
      "title": "The '4 Rights' & Clinical Branching Pathways",
      "pills": [
        {"text": "4 Rights + Biopsychosocial", "color": "teal"},
        {"text": "Localized → Neuro-Ablation", "color": "blue"},
        {"text": "Keep ACDs & TCAs Throughout", "color": "amber"}
      ],
      "anchor": "<strong>Integrated cancer pain management</strong> combines the <strong>'4 Rights'</strong> of drug optimization and biopsychosocial care with three parallel decision branches based on pain localization and systemic response.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "Optimization ('4 Rights') & Care",
            "ordered": false,
            "items": [
              "<strong>The 4 Rights:</strong> Right analgesic • Right dose • Right schedule • Right co-analgesic.",
              "<strong>Biopsychosocial Model:</strong> Pair <strong>Somatic therapies</strong> (nociception) with <strong>Psychosocial therapies</strong> (cognition, emotion, social support)."
            ]
          },
          "right": {
            "label": "3 Integrated Clinical Branches",
            "ordered": false,
            "items": [
              "<strong>Branch A (Neuro-Ablation):</strong> Indicated early for <strong>localized pain + long life expectancy</strong>, or tumor spread refractory at any step.",
              "<strong>Branch B (WHO Ladder + Adjuvants):</strong> Paracetamol/NSAID → Weak Opioid → Strong Opioid, with <strong>ACD &amp; TCA running continuously in parallel</strong>.",
              "<strong>Branch C (Spinal Implant):</strong> For uncontrolled pain or intolerable side effects on strong opioids — keep adjuvants running &amp; screen DDIs!"
            ]
          }
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Interventional Pain",
      "title": "5 Pre-Block Precautions, 4 Key Procedures & Neuraxial Ratio",
      "pills": [
        {"text": "Reserve for PO/TD/SC Fail", "color": "amber"},
        {"text": "IT Pump = 500 μg/mL", "color": "blue"},
        {"text": "Ratio 300 : 100 : 10 : 1", "color": "red"}
      ],
      "anchor": "<strong>Interventional pain procedures</strong> are indicated only after oral, transdermal, and subcutaneous regimens fail and five clinical/consent precautions are met — cutting systemic morphine doses up to <strong>300-fold</strong> via intrathecal delivery.",
      "blocks": [
        {
          "type": "two_col",
          "left": {
            "label": "5 Mandatory Pre-Procedure Precautions",
            "ordered": true,
            "items": [
              "Evaluate personal, psychological, and social circumstances.",
              "Exclude other causes of incomplete analgesia (infection, fracture, OIH, neuropathic gap).",
              "Confirm patient is medically fit for the procedure.",
              "Obtain valid informed consent.",
              "Confirm pain is likely to respond to the planned block/implant."
            ]
          },
          "right": {
            "label": "4 Most Useful Interventional Procedures",
            "ordered": true,
            "items": [
              "<strong>Epidural &amp; Intrathecal Delivery:</strong> e.g., SynchroMed II pump (preservative-free morphine <strong>10 mg/20 mL [500 μg/mL]</strong>); intrathecal preferred for longer prognosis (less catheter fibrosis/infection, ~1/100th oral dose). <span class='inline-pearl'>★ Neuraxial Ratio: Oral 300 : IV 100 : Epidural 10 : Intrathecal 1.</span>",
              "<strong>Intrathecal Neurolytic Blocks:</strong> Chemical rhizotomy / saddle block (phenol or alcohol) in terminal patients.",
              "<strong>Prevertebral Plexus Blocks:</strong> <strong>Celiac</strong> (pancreatic/upper GI), <strong>superior hypogastric</strong> (pelvic), <strong>ganglion impar</strong> (perineal).",
              "<strong>Regional Anesthetic Techniques:</strong> Epidural / peripheral plexus catheters for short-term relief."
            ]
          }
        },
        {
          "type": "image",
          "src": "assets/imgs/lec14_p27_i1.jpg",
          "caption": "SynchroMed II intrathecal morphine pump (500 μg/mL) & neuraxial/plexus cancer pain blocks."
        }
      ]
    },
    {
      "kind": "topic",
      "kicker": "Core Clinical Synthesis",
      "title": "6 Lecture Conclusions & Why Chronic Injections Fail",
      "pills": [
        {"text": "90% Medical Control", "color": "teal"},
        {"text": "Convert to SR/CR", "color": "blue"},
        {"text": "No Chronic Injections!", "color": "red"}
      ],
      "anchor": "<strong>Steady-state oral or transdermal maintenance</strong> controls <strong>90% of cancer pain</strong> while preserving μ-opioid receptor function — whereas repeated parenteral injections drive receptor desensitization and rapid tolerance.",
      "blocks": [
        {
          "type": "card",
          "label": "6 Core Conclusions (Goal: 'Must Be Pain Free')",
          "tone": "neutral",
          "ordered": true,
          "items": [
            "<strong>Prognostic Impact:</strong> Cancer pain directly worsens prognosis — treat early and specifically.",
            "<strong>Cornerstone:</strong> Rational drug therapy paired with continuous assessment and re-assessment.",
            "<strong>90% Success Rate:</strong> Achieved with properly scheduled medical therapy.",
            "<strong>Sustained-Release Rule:</strong> Always convert to SR/CR formulations once IR titration establishes the daily dose.",
            "<strong>No Chronic Injections (Except Spinal Pump):</strong> Intermittent IV/IM peak–trough spikes drive rapid μ-opioid receptor phosphorylation, internalization, and structural/functional damage, accelerating tolerance (whereas smooth SR/patch/IT pump delivery preserves receptor responsiveness).",
            "<strong>Interventional Reserve:</strong> Apply blocks/pumps only after oral, transdermal, and subcutaneous routes fail."
          ]
        }
      ]
    },
    {
      "kind": "cheatsheet",
      "title": "1-Page Rapid-Fire Exam Cheat Sheet",
      "headers": ["Parameter / Drug / Rule", "High-Yield Value, Cutoff, Formula & Clinical Action"],
      "rows": [
        ["<strong>Epidemiology &amp; Neuro-Immunity</strong>", "<strong>2/3</strong> significant pain • <strong>40%</strong> of rest severe pre-terminal • <strong>80%</strong> &gt;2 pain types • <strong>5–10%</strong> non-cancer • <strong>90%</strong> medical control • Tumor macrophages <strong>20–30%</strong> mass • Opioids/cortisone/pain ↓ CTL &amp; NK; <strong>COX-2 restores CTLs</strong>"],
        ["<strong>WHO Steps I &amp; II</strong>", "5 Rules (oral, SR, adjuvant, by the clock — <strong>NO PRN</strong>, Step 1–4) • Never switch weak → weak • Paracetamol max <strong>~4 g/d</strong> • Oral NSAID ≥2 mo GI bleed <strong>1/1,200</strong> (+ Omeprazole 20 mg/d) • <strong>NSAID + Steroid = 15× GI bleed</strong> • Tramadol max <strong>500 mg/d</strong> (lec) / <strong>400 mg/d</strong> (FDA/BNF)"],
        ["<strong>Oral Morphine PK &amp; Titration</strong>", "<strong>IR:</strong> 20m / 60m / q4h • <strong>CR:</strong> 1–2h / 4h / q12h • <strong>SR:</strong> 2–4h / 8.5h / q24h • Tabs: 15, 30, 60, 100, 200 mg<br><strong>Titration:</strong> <strong>10 mg IR q4h</strong> (+ osmotic laxative) → check <strong>30 min</strong> → ↑ <strong>30–50%</strong> → CR q12h + <strong>1/6th IR</strong> • <strong>CKD:</strong> 5–10 mg IR, longer interval (avoid CR/SR at eGFR &lt;30)"],
        ["<strong>OIH, Tolerance &amp; Addiction</strong>", "Peripheral <strong>σ₁R brake</strong> • Spinal: <strong>CSF-1 → P2X4R → BDNF → TrkB → ↓KCC2</strong> (reversed by gabapentinoids) • PAG–RVM OFF (5-HT) vs ON (CCK) • <strong>N/OFQ–NOR</strong> (naloxone-insensitive) • Pain protects vs addiction • MNTX <strong>10 mg/kg/d × 2w</strong> ↓ LLC tumor"],
        ["<strong>Rotation, SC &amp; Patch</strong>", "Rotate @ <strong>50% equianalgesic</strong> (PO:IV Morphine <strong>30:10</strong>; Hydromorph <strong>6:2 [5× IV]</strong>; Oxy 20–30; Methadone 10/10; Codeine 130/75; IV Fent <strong>50 μg</strong>)<br>PO Morphine ÷ 3 = SC Diamorph (stop pump @ 1st CR dose) • <strong>TD Fentanyl:</strong> 6–12h lag (8h IR bridge) / 36–48h steady / q72h / 16h 50% fall • Avoid Pethidine &amp; Nubaine"],
        ["<strong>Dexamethasone &amp; DDIs</strong>", "Potency: <strong>0 salt, 26× anti-inflam, 17× HPA</strong> • Cord comp <strong>16–32 mg/d</strong> • SVC <strong>16–24 mg/d</strong> • ICP/bowel obs <strong>8–16 mg/d</strong> • Bone/neuro/N&amp;V/anorexia <strong>4–8 mg/d</strong> • Inducers (Dex/AEDs) ↓ opioid; Inhibitors (SSRIs/azoles/erythro) ↑ tox; BZDs &amp; anti-5HT antagonize"],
        ["<strong>Interventions &amp; Ratio</strong>", "SynchroMed II IT pump: <strong>500 μg/mL</strong> (10 mg/20 mL) • Blocks: Celiac / Sup. hypogastric / Ganglion impar • <strong>Ratio: Oral 300 : IV 100 : Epidural 10 : Intrathecal 1</strong> • No chronic bolus injections"]
      ]
    }
  ]
};
