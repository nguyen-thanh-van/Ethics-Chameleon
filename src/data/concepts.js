// Ethik-Chamäleon — Konzeptdaten (Deutsch)
// Positionen (x,z) im Raum. Raum ist ca. 50x50m, zentriert auf (0,0). Boden y=0.
export const CONCEPTS = [
  {
    id: "alignment",
    name: "Alignment Problem",
    zone: "Roboterarm & verfehlte Zielscheibe",
    riddle: "Wo ein Roboterarm knapp am Ziel vorbeizeigt.",
    color: 0x9aa3ad, // metallic grau
    pos: { x: -18, z: -14 },
    pose: "stand",
    definition:
      "Das Alignment Problem beschreibt die Herausforderung, KI-Systeme so zu gestalten, dass ihre Ziele und Verhaltensweisen mit menschlichen Werten und Absichten übereinstimmen. Eine KI, die ein Ziel wörtlich, aber nicht im beabsichtigten Sinn verfolgt, kann unbeabsichtigten Schaden anrichten.",
    why:
      "Der Roboter „zielt\" knapp daneben — genau wie eine KI, deren Ziele nicht mit unseren Werten ausgerichtet (aligned) sind.",
  },
  {
    id: "boundary",
    name: "Boundary Critique",
    zone: "Grenze zweier Bodenbeläge / Absperrung",
    riddle: "Genau auf der Linie zwischen zwei Bodenbelägen, halb drinnen, halb draußen.",
    color: 0xd9c7a3, // wird zweifarbig gemacht
    color2: 0x6b7d55,
    pos: { x: 0, z: -22.5 }, // auf der Grenze am Rand
    pose: "stand",
    twoTone: true,
    definition:
      "Boundary Critique (Grenzkritik, u.a. Werner Ulrich) fragt, wer und was bei Entscheidungen und Systemanalysen ein- oder ausgeschlossen wird. Jede Systemgrenze ist eine Wertentscheidung: Wessen Interessen zählen, wessen werden ignoriert?",
    why:
      "Die Figur sitzt buchstäblich auf der Grenze — und macht sichtbar, dass jede Grenzziehung entscheidet, wer dazugehört und wer nicht.",
  },
  {
    id: "capabilities",
    name: "Capabilities Approach",
    zone: "Regal mit Werkzeug, Büchern & Leiter",
    riddle: "An einem Regal voller Werkzeuge, Bücher und einer Leiter.",
    color: 0x8a5a2b, // holzton
    pos: { x: 18, z: -18 },
    pose: "stand",
    definition:
      "Der Capabilities Approach (Amartya Sen, Martha Nussbaum) bewertet Gerechtigkeit danach, welche realen Möglichkeiten (Verwirklichungschancen) Menschen haben, das Leben zu führen, das sie wertschätzen — nicht nur nach Ressourcen oder Einkommen.",
    why:
      "Werkzeuge, Bücher, Leiter: Es zählt nicht, was man besitzt, sondern was man damit tun und werden kann.",
  },
  {
    id: "dark",
    name: "Dark Enlightenment",
    zone: "Dunkle Ecke hinter dem schwarzen Thron",
    riddle: "In der dunkelsten Ecke, hinter einem thronartigen schwarzen Sessel.",
    color: 0x161618, // fast schwarz
    pos: { x: -21, z: 21 },
    pose: "crouch",
    definition:
      "Dark Enlightenment (neoreaktionäre Bewegung, u.a. Nick Land, Curtis Yarvin) ist eine antidemokratische Strömung, die Aufklärungswerte wie Gleichheit und Demokratie ablehnt und autoritäre, technokratische Herrschaftsformen — etwa Staaten als Unternehmen mit CEO — befürwortet.",
    why:
      "Im Schatten hinter dem Thron: eine Ideologie, die das Licht der Aufklärung umkehrt und Macht statt Gleichheit will.",
  },
  {
    id: "democracy",
    name: "Digital Democracy",
    zone: "Wahlkabine mit Urne & Bildschirm",
    riddle: "In der Wahlkabine neben der Wahlurne mit Bildschirm.",
    color: 0x3a5b8c, // vorhangblau
    pos: { x: -6, z: 18 },
    pose: "stand",
    definition:
      "Digital Democracy umfasst die Nutzung digitaler Technologien für demokratische Teilhabe — von Online-Petitionen über E-Voting bis zu Bürgerplattformen. Sie birgt Chancen für mehr Beteiligung, aber auch Risiken wie Manipulation, Desinformation und Ausschluss.",
    why:
      "Die Wahlkabine ist der Kern der Demokratie — hier verschmilzt sie mit dem Digitalen (E-Voting-Bildschirm).",
  },
  {
    id: "extractivism",
    name: "Digital Extractivism",
    zone: "Server-Mine mit Erzhaufen & Förderband",
    riddle: "In der Mine-Ecke zwischen Serverschränken und Erzhaufen.",
    color: 0x5c5148, // gestein
    pos: { x: 20, z: 20 },
    pose: "curl",
    definition:
      "Digital Extractivism beschreibt die Ausbeutung von Daten, Aufmerksamkeit, Arbeit und natürlichen Ressourcen (z.B. Lithium, seltene Erden, Energie) durch digitale Konzerne — analog zum kolonialen Rohstoffabbau. Wert wird „extrahiert\" und ungleich verteilt.",
    why:
      "Server als Mine: Daten und Rohstoffe werden abgebaut wie Erz — und die Figur ist selbst zur Ressource geworden.",
  },
  {
    id: "gvv",
    name: "Giving Voice to Values",
    zone: "Rednerpult mit Mikrofon & Bühne",
    riddle: "Am Rednerpult mit Mikrofon und Megafon, vor einer kleinen Bühne.",
    color: 0x7a4a24, // holz pult
    pos: { x: 6, z: 18 },
    pose: "stand",
    definition:
      "Giving Voice to Values (Mary C. Gentile) ist ein Ansatz der Ethik-Bildung, der nicht fragt „Was ist richtig?\", sondern „Wie setze ich das, was ich für richtig halte, wirksam um?\". Im Zentrum stehen das Üben von Stimme, Argumenten und Handlungsskripten gegen Wertekonflikte.",
    why:
      "Am Mikrofon: Werte zu haben reicht nicht — man muss ihnen eine Stimme geben.",
  },
  {
    id: "metarel",
    name: "Meta-relationality",
    zone: "Netz aus gespannten Fäden",
    riddle: "Mitten in einem Netz aus gespannten Fäden, das Objekte verbindet.",
    color: 0xc94f7c, // fadenfarbe (magenta/rot)
    pos: { x: 0, z: 0 },
    pose: "stand",
    definition:
      "Meta-Relationalität versteht alles Sein als grundlegend relational: Menschen, Natur, Technologie und Wissen existieren nur in Beziehungen und gegenseitiger Abhängigkeit. Ethik bedeutet hier, Verantwortung für das Beziehungsgeflecht zu übernehmen, statt Einzelinteressen zu optimieren.",
    why:
      "Die Figur ist ein Knoten im Netz — sie existiert nur durch ihre Verbindungen, wie alles in einer relationalen Welt.",
  },
  {
    id: "metacrisis",
    name: "Metacrisis",
    zone: "Umgestürzte Dominosteine & kippender Globus",
    riddle: "Zwischen umgestürzten Dominosteinen und einem kippenden Globus.",
    color: 0xdad4c8, // dominostein weiß-beige
    pos: { x: 12, z: 0 },
    pose: "lie",
    definition:
      "Die Metacrisis bezeichnet die Verflechtung und gegenseitige Verstärkung multipler Krisen — Klima, Biodiversität, Demokratie, mentale Gesundheit, Technologie. Sie ist keine Einzelkrise, sondern eine Krise der zugrunde liegenden Denk-, Wert- und Steuerungssysteme.",
    why:
      "Ein fallender Stein stößt den nächsten an — Krisen, die sich gegenseitig auslösen und verstärken.",
  },
  {
    id: "ambition",
    name: "Moral Ambition",
    zone: "Siegertreppchen mit Pokal & Leiter",
    riddle: "Ganz oben auf einem hohen Siegertreppchen neben dem goldenen Pokal.",
    color: 0xd4af37, // gold
    pos: { x: -13, z: 0 },
    pose: "stand",
    elevated: 1.7, // steht erhöht auf dem Podest
    definition:
      "Moral Ambition (Rutger Bregman) fordert, beruflichen Ehrgeiz nicht auf Status und Gehalt, sondern auf die drängendsten Probleme der Welt zu richten. Talent ist eine Verantwortung: „Erfolg\" soll daran gemessen werden, wie viel Gutes man bewirkt.",
    why:
      "Ganz oben, aber neben dem Pokal: Ehrgeiz ja — doch die Trophäe ist das Gute, das man bewirkt, nicht der Status.",
  },
  {
    id: "planetary",
    name: "Planetary Boundaries",
    zone: "Gewächshaus mit neun konzentrischen Ringen",
    riddle: "Im Gewächshaus, in der Mitte von neun konzentrischen Ringen.",
    color: 0x4a8c3a, // blattgrün
    pos: { x: 18, z: 8 },
    pose: "stand",
    definition:
      "Das Konzept der Planetaren Grenzen (Rockström et al.) definiert neun ökologische Belastungsgrenzen der Erde (u.a. Klima, Biodiversität, Landnutzung), innerhalb derer die Menschheit sicher handeln kann. Mehrere Grenzen sind bereits überschritten.",
    why:
      "Die Figur bleibt innerhalb der Ringe — wer die neun Grenzen verlässt, gefährdet den sicheren Handlungsraum der Menschheit.",
  },
  {
    id: "responsible",
    name: "Responsible Innovation",
    zone: "Werkstatt mit Prototyp & Not-Aus",
    riddle: "In der Werkstatt neben Schutzbrille, Checkliste und Not-Aus-Schalter.",
    color: 0xe8781e, // warnwesten-orange
    pos: { x: -18, z: 12 },
    pose: "stand",
    definition:
      "Responsible (Research and) Innovation gestaltet Forschung und Technik antizipativ, reflexiv, inklusiv und responsiv: Folgen werden vorausgedacht, Betroffene einbezogen und Kurskorrekturen ermöglicht — Verantwortung wird in den Innovationsprozess selbst eingebaut.",
    why:
      "Prototyp plus Not-Aus und Checkliste: Innovation mit eingebauter Vorsicht, Reflexion und Umkehrbarkeit.",
  },
  {
    id: "techno",
    name: "Techno-Optimism",
    zone: "Neon-Ecke mit Rakete & „THE FUTURE IS NOW\"",
    riddle: "In der glänzendsten Ecke, neben einer startbereiten Spielzeugrakete.",
    color: 0xdfeaf2, // chrom / neon-hell
    pos: { x: -20, z: -21 },
    pose: "stand",
    metallic: true,
    definition:
      "Techno-Optimismus ist die Überzeugung, dass technologischer Fortschritt der zentrale Motor für Wohlstand und Problemlösung ist (zugespitzt in Andreessens „Techno-Optimist Manifesto\"). Kritiker warnen, dass er soziale und ökologische Kosten sowie Machtfragen ausblendet.",
    why:
      "Alles glänzt und zeigt nach oben — der Glaube, Technik löse jedes Problem, übersieht gern die Schatten hinter dem Glanz.",
  },
];
