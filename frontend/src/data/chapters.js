// All physics chapter content (Romanian)
// Icons referenced by name (lucide-react), resolved in components.

export const chapters = [
  {
    slug: "teoria-cinetico-moleculara",
    title: "Teoria cinetico-moleculară",
    short: "Cum se mișcă moleculele și de ce există presiunea?",
    iconName: "Atom",
    color: "from-blue-500 to-cyan-400",
    image:
      "https://static.prod-images.emergentagent.com/jobs/01d97d56-f43d-4cf9-be92-f049b951c79c/images/3d58bb8b31213e6758c81d6b83c6dac156df522438781204f440fd295c58aba7.png",
    summary: [
      "Toate substanțele sunt formate din particule (atomi, molecule) aflate în mișcare permanentă, dezordonată.",
      "Între molecule există forțe de atracție și de respingere.",
      "Temperatura este o măsură a energiei cinetice medii a moleculelor.",
    ],
    theory: [
      {
        heading: "Postulatele teoriei cinetico-moleculare",
        body:
          "1) Substanța este alcătuită din particule (atomi/molecule). 2) Particulele se află într-o mișcare continuă și dezordonată. 3) Între particule există forțe de interacțiune (atracție/respingere). 4) Mișcarea moleculelor este cu atât mai intensă cu cât temperatura este mai mare.",
      },
      {
        heading: "Mărimi caracteristice gazului ideal",
        body:
          "Numărul lui Avogadro: NA ≈ 6,022·10²³ mol⁻¹. Constanta universală a gazelor: R = 8,314 J/(mol·K). Constanta lui Boltzmann: k = 1,38·10⁻²³ J/K. Numărul de moli ν = m/μ, unde μ este masa molară.",
      },
      {
        heading: "Ecuația de stare a gazului ideal",
        body:
          "Relația Clapeyron-Mendeleev leagă presiunea, volumul, temperatura și cantitatea de substanță: pV = νRT. Pentru o cantitate fixă de gaz, produsul pV/T rămâne constant.",
      },
      {
        heading: "Legi ale gazelor",
        body:
          "Boyle-Mariotte (T = const): pV = const. Gay-Lussac (p = const): V/T = const. Charles (V = const): p/T = const. Aceste legi descriu transformările izoterme, izobare și izocore.",
      },
    ],
    formulas: [
      { tex: "pV = \\nu R T", note: "Ecuația de stare a gazului ideal" },
      { tex: "p = nkT", note: "n = N/V — densitate de particule" },
      { tex: "\\bar{E_c} = \\tfrac{3}{2} k T", note: "Energie cinetică medie a unei molecule" },
      { tex: "v_{p} = \\sqrt{\\dfrac{3RT}{\\mu}}", note: "Viteza pătratică medie" },
      { tex: "\\nu = \\dfrac{m}{\\mu} = \\dfrac{N}{N_A}", note: "Numărul de moli" },
    ],
    experiments: [
      {
        title: "Mișcarea browniană",
        text:
          "Particule fine de polen suspendate în apă se mișcă haotic — vizualizare directă a ciocnirilor cu moleculele de apă.",
      },
      {
        title: "Difuzia parfumului",
        text:
          "Mirosul se răspândește în cameră fără ventilator, demonstrând mișcarea termică a moleculelor de aer.",
      },
      {
        title: "Balonul comprimat",
        text:
          "Un balon scufundat în apă caldă se umflă: moleculele se mișcă mai repede, presiunea crește (V/T = const).",
      },
    ],
    quiz: [
      {
        q: "Ce reprezintă numărul lui Avogadro?",
        options: [
          "Masa unui mol de substanță",
          "Numărul de particule dintr-un mol",
          "Volumul unui mol la 0 °C",
          "Energia internă a gazului",
        ],
        correct: 1,
        explain: "NA ≈ 6,022·10²³ mol⁻¹ — numărul de particule conținute într-un mol de substanță.",
      },
      {
        q: "Pentru o cantitate fixă de gaz ideal la T constantă: dacă V se înjumătățește, presiunea...",
        options: ["se înjumătățește", "rămâne aceeași", "se dublează", "scade la zero"],
        correct: 2,
        explain: "Boyle-Mariotte: pV = const, deci p × (V/2) = pV ⇒ presiunea se dublează.",
      },
      {
        q: "Energia cinetică medie de translație a unei molecule depinde de:",
        options: ["doar de presiune", "doar de volum", "doar de temperatura absolută", "doar de masa moleculei"],
        correct: 2,
        explain: "Ē_c = (3/2)kT — depinde doar de temperatura absolută T.",
      },
      {
        q: "Câți moli sunt în 88 g de CO₂ (μ = 44 g/mol)?",
        options: ["1 mol", "2 moli", "3 moli", "4 moli"],
        correct: 1,
        explain: "ν = m/μ = 88/44 = 2 moli.",
      },
    ],
  },
  {
    slug: "termodinamica",
    title: "Termodinamică",
    short: "Energie internă, lucru mecanic și principiile termodinamicii.",
    iconName: "Flame",
    color: "from-orange-500 to-rose-500",
    image:
      "https://static.prod-images.emergentagent.com/jobs/01d97d56-f43d-4cf9-be92-f049b951c79c/images/ffc375a4024d2cfb47ab8fdb13f7e7c3eb2ee91e935b37099c8b7b82d4614472.png",
    summary: [
      "Energia internă U este suma energiilor cinetice și potențiale ale moleculelor.",
      "Principiul I: ΔU = Q − L (energia se conservă).",
      "Randamentul motorului termic: η = L/Q₁ < 1 (Principiul II).",
    ],
    theory: [
      {
        heading: "Energia internă a gazului ideal",
        body:
          "Pentru un gaz ideal monoatomic: U = (3/2)νRT. Pentru gazul biatomic: U = (5/2)νRT. Energia internă depinde doar de temperatură.",
      },
      {
        heading: "Lucrul mecanic și căldura",
        body:
          "Lucrul efectuat de gaz în transformarea izobară: L = pΔV. Căldura schimbată: Q = mcΔT (substanță) sau Q = νC ΔT (gaz). În transformarea izotermă a gazului ideal: L = νRT·ln(V₂/V₁).",
      },
      {
        heading: "Principiul I al termodinamicii",
        body:
          "Variația energiei interne este egală cu căldura primită minus lucrul efectuat de sistem: ΔU = Q − L. Este principiul conservării energiei aplicat sistemelor termodinamice.",
      },
      {
        heading: "Principiul II și randamentul",
        body:
          "Nu se poate transforma integral căldura în lucru mecanic. Randamentul unui motor termic ce funcționează între sursa caldă (T₁) și rece (T₂) este: η = 1 − Q₂/Q₁, iar pentru motorul Carnot: η_Carnot = 1 − T₂/T₁.",
      },
    ],
    formulas: [
      { tex: "\\Delta U = Q - L", note: "Principiul I" },
      { tex: "U = \\tfrac{i}{2}\\,\\nu R T", note: "i — grade de libertate" },
      { tex: "L_{izobar} = p\\,\\Delta V", note: "Transformare izobară" },
      { tex: "L_{izoterm} = \\nu R T \\ln\\!\\dfrac{V_2}{V_1}", note: "Transformare izotermă" },
      { tex: "\\eta = 1 - \\dfrac{Q_2}{Q_1}", note: "Randament motor termic" },
      { tex: "\\eta_{Carnot} = 1 - \\dfrac{T_2}{T_1}", note: "Randament maxim ideal" },
    ],
    experiments: [
      {
        title: "Pompa de bicicletă încălzită",
        text:
          "La pomparea aerului, pompa se încălzește — lucru mecanic transformat în creștere de energie internă (ΔU = −L, când Q ≈ 0).",
      },
      {
        title: "Motorul termic al automobilului",
        text:
          "Arderea combustibilului eliberează Q₁; o parte devine lucru mecanic util L, restul Q₂ se pierde la mediu. Randament tipic 25–35%.",
      },
      {
        title: "Frigiderul",
        text:
          "Inversa motorului termic: consumă L pentru a transfera căldură de la T₂ (interior rece) la T₁ (exterior cald).",
      },
    ],
    quiz: [
      {
        q: "Conform principiului I al termodinamicii, ΔU = ?",
        options: ["Q + L", "Q − L", "L − Q", "Q × L"],
        correct: 1,
        explain: "ΔU = Q − L (Q primit, L efectuat de sistem).",
      },
      {
        q: "Într-o transformare izotermă a gazului ideal, ΔU este:",
        options: ["pozitiv", "negativ", "zero", "egal cu Q"],
        correct: 2,
        explain: "U depinde doar de T; dacă T = const, ΔU = 0 ⇒ Q = L.",
      },
      {
        q: "Un motor primește 1000 J și efectuează 300 J. Randamentul este:",
        options: ["10%", "30%", "70%", "300%"],
        correct: 1,
        explain: "η = L/Q₁ = 300/1000 = 0,30 = 30%.",
      },
      {
        q: "Randamentul Carnot între T₁ = 600 K și T₂ = 300 K este:",
        options: ["25%", "50%", "75%", "100%"],
        correct: 1,
        explain: "η = 1 − T₂/T₁ = 1 − 300/600 = 0,5 = 50%.",
      },
    ],
  },
  {
    slug: "stari-de-agregare",
    title: "Stări de agregare",
    short: "Solid, lichid, gaz: tranziții și călduri latente.",
    iconName: "Droplets",
    color: "from-sky-500 to-blue-600",
    image:
      "https://images.pexels.com/photos/9158999/pexels-photo-9158999.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    summary: [
      "Materia există în trei stări principale: solidă, lichidă, gazoasă (plus plasma).",
      "Trecerile între stări (topire, vaporizare, sublimare) absorb sau eliberează căldură latentă.",
      "Temperatura rămâne constantă în timpul tranzițiilor de fază.",
    ],
    theory: [
      {
        heading: "Caracteristici generale",
        body:
          "Solid: formă și volum proprii, molecule strâns legate. Lichid: volum propriu, formă variabilă, molecule mai mobile. Gaz: ocupă tot volumul disponibil, molecule libere și rapide.",
      },
      {
        heading: "Tranziții de fază",
        body:
          "Topire (solid → lichid) la temperatura de topire t_t. Vaporizare (lichid → gaz) prin evaporare sau fierbere. Sublimare (solid → gaz, ex. CO₂ solid). Procesele inverse: solidificare, condensare, desublimare.",
      },
      {
        heading: "Căldura latentă",
        body:
          "Energia necesară pentru a transforma 1 kg de substanță dintr-o stare în alta, fără modificarea temperaturii. Q = mλ (topire) sau Q = mℓ (vaporizare). Valori pentru apă: λ ≈ 334 kJ/kg, ℓ ≈ 2260 kJ/kg.",
      },
      {
        heading: "Calorimetrie",
        body:
          "Bilanțul caloric: căldura cedată = căldura primită. Q_cedat = Q_primit (sistem izolat). Pentru încălzire: Q = mcΔT, unde c este căldura specifică (apa: c = 4180 J/(kg·K)).",
      },
    ],
    formulas: [
      { tex: "Q = m c \\,\\Delta T", note: "Încălzire/răcire fără tranziție" },
      { tex: "Q_{topire} = m \\lambda", note: "Căldură latentă de topire" },
      { tex: "Q_{vap} = m \\ell", note: "Căldură latentă de vaporizare" },
      { tex: "Q_{cedat} = Q_{primit}", note: "Bilanț caloric" },
    ],
    experiments: [
      {
        title: "Topirea gheții",
        text:
          "Adaugă gheață în apă caldă; temperatura amestecului scade până când toată gheața s-a topit. Energia este consumată pentru tranziția de fază.",
      },
      {
        title: "Apa la fierbere",
        text:
          "Termometrul rămâne la 100 °C cât timp apa fierbe la presiune normală — dovada că Q se duce în transformarea de fază.",
      },
      {
        title: "Gheață carbonică",
        text:
          "CO₂ solid (gheață uscată) sublimează direct în gaz, fără a trece prin stare lichidă.",
      },
    ],
    quiz: [
      {
        q: "În timpul topirii unei substanțe pure, temperatura:",
        options: ["crește", "scade", "rămâne constantă", "oscilează"],
        correct: 2,
        explain: "Energia primită este folosită pentru tranziția de fază, nu pentru încălzire.",
      },
      {
        q: "Câtă căldură este necesară pentru topirea a 0,5 kg de gheață la 0 °C? (λ = 334 kJ/kg)",
        options: ["167 kJ", "334 kJ", "668 kJ", "84 kJ"],
        correct: 0,
        explain: "Q = mλ = 0,5 · 334 = 167 kJ.",
      },
      {
        q: "Sublimarea reprezintă trecerea:",
        options: ["lichid → solid", "solid → gaz", "gaz → lichid", "lichid → gaz"],
        correct: 1,
        explain: "Sublimarea este trecerea directă din stare solidă în stare gazoasă.",
      },
      {
        q: "Pentru apă, c = 4180 J/(kg·K). Câtă energie încălzește 1 kg de apă cu 10 °C?",
        options: ["418 J", "4180 J", "41800 J", "418000 J"],
        correct: 2,
        explain: "Q = mcΔT = 1·4180·10 = 41 800 J.",
      },
    ],
  },
  {
    slug: "electrostatica",
    title: "Electrostatică",
    short: "Sarcini electrice, forțe Coulomb și câmp electric.",
    iconName: "Zap",
    color: "from-cyan-500 to-blue-600",
    image:
      "https://images.pexels.com/photos/33574489/pexels-photo-33574489.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    summary: [
      "Există două tipuri de sarcini: pozitive și negative; ele se conservă.",
      "Forța Coulomb dintre două sarcini: F = k·q₁q₂/r².",
      "Câmpul electric E = F/q descrie influența unei sarcini asupra spațiului.",
    ],
    theory: [
      {
        heading: "Sarcina electrică",
        body:
          "Sarcina elementară: e = 1,6·10⁻¹⁹ C. Orice sarcină este multiplu întreg al lui e: q = ±n·e. Sarcina totală a unui sistem izolat se conservă.",
      },
      {
        heading: "Legea lui Coulomb",
        body:
          "Forța dintre două sarcini punctiforme în vid: F = k·|q₁q₂|/r², unde k = 1/(4πε₀) ≈ 9·10⁹ N·m²/C². Forța este de atracție pentru sarcini de semn opus și de respingere pentru sarcini de același semn.",
      },
      {
        heading: "Câmpul electric",
        body:
          "Intensitatea câmpului electric: E = F/q (vector). Câmpul produs de o sarcină punctiformă: E = k·|Q|/r². Liniile de câmp pornesc de la sarcini pozitive și se termină la sarcini negative.",
      },
      {
        heading: "Potențialul și tensiunea electrică",
        body:
          "Potențialul electric V = E_p/q = k·Q/r (sarcină punctiformă). Tensiunea (diferența de potențial): U = V_A − V_B = L_A→B/q. În câmp uniform: U = E·d.",
      },
    ],
    formulas: [
      { tex: "F = k\\,\\dfrac{|q_1 q_2|}{r^2}", note: "Legea lui Coulomb" },
      { tex: "E = \\dfrac{F}{q} = k\\,\\dfrac{|Q|}{r^2}", note: "Intensitatea câmpului" },
      { tex: "V = k\\,\\dfrac{Q}{r}", note: "Potențial electric" },
      { tex: "U = E\\cdot d", note: "Câmp uniform" },
      { tex: "L = q\\,U", note: "Lucrul forței electrice" },
    ],
    experiments: [
      {
        title: "Bagheta electrizată",
        text:
          "O baghetă de plastic frecată cu lână atrage bucățele mici de hârtie — efect al sarcinii statice acumulate.",
      },
      {
        title: "Generatorul Van de Graaff",
        text:
          "Acumulează sarcină pe o sferă metalică; părul se ridică datorită respingerii dintre fire încărcate cu același semn.",
      },
      {
        title: "Fulgerul",
        text:
          "Norii se încarcă diferit; când diferența de potențial e suficientă, aerul devine conductor și apare descărcarea — fulgerul.",
      },
    ],
    quiz: [
      {
        q: "Forța Coulomb este invers proporțională cu:",
        options: ["distanța r", "r²", "r³", "produsul sarcinilor"],
        correct: 1,
        explain: "F ∝ 1/r².",
      },
      {
        q: "Două sarcini de +2 μC și −2 μC, aflate la 1 m, se:",
        options: ["resping", "atrag", "nu interacționează", "anulează"],
        correct: 1,
        explain: "Sarcini de semn opus se atrag.",
      },
      {
        q: "Intensitatea câmpului electric într-un punct e definită ca:",
        options: ["E = q·F", "E = F/q", "E = q/F", "E = qF²"],
        correct: 1,
        explain: "E = F/q (raportul forței asupra unei sarcini de probă pozitive).",
      },
      {
        q: "Într-un câmp uniform de E = 100 V/m, tensiunea pe o distanță de 0,5 m este:",
        options: ["20 V", "50 V", "100 V", "200 V"],
        correct: 1,
        explain: "U = E·d = 100·0,5 = 50 V.",
      },
    ],
  },
  {
    slug: "curent-electric",
    title: "Curent electric",
    short: "Intensitate, tensiune, rezistență și legea lui Ohm.",
    iconName: "Plug",
    color: "from-yellow-400 to-amber-500",
    image:
      "https://static.prod-images.emergentagent.com/jobs/01d97d56-f43d-4cf9-be92-f049b951c79c/images/b65c8db0d7ff5f3975ab0ec78b4a0c02ac1d976aa63a61489de97853476ffd37.png",
    summary: [
      "Curentul electric este mișcarea ordonată a purtătorilor de sarcină.",
      "Legea lui Ohm: U = I·R; pentru un circuit complet: I = E/(R + r).",
      "Puterea disipată: P = U·I = I²R = U²/R.",
    ],
    theory: [
      {
        heading: "Intensitatea curentului",
        body:
          "I = ΔQ/Δt — sarcina care trece printr-o secțiune transversală în unitatea de timp. Unitate: 1 A = 1 C/s.",
      },
      {
        heading: "Legea lui Ohm",
        body:
          "Pentru o porțiune de circuit: U = I·R, unde R = ρ·ℓ/S este rezistența unui conductor (ρ — rezistivitate, ℓ — lungime, S — secțiune). Pentru circuit complet cu sursă (E, r): I = E/(R+r).",
      },
      {
        heading: "Gruparea rezistorilor",
        body:
          "În serie: R_eq = R₁ + R₂ + … (același I, U se împarte). În paralel: 1/R_eq = 1/R₁ + 1/R₂ + … (aceeași U, I se împarte). În serie tensiunile se adună, în paralel se adună inversele rezistențelor.",
      },
      {
        heading: "Lucrul și puterea curentului",
        body:
          "Lucrul: L = U·I·t. Puterea: P = U·I = I²R = U²/R. Energia electrică: W = P·t (kWh în electrocasnice). Efectul Joule-Lenz: Q = I²Rt.",
      },
    ],
    formulas: [
      { tex: "I = \\dfrac{\\Delta Q}{\\Delta t}", note: "Intensitatea curentului" },
      { tex: "U = I\\,R", note: "Legea lui Ohm (porțiune)" },
      { tex: "I = \\dfrac{E}{R + r}", note: "Circuit complet" },
      { tex: "R = \\rho\\,\\dfrac{\\ell}{S}", note: "Rezistența conductorului" },
      { tex: "P = U I = I^2 R = \\dfrac{U^2}{R}", note: "Puterea electrică" },
      { tex: "Q = I^2 R\\,t", note: "Efectul Joule-Lenz" },
    ],
    experiments: [
      {
        title: "Bec + baterie",
        text:
          "Schimbând tensiunea bateriei observi că intensitatea curentului prin bec crește proporțional (legea lui Ohm).",
      },
      {
        title: "Rezistori în serie/paralel",
        text:
          "Două becuri identice în serie luminează mai slab decât în paralel — în paralel U pe fiecare e mai mare, deci P mai mare.",
      },
      {
        title: "Siguranța fuzibilă",
        text:
          "La curenți mari (I²Rt mare) firul se topește — protejează circuitul de incendiu (efect Joule-Lenz).",
      },
    ],
    quiz: [
      {
        q: "Un rezistor de 10 Ω alimentat la 20 V conduce un curent de:",
        options: ["0,5 A", "2 A", "10 A", "200 A"],
        correct: 1,
        explain: "I = U/R = 20/10 = 2 A.",
      },
      {
        q: "Două rezistoare de 6 Ω legate în paralel au rezistența echivalentă:",
        options: ["12 Ω", "6 Ω", "3 Ω", "0,5 Ω"],
        correct: 2,
        explain: "1/R = 1/6 + 1/6 = 2/6 ⇒ R = 3 Ω.",
      },
      {
        q: "Puterea consumată de un bec de 220 V și 100 W reprezintă:",
        options: ["energie pe secundă", "tensiunea totală", "rezistența firelor", "intensitatea de scurtcircuit"],
        correct: 0,
        explain: "Puterea = energia consumată în unitatea de timp (1 W = 1 J/s).",
      },
      {
        q: "Sursa cu E = 12 V, r = 1 Ω, conectată la R = 5 Ω generează un curent de:",
        options: ["1 A", "2 A", "2,4 A", "12 A"],
        correct: 1,
        explain: "I = E/(R+r) = 12/(5+1) = 2 A.",
      },
    ],
  },
];

export const getChapter = (slug) => chapters.find((c) => c.slug === slug);
