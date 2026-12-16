// Hulpfuncties om vormen om te zetten naar punten (0..100 coördinaten)
function circlePoints(cx, cy, r, segments = 36) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

function ovalPoints(cx, cy, rx, ry, segments = 36) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return pts;
}

function arcPoints(cx, cy, r, startDeg, endDeg, segments = 20) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const deg = startDeg + ((endDeg - startDeg) * i) / segments;
    const rad = (deg * Math.PI) / 180;
    pts.push([cx + Math.cos(rad) * r, cy + Math.sin(rad) * r]);
  }
  return pts;
}

function rectPoints(x, y, w, h) {
  return [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
    [x, y],
  ];
}

const DRAWING_TEMPLATES = [
  // --- KUNST ---
  {
    id: "mona-lisa",
    name: "Mona Lisa",
    category: "Kunst",
    steps: [
      {
        text: "Teken de schilderijlijst",
        strokes: [
          rectPoints(16, 10, 68, 80),
          rectPoints(22, 16, 56, 68),
        ],
      },
      {
        text: "Teken het gezicht en het lange haar",
        strokes: [
          ovalPoints(50, 38, 10, 13),
          [[38, 40], [38, 30], [44, 22], [56, 22], [62, 30], [62, 40]],
          [[38, 38], [34, 58], [40, 60]],
          [[62, 38], [66, 58], [60, 60]],
        ],
      },
      {
        text: "Teken de schouders, jurk en gevouwen handen",
        strokes: [
          [[32, 84], [34, 62], [44, 54], [56, 54], [66, 62], [68, 84]],
          ovalPoints(50, 74, 10, 5),
        ],
      },
      {
        text: "Teken de oogjes, neus en mysterieuze glimlach",
        strokes: [
          circlePoints(46, 36, 1.5, 10),
          circlePoints(54, 36, 1.5, 10),
          [[50, 36], [50, 41]],
          arcPoints(50, 42, 4.5, 15, 165, 12),
        ],
      },
    ],
  },
  {
    id: "kroon",
    name: "Kroon",
    category: "Kunst",
    steps: [
      {
        text: "Teken de onderkant van de kroon",
        strokes: [rectPoints(20, 64, 60, 12)],
      },
      {
        text: "Teken de vijf punten omhoog",
        strokes: [
          [[20, 64], [14, 32], [32, 48], [50, 22], [68, 48], [86, 32], [80, 64]],
        ],
      },
      {
        text: "Teken bolletjes op alle punten",
        strokes: [
          circlePoints(14, 29, 3.5, 14),
          circlePoints(50, 19, 4, 14),
          circlePoints(86, 29, 3.5, 14),
        ],
      },
      {
        text: "Teken edelstenen op de kroon",
        strokes: [
          circlePoints(50, 70, 3.5, 14),
          circlePoints(34, 70, 2.8, 12),
          circlePoints(66, 70, 2.8, 12),
        ],
      },
    ],
  },

  // --- SPULLEN & TECH ---
  {
    id: "computer",
    name: "Computer",
    category: "Spullen & Tech",
    steps: [
      {
        text: "Teken het beeldscherm (monitor)",
        strokes: [
          rectPoints(18, 18, 64, 42),
          rectPoints(23, 23, 54, 32),
        ],
      },
      {
        text: "Teken de standaard onder het scherm",
        strokes: [
          [[44, 60], [44, 70]],
          [[56, 60], [56, 70]],
          [[34, 70], [66, 70]],
        ],
      },
      {
        text: "Teken het toetsenbord en de toetsen",
        strokes: [
          [[16, 86], [22, 76], [72, 76], [78, 86], [16, 86]],
          [[26, 80], [68, 80]],
          [[24, 83], [70, 83]],
        ],
      },
      {
        text: "Teken de muis rechts naast het toetsenbord",
        strokes: [
          ovalPoints(86, 81, 5, 7),
          [[86, 74], [86, 79]],
        ],
      },
    ],
  },
  {
    id: "telefoon",
    name: "Telefoon",
    category: "Spullen & Tech",
    steps: [
      {
        text: "Teken de rechthoek van de telefoon",
        strokes: [rectPoints(30, 12, 40, 76)],
      },
      {
        text: "Teken het grote scherm binnenin",
        strokes: [rectPoints(34, 20, 32, 56)],
      },
      {
        text: "Teken de speaker boven en knop onder",
        strokes: [
          [[44, 16], [56, 16]],
          circlePoints(50, 82, 3, 14),
        ],
      },
      {
        text: "Teken app-icoontjes op het scherm",
        strokes: [
          rectPoints(38, 26, 9, 9),
          rectPoints(53, 26, 9, 9),
          rectPoints(38, 41, 9, 9),
          rectPoints(53, 41, 9, 9),
        ],
      },
    ],
  },
  {
    id: "camera",
    name: "Camera",
    category: "Spullen & Tech",
    steps: [
      {
        text: "Teken de behuizing van de camera",
        strokes: [rectPoints(16, 32, 68, 44)],
      },
      {
        text: "Teken de bovenkant met de flitser",
        strokes: [
          [[34, 32], [38, 22], [62, 22], [66, 32]],
          rectPoints(22, 26, 8, 6),
        ],
      },
      {
        text: "Teken de grote lens in het midden",
        strokes: [
          circlePoints(50, 54, 15, 28),
          circlePoints(50, 54, 9, 22),
        ],
      },
      {
        text: "Teken de glans en het knopje",
        strokes: [
          circlePoints(46, 50, 2.5, 12),
          circlePoints(74, 42, 3, 12),
        ],
      },
    ],
  },
  {
    id: "bed",
    name: "Bed",
    category: "Spullen & Tech",
    steps: [
      {
        text: "Teken het hoofdeinde en voeteneinde",
        strokes: [
          rectPoints(14, 34, 8, 44),
          rectPoints(78, 48, 8, 30),
        ],
      },
      {
        text: "Teken het matras en de bedrand",
        strokes: [
          rectPoints(22, 54, 56, 14),
          [[14, 68], [86, 68]],
        ],
      },
      {
        text: "Teken het kussen links",
        strokes: [ovalPoints(32, 49, 9, 5)],
      },
      {
        text: "Teken de deken over het bed",
        strokes: [
          [[42, 54], [42, 66], [78, 66], [78, 54]],
          [[42, 54], [78, 54]],
        ],
      },
    ],
  },
  {
    id: "stoel",
    name: "Stoel",
    category: "Spullen & Tech",
    steps: [
      {
        text: "Teken de rugleuning van de stoel",
        strokes: [rectPoints(30, 16, 36, 34)],
      },
      {
        text: "Teken de zitting schuin naar voren",
        strokes: [[[30, 50], [66, 50], [74, 60], [26, 60], [30, 50]]],
      },
      {
        text: "Teken de voorste twee poten",
        strokes: [
          [[28, 60], [28, 86]],
          [[72, 60], [72, 86]],
        ],
      },
      {
        text: "Teken de achterste twee poten",
        strokes: [
          [[34, 60], [34, 80]],
          [[64, 60], [64, 80]],
        ],
      },
    ],
  },
  {
    id: "lamp",
    name: "Lamp",
    category: "Spullen & Tech",
    steps: [
      {
        text: "Teken de lampenkap bovenaan",
        strokes: [[[32, 20], [68, 20], [78, 46], [22, 46], [32, 20]]],
      },
      {
        text: "Teken de steel naar beneden",
        strokes: [
          [[47, 46], [47, 78]],
          [[53, 46], [53, 78]],
        ],
      },
      {
        text: "Teken de ronde voet onderaan",
        strokes: [ovalPoints(50, 81, 18, 5)],
      },
      {
        text: "Teken het trektouwtje en lichtstraaltjes",
        strokes: [
          [[58, 46], [58, 58]],
          circlePoints(58, 60, 2, 10),
          [[28, 52], [22, 60]],
          [[72, 52], [78, 60]],
        ],
      },
    ],
  },
  {
    id: "gitaar",
    name: "Gitaar",
    category: "Spullen & Tech",
    steps: [
      {
        text: "Teken de klankkast (als een acht)",
        strokes: [
          ovalPoints(50, 70, 20, 16),
          ovalPoints(50, 50, 14, 11),
        ],
      },
      {
        text: "Teken het ronde klankgat",
        strokes: [circlePoints(50, 56, 6, 18)],
      },
      {
        text: "Teken de lange hals en de kop",
        strokes: [
          rectPoints(46, 16, 8, 24),
          rectPoints(44, 8, 12, 8),
        ],
      },
      {
        text: "Teken de snaren en stemsleutels",
        strokes: [
          [[48, 16], [48, 72]],
          [[52, 16], [52, 72]],
          [[42, 72], [58, 72]],
        ],
      },
    ],
  },

  // --- GEBOUWEN ---
  {
    id: "huis",
    name: "Huis",
    category: "Gebouwen",
    steps: [
      {
        text: "Teken een groot vierkant voor de muren",
        strokes: [rectPoints(24, 44, 52, 42)],
      },
      {
        text: "Teken een driehoekig dak bovenop",
        strokes: [[[20, 44], [50, 16], [80, 44]]],
      },
      {
        text: "Teken de deur en het raam",
        strokes: [
          rectPoints(34, 62, 14, 24),
          rectPoints(56, 54, 14, 14),
        ],
      },
      {
        text: "Teken de schoorsteen en het raamkruis",
        strokes: [
          [[64, 28], [64, 16], [72, 16], [72, 36]],
          [[63, 54], [63, 68]],
          [[56, 61], [70, 61]],
        ],
      },
    ],
  },
  {
    id: "flatgebouw",
    name: "Flatgebouw",
    category: "Gebouwen",
    steps: [
      {
        text: "Teken een hoog smal gebouw",
        strokes: [rectPoints(28, 18, 44, 70)],
      },
      {
        text: "Teken het dak en de antenne",
        strokes: [
          rectPoints(34, 12, 32, 6),
          [[50, 12], [50, 4]],
        ],
      },
      {
        text: "Teken drie rijen ramen",
        strokes: [
          rectPoints(34, 26, 10, 10),
          rectPoints(56, 26, 10, 10),
          rectPoints(34, 42, 10, 10),
          rectPoints(56, 42, 10, 10),
          rectPoints(34, 58, 10, 10),
          rectPoints(56, 58, 10, 10),
        ],
      },
      {
        text: "Teken de grote ingang beneden",
        strokes: [
          rectPoints(42, 74, 16, 14),
          [[50, 74], [50, 88]],
        ],
      },
    ],
  },
  {
    id: "kasteel",
    name: "Kasteel",
    category: "Gebouwen",
    steps: [
      {
        text: "Teken de kasteelmuur en zijtorens",
        strokes: [
          rectPoints(28, 44, 44, 42),
          rectPoints(14, 30, 14, 56),
          rectPoints(72, 30, 14, 56),
        ],
      },
      {
        text: "Teken puntdaken op de torens",
        strokes: [
          [[12, 30], [21, 14], [30, 30]],
          [[70, 30], [79, 14], [88, 30]],
        ],
      },
      {
        text: "Teken kantelen bovenop de muur",
        strokes: [
          [[32, 44], [32, 38], [40, 38], [40, 44], [46, 44], [46, 38], [54, 38], [54, 44], [60, 44], [60, 38], [68, 38], [68, 44]],
        ],
      },
      {
        text: "Teken de kasteelpoort en vlaggen",
        strokes: [
          [[42, 86], [42, 66], [50, 58], [58, 66], [58, 86]],
          [[21, 14], [21, 8], [28, 11], [21, 14]],
          [[79, 14], [79, 8], [86, 11], [79, 14]],
        ],
      },
    ],
  },
  {
    id: "eiffeltoren",
    name: "Eiffeltoren",
    category: "Gebouwen",
    steps: [
      {
        text: "Teken de hoge puntige torenvorm",
        strokes: [
          [[46, 12], [38, 54], [22, 86]],
          [[54, 12], [62, 54], [78, 86]],
          [[46, 12], [54, 12]],
          [[50, 4], [50, 12]],
        ],
      },
      {
        text: "Teken de twee verdiepingen (balkons)",
        strokes: [
          rectPoints(36, 54, 28, 5),
          rectPoints(42, 36, 16, 4),
        ],
      },
      {
        text: "Teken de grote boog onderaan",
        strokes: [
          arcPoints(50, 86, 16, 180, 360, 18),
          [[22, 86], [34, 86]],
          [[66, 86], [78, 86]],
        ],
      },
      {
        text: "Teken kruislijnen op de toren",
        strokes: [
          [[42, 40], [58, 54]],
          [[58, 40], [42, 54]],
          [[38, 59], [62, 72]],
          [[62, 59], [38, 72]],
        ],
      },
    ],
  },
  {
    id: "vuurtoren",
    name: "Vuurtoren",
    category: "Gebouwen",
    steps: [
      {
        text: "Teken de toren die schuin omhoog loopt",
        strokes: [
          [[34, 84], [40, 32], [60, 32], [66, 84], [34, 84]],
        ],
      },
      {
        text: "Teken het lichthuis en dakje bovenop",
        strokes: [
          rectPoints(40, 20, 20, 12),
          [[38, 20], [50, 10], [62, 20]],
        ],
      },
      {
        text: "Teken de strepen en deur",
        strokes: [
          [[38, 48], [62, 48]],
          [[36, 66], [64, 66]],
          rectPoints(46, 72, 8, 12),
        ],
      },
      {
        text: "Teken lichtstralen en golfjes",
        strokes: [
          [[36, 24], [16, 18]],
          [[36, 28], [16, 34]],
          [[64, 24], [84, 18]],
          [[64, 28], [84, 34]],
        ],
      },
    ],
  },

  // --- DIEREN ---
  {
    id: "kat",
    name: "Kat",
    category: "Dieren",
    steps: [
      {
        text: "Teken een groot rondje voor het hoofd",
        strokes: [circlePoints(50, 54, 26)],
      },
      {
        text: "Teken twee puntige oortjes bovenop",
        strokes: [
          [[28, 38], [24, 14], [43, 29]],
          [[57, 29], [76, 14], [72, 38]],
        ],
      },
      {
        text: "Teken de oogjes en het neusje",
        strokes: [
          circlePoints(40, 48, 3.2, 16),
          circlePoints(60, 48, 3.2, 16),
          [[46, 56], [54, 56], [50, 61], [46, 56]],
        ],
      },
      {
        text: "Teken de mond en de snorharen",
        strokes: [
          arcPoints(46, 62, 4, 10, 170, 12),
          arcPoints(54, 62, 4, 10, 170, 12),
          [[16, 52], [33, 55]],
          [[15, 60], [33, 59]],
          [[67, 55], [84, 52]],
          [[67, 59], [85, 60]],
        ],
      },
    ],
  },
  {
    id: "hond",
    name: "Hond",
    category: "Dieren",
    steps: [
      {
        text: "Teken het ronde hoofd van de hond",
        strokes: [circlePoints(50, 50, 24)],
      },
      {
        text: "Teken twee lange hangende oren",
        strokes: [
          ovalPoints(24, 54, 7, 16),
          ovalPoints(76, 54, 7, 16),
        ],
      },
      {
        text: "Teken de ogen en de grote neus",
        strokes: [
          circlePoints(41, 44, 3, 14),
          circlePoints(59, 44, 3, 14),
          ovalPoints(50, 55, 6, 4),
        ],
      },
      {
        text: "Teken de mond en een vlek om het oog",
        strokes: [
          arcPoints(46, 62, 4, 10, 170, 12),
          arcPoints(54, 62, 4, 10, 170, 12),
          circlePoints(41, 44, 8, 18),
        ],
      },
    ],
  },
  {
    id: "olifant",
    name: "Olifant",
    category: "Dieren",
    steps: [
      {
        text: "Teken het grote lijf en het hoofd",
        strokes: [
          ovalPoints(56, 56, 26, 20),
          circlePoints(32, 44, 14, 24),
        ],
      },
      {
        text: "Teken de lange slurf en het grote oor",
        strokes: [
          [[20, 44], [12, 58], [18, 68], [24, 62]],
          ovalPoints(40, 44, 9, 13),
        ],
      },
      {
        text: "Teken de dikke poten onderaan",
        strokes: [
          rectPoints(36, 70, 10, 16),
          rectPoints(64, 70, 10, 16),
        ],
      },
      {
        text: "Teken het oogje en het staartje",
        strokes: [
          circlePoints(28, 40, 2.2, 12),
          [[82, 56], [88, 66]],
        ],
      },
    ],
  },
  {
    id: "schildpad",
    name: "Schildpad",
    category: "Dieren",
    steps: [
      {
        text: "Teken het grote bolle schild",
        strokes: [
          arcPoints(48, 64, 26, 180, 360, 24),
          [[22, 64], [74, 64]],
        ],
      },
      {
        text: "Teken het kopje rechts en staartje links",
        strokes: [
          circlePoints(82, 56, 9, 20),
          [[22, 62], [12, 64], [22, 66]],
        ],
      },
      {
        text: "Teken de pootjes onder het schild",
        strokes: [
          rectPoints(28, 64, 10, 12),
          rectPoints(58, 64, 10, 12),
        ],
      },
      {
        text: "Teken vakjes op het schild en het oogje",
        strokes: [
          circlePoints(48, 52, 8, 18),
          [[48, 38], [48, 44]],
          [[34, 52], [40, 52]],
          [[56, 52], [62, 52]],
          circlePoints(85, 54, 2, 12),
        ],
      },
    ],
  },
  {
    id: "kikker",
    name: "Kikker",
    category: "Dieren",
    steps: [
      {
        text: "Teken het brede hoofd van de kikker",
        strokes: [ovalPoints(50, 54, 28, 18)],
      },
      {
        text: "Teken twee grote bolle ogen bovenop",
        strokes: [
          circlePoints(34, 34, 9, 20),
          circlePoints(66, 34, 9, 20),
        ],
      },
      {
        text: "Teken de pupillen en een brede lach",
        strokes: [
          circlePoints(34, 34, 3.5, 14),
          circlePoints(66, 34, 3.5, 14),
          arcPoints(50, 52, 16, 15, 165, 16),
        ],
      },
      {
        text: "Teken de voorpootjes onderaan",
        strokes: [
          [[36, 70], [32, 82]],
          [[64, 70], [68, 82]],
        ],
      },
    ],
  },
  {
    id: "vis",
    name: "Vis",
    category: "Dieren",
    steps: [
      {
        text: "Teken een ovaal voor het lijf",
        strokes: [ovalPoints(46, 52, 28, 18)],
      },
      {
        text: "Teken de staart aan de rechterkant",
        strokes: [[[72, 52], [90, 36], [90, 68], [72, 52]]],
      },
      {
        text: "Teken een vin bovenop en onderaan",
        strokes: [
          [[40, 34], [48, 20], [56, 35]],
          [[44, 70], [50, 80], [56, 69]],
        ],
      },
      {
        text: "Teken het oog, de mond en bubbels",
        strokes: [
          circlePoints(30, 47, 3.5, 16),
          arcPoints(23, 55, 5, -20, 70, 10),
          circlePoints(13, 38, 3, 14),
          circlePoints(10, 26, 4.5, 14),
        ],
      },
    ],
  },
  {
    id: "vlinder",
    name: "Vlinder",
    category: "Dieren",
    steps: [
      {
        text: "Teken het smalle lijfje en het hoofd",
        strokes: [
          ovalPoints(50, 56, 4.5, 22),
          circlePoints(50, 30, 5.5, 18),
        ],
      },
      {
        text: "Teken de twee grote bovenvleugels",
        strokes: [
          [[46, 46], [16, 24], [14, 48], [45, 56]],
          [[54, 46], [84, 24], [86, 48], [55, 56]],
        ],
      },
      {
        text: "Teken de twee ondervleugels",
        strokes: [
          [[46, 58], [20, 64], [26, 82], [47, 70]],
          [[54, 58], [80, 64], [74, 82], [53, 70]],
        ],
      },
      {
        text: "Teken voelsprieten en stippen op de vleugels",
        strokes: [
          [[47, 25], [38, 13]],
          [[53, 25], [62, 13]],
          circlePoints(28, 40, 5, 16),
          circlePoints(72, 40, 5, 16),
        ],
      },
    ],
  },
  {
    id: "vogel",
    name: "Vogel",
    category: "Dieren",
    steps: [
      {
        text: "Teken het lijf en het kopje",
        strokes: [
          ovalPoints(52, 58, 22, 15),
          circlePoints(34, 38, 12, 24),
        ],
      },
      {
        text: "Teken de snavel en het oogje",
        strokes: [
          [[22, 36], [11, 41], [23, 44]],
          circlePoints(31, 36, 2.5, 14),
        ],
      },
      {
        text: "Teken de vleugel en de staart",
        strokes: [
          arcPoints(54, 56, 12, 10, 175, 16),
          [[73, 54], [90, 42], [88, 58], [74, 60]],
        ],
      },
      {
        text: "Teken twee pootjes onderaan",
        strokes: [
          [[46, 73], [46, 86]],
          [[41, 86], [51, 86]],
          [[58, 73], [58, 86]],
          [[53, 86], [63, 86]],
        ],
      },
    ],
  },

  // --- VOERTUIGEN ---
  {
    id: "auto",
    name: "Auto",
    category: "Voertuigen",
    steps: [
      {
        text: "Teken de onderkant van de auto",
        strokes: [[[14, 66], [14, 48], [86, 48], [86, 66], [14, 66]]],
      },
      {
        text: "Teken het dak en de twee ramen",
        strokes: [
          [[28, 48], [36, 28], [66, 28], [74, 48]],
          [[50, 28], [50, 48]],
        ],
      },
      {
        text: "Teken twee grote wielen onderaan",
        strokes: [
          circlePoints(30, 68, 10, 24),
          circlePoints(70, 68, 10, 24),
        ],
      },
      {
        text: "Teken de velgen, koplamp en deurgreep",
        strokes: [
          circlePoints(30, 68, 4, 16),
          circlePoints(70, 68, 4, 16),
          rectPoints(14, 52, 6, 6),
          [[53, 54], [60, 54]],
        ],
      },
    ],
  },
  {
    id: "trein",
    name: "Trein",
    category: "Voertuigen",
    steps: [
      {
        text: "Teken de voorkant en de cabine van de trein",
        strokes: [
          rectPoints(18, 44, 44, 24),
          rectPoints(54, 24, 26, 44),
        ],
      },
      {
        text: "Teken de schoorsteen en het raam",
        strokes: [
          rectPoints(26, 26, 10, 18),
          rectPoints(60, 30, 14, 14),
        ],
      },
      {
        text: "Teken drie wielen onder de trein",
        strokes: [
          circlePoints(28, 74, 8, 22),
          circlePoints(48, 74, 8, 22),
          circlePoints(70, 74, 8, 22),
        ],
      },
      {
        text: "Teken rookwolkjes uit de schoorsteen",
        strokes: [
          circlePoints(28, 18, 5, 16),
          circlePoints(20, 12, 6.5, 16),
        ],
      },
    ],
  },
  {
    id: "fiets",
    name: "Fiets",
    category: "Voertuigen",
    steps: [
      {
        text: "Teken de twee grote fietswielen",
        strokes: [
          circlePoints(24, 68, 15, 24),
          circlePoints(76, 68, 15, 24),
        ],
      },
      {
        text: "Teken het frame tussen de wielen",
        strokes: [
          [[24, 68], [46, 68], [62, 44], [38, 44], [24, 68]],
          [[46, 68], [38, 44]],
          [[76, 68], [60, 34]],
        ],
      },
      {
        text: "Teken het zadel en het stuur",
        strokes: [
          [[38, 44], [36, 36]],
          [[30, 36], [42, 36]],
          [[54, 34], [66, 34]],
        ],
      },
      {
        text: "Teken de trappers in het midden",
        strokes: [
          circlePoints(46, 68, 4, 14),
          [[46, 68], [46, 76]],
        ],
      },
    ],
  },
  {
    id: "boot",
    name: "Boot",
    category: "Voertuigen",
    steps: [
      {
        text: "Teken de romp van de boot",
        strokes: [[[16, 60], [84, 60], [72, 78], [28, 78], [16, 60]]],
      },
      {
        text: "Teken de lange mast omhoog",
        strokes: [[[50, 60], [50, 16]]],
      },
      {
        text: "Teken twee grote zeilen",
        strokes: [
          [[50, 18], [24, 54], [50, 54]],
          [[50, 22], [74, 54], [50, 54]],
        ],
      },
      {
        text: "Teken golven onder de boot",
        strokes: [
          [[12, 82], [24, 78], [36, 82], [48, 78], [60, 82], [72, 78], [86, 82]],
        ],
      },
    ],
  },
  {
    id: "vliegtuig",
    name: "Vliegtuig",
    category: "Voertuigen",
    steps: [
      {
        text: "Teken de romp van het vliegtuig",
        strokes: [ovalPoints(50, 50, 34, 10)],
      },
      {
        text: "Teken de twee vleugels",
        strokes: [
          [[42, 42], [54, 18], [62, 18], [54, 42]],
          [[42, 58], [54, 82], [62, 82], [54, 58]],
        ],
      },
      {
        text: "Teken de staart achteraan",
        strokes: [[[78, 46], [88, 28], [92, 28], [84, 50]]],
      },
      {
        text: "Teken het voorraam en de kleine raampjes",
        strokes: [
          [[24, 44], [18, 50], [26, 50]],
          circlePoints(36, 50, 2.5, 12),
          circlePoints(46, 50, 2.5, 12),
          circlePoints(56, 50, 2.5, 12),
          circlePoints(66, 50, 2.5, 12),
        ],
      },
    ],
  },
  {
    id: "raket",
    name: "Raket",
    category: "Voertuigen",
    steps: [
      {
        text: "Teken het lichaam van de raket",
        strokes: [[[38, 72], [38, 36], [62, 36], [62, 72], [38, 72]]],
      },
      {
        text: "Teken de spitse punt bovenop",
        strokes: [[[38, 36], [50, 12], [62, 36]]],
      },
      {
        text: "Teken de twee vinnen aan de zijkant",
        strokes: [
          [[38, 56], [24, 74], [38, 72]],
          [[62, 56], [76, 74], [62, 72]],
        ],
      },
      {
        text: "Teken een rond raampje en vuur onderaan",
        strokes: [
          circlePoints(50, 48, 7, 20),
          [[42, 72], [46, 88], [50, 78], [54, 88], [58, 72]],
        ],
      },
    ],
  },

  // --- ETEN & NATUUR ---
  {
    id: "bloem",
    name: "Bloem",
    category: "Eten & Natuur",
    steps: [
      {
        text: "Teken een rondje in het midden",
        strokes: [circlePoints(50, 36, 10, 24)],
      },
      {
        text: "Teken de bloemblaadjes eromheen",
        strokes: [
          circlePoints(50, 20, 8, 20),
          circlePoints(65, 31, 8, 20),
          circlePoints(59, 49, 8, 20),
          circlePoints(41, 49, 8, 20),
          circlePoints(35, 31, 8, 20),
        ],
      },
      {
        text: "Teken de steel recht naar beneden",
        strokes: [[[50, 46], [50, 88]]],
      },
      {
        text: "Teken twee blaadjes aan de steel",
        strokes: [
          [[50, 68], [32, 60], [36, 72], [50, 68]],
          [[50, 74], [68, 66], [64, 78], [50, 74]],
        ],
      },
    ],
  },
  {
    id: "boom",
    name: "Boom",
    category: "Eten & Natuur",
    steps: [
      {
        text: "Teken de dikke boomstam",
        strokes: [
          [[42, 86], [44, 52]],
          [[58, 86], [56, 52]],
          [[38, 86], [62, 86]],
        ],
      },
      {
        text: "Teken de grote groene kruin",
        strokes: [
          circlePoints(50, 34, 20, 26),
          circlePoints(34, 42, 14, 20),
          circlePoints(66, 42, 14, 20),
        ],
      },
      {
        text: "Teken takken in de stam",
        strokes: [
          [[46, 56], [38, 46]],
          [[54, 56], [62, 46]],
        ],
      },
      {
        text: "Teken appels in de boom",
        strokes: [
          circlePoints(42, 32, 3.5, 14),
          circlePoints(58, 36, 3.5, 14),
          circlePoints(48, 46, 3.5, 14),
        ],
      },
    ],
  },
  {
    id: "zonwolk",
    name: "Zon & Wolk",
    category: "Eten & Natuur",
    steps: [
      {
        text: "Teken een rondje voor de zon",
        strokes: [circlePoints(62, 36, 16, 26)],
      },
      {
        text: "Teken de zonnestralen",
        strokes: [
          [[62, 12], [62, 17]],
          [[80, 18], [76, 22]],
          [[86, 36], [81, 36]],
          [[79, 53], [75, 49]],
          [[44, 18], [48, 22]],
        ],
      },
      {
        text: "Teken een wolk voor de zon",
        strokes: [
          [
            [22, 72],
            [16, 66],
            [20, 54],
            [32, 48],
            [42, 42],
            [56, 48],
            [64, 58],
            [62, 72],
            [22, 72],
          ],
        ],
      },
      {
        text: "Teken een vrolijk gezichtje op de zon",
        strokes: [
          circlePoints(57, 32, 2, 12),
          circlePoints(67, 32, 2, 12),
          arcPoints(62, 37, 6, 15, 165, 12),
        ],
      },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    category: "Eten & Natuur",
    steps: [
      {
        text: "Teken een grote driehoek voor de pizzapunt",
        strokes: [[[50, 86], [20, 22], [80, 22], [50, 86]]],
      },
      {
        text: "Teken de dikke korst bovenaan",
        strokes: [
          arcPoints(50, 22, 30, 195, 345, 16),
          [[20, 22], [22, 16]],
          [[80, 22], [78, 16]],
        ],
      },
      {
        text: "Teken plakjes salami op de pizza",
        strokes: [
          circlePoints(44, 38, 6, 18),
          circlePoints(58, 48, 5.5, 18),
          circlePoints(48, 64, 5, 18),
        ],
      },
      {
        text: "Teken kleine stukjes kaas en basilicum",
        strokes: [
          rectPoints(54, 30, 5, 3),
          rectPoints(36, 48, 5, 3),
          circlePoints(52, 56, 2, 10),
        ],
      },
    ],
  },
  {
    id: "taart",
    name: "Taart",
    category: "Eten & Natuur",
    steps: [
      {
        text: "Teken de onderste laag van de taart",
        strokes: [rectPoints(20, 56, 60, 26)],
      },
      {
        text: "Teken de bovenste laag en de schaal",
        strokes: [
          rectPoints(30, 36, 40, 20),
          [[12, 82], [88, 82]],
        ],
      },
      {
        text: "Teken kaarsjes bovenop de taart",
        strokes: [
          rectPoints(38, 22, 4, 14),
          rectPoints(48, 20, 4, 16),
          rectPoints(58, 22, 4, 14),
        ],
      },
      {
        text: "Teken vlammetjes en slingers glazuur",
        strokes: [
          circlePoints(40, 17, 2.5, 12),
          circlePoints(50, 15, 2.5, 12),
          circlePoints(60, 17, 2.5, 12),
          [[20, 64], [30, 70], [40, 64], [50, 70], [60, 64], [70, 70], [80, 64]],
        ],
      },
    ],
  },
];
