window.PCM_DERIVATIONS = {
  "physics": [
    {
      "ch": 1,
      "t": "Electric Field on Axial Line of an Electric Dipole",
      "marks": "5 Marks",
      "steps": [
        "Consider an electric dipole of charges -q and +q separated by distance 2a, dipole moment p = q × 2a.",
        "Take a point P on the axial line at distance r from the centre O of the dipole (r >> a).",
        "Electric field due to +q at P: E_+ = kq / (r - a)² (away from dipole).",
        "Electric field due to -q at P: E_- = kq / (r + a)² (towards dipole).",
        "Net field: E_axial = E_+ - E_- = kq [ 1/(r - a)² - 1/(r + a)² ] = kq × 4ar / (r² - a²)².",
        "Using p = 2aq: E_axial = 2kpr / (r² - a²)².",
        "For short dipole (r >> a), neglect a² compared to r²: E_axial = 2kp / r³ = p / (2πε₀r³)."
      ],
      "res": "E_axial = 2kp / r³ (along dipole moment p)",
      "note": "Board exam favorite! Axial field is ALWAYS double the equatorial field (E_axial = 2 × E_eq)."
    },
    {
      "ch": 1,
      "t": "Electric Field on Equatorial Line of an Electric Dipole",
      "marks": "5 Marks",
      "steps": [
        "Take a point P on the perpendicular bisector at distance r from dipole centre O.",
        "Distance of P from both +q and -q is √(r² + a²).",
        "Magnitudes: E_+ = E_- = kq / (r² + a²).",
        "Vertical components (E sin θ) cancel each other; horizontal components (E cos θ) add up opposite to p.",
        "E_eq = 2E_+ cos θ, where cos θ = a / √(r² + a²).",
        "E_eq = k(2aq) / (r² + a²)^(3/2) = kp / (r² + a²)^(3/2).",
        "For short dipole (r >> a): E_eq = kp / r³ = p / (4πε₀r³)."
      ],
      "res": "E_eq = kp / r³ (opposite to dipole moment p)",
      "note": "Direction zaroor likhna: axial me p ki taraf, equatorial me p ke opposite!"
    },
    {
      "ch": 1,
      "t": "Electric Field Due to Infinite Line Charge (Gauss's Law)",
      "marks": "5 Marks",
      "steps": [
        "Consider a uniformly charged infinite straight wire with linear charge density λ = q / l.",
        "Draw a coaxial cylindrical Gaussian surface of radius r and length l.",
        "Flux through flat circular end caps is zero because E ⊥ dA.",
        "Total flux through curved surface: Φ = E × (2πrl).",
        "Charge enclosed: q_in = λl.",
        "By Gauss's law: Φ = q_in / ε₀ ⇒ E(2πrl) = λl / ε₀.",
        "Solving for E: E = λ / (2πε₀r)."
      ],
      "res": "E = λ / (2πε₀r)",
      "note": "End caps ka flux = 0 likhna mat bhulna, 1 mark usi ka milta hai."
    },
    {
      "ch": 2,
      "t": "Electrostatic Potential Due to a Point Charge",
      "marks": "3 Marks",
      "steps": [
        "Work done in bringing a unit positive test charge from ∞ to distance r against electric field E = kq / x²:",
        "dW = -E · dx = -kq / x² dx (negative sign shows work done against repulsive force).",
        "Integrate from x = ∞ to x = r: V = ∫_∞^r (-kq / x²) dx = kq [ 1/x ]_∞^r.",
        "Applying limits: V = kq (1/r - 0) = kq / r."
      ],
      "res": "V = q / (4πε₀r)",
      "note": "Potential scalar quantity hai, sign (+ ya -) ke saath add hota hai."
    },
    {
      "ch": 2,
      "t": "Capacitance of a Parallel Plate Capacitor (with Dielectric)",
      "marks": "5 Marks",
      "steps": [
        "Consider two parallel plates of area A separated by distance d, with charge +Q and -Q.",
        "Surface charge density: σ = Q / A.",
        "Electric field in air gap (thickness d - t): E₀ = σ / ε₀.",
        "Electric field inside dielectric slab (thickness t, constant K): E = σ / (Kε₀).",
        "Potential difference: V = E₀(d - t) + Et = (σ / ε₀)[ d - t + t/K ] = (Q / Aε₀)[ d - t + t/K ].",
        "Capacitance C = Q / V = ε₀A / [ d - t(1 - 1/K) ].",
        "If slab fills entire space (t = d): C = Kε₀A / d."
      ],
      "res": "C = ε₀A / [ d - t(1 - 1/K) ]  (Full slab: C = Kε₀A / d)",
      "note": "Conductor slab ke liye K = ∞ rakhte hain, to C = ε₀A / (d - t)."
    },
    {
      "ch": 3,
      "t": "Relation Between Current and Drift Velocity (I = nAeVd)",
      "marks": "3 Marks",
      "steps": [
        "Consider a conductor of length l, cross-sectional area A, and free electron density n.",
        "Volume of conductor = Al; total free electrons N = nAl.",
        "Total mobile charge: Q = nAle.",
        "Time taken by electrons to drift length l with drift velocity v_d: t = l / v_d.",
        "Current I = Q / t = (nAle) / (l / v_d) = nAev_d."
      ],
      "res": "I = nAev_d   (and Current Density J = nev_d)",
      "note": "v_d = eEτ / m bhi yaad rakho — dono jodkar Ohm's law derive hota hai."
    },
    {
      "ch": 3,
      "t": "Balanced Wheatstone Bridge Condition (P/Q = R/S)",
      "marks": "5 Marks",
      "steps": [
        "Let four resistors P, Q, R, S form a bridge with galvanometer G between B and D.",
        "In balanced state, galvanometer current I_g = 0, so potentials V_B = V_D.",
        "Apply Kirchhoff's Current Law (KCL) at B and D: I₁ = I₃ and I₂ = I₄.",
        "Apply Kirchhoff's Voltage Law (KVL) to loop ABDA: I₁P - I₂R = 0 ⇒ I₁P = I₂R.",
        "Apply KVL to loop BCDB: I₁Q - I₂S = 0 ⇒ I₁Q = I₂S.",
        "Dividing the two equations: (I₁P)/(I₁Q) = (I₂R)/(I₂S) ⇒ P / Q = R / S."
      ],
      "res": "P / Q = R / S (Balanced condition when I_g = 0)",
      "note": "Loop sign convention clearly show karo — arrow direction mark karke."
    },
    {
      "ch": 4,
      "t": "Magnetic Field at Centre & Axis of Circular Coil (Biot-Savart Law)",
      "marks": "5 Marks",
      "steps": [
        "By Biot-Savart law: dB = (μ₀ / 4π) × (I dl sin θ) / r².",
        "At centre of circular loop of radius R, θ = 90° and r = R for every element dl.",
        "Integrating around full circumference ∫dl = 2πR: B = (μ₀I / 4πR²) × 2πR = μ₀I / (2R).",
        "For N turns: B = μ₀NI / (2R).",
        "On axial line at distance x: dB_axial = dB sin φ, with r = √(R² + x²) and sin φ = R / r.",
        "Integrating ∫dl = 2πR gives: B_axis = μ₀NIR² / [ 2(R² + x²)^(3/2) ]."
      ],
      "res": "B_axis = μ₀NIR² / [ 2(R² + x²)^(3/2) ]",
      "note": "x = 0 rakhne par centre formula B = μ₀NI / (2R) turant milta hai."
    },
    {
      "ch": 4,
      "t": "Magnetic Field Inside a Long Solenoid (Ampere's Circuital Law)",
      "marks": "3 Marks",
      "steps": [
        "Consider a rectangular Amperian loop ABCD of length l inside a long solenoid with n turns per unit length.",
        "Apply Ampere's law: ∮ B · dl = μ₀ I_enclosed.",
        "Along side inside solenoid: ∫ B dl = Bl; sides perpendicular to axis give 0; outside solenoid B ≈ 0.",
        "Total enclosed current: I_enclosed = (nl)I.",
        "Therefore Bl = μ₀nlI ⇒ B = μ₀nI."
      ],
      "res": "B = μ₀nI  (where n = N / l)",
      "note": "Solenoid ke ends par field aadhi ho jaati hai: B_end = μ₀nI / 2."
    },
    {
      "ch": 5,
      "t": "Torque and Potential Energy of a Magnetic Dipole in Uniform Field",
      "marks": "3 Marks",
      "steps": [
        "Consider a bar magnet of magnetic moment M at angle θ to uniform field B.",
        "Forces +mB and -mB form a couple with perpendicular distance 2l sin θ.",
        "Torque: τ = mB × 2l sin θ = MB sin θ (vector form: τ = M × B).",
        "Work done in rotating dipole from θ₁ to θ₂: W = ∫ τ dθ = ∫ MB sin θ dθ = MB(cos θ₁ - cos θ₂).",
        "Taking U = 0 at θ₁ = 90°: U = -MB cos θ = -M · B."
      ],
      "res": "τ = MB sin θ,   U = -MB cos θ",
      "note": "θ = 0° stable equilibrium, θ = 180° unstable equilibrium."
    },
    {
      "ch": 6,
      "t": "Motional EMF in a Moving Conductor (e = Blv)",
      "marks": "3 Marks",
      "steps": [
        "Consider a straight conducting rod PQ of length l moving with velocity v perpendicular to uniform field B.",
        "Area swept in time dt: dA = l × v dt.",
        "Change in magnetic flux: dΦ = B dA = Blv dt.",
        "By Faraday's law: e = |dΦ / dt| = Blv."
      ],
      "res": "e = Blv   (Induced current I = Blv / R)",
      "note": "Rotating rod of length L with angular speed ω gives e = ½ BωL²."
    },
    {
      "ch": 6,
      "t": "Self-Inductance of a Long Solenoid (L = μ₀n²Al)",
      "marks": "3 Marks",
      "steps": [
        "Magnetic field inside a solenoid of length l, area A, and N turns: B = μ₀nI = μ₀(N/l)I.",
        "Magnetic flux through one turn: φ = BA = μ₀(N/l)IA.",
        "Total flux linkage through N turns: Φ = Nφ = μ₀N²IA / l.",
        "By definition Φ = LI ⇒ L = μ₀N²A / l = μ₀n²Al."
      ],
      "res": "L = μ₀N²A / l = μ₀n²Al",
      "note": "Core me permeability μ_r daalne se L = μ_r times badh jaata hai."
    },
    {
      "ch": 7,
      "t": "Impedance & Resonance in Series LCR Circuit",
      "marks": "5 Marks",
      "steps": [
        "For current I in series LCR: V_R = IR, V_L = IX_L (leads by 90°), V_C = IX_C (lags by 90°).",
        "Net reactive voltage = V_L - V_C = I(X_L - X_C).",
        "By phasor diagram: V = √[ V_R² + (V_L - V_C)² ] = I √[ R² + (X_L - X_C)² ].",
        "Impedance: Z = V / I = √[ R² + (ωL - 1/ωC)² ].",
        "Phase angle: tan φ = (X_L - X_C) / R.",
        "At resonance, X_L = X_C ⇒ ω₀L = 1/(ω₀C) ⇒ ω₀ = 1 / √(LC), f₀ = 1 / [ 2π√(LC) ]."
      ],
      "res": "Z = √[ R² + (X_L - X_C)² ],   f₀ = 1 / [ 2π√(LC) ]",
      "note": "Resonance par Z minimum (= R) aur current I maximum hota hai!"
    },
    {
      "ch": 7,
      "t": "RMS Value of Alternating Current (I_rms = I₀ / √2)",
      "marks": "3 Marks",
      "steps": [
        "Instantaneous AC: I = I₀ sin ωt.",
        "Mean of I² over one complete cycle T: I_avg² = (1/T) ∫₀^T I₀² sin² ωt dt.",
        "Use identity sin² ωt = (1 - cos 2ωt) / 2; integral of cos 2ωt over T is zero.",
        "I_avg² = I₀² / 2 ⇒ I_rms = √(I₀² / 2) = I₀ / √2 ≈ 0.707 I₀."
      ],
      "res": "I_rms = I₀ / √2 ≈ 0.707 I₀",
      "note": "Same derivation voltage ke liye: V_rms = V₀ / √2."
    },
    {
      "ch": 8,
      "t": "Speed of EM Wave & Maxwell's Displacement Current",
      "marks": "3 Marks",
      "steps": [
        "Maxwell modified Ampere's law by adding displacement current: I_d = ε₀ (dΦ_E / dt).",
        "Between capacitor plates of area A: Φ_E = EA = q / ε₀ ⇒ dΦ_E / dt = (1/ε₀)(dq/dt) = I_c / ε₀.",
        "Thus I_d = I_c (continuity of current).",
        "From Maxwell's wave equations, speed of EM waves in vacuum: c = 1 / √(μ₀ε₀) ≈ 3 × 10⁸ m/s.",
        "Ratio of amplitudes: E₀ / B₀ = c."
      ],
      "res": "I_d = ε₀ (dΦ_E / dt),   c = 1 / √(μ₀ε₀) = E₀ / B₀",
      "note": "EM wave me E, B aur propagation teeno mutually perpendicular hote hain."
    },
    {
      "ch": 9,
      "t": "Lens Maker's Formula",
      "marks": "5 Marks",
      "steps": [
        "Consider a thin convex lens of refractive index n₂ in medium n₁ with radii R₁ and R₂.",
        "Refraction at first surface (object O, intermediate image I₁): n₂/v₁ - n₁/u = (n₂ - n₁) / R₁.",
        "Refraction at second surface (I₁ acts as virtual object, final image I): n₁/v - n₂/v₁ = (n₁ - n₂) / R₂.",
        "Add both equations: n₁(1/v - 1/u) = (n₂ - n₁)(1/R₁ - 1/R₂).",
        "Using lens formula 1/v - 1/u = 1/f and n = n₂ / n₁:",
        "1/f = (n - 1)(1/R₁ - 1/R₂)."
      ],
      "res": "1/f = (n - 1)(1/R₁ - 1/R₂)",
      "note": "Sign convention: convex ke liye R₁ > 0, R₂ < 0."
    },
    {
      "ch": 9,
      "t": "Prism Formula (Refractive Index of Prism)",
      "marks": "5 Marks",
      "steps": [
        "In a triangular prism of angle A: r₁ + r₂ = A and deviation δ = (i₁ + i₂) - A.",
        "At minimum deviation (δ = δ_m): i₁ = i₂ = i and r₁ = r₂ = r.",
        "Therefore 2r = A ⇒ r = A / 2.",
        "And δ_m = 2i - A ⇒ i = (A + δ_m) / 2.",
        "By Snell's law: n = sin i / sin r = sin[(A + δ_m)/2] / sin(A/2)."
      ],
      "res": "n = sin[(A + δ_m)/2] / sin(A/2)",
      "note": "Thin prism ke liye sin θ ≈ θ, to δ_m = (n - 1)A."
    },
    {
      "ch": 10,
      "t": "Fringe Width in Young's Double Slit Experiment (YDSE)",
      "marks": "5 Marks",
      "steps": [
        "Let two coherent slits S₁, S₂ be separated by d, screen at distance D (D >> d).",
        "At point P at distance y from central maxima: S₂P² - S₁P² = [D² + (y + d/2)²] - [D² + (y - d/2)²] = 2yd.",
        "Since S₂P + S₁P ≈ 2D, path difference Δx = S₂P - S₁P ≈ yd / D.",
        "For bright fringe: Δx = nλ ⇒ y_n = nλD / d.",
        "Fringe width β = y_{n+1} - y_n = λD / d."
      ],
      "res": "β = λD / d",
      "note": "Dark fringe width bhi exact λD / d hi hoti hai!"
    },
    {
      "ch": 11,
      "t": "Einstein's Photoelectric Equation & de-Broglie Wavelength",
      "marks": "3 Marks",
      "steps": [
        "Photon energy E = hν is used in two parts: work function φ₀ (= hν₀) + maximum kinetic energy K_max.",
        "hν = φ₀ + K_max ⇒ K_max = h(ν - ν₀) = eV₀ (where V₀ is stopping potential).",
        "For de-Broglie wavelength: E = hν = hc/λ and by relativity E = mc² ⇒ p = mc = h/λ.",
        "Therefore λ = h / p = h / mv = h / √(2mK)."
      ],
      "res": "hν = φ₀ + ½mv_max²,   λ = h / p = 12.27 / √V Å (for electron)",
      "note": "K_max vs ν graph ka slope haur y-intercept -φ₀ hota hai."
    },
    {
      "ch": 12,
      "t": "Bohr's Radius and Total Energy of Electron in H-Atom",
      "marks": "5 Marks",
      "steps": [
        "Centripetal force = Electrostatic attraction: mv² / r = kZe² / r² ⇒ mv² = kZe² / r.",
        "Bohr's quantization: mvr = nh / (2π) ⇒ v = nh / (2πmr).",
        "Substitute v: r_n = (n²h²ε₀) / (πmZe²) = 0.53 (n² / Z) Å.",
        "Kinetic energy K = ½mv² = kZe² / (2r); Potential energy U = -kZe² / r.",
        "Total energy E_n = K + U = -kZe² / (2r_n) = -13.6 (Z² / n²) eV."
      ],
      "res": "r_n = 0.53 (n²/Z) Å,   E_n = -13.6 (Z²/n²) eV",
      "note": "Ground state (n=1, Z=1): r₁ = 0.53 Å, E₁ = -13.6 eV."
    },
    {
      "ch": 13,
      "t": "Law of Radioactive Decay & Half-Life (N = N₀e^-λt)",
      "marks": "5 Marks",
      "steps": [
        "Rate of decay is proportional to number of undecayed nuclei: dN / dt = -λN.",
        "Rearrange: dN / N = -λ dt.",
        "Integrate from N₀ (at t = 0) to N (at t): ln(N / N₀) = -λt ⇒ N = N₀ e^(-λt).",
        "For half-life T_{1/2}, N = N₀ / 2: ln(1/2) = -λT_{1/2} ⇒ T_{1/2} = ln 2 / λ = 0.693 / λ."
      ],
      "res": "N = N₀ e^(-λt),   T_{1/2} = 0.693 / λ",
      "note": "Mean life τ = 1 / λ = 1.44 T_{1/2}."
    },
    {
      "ch": 14,
      "t": "PN Junction Diode as Half-Wave & Full-Wave Rectifier",
      "marks": "5 Marks",
      "steps": [
        "Half-wave: Single diode D in series with load R_L conducts only during positive half-cycle (forward biased).",
        "During negative half-cycle, D is reverse biased (blocks current) → pulsating unidirectional output.",
        "Full-wave (center-tapped): Two diodes D₁, D₂ connected to opposite ends of center-tapped transformer.",
        "In positive half-cycle D₁ conducts (D₂ OFF); in negative half-cycle D₂ conducts (D₁ OFF).",
        "Both half-cycles flow in the SAME direction through R_L → continuous pulsating DC (frequency = 2f_in)."
      ],
      "res": "Half-wave ripple freq = f;  Full-wave ripple freq = 2f",
      "note": "Circuit diagram aur input/output waveform draw karna zaroori hai!"
    },
    {
      "ch": 15,
      "t": "Range of Transmitting Antenna (d = √(2Rh)) & Modulation Index",
      "marks": "3 Marks",
      "steps": [
        "Consider a tower of height h on Earth of radius R. Distance to horizon = d (tangent line).",
        "By Pythagoras theorem: (R + h)² = R² + d² ⇒ R² + 2Rh + h² = R² + d².",
        "Since h << R, neglect h²: d² = 2Rh ⇒ d = √(2Rh).",
        "For Amplitude Modulation (AM): μ = A_m / A_c = (A_max - A_min) / (A_max + A_min)."
      ],
      "res": "d = √(2Rh),   μ = (A_max - A_min) / (A_max + A_min)",
      "note": "Over-modulation se bachne ke liye hamesha μ ≤ 1 rakhte hain."
    }
  ],
  "chemistry": [
    {
      "ch": 1,
      "t": "Packing Efficiency of SC, BCC & FCC Unit Cells",
      "marks": "5 Marks",
      "steps": [
        "Packing Efficiency = (Volume of spheres inside unit cell / Volume of unit cell) × 100%.",
        "Simple Cubic (SC): Z = 1, a = 2r ⇒ PE = [ (4/3)πr³ / (2r)³ ] × 100 = 52.4%.",
        "BCC: Z = 2, √3a = 4r ⇒ a = 4r/√3 ⇒ PE = [ 2 × (4/3)πr³ / a³ ] × 100 = 68%.",
        "FCC: Z = 4, √2a = 4r ⇒ a = 2√2r ⇒ PE = [ 4 × (4/3)πr³ / a³ ] × 100 = 74%."
      ],
      "res": "SC = 52.4%,   BCC = 68%,   FCC = 74%",
      "note": "FCC/CCP ki packing efficiency sabse zyada (74%) hoti hai."
    },
    {
      "ch": 2,
      "t": "Raoult's Law & Elevation in Boiling Point (ΔT_b = K_b m)",
      "marks": "3 Marks",
      "steps": [
        "For non-volatile solute, relative lowering of vapour pressure equals mole fraction: (p° - p) / p° = x₂.",
        "For dilute solution, ΔT_b ∝ (p° - p) / p° ∝ n₂ / n₁.",
        "Expressing in molality m = (w₂ × 1000) / (M₂ × w₁): ΔT_b = K_b × m.",
        "Molar mass of solute: M₂ = (1000 × K_b × w₂) / (ΔT_b × w₁)."
      ],
      "res": "ΔT_b = K_b × m,   M₂ = (1000 K_b w₂) / (ΔT_b w₁)",
      "note": "Same formula Freezing point ke liye: ΔT_f = K_f × m."
    },
    {
      "ch": 3,
      "t": "Nernst Equation for Electrode & Cell Potential",
      "marks": "5 Marks",
      "steps": [
        "From thermodynamics: ΔG = ΔG° + RT ln Q.",
        "Using ΔG = -nFE_cell and ΔG° = -nFE°_cell:",
        "-nFE_cell = -nFE°_cell + RT ln Q ⇒ E_cell = E°_cell - (RT / nF) ln Q.",
        "Convert ln to log₁₀ (× 2.303) at 298 K (R = 8.314, F = 96500 C/mol):",
        "E_cell = E°_cell - (0.0591 / n) log₁₀ Q."
      ],
      "res": "E_cell = E°_cell - (0.0591 / n) log₁₀ ( [Products] / [Reactants] )",
      "note": "Equilibrium par E_cell = 0 hota hai ⇒ log K_c = nE°_cell / 0.0591."
    },
    {
      "ch": 4,
      "t": "Integrated Rate Law for First-Order Reaction & Half-Life",
      "marks": "5 Marks",
      "steps": [
        "For R → P: Rate = -d[R]/dt = k[R].",
        "Separate variables: d[R] / [R] = -k dt.",
        "Integrate from [R]₀ (at t = 0) to [R] (at t): ln([R] / [R]₀) = -kt.",
        "k = (2.303 / t) log₁₀ ([R]₀ / [R]).",
        "At half-life t_{1/2}, [R] = [R]₀ / 2: t_{1/2} = (2.303 / k) log₁₀ 2 = 0.693 / k."
      ],
      "res": "k = (2.303 / t) log₁₀([R]₀ / [R]),   t_{1/2} = 0.693 / k",
      "note": "First-order ka t_{1/2} initial concentration par depend NAHI karta!"
    },
    {
      "ch": 5,
      "t": "Freundlich Adsorption Isotherm Derivation",
      "marks": "3 Marks",
      "steps": [
        "Empirical relation: x / m = k P^(1/n) (where n > 1).",
        "Take logarithm on both sides: log(x / m) = log k + (1/n) log P.",
        "Compare with straight line y = c + mx: slope = 1/n, intercept = log k."
      ],
      "res": "log(x / m) = log k + (1/n) log P",
      "note": "High pressure par 1/n → 0, isliye adsorption independent of P ho jata hai."
    },
    {
      "ch": 6,
      "t": "Thermodynamic Principle of Metallurgy (Ellingham Diagram)",
      "marks": "3 Marks",
      "steps": [
        "Reduction occurs spontaneously when total Gibbs energy change ΔG = ΔH - TΔS < 0.",
        "For coupling reaction: metal oxide reduces using a reducing agent (C/CO) whose oxide line lies BELOW it in Ellingham diagram.",
        "At temperature where C → CO line crosses below M → MO line, ΔG_net becomes negative."
      ],
      "res": "Spontaneous reduction condition: ΔG_net < 0",
      "note": "Coke (C) iron oxide ko blast furnace me CO aur C dono se reduce karta hai."
    },
    {
      "ch": 7,
      "t": "Haber's Process (NH₃) & Contact Process (H₂SO₄) Equations",
      "marks": "3 Marks",
      "steps": [
        "Haber's process: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = -46.1 kJ/mol (700 K, 200 atm, Fe catalyst).",
        "Contact process: (1) S + O₂ → SO₂; (2) 2SO₂ + O₂ ⇌ 2SO₃ (V₂O₅, 720 K, 2 bar).",
        "(3) SO₃ + H₂SO₄ → H₂S₂O₇ (Oleum); (4) H₂S₂O₇ + H₂O → 2H₂SO₄."
      ],
      "res": "Optimal yield: Low temp (moderate), High pressure, Catalyst",
      "note": "Le Chatelier principle likhna mat bhulna."
    },
    {
      "ch": 8,
      "t": "Lanthanoid Contraction Cause & Consequences",
      "marks": "3 Marks",
      "steps": [
        "Across lanthanoids (La to Lu), electrons enter inner 4f-orbitals.",
        "4f electrons provide very poor shielding against increasing nuclear charge.",
        "Effective nuclear charge increases steadily → atomic/ionic radii decrease regularly.",
        "Consequences: 4d and 5d series elements (Zr & Hf) have nearly identical radii & properties."
      ],
      "res": "Poor 4f-shielding ⇒ steady decrease in radius (La³⁺ to Lu³⁺)",
      "note": "Basic character of hydroxides La(OH)₃ > ... > Lu(OH)₃ ghata hai."
    },
    {
      "ch": 9,
      "t": "Crystal Field Splitting (Δ₀) & Pairing Energy (P)",
      "marks": "3 Marks",
      "steps": [
        "In octahedral field, 5 degenerate d-orbitals split into lower t₂g (3 orbitals, -0.4Δ₀) and upper e_g (2 orbitals, +0.6Δ₀).",
        "Strong field ligands (CN⁻, CO): Δ₀ > P → pairing occurs (low spin, inner orbital).",
        "Weak field ligands (F⁻, H₂O): Δ₀ < P → no pairing (high spin, outer orbital).",
        "CFSE = (-0.4 × n_{t2g} + 0.6 × n_{eg}) Δ₀ + n_p P."
      ],
      "res": "Δ_t ≈ (4/9) Δ₀",
      "note": "Spectrochemical series me CN⁻, CO sabse strong aur I⁻, Br⁻ weak hain."
    },
    {
      "ch": 10,
      "t": "SN1 vs SN2 Reaction Mechanism",
      "marks": "5 Marks",
      "steps": [
        "SN1 (Unimolecular): Two steps via planar carbocation intermediate. Rate = k[RX]. Order: 3° > 2° > 1°. Gives racemic mixture.",
        "Step 1 (slow): R-X → R⁺ + X⁻. Step 2 (fast): R⁺ + Nu⁻ → R-Nu.",
        "SN2 (Bimolecular): Single concerted step via backside attack & transition state. Rate = k[RX][Nu⁻]. Order: 1° > 2° > 3°.",
        "Gives complete Walden inversion of configuration."
      ],
      "res": "SN1: Racemisation (3° fast) | SN2: Inversion (1° fast)",
      "note": "Polar protic solvent SN1 favour karta hai; polar aprotic SN2!"
    },
    {
      "ch": 11,
      "t": "Acid-Catalysed Dehydration of Alcohol to Alkene",
      "marks": "3 Marks",
      "steps": [
        "Step 1 (Protonation): CH₃CH₂-OH + H⁺ ⇌ CH₃CH₂-OH₂⁺ (fast).",
        "Step 2 (Carbocation formation): CH₃CH₂-OH₂⁺ → CH₃CH₂⁺ + H₂O (slow, RDS).",
        "Step 3 (Elimination of H⁺): CH₃CH₂⁺ → CH₂=CH₂ + H⁺ (Saytzeff rule gives more substituted alkene)."
      ],
      "res": "Ease of dehydration: 3° > 2° > 1° alcohol",
      "note": "Kolbe & Reimer-Tiemann reaction bhi isi chapter ke IMP hain."
    },
    {
      "ch": 12,
      "t": "Aldol Condensation & Cannizzaro Reaction Mechanism",
      "marks": "5 Marks",
      "steps": [
        "Aldol (needs α-H): Base removes α-H → enolate ion → attacks second aldehyde → β-hydroxy aldehyde (aldol) → heat gives α,β-unsaturated aldehyde.",
        "2 CH₃CHO + dil. NaOH → CH₃-CH(OH)-CH₂-CHO → CH₃-CH=CH-CHO + H₂O.",
        "Cannizzaro (NO α-H): HCHO / C₆H₅CHO with conc. NaOH undergoes self-oxidation & reduction (disproportionation).",
        "2 HCHO + conc. NaOH → CH₃OH (reduced) + HCOONa (oxidised)."
      ],
      "res": "α-H present ⇒ Aldol | No α-H ⇒ Cannizzaro",
      "note": "Board exam me ye distinction har saal pucha jata hai!"
    },
    {
      "ch": 13,
      "t": "Hoffmann Bromamide Degradation & Basicity Order",
      "marks": "3 Marks",
      "steps": [
        "Reaction: R-CONH₂ + Br₂ + 4NaOH → R-NH₂ + Na₂CO₃ + 2NaBr + 2H₂O.",
        "Product amine has ONE carbon atom less than starting amide.",
        "Gas-phase basicity: 3° > 2° > 1° > NH₃. Aqueous phase: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃."
      ],
      "res": "R-CONH₂ → R-NH₂ (Step-down reaction, 1 C less)",
      "note": "Step-down conversions ke liye Hoffmann bromamide best tool hai."
    },
    {
      "ch": 14,
      "t": "Formation of Peptide Bond & DNA Double Helix",
      "marks": "3 Marks",
      "steps": [
        "Peptide linkage (-CO-NH-): Condensation of -COOH of one amino acid with -NH₂ of another with loss of H₂O.",
        "DNA double helix (Watson-Crick): Two antiparallel strands held by H-bonds: A=T (2 H-bonds), G≡C (3 H-bonds)."
      ],
      "res": "Zwitterion form: ⁺H₃N-CH(R)-COO⁻",
      "note": "RNA me Thymine ki jagah Uracil hota hai."
    },
    {
      "ch": 15,
      "t": "Addition vs Condensation Polymerization Steps",
      "marks": "3 Marks",
      "steps": [
        "Free-radical addition (Ethene → Polythene): (1) Initiation (peroxide → R•), (2) Propagation (chain grows), (3) Termination (radicals combine).",
        "Condensation (Nylon-6,6): Hexamethylenediamine + Adipic acid → Nylon-6,6 + nH₂O."
      ],
      "res": "Addition: No byproduct | Condensation: H₂O/NH₃ eliminated",
      "note": "Buna-S, Bakelite aur Teflon ke monomers zaroor yaad rakho."
    },
    {
      "ch": 16,
      "t": "Classification of Drugs & Cleansing Action of Soaps",
      "marks": "3 Marks",
      "steps": [
        "Soap molecule has hydrophilic ionic head (-COO⁻Na⁺) and hydrophobic hydrocarbon tail (R).",
        "In water above CMC, tails point inward toward grease/oil forming spherical micelles.",
        "Ionic heads face outward in water → oil emulsion lifts off easily during rinsing."
      ],
      "res": "Hard water forms insoluble Ca²⁺/Mg²⁺ scum with soaps (detergents work in hard water)",
      "note": "Antacid, Analgesic, Antibiotic ke 2-2 examples yaad rakho."
    }
  ],
  "maths": [
    {
      "ch": 1,
      "t": "Proof of Equivalence Relation (Reflexive, Symmetric, Transitive)",
      "marks": "5 Marks",
      "steps": [
        "Reflexive: Show (a, a) ∈ R for every a ∈ A.",
        "Symmetric: Assume (a, b) ∈ R and prove (b, a) ∈ R.",
        "Transitive: Assume (a, b) ∈ R and (b, c) ∈ R, then prove (a, c) ∈ R.",
        "If all three hold, R is an Equivalence Relation."
      ],
      "res": "Reflexive + Symmetric + Transitive ⇒ Equivalence Relation",
      "note": "Example me R = {(a,b) : a - b is divisible by n} sabse common hai."
    },
    {
      "ch": 2,
      "t": "Derivation of sin⁻¹x + cos⁻¹x = π/2 & tan⁻¹x + tan⁻¹y",
      "marks": "5 Marks",
      "steps": [
        "Let θ = sin⁻¹x ⇒ x = sin θ = cos(π/2 - θ) ⇒ π/2 - θ = cos⁻¹x ⇒ sin⁻¹x + cos⁻¹x = π/2.",
        "Let A = tan⁻¹x, B = tan⁻¹y ⇒ tan A = x, tan B = y.",
        "tan(A + B) = (tan A + tan B) / (1 - tan A tan B) = (x + y) / (1 - xy).",
        "Taking tan⁻¹: tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y) / (1 - xy)] (for xy < 1)."
      ],
      "res": "sin⁻¹x + cos⁻¹x = π/2,   tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1-xy)]",
      "note": "Domain condition (xy < 1) mention karna full marks ke liye zaroori hai."
    },
    {
      "ch": 3,
      "t": "Matrix Representation as Sum of Symmetric & Skew-Symmetric",
      "marks": "5 Marks",
      "steps": [
        "For any square matrix A, write A = P + Q where P = ½(A + Aᵀ) and Q = ½(A - Aᵀ).",
        "Check Pᵀ = ½(Aᵀ + (Aᵀ)ᵀ) = ½(Aᵀ + A) = P → P is symmetric.",
        "Check Qᵀ = ½(Aᵀ - A) = -Q → Q is skew-symmetric.",
        "Verify P + Q = ½(A + Aᵀ + A - Aᵀ) = A."
      ],
      "res": "A = ½(A + Aᵀ) + ½(A - Aᵀ)",
      "note": "Skew-symmetric matrix ke diagonal elements hamesha 0 hote hain."
    },
    {
      "ch": 4,
      "t": "Solution of Linear System Using Matrix Inverse (AX = B)",
      "marks": "5 Marks",
      "steps": [
        "Write the linear system in matrix form: A X = B.",
        "Calculate determinant |A|. If |A| ≠ 0, A is non-singular and A⁻¹ exists.",
        "Find cofactor matrix C_ij = (-1)^(i+j) M_ij, then adj(A) = Cᵀ.",
        "Compute A⁻¹ = adj(A) / |A|, then X = A⁻¹ B."
      ],
      "res": "X = A⁻¹ B = [ adj(A) / |A| ] B",
      "note": "Verify by substituting x, y, z back into original equations!"
    },
    {
      "ch": 5,
      "t": "Logarithmic & Parametric Differentiation",
      "marks": "5 Marks",
      "steps": [
        "For y = [f(x)]^{g(x)}, take log: ln y = g(x) ln f(x).",
        "Differentiate implicitly: (1/y)(dy/dx) = g'(x) ln f(x) + g(x) · f'(x)/f(x).",
        "For parametric x = f(t), y = g(t): dy/dx = (dy/dt) / (dx/dt).",
        "Second derivative: d²y/dx² = [ d/dt(dy/dx) ] / (dx/dt)."
      ],
      "res": "dy/dx = y [ g'(x) ln f(x) + g(x)f'(x)/f(x) ]",
      "note": "d²y/dx² nikalte waqt 1/(dx/dt) se multiply karna mat bhulna!"
    },
    {
      "ch": 6,
      "t": "Second Derivative Test for Local Maxima & Minima",
      "marks": "5 Marks",
      "steps": [
        "Find f'(x) and solve f'(x) = 0 to get critical points x = c.",
        "Compute second derivative f''(x) at x = c.",
        "If f''(c) < 0 → Local Maximum at x = c.",
        "If f''(c) > 0 → Local Minimum at x = c.",
        "If f''(c) = 0 → Test fails (use first derivative sign change test)."
      ],
      "res": "f''(c) < 0 ⇒ Maxima | f''(c) > 0 ⇒ Minima",
      "note": "Word problems me objective function ko 1 variable me badlo pehle."
    },
    {
      "ch": 7,
      "t": "Integration by Parts & Definite Integral King's Property",
      "marks": "5 Marks",
      "steps": [
        "Product rule of differentiation: d/dx(uv) = u(dv/dx) + v(du/dx).",
        "Integrate both sides: uv = ∫ u dv + ∫ v du ⇒ ∫ u v dx = u ∫ v dx - ∫ [ u' ∫ v dx ] dx (use ILATE).",
        "King's Property: Let x = a + b - t ⇒ dx = -dt; limits swap back:",
        "∫_a^b f(x) dx = ∫_a^b f(a + b - x) dx."
      ],
      "res": "∫_0^a f(x) dx = ∫_0^a f(a - x) dx",
      "note": "Definite integral ke 90% board questions King's property se solve hote hain!"
    },
    {
      "ch": 8,
      "t": "Area Bounded by a Curve (Ellipse x²/a² + y²/b² = 1)",
      "marks": "5 Marks",
      "steps": [
        "By symmetry, total area = 4 × Area in first quadrant = 4 ∫_0^a y dx.",
        "From ellipse equation: y = (b/a) √(a² - x²).",
        "Use standard integral ∫√(a² - x²) dx = (x/2)√(a² - x²) + (a²/2) sin⁻¹(x/a).",
        "Area = 4(b/a) [ (a²/2)(π/2) - 0 ] = πab sq. units."
      ],
      "res": "Area of Ellipse = πab sq. units (Circle: πa²)",
      "note": "Hamesha unit 'sq. units' likhna answer ke end me."
    },
    {
      "ch": 9,
      "t": "Solution of First-Order Linear Differential Equation",
      "marks": "5 Marks",
      "steps": [
        "Standard form: dy/dx + P(x)y = Q(x).",
        "Compute Integrating Factor: IF = e^(∫ P dx).",
        "Multiply entire equation by IF: d/dx(y · IF) = Q · IF.",
        "Integrate both sides: y · (IF) = ∫ Q · (IF) dx + C."
      ],
      "res": "y · IF = ∫ Q · IF dx + C,   IF = e^(∫ P dx)",
      "note": "Coefficient of dy/dx pehle 1 banana zaroori hai!"
    },
    {
      "ch": 10,
      "t": "Angle Between Vectors & Area of Triangle/Parallelogram",
      "marks": "3 Marks",
      "steps": [
        "Dot product: a · b = |a||b| cos θ ⇒ cos θ = (a · b) / (|a||b|).",
        "Cross product magnitude: |a × b| = |a||b| sin θ.",
        "Area of parallelogram with adjacent sides a, b = |a × b|; Triangle = ½ |a × b|."
      ],
      "res": "cos θ = (a·b)/(|a||b|),   Area_△ = ½|a × b|",
      "note": "Perpendicular condition: a · b = 0; Parallel: a × b = 0."
    },
    {
      "ch": 11,
      "t": "Shortest Distance Between Two Skew Lines",
      "marks": "5 Marks",
      "steps": [
        "Let lines be r = a₁ + λb₁ and r = a₂ + μb₂.",
        "Common perpendicular unit vector: n̂ = (b₁ × b₂) / |b₁ × b₂|.",
        "Shortest distance = projection of (a₂ - a₁) on n̂:",
        "d = | (a₂ - a₁) · (b₁ × b₂) | / | b₁ × b₂ |."
      ],
      "res": "d = | (a₂ - a₁) · (b₁ × b₂) | / | b₁ × b₂ |",
      "note": "Agar d = 0 aaye to lines intersecting (coplanar) hain!"
    },
    {
      "ch": 12,
      "t": "Corner Point Method for Linear Programming (LPP)",
      "marks": "5 Marks",
      "steps": [
        "Convert each constraint inequality into an equation and draw the boundary line.",
        "Shade the feasible region satisfying all constraints including x ≥ 0, y ≥ 0.",
        "Find coordinates of every corner (vertex) point of the feasible region.",
        "Evaluate objective function Z = ax + by at each corner point to locate max/min value."
      ],
      "res": "Optimal Z always occurs at a corner point of feasible region",
      "note": "Graph me axes, scale aur feasible region clearly label karo."
    },
    {
      "ch": 13,
      "t": "Derivation of Bayes' Theorem",
      "marks": "5 Marks",
      "steps": [
        "Let E₁, E₂, ..., E_n be mutually exclusive & exhaustive events partitioning sample space S.",
        "By multiplication rule: P(E_i ∩ A) = P(E_i) P(A | E_i).",
        "By Total Probability Theorem: P(A) = Σ P(E_j) P(A | E_j).",
        "Conditional probability: P(E_i | A) = P(E_i ∩ A) / P(A) = [ P(E_i) P(A | E_i) ] / [ Σ P(E_j) P(A | E_j) ]."
      ],
      "res": "P(E_i | A) = [ P(E_i) P(A | E_i) ] / [ Σ P(E_j) P(A | E_j) ]",
      "note": "Prior probabilities aur likelihood ko alag-alag list karke solve karo."
    }
  ],
  "biology": [
    {
      "ch": 1,
      "t": "Stages of Sexual Reproduction & Gamete Transfer",
      "marks": "3 Marks",
      "steps": [
        "Pre-fertilisation: Gametogenesis + Gamete transfer.",
        "Fertilisation: Syngamy forming diploid zygote (2n).",
        "Post-fertilisation: Zygote cleavage → Embryogenesis."
      ],
      "res": "Zygote (2n) is the vital link ensuring continuity of species",
      "note": "Flow chart form me likho to full marks milte hain."
    },
    {
      "ch": 2,
      "t": "Double Fertilisation in Flowering Plants",
      "marks": "5 Marks",
      "steps": [
        "Pollen tube enters embryo sac releasing 2 male gametes.",
        "Syngamy: 1 male gamete (n) + Egg cell (n) → Zygote (2n) → Embryo.",
        "Triple Fusion: 2nd male gamete (n) + 2 polar nuclei (n+n) → PEN (3n) → Endosperm."
      ],
      "res": "Double Fertilisation = Syngamy + Triple Fusion",
      "note": "Endosperm angisoperms me triploid (3n) hota hai."
    },
    {
      "ch": 3,
      "t": "Spermatogenesis vs Oogenesis Flowchart",
      "marks": "5 Marks",
      "steps": [
        "Spermatogenesis: Spermatogonium (2n) → Primary spermatocyte → Meiosis I → 2 Secondary (n) → Meiosis II → 4 Spermatids → 4 Sperms.",
        "Oogenesis: Oogonium (2n) → Primary oocyte → Meiosis I (unequal) → 1 Secondary oocyte + polar body → Meiosis II → 1 Ovum + polar body."
      ],
      "res": "1 Primary spermatocyte ⇒ 4 sperms | 1 Primary oocyte ⇒ 1 ovum",
      "note": "Hormonal control (FSH, LH, GnRH) bhi short me likh dena."
    },
    {
      "ch": 4,
      "t": "Assisted Reproductive Technologies (ART): IVF, ZIFT, GIFT",
      "marks": "3 Marks",
      "steps": [
        "IVF-ET (Test tube baby): Fertilisation outside body under simulated conditions.",
        "ZIFT: Zygote/embryo up to 8 blastomeres transferred to fallopian tube.",
        "IUT: Embryo >8 blastomeres transferred into uterus.",
        "GIFT: Ovum from donor transferred into another female's fallopian tube."
      ],
      "res": "In-vitro: IVF, ZIFT, IUT | In-vivo: GIFT, IUI",
      "note": "Har acronym ka full form zaroor likho."
    },
    {
      "ch": 5,
      "t": "Mendel's Dihybrid Cross (9:3:3:1 Ratio)",
      "marks": "5 Marks",
      "steps": [
        "Cross pure Round-Yellow (RRYY) × Wrinkled-Green (rryy) → F₁ all RrYy (Round-Yellow).",
        "Selfing F₁ produces 4 gametes each: RY, Ry, rY, ry (16 combinations in Punnett square).",
        "Phenotypic ratio: 9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green."
      ],
      "res": "Dihybrid Phenotypic Ratio = 9 : 3 : 3 : 1",
      "note": "Law of Independent Assortment isi cross se prove hua tha."
    },
    {
      "ch": 6,
      "t": "Lac Operon Mechanism (Inducible System)",
      "marks": "5 Marks",
      "steps": [
        "Structure: Regulator gene (i), Promoter (p), Operator (o), Structural genes (z, y, a).",
        "Lactose absent: Repressor protein binds to operator → RNA polymerase blocked → OFF.",
        "Lactose present (inducer): Lactose binds repressor → repressor inactive → transcription ON.",
        "z codes β-galactosidase, y codes permease, a codes transacetylase."
      ],
      "res": "Inducer present ⇒ Operon ON | Absent ⇒ Operon OFF",
      "note": "Simple labelled linear diagram banana zaroori hai."
    },
    {
      "ch": 7,
      "t": "Hardy-Weinberg Equilibrium Equation",
      "marks": "3 Marks",
      "steps": [
        "For two alleles A (freq p) and a (freq q): p + q = 1.",
        "Binomial expansion: (p + q)² = p² + 2pq + q² = 1.",
        "p² = AA, 2pq = Aa, q² = aa remain constant across generations unless disturbed by 5 factors."
      ],
      "res": "p + q = 1   and   p² + 2pq + q² = 1",
      "note": "5 disturbing factors: Gene migration, Genetic drift, Mutation, Recombination, Natural selection."
    },
    {
      "ch": 8,
      "t": "Life Cycle of Plasmodium (Malaria Parasite)",
      "marks": "5 Marks",
      "steps": [
        "Female Anopheles mosquito injects sporozoites into human blood.",
        "Multiply asexually in liver cells → enter RBCs → rupture RBCs releasing haemozoin (causes chill & fever).",
        "Gametocytes form in RBCs → taken up by mosquito → fertilisation in mosquito gut → sporozoites stored in salivary glands."
      ],
      "res": "Requires 2 hosts: Human (asexual) & Anopheles mosquito (sexual)",
      "note": "Haemozoin toxin ke karan har 3-4 din me fever aata hai."
    },
    {
      "ch": 9,
      "t": "Steps of Plant Breeding & Tissue Culture (Micropropagation)",
      "marks": "3 Marks",
      "steps": [
        "Collection of variability → Evaluation & selection of parents → Cross hybridisation.",
        "Selection & testing of superior recombinants → Testing, release & commercialisation.",
        "Tissue culture uses explant totipotency to grow thousands of genetically identical somaclones."
      ],
      "res": "Single cell/explant → complete virus-free plant (meristem culture)",
      "note": "Somatic hybridisation (Pomato) example yaad rakho."
    },
    {
      "ch": 10,
      "t": "Sewage Treatment Plant (Primary & Secondary Stages)",
      "marks": "5 Marks",
      "steps": [
        "Primary (physical): Filtration removes floating debris; sedimentation settles grit → primary sludge & effluent.",
        "Secondary (biological): Aeration tanks grow flocs (bacteria + fungi) that drastically reduce BOD.",
        "Settled activated sludge goes to anaerobic sludge digesters → produces Biogas (CH₄, H₂S, CO₂)."
      ],
      "res": "Lower BOD = Cleaner water (less organic pollution)",
      "note": "Methanogens biogas banane wale anaerobic bacteria hain."
    },
    {
      "ch": 11,
      "t": "PCR (Polymerase Chain Reaction) — 3 Steps",
      "marks": "5 Marks",
      "steps": [
        "1. Denaturation (~94°C): Double-stranded DNA separates into two single strands.",
        "2. Annealing (~55°C): Two primers bind to complementary 3' ends of template strands.",
        "3. Extension (~72°C): Thermostable Taq polymerase synthesizes new DNA strands using dNTPs."
      ],
      "res": "After n cycles: 2ⁿ copies of target DNA (~1 billion after 30 cycles)",
      "note": "Taq polymerase Thermus aquaticus bacteria se milta hai."
    },
    {
      "ch": 12,
      "t": "Mechanism of Bt Cotton & RNA Interference (RNAi)",
      "marks": "3 Marks",
      "steps": [
        "Bacillus thuringiensis produces inactive Cry protoxin crystals.",
        "Inside alkaline gut of insect (bollworm), protoxin activates → creates pores in midgut epithelium → lysis & insect death.",
        "RNAi uses complementary dsRNA to silence specific mRNA of nematode Meloidogyne incognita."
      ],
      "res": "cryIAc / cryIIAb control cotton bollworms; cryIAb controls corn borer",
      "note": "Human gut acidic hota hai isliye protoxin hume nuksan nahi pahunchata."
    },
    {
      "ch": 13,
      "t": "Exponential vs Logistic Population Growth Models",
      "marks": "5 Marks",
      "steps": [
        "Exponential (unlimited resources): dN/dt = rN ⇒ N_t = N₀ e^(rt) (J-shaped curve).",
        "Logistic (limited resources, carrying capacity K): dN/dt = rN [ (K - N) / K ] (Sigmoid / S-shaped curve).",
        "Phases of logistic growth: Lag → Acceleration → Deceleration → Asymptote (N = K)."
      ],
      "res": "dN/dt = rN (K - N) / K",
      "note": "Logistic growth (Verhulst-Pearl) reality ke zyada kareeb hai."
    },
    {
      "ch": 14,
      "t": "Lindeman's 10% Law & Ecological Pyramids",
      "marks": "3 Marks",
      "steps": [
        "Only 10% of chemical energy at one trophic level transfers to the next; 90% is lost as heat/respiration.",
        "Pyramid of Energy is ALWAYS upright because energy strictly decreases upward.",
        "Pyramid of Biomass in sea is inverted (phytoplankton biomass < zooplankton)."
      ],
      "res": "Trophic transfer efficiency = ~10%",
      "note": "Inverted pyramid exception board exam me aksar aata hai!"
    },
    {
      "ch": 15,
      "t": "Species-Area Relationship (log S = log C + Z log A)",
      "marks": "3 Marks",
      "steps": [
        "Alexander von Humboldt observed species richness S increases with explored area A up to a limit.",
        "Equation: S = C A^Z (rectangular hyperbola).",
        "Taking log: log S = log C + Z log A (straight line with slope Z).",
        "Normal Z = 0.1–0.2; for large continents Z = 0.6–1.2."
      ],
      "res": "log S = log C + Z log A",
      "note": "Slope Z jitna steep, biodiversity utni tezi se badhti hai."
    },
    {
      "ch": 16,
      "t": "Biomagnification & Eutrophication Mechanism",
      "marks": "3 Marks",
      "steps": [
        "Biomagnification: Non-biodegradable toxicants (DDT, Hg) increase in concentration at successive trophic levels.",
        "Eutrophication: Nutrient enrichment (N, P) in water body → algal bloom → oxygen depletion → aquatic life death."
      ],
      "res": "DDT in fish-eating birds rises to ~25 ppm causing thin eggshells",
      "note": "Catalytic converters (Pt-Pd-Rh) vehicular pollution kam karte hain."
    }
  ]
};
