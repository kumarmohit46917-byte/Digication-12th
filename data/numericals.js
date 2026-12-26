// DIGICATION Class 12 PCM — Dedicated Numericals Lab (BSEB Exam-Style + Teacher-Style Step-by-Step Explanations)
// Flow: Subject/Class -> Chapter -> Topic -> Numerical Problem -> Show Explanation (Hinglish / English / हिंदी)
window.PCM_NUMERICALS = [
  // ============ PHYSICS ============
  {
    id: "n_phy_01", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 1: Electric Charges and Fields", topic: "Quantization (q = ne)", tag: "BSEB 2025 Set-A",
    q: "How many electrons are present in a body carrying a negative charge of 8 C?",
    ans: "5 × 10¹⁹ electrons",
    exp: {
      hl: "1️⃣ Pehle samjho kya diya hai (Given):\n• Total charge, q = 8 C (negative charge matlab extra electrons aaye hain)\n• Ek electron ka charge, e = 1.6 × 10⁻¹⁹ C\n\n2️⃣ Kaunsa Formula lagega:\nq = n × e  ⇒  n = q / e\n\n3️⃣ Step-by-Step Calculation:\nn = 8 / (1.6 × 10⁻¹⁹)\n• Decimal hatane ke liye upar-neeche 10 se multiply karo: 80 / 16 = 5\n• Neeche wala 10⁻¹⁹ upar aakar 10⁺¹⁹ ban jayega!\n⇒ n = 5 × 10¹⁹ electrons\n\n4️⃣ Common Mistake (Bachke rehna!):\nBahut bacche 10⁻¹⁹ ko upar le jaake bhi minus hi rakh dete hain. Nahi! Exponent upar jaake sign badalta hai (−19 → +19).",
      en: "1. Given:\n• q = 8 C,  e = 1.6 × 10⁻¹⁹ C\n\n2. Formula:\nq = ne  ⇒  n = q / e\n\n3. Step-by-Step:\nn = 8 / (1.6 × 10⁻¹⁹) = (80 / 16) × 10¹⁹ = 5 × 10¹⁹ electrons.\n\n4. Tip:\nNegative charge means excess electrons; when moving 10⁻¹⁹ to the numerator, it becomes 10⁺¹⁹.",
      hi: "1. दिया गया है (Given):\n• कुल आवेश q = 8 C,  इलेक्ट्रॉन का आवेश e = 1.6 × 10⁻¹⁹ C\n\n2. सूत्र:\nq = n·e  ⇒  n = q / e\n\n3. चरण-दर-चरण हल:\nn = 8 / (1.6 × 10⁻¹⁹) = (80 / 16) × 10¹⁹ = 5 × 10¹⁹ इलेक्ट्रॉन।\n\n4. परीक्षा टिप:\nहर से अंश में ले जाते समय 10⁻¹⁹ का चिह्न बदलकर 10⁺¹⁹ हो जाता है।"
    }
  },
  {
    id: "n_phy_02", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 1: Electric Charges and Fields", topic: "Coulomb's Law", tag: "BSEB PYQ",
    q: "Two point charges of +2 μC and +4 μC are separated by a distance of 20 cm in air. Calculate the electrostatic force between them.",
    ans: "1.8 N (repulsive)",
    exp: {
      hl: "1️⃣ Given (units ko SI mein badlo!):\n• q₁ = +2 μC = 2 × 10⁻⁶ C\n• q₂ = +4 μC = 4 × 10⁻⁶ C\n• r = 20 cm = 0.2 m\n• k = 1/(4πε₀) = 9 × 10⁹ N·m²/C²\n\n2️⃣ Formula:\nF = k · (q₁ · q₂) / r²\n\n3️⃣ Step-by-Step Calculation:\n• Numerator: 9 × 10⁹ × 2 × 10⁻⁶ × 4 × 10⁻⁶ = 72 × 10⁻³\n• Denominator: r² = (0.2)² = 0.04 = 4 × 10⁻²\n• Divide: F = (72 × 10⁻³) / (4 × 10⁻²) = 18 × 10⁻¹ = 1.8 N\n• Dono positive charges hain, isliye force REPULSIVE hoga.\n\n4️⃣ Common Mistake:\ncm ko metre mein badalna (20 cm → 0.2 m) aur μC ko C (×10⁻⁶) mein badalna kabhi mat bhulna!",
      en: "1. Given (in SI units):\n• q₁ = 2×10⁻⁶ C, q₂ = 4×10⁻⁶ C, r = 20 cm = 0.2 m, k = 9×10⁹ N·m²/C²\n\n2. Formula:\nF = k·q₁q₂ / r²\n\n3. Calculation:\nF = (9×10⁹ × 2×10⁻⁶ × 4×10⁻⁶) / (0.2)² = (72×10⁻³) / (4×10⁻²) = 1.8 N (repulsive).",
      hi: "1. दिया गया है (SI मात्रक में):\n• q₁ = 2×10⁻⁶ C, q₂ = 4×10⁻⁶ C, r = 20 cm = 0.2 m\n\n2. सूत्र:\nF = k·q₁q₂ / r²\n\n3. हल:\nF = (9×10⁹ × 8×10⁻¹²) / 0.04 = 1.8 N (प्रतिकर्षण बल)।"
    }
  },
  {
    id: "n_phy_03", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 1: Electric Charges and Fields", topic: "Electric Dipole Moment", tag: "BSEB 2025 Set-A",
    q: "Find the electric dipole moment of two equal and opposite charges of magnitude 5 C separated by 50 cm.",
    ans: "2.5 C·m",
    exp: {
      hl: "1️⃣ Given:\n• q = 5 C\n• Dipole length (2a) = 50 cm = 0.5 m\n\n2️⃣ Formula:\np = q × 2a  (dhyaan rakho: poori length ko hi 2a kehte hain, 2 se dobara multiply mat karna!)\n\n3️⃣ Step-by-Step:\np = 5 × 0.5 = 2.5 C·m\nDirection: negative (−q) se positive (+q) ki taraf.\n\n4️⃣ Exam Trap:\nYe sabse bada trap hai! 'Separated by 50 cm' matlab 2a = 50 cm, a = 50 cm nahi!",
      en: "1. Given: q = 5 C, total separation 2a = 50 cm = 0.5 m.\n2. Formula: p = q × 2a.\n3. Calculation: p = 5 × 0.5 = 2.5 C·m.\n4. Trap: Do not multiply 50 cm by 2 again; 2a is the full distance between charges.",
      hi: "1. दिया गया है: q = 5 C, कुल दूरी 2a = 50 cm = 0.5 m।\n2. सूत्र: p = q × 2a।\n3. हल: p = 5 × 0.5 = 2.5 C·m (दिशा: −q से +q)।"
    }
  },
  {
    id: "n_phy_04", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 2: Potential and Capacitance", topic: "Energy Stored in Capacitor", tag: "BSEB PYQ",
    q: "Calculate the energy needed to charge a capacitor of capacitance 5 μF to a potential difference of 20 kV.",
    ans: "1 kJ (1000 J)",
    exp: {
      hl: "1️⃣ Given (SI mein convert karo):\n• C = 5 μF = 5 × 10⁻⁶ F\n• V = 20 kV = 20 × 10³ V = 2 × 10⁴ V\n\n2️⃣ Formula:\nU = ½ C V²\n\n3️⃣ Step-by-Step:\n• V² = (2 × 10⁴)² = 4 × 10⁸\n• U = ½ × (5 × 10⁻⁶) × (4 × 10⁸)\n• ½ × 4 = 2  ⇒  2 × 5 = 10\n• Powers: 10⁻⁶ × 10⁸ = 10²\n• U = 10 × 10² = 1000 J = 1 kJ\n\n4️⃣ Tip: Agar V aur C diya hai to ½CV² lagao, Q aur V diya hai to ½QV!",
      en: "1. Given: C = 5×10⁻⁶ F, V = 20×10³ V.\n2. Formula: U = ½CV².\n3. Calculation: U = ½ × 5×10⁻⁶ × 4×10⁸ = 1000 J = 1 kJ.",
      hi: "1. दिया गया है: C = 5×10⁻⁶ F, V = 20×10³ V।\n2. सूत्र: U = ½CV²।\n3. हल: U = ½ × 5×10⁻⁶ × 4×10⁸ = 1000 J = 1 kJ।"
    }
  },
  {
    id: "n_phy_05", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 2: Potential and Capacitance", topic: "Series & Parallel Capacitors", tag: "BSEB PYQ",
    q: "Two capacitors of 6 μF and 3 μF are connected in series across a 12 V battery. Find the equivalent capacitance and charge on each capacitor.",
    ans: "C_eq = 2 μF, Q = 24 μC",
    exp: {
      hl: "1️⃣ Given: C₁ = 6 μF, C₂ = 3 μF, V = 12 V (Series connection)\n\n2️⃣ Formula:\n• Series shortcut: C_eq = (C₁ × C₂) / (C₁ + C₂)\n• Charge: Q = C_eq × V  (series mein dono par charge SAME rehta hai!)\n\n3️⃣ Step-by-Step:\n• C_eq = (6 × 3) / (6 + 3) = 18 / 9 = 2 μF\n• Q = 2 μF × 12 V = 24 μC\n\n4️⃣ Common Mistake:\nSeries mein capacitors ko seedha mat jod dena (6+3=9 galat!). Seedha add sirf Parallel mein hota hai.",
      en: "1. Given: C₁ = 6 μF, C₂ = 3 μF (series), V = 12 V.\n2. C_eq = (C₁C₂)/(C₁+C₂) = 18/9 = 2 μF.\n3. Charge Q = C_eq·V = 2×12 = 24 μC (identical on both in series).",
      hi: "1. श्रेणीक्रम में C_eq = (6×3)/(6+3) = 2 μF।\n2. आवेश Q = C_eq × V = 2 × 12 = 24 μC (श्रेणीक्रम में दोनों पर समान आवेश होता है)।"
    }
  },
  {
    id: "n_phy_06", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 3: Current Electricity", topic: "Electric Power & Bulbs", tag: "BSEB 2022 Set-A",
    q: "Two bulbs rated 60 W and 40 W at 220 V are connected in series across a 220 V supply. Find the total power consumed.",
    ans: "24 W",
    exp: {
      hl: "1️⃣ Given: P₁ = 60 W, P₂ = 40 W (Series across rated voltage 220 V)\n\n2️⃣ Magic Shortcut Formula (Series Bulbs):\n1/P_eq = 1/P₁ + 1/P₂  ⇒  P_eq = (P₁ × P₂) / (P₁ + P₂)\n\n3️⃣ Step-by-Step:\nP_eq = (60 × 40) / (60 + 40) = 2400 / 100 = 24 W\n\n4️⃣ Concept Check:\nAgar yahi dono bulbs PARALLEL mein jude hote to total power = 60 + 40 = 100 W hoti!",
      en: "1. For bulbs in series at rated voltage: P_eq = (P₁P₂)/(P₁+P₂).\n2. P_eq = (60×40)/(60+40) = 2400/100 = 24 W.\n3. In parallel, power simply adds: 100 W.",
      hi: "1. श्रेणीक्रम में बल्बों की तुल्य शक्ति: P_eq = (P₁P₂)/(P₁+P₂)।\n2. हल: P_eq = (60×40)/100 = 24 W।"
    }
  },
  {
    id: "n_phy_07", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 7: Alternating Current", topic: "Transformer Equation", tag: "BSEB PYQ",
    q: "A step-down transformer changes the voltage from 11000 V to 440 V. If the primary coil has 8000 turns, find the number of turns in the secondary coil.",
    ans: "320 turns",
    exp: {
      hl: "1️⃣ Given:\n• V_p = 11000 V,  V_s = 440 V,  N_p = 8000 turns\n\n2️⃣ Formula:\nV_s / V_p = N_s / N_p  ⇒  N_s = (V_s / V_p) × N_p\n\n3️⃣ Step-by-Step:\n• N_s = (440 / 11000) × 8000\n• Zero kaato: (44 / 11) × 80 = 4 × 80 = 320 turns!\n\n4️⃣ Sanity Check:\nStep-down transformer hai, to N_s hamesha N_p se chhota hona chahiye (320 < 8000 ✓).",
      en: "1. Given: V_p = 11000 V, V_s = 440 V, N_p = 8000.\n2. Formula: N_s/N_p = V_s/V_p.\n3. N_s = (440/11000) × 8000 = 320 turns.",
      hi: "1. दिया गया है: V_p = 11000 V, V_s = 440 V, N_p = 8000।\n2. सूत्र: N_s/N_p = V_s/V_p।\n3. हल: N_s = (440/11000) × 8000 = 320 फेरे।"
    }
  },
  {
    id: "n_phy_08", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 7: Alternating Current", topic: "AC Frequency & RMS", tag: "BSEB 2025 Set-A",
    q: "An alternating current is given by i = 0.6 sin(100πt). Find its frequency and peak value.",
    ans: "f = 50 Hz, I₀ = 0.6 A",
    exp: {
      hl: "1️⃣ Standard Equation se compare karo:\nStandard: i = I₀ sin(ωt) = I₀ sin(2πft)\nGiven:    i = 0.6 sin(100πt)\n\n2️⃣ Seedha match karo:\n• Peak current, I₀ = 0.6 A\n• 2πf = 100π  ⇒  f = 100π / (2π) = 50 Hz\n\n3️⃣ Bonus:\nAgar RMS value puchhe to: I_rms = I₀/√2 = 0.6 / 1.414 ≈ 0.424 A.",
      en: "Compare i = 0.6 sin(100πt) with i = I₀ sin(2πft):\n• Peak current I₀ = 0.6 A\n• 2πf = 100π ⇒ f = 50 Hz.",
      hi: "i = I₀ sin(2πft) से तुलना करने पर:\n• शिखर मान I₀ = 0.6 A\n• 2πf = 100π ⇒ f = 50 Hz।"
    }
  },
  {
    id: "n_phy_09", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 9: Ray Optics", topic: "Power of Lens", tag: "BSEB PYQ",
    q: "Find the power of a convex lens of focal length +25 cm.",
    ans: "+4 D",
    exp: {
      hl: "1️⃣ Given: Convex lens hai, isliye f = +25 cm (positive!)\n2️⃣ Formula (jab cm mein diya ho): P = 100 / f(cm)\n3️⃣ Step-by-Step: P = 100 / 25 = +4 D (Dioptre).\n4️⃣ Trap: Agar concave lens hota to f negative (−25 cm) hota aur P = −4 D aata.",
      en: "For focal length in cm: P = 100 / f(cm) = 100 / (+25) = +4 Dioptre (D).",
      hi: "cm में सूत्र: P = 100 / f(cm) = 100 / (+25) = +4 D (डायोप्टर)।"
    }
  },
  {
    id: "n_phy_10", subj: "physics", subjName: "Physics", cls: "Class 12",
    ch: "Ch 15: Communication System", topic: "Modulation Index", tag: "BSEB 2026",
    q: "In an amplitude modulated wave, the maximum and minimum amplitudes are 10 V and 2 V respectively. Calculate the modulation index (μ).",
    ans: "0.67 (66.7%)",
    exp: {
      hl: "1️⃣ Given: A_max = 10 V, A_min = 2 V.\n2️⃣ Formula: μ = (A_max − A_min) / (A_max + A_min)\n3️⃣ Step-by-Step:\nμ = (10 − 2) / (10 + 2) = 8 / 12 = 2 / 3 ≈ 0.67 (ya 66.7%).\n4️⃣ Check: μ ki value 0 aur 1 ke beech aayi, matlab distortion-free modulation hai ✓.",
      en: "Formula: μ = (A_max − A_min)/(A_max + A_min) = (10 − 2)/(10 + 2) = 8/12 = 0.67 (66.7%).",
      hi: "सूत्र: μ = (A_max − A_min)/(A_max + A_min) = 8/12 = 0.67 (66.7%)।"
    }
  },

  // ============ CHEMISTRY ============
  {
    id: "n_chem_01", subj: "chemistry", subjName: "Chemistry", cls: "Class 12",
    ch: "Ch 3: Electrochemistry", topic: "Cell EMF (E°_cell)", tag: "BSEB 2025 Set-A",
    q: "Calculate E°_cell for the cell: Zn | Zn²⁺(1M) || Fe²⁺(1M) | Fe. Given E°(Zn²⁺/Zn) = −0.76 V and E°(Fe²⁺/Fe) = −0.44 V.",
    ans: "+0.32 V",
    exp: {
      hl: "1️⃣ Pehchano Cathode kaun hai aur Anode kaun:\n• Left side (Zn) = ANODE (Oxidation): E°_anode = −0.76 V\n• Right side (Fe) = CATHODE (Reduction): E°_cathode = −0.44 V\n\n2️⃣ Formula:\nE°_cell = E°_cathode − E°_anode\n\n3️⃣ Step-by-Step (minus sign ka dhyaan rakhna!):\nE°_cell = (−0.44) − (−0.76)\n= −0.44 + 0.76 = +0.32 V\n\n4️⃣ Check: Spontaneous cell ke liye E°_cell hamesha POSITIVE aata hai ✓.",
      en: "1. Left = Anode (Zn, −0.76 V), Right = Cathode (Fe, −0.44 V).\n2. E°_cell = E°_cathode − E°_anode = (−0.44) − (−0.76) = +0.32 V.",
      hi: "1. बायाँ (Zn) = एनोड, दायाँ (Fe) = कैथोड।\n2. सूत्र: E°_cell = E°_cathode − E°_anode = (−0.44) − (−0.76) = +0.32 V।"
    }
  },
  {
    id: "n_chem_02", subj: "chemistry", subjName: "Chemistry", cls: "Class 12",
    ch: "Ch 3: Electrochemistry", topic: "Faraday's Law", tag: "BSEB 2025 Set-D",
    q: "How many Faradays of electricity are required to liberate 32 g of oxygen gas (O₂) during electrolysis?",
    ans: "4 Faradays",
    exp: {
      hl: "1️⃣ Pehle moles nikalo:\nO₂ ka molar mass = 32 g/mol ⇒ 32 g = 1 mol O₂.\n\n2️⃣ Balanced half-reaction likho:\n2 O²⁻  →  O₂ + 4 e⁻\n\n3️⃣ Count karo electrons:\n1 mol O₂ banane mein 4 moles electrons nikalte hain ⇒ 4 Faradays charge (4 × 96500 C) chahiye!",
      en: "32 g O₂ = 1 mol O₂. From 2O²⁻ → O₂ + 4e⁻, 4 moles of electrons are transferred, so 4 Faradays are required.",
      hi: "32 g O₂ = 1 मोल। समीकरण 2O²⁻ → O₂ + 4e⁻ से स्पष्ट है कि 4 मोल इलेक्ट्रॉन अर्थात् 4 फैराडे विद्युत आवश्यक है।"
    }
  },
  {
    id: "n_chem_03", subj: "chemistry", subjName: "Chemistry", cls: "Class 12",
    ch: "Ch 4: Chemical Kinetics", topic: "First-Order Half-Life", tag: "BSEB PYQ",
    q: "The rate constant of a first-order reaction is 0.693 × 10⁻³ s⁻¹. Calculate its half-life period (t_1/2).",
    ans: "1000 seconds",
    exp: {
      hl: "1️⃣ Given: k = 0.693 × 10⁻³ s⁻¹ (First-order reaction)\n2️⃣ Formula: t_1/2 = 0.693 / k\n3️⃣ Step-by-Step:\nt_1/2 = 0.693 / (0.693 × 10⁻³) = 1 / 10⁻³ = 10³ = 1000 s.\n4️⃣ Bonus: First-order reaction ka t_1/2 initial concentration par depend nahi karta!",
      en: "t_1/2 = 0.693 / k = 0.693 / (0.693 × 10⁻³) = 1000 seconds.",
      hi: "सूत्र: t_1/2 = 0.693 / k = 0.693 / (0.693 × 10⁻³) = 1000 सेकंड।"
    }
  },
  {
    id: "n_chem_04", subj: "chemistry", subjName: "Chemistry", cls: "Class 12",
    ch: "Ch 8: d and f-Block Elements", topic: "Magnetic Moment", tag: "BSEB PYQ",
    q: "Calculate the spin-only magnetic moment of Fe²⁺ ion (Z = 26).",
    ans: "4.90 BM",
    exp: {
      hl: "1️⃣ Fe (Z=26) = [Ar] 3d⁶ 4s².\nFe²⁺ (2 electrons 4s se hatao) = [Ar] 3d⁶.\n2️⃣ 5 d-orbitals mein 6 electrons bharo (Hund's rule): 1 pair + 4 unpaired electrons ⇒ n = 4.\n3️⃣ Formula: μ = √[n(n + 2)] = √[4(4 + 2)] = √24 ≈ 4.90 BM.",
      en: "Fe²⁺ = [Ar]3d⁶ ⇒ 4 unpaired electrons (n = 4).\nμ = √[n(n+2)] = √24 ≈ 4.90 BM.",
      hi: "Fe²⁺ = [Ar]3d⁶ ⇒ अयुग्मित इलेक्ट्रॉन n = 4।\nμ = √[4(4+2)] = √24 ≈ 4.90 BM।"
    }
  },

  // ============ MATHEMATICS ============
  {
    id: "n_math_01", subj: "maths", subjName: "Maths", cls: "Class 12",
    ch: "Ch 10: Vector Algebra", topic: "Scalar Projection", tag: "BSEB 2026 Set-E",
    q: "Find the scalar projection of vector a⃗ = î + 3ĵ + 7k̂ on vector b⃗ = 2î − 3ĵ + 6k̂.",
    ans: "5",
    exp: {
      hl: "1️⃣ Formula (jis PAR projection ho uska magnitude neeche!):\nProjection of a on b = (a⃗ · b⃗) / |b⃗|\n\n2️⃣ Dot product nikalo:\na⃗ · b⃗ = (1)(2) + (3)(−3) + (7)(6) = 2 − 9 + 42 = 35\n\n3️⃣ |b⃗| nikalo:\n|b⃗| = √(2² + (−3)² + 6²) = √(4 + 9 + 36) = √49 = 7\n\n4️⃣ Divide: 35 / 7 = 5.",
      en: "a⃗·b⃗ = 2 − 9 + 42 = 35; |b⃗| = √(4+9+36) = 7.\nProjection = (a⃗·b⃗)/|b⃗| = 35/7 = 5.",
      hi: "a⃗·b⃗ = 2 − 9 + 42 = 35; |b⃗| = √49 = 7।\nप्रक्षेप = 35 / 7 = 5।"
    }
  },
  {
    id: "n_math_02", subj: "maths", subjName: "Maths", cls: "Class 12",
    ch: "Ch 7: Integrals", topic: "Definite Integral (Substitution)", tag: "BSEB 2026 Set-C",
    q: "Evaluate: I = ∫₀¹ (e^√x / √x) dx.",
    ans: "2(e − 1)",
    exp: {
      hl: "1️⃣ Substitution socho:\nPut t = √x  ⇒  dt = [1 / (2√x)] dx  ⇒  dx / √x = 2 dt\n\n2️⃣ Limits change karo:\n• Jab x = 0 ⇒ t = √0 = 0\n• Jab x = 1 ⇒ t = √1 = 1\n\n3️⃣ Integrate karo:\nI = 2 ∫₀¹ e^t dt = 2 [e^t]₀¹ = 2 (e¹ − e⁰) = 2(e − 1).",
      en: "Substitute t = √x ⇒ dx/√x = 2dt. Limits remain 0 to 1.\nI = 2∫₀¹ e^t dt = 2(e − 1).",
      hi: "माना t = √x ⇒ dx/√x = 2dt। सीमाएँ 0 से 1 रहेंगी।\nI = 2∫₀¹ e^t dt = 2(e − 1)।"
    }
  },
  {
    id: "n_math_03", subj: "maths", subjName: "Maths", cls: "Class 12",
    ch: "Ch 7: Integrals", topic: "Definite Integral (King's Property)", tag: "BSEB PYQ (5M)",
    q: "Evaluate: I = ∫₀^(π/2) [√sinx / (√sinx + √cosx)] dx.",
    ans: "π / 4",
    exp: {
      hl: "1️⃣ Equation (1): I = ∫₀^(π/2) [√sinx / (√sinx + √cosx)] dx\n2️⃣ King's Property lagao (x ki jagah π/2 − x rakho):\nsin(π/2 − x) = cosx aur cos(π/2 − x) = sinx\nEquation (2): I = ∫₀^(π/2) [√cosx / (√cosx + √sinx)] dx\n3️⃣ Dono add karo (1) + (2):\n2I = ∫₀^(π/2) [(√sinx + √cosx) / (√sinx + √cosx)] dx = ∫₀^(π/2) 1 dx = π/2\n⇒ I = π / 4.",
      en: "Apply ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx, add both forms: 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.",
      hi: "किंग नियम (x → π/2 − x) लगाकर दोनों समीकरण जोड़ें: 2I = π/2 ⇒ I = π/4।"
    }
  },
  {
    id: "n_math_04", subj: "maths", subjName: "Maths", cls: "Class 12",
    ch: "Ch 11: 3D Geometry", topic: "Perpendicular Planes", tag: "BSEB 2026 Set-E",
    q: "If the planes x − 4y + λz + 3 = 0 and 2x + 2y + 3z = 5 are perpendicular to each other, find λ.",
    ans: "λ = 2",
    exp: {
      hl: "1️⃣ Normal vectors ke DRs:\n• Plane 1: (a₁, b₁, c₁) = (1, −4, λ)\n• Plane 2: (a₂, b₂, c₂) = (2, 2, 3)\n\n2️⃣ Perpendicular condition:\na₁a₂ + b₁b₂ + c₁c₂ = 0\n\n3️⃣ Step-by-Step:\n(1)(2) + (−4)(2) + (λ)(3) = 0\n2 − 8 + 3λ = 0  ⇒  3λ = 6  ⇒  λ = 2.",
      en: "For perpendicular planes: a₁a₂ + b₁b₂ + c₁c₂ = 0 ⇒ 2 − 8 + 3λ = 0 ⇒ λ = 2.",
      hi: "लम्बवत् समतलों की शर्त: a₁a₂ + b₁b₂ + c₁c₂ = 0 ⇒ 2 − 8 + 3λ = 0 ⇒ λ = 2।"
    }
  },
  {
    id: "n_math_05", subj: "maths", subjName: "Maths", cls: "Class 12",
    ch: "Ch 12: Linear Programming", topic: "Corner Point Method", tag: "BSEB 2026 Set-C",
    q: "Find the maximum value of Z = 4x + y subject to constraints x + y ≤ 50, x ≥ 0, y ≥ 0.",
    ans: "200 (at x = 50, y = 0)",
    exp: {
      hl: "1️⃣ Feasible region ke corner points nikalo:\nx + y = 50 ke intercepts: (50, 0) aur (0, 50), saath mein origin (0, 0).\n2️⃣ Har corner par Z = 4x + y check karo:\n• At (0, 0): Z = 0\n• At (50, 0): Z = 4(50) + 0 = 200  (MAX!)\n• At (0, 50): Z = 0 + 50 = 50\n3️⃣ Answer: Maximum Z = 200.",
      en: "Evaluate Z = 4x + y at feasible corners (0,0)→0, (50,0)→200, (0,50)→50. Max Z = 200.",
      hi: "कोणीय बिंदुओं (0,0), (50,0), (0,50) पर Z = 4x+y का मान क्रमशः 0, 200, 50 है। अधिकतम मान = 200।"
    }
  }
];
