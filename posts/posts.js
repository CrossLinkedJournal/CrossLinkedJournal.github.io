/* ============================================================
   CrossLinked — content index
   ------------------------------------------------------------
   TEXT lives here and in posts/*.md  →  committed to GitHub.
   MEDIA lives in Google Drive        →  referenced by file ID.

   To add media from Drive:
     1. Upload the photo or clip to Google Drive.
     2. Right-click → Share → "Anyone with the link can view".
     3. Copy the ID out of the share link:
          https://drive.google.com/file/d/1AbCdEfGhIjKlMnOp/view
                                            ^^^^^^^^^^^^^^^ this part
     4. Paste it as the `drive` value below (or in a post's Markdown
        as {{drive-image: ID | caption | 1600}} / {{drive-video: ID | caption}}).

   A post with no `drive` id still looks finished: the site draws a
   generated network diagram for it in the house palette.
   ============================================================ */

window.WRITERS = [
  {
    id: "farbod",
    name: "Farbod Farjadi",
    role: "M.Sc. Student in Polymer Chemistry",
    initials: "FF",
    bio: "Writes on polymer physics, gelation and the rheology of networks.",
    topics: ["Polymer Physics", "Rheology"]
  },
  {
    id: "saeed",
    name: "Saeed Abdollahpour",
    role: "M.Sc. Student in Organic Chemistry",
    initials: "SA",
    bio: "Writes on organic synthesis, catalysis and how reactions behave at scale.",
    topics: ["Organic Synthesis", "Processing"]
  },
  {
    id: "mohammad",
    name: "Seyed Mohammad Naseri",
    role: "M.Sc. Student in Applied Chemistry at Kharazmi University",
    initials: "SMN",
    bio: "Research focus on Polymer Science and Membrane Technology, particularly the fabrication, modification, and characterization of polymeric membranes for gas separation applications. Currently interested in mixed-matrix membranes (MMMs), polymer blending, and the development of functional materials to enhance gas permeability and separation selectivity.",
    topics: ["Processing", "Bio-based"],
    specialties: [
      "Polymer Science",
      "Membrane Technology",
      "Polymeric Membrane Fabrication",
      "Membrane Modification",
      "Membrane Characterization",
      "Gas Separation",
      "Mixed-Matrix Membranes (MMMs)",
      "Polymer Blending",
      "Functional Materials",
      "Gas Permeability",
      "Separation Selectivity"
    ]
  },
  {
    id: "kiarash",
    name: "Kiarash Kiaahmadi Delijani",
    role: "M.Sc. Student in Physical Chemistry at University of Tehran",
    initials: "KK",
    bio: "Interested in Computational Chemistry, particularly Molecular Dynamics (MD) Simulations, Molecular Docking, and Quantum Simulations. Also interested in Artificial Intelligence and Machine Learning, especially their applications in computational chemistry and molecular modeling.",
    topics: ["Characterisation", "Electrochemistry"],
    specialties: [
      "Computational Chemistry",
      "Molecular Dynamics (MD) Simulations",
      "Molecular Docking",
      "Quantum Simulations",
      "Artificial Intelligence",
      "Machine Learning",
      "Molecular Modeling"
    ],
    linkedin: "https://www.linkedin.com/in/kiarash-kiaahmadi?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  }
];

/* Guest writers appear in the "Guest Writers" panel on The Network page
   and nowhere else: no graph node, no byline. Add an entry with the same
   shape as a WRITERS entry, e.g.

   window.GUEST_WRITERS = [
     {
       id: "guest-name",
       name: "Full Name",
       role: "Affiliation, one line",
       initials: "FN"
     }
   ];
*/
window.GUEST_WRITERS = [];

window.POSTS = [
  {
    slug: "the-gel-point",
    title: "The gel point is a kind of accident",
    deck: "Nothing dramatic happens to a molecule at gelation. The liquid simply stops being able to flow, all at once, and the reason is arithmetic rather than chemistry.",
    topic: "Polymer Physics",
    authors: ["farbod", "saeed"],
    date: "2026-12-11",
    read: 9,
    featured: true,
    keywords: ["gel point", "Flory", "percolation", "crosslinking", "epoxy", "branching", "conversion"],
    cover: {
      drive: "",
      alt: "A clear epoxy disc backlit, with the faint shadow of a stir bar frozen inside it",
      caption: "A poured epoxy disc, one day old. The stir bar was not supposed to stay in."
    }
  },
  {
    slug: "dsc-has-a-personality",
    title: "DSC has a personality, and it is nervous",
    deck: "The glass transition is not a temperature. It is a rate, pretending to be a temperature, measured by an instrument that is quietly arguing with itself.",
    topic: "Characterisation",
    authors: ["kiarash"],
    date: "2026-12-04",
    read: 8,
    keywords: ["DSC", "glass transition", "Tg", "heating rate", "enthalpy relaxation", "thermal analysis", "calibration"],
    cover: {
      drive: "",
      alt: "A differential scanning calorimeter open on a bench, sample pans in a row",
      caption: "Four pans, one of them crimped badly. The bad one will be in every plot for a month."
    }
  },
  {
    slug: "tie-chains",
    title: "Why every plastic bag tears along one line",
    deck: "Look at a torn carrier bag and you are looking at a structural record of how the film was drawn. The tear is not a failure of the material. It is a map of it.",
    topic: "Polymer Physics",
    authors: ["farbod", "mohammad"],
    date: "2026-11-27",
    read: 6,
    keywords: ["tie chains", "polyethylene", "film", "tear", "orientation", "crazing", "blown film", "machine direction"],
    cover: {
      drive: "",
      alt: "Macro photograph of a torn polyethylene film edge lit against a dark background",
      caption: "A blown LDPE film, torn slowly by hand. The fringe is drawn material."
    }
  },
  {
    slug: "the-extruder-is-a-reactor",
    title: "The extruder is a reactor you cannot see into",
    deck: "Everyone treats the extruder as a pipe with a heater on it. It is a continuous reactor with a residence time distribution, and the distribution is the whole story.",
    topic: "Processing",
    authors: ["mohammad"],
    date: "2026-11-20",
    read: 10,
    keywords: ["extrusion", "twin-screw", "residence time distribution", "degradation", "scale-up", "compounding", "reactive extrusion"],
    cover: {
      drive: "",
      alt: "The open barrel of a twin-screw extruder with screws pulled out for inspection",
      caption: "Screws pulled for inspection. The dark ring near the die is where the trouble lives."
    }
  },
  {
    slug: "one-catalyst-two-prices",
    title: "One catalyst, two prices",
    deck: "The same organotin compound that makes a polyurethane foam cure in ninety seconds will also make a regulator write you a letter. What the alternatives cost, honestly.",
    topic: "Organic Synthesis",
    authors: ["saeed"],
    date: "2026-11-13",
    read: 9,
    keywords: ["organotin", "dibutyltin dilaurate", "catalysis", "polyurethane", "PLA", "ring-opening polymerization", "stannous octoate", "REACH"],
    cover: {
      drive: "",
      alt: "Two small vials of pale yellow catalyst on a lab bench under warm light",
      caption: "Stannous octoate, left, and a bismuth neodecanoate substitute, right."
    }
  },
  {
    slug: "lignin-is-a-puzzle",
    title: "Lignin is not waste, it is a puzzle somebody took apart",
    deck: "About a third of what a tree is made of gets burned for heat. The chemistry to do better has existed for decades. The problem is that the bonds are not all the same bond.",
    topic: "Bio-based",
    authors: ["mohammad", "saeed"],
    date: "2026-11-06",
    read: 11,
    keywords: ["lignin", "kraft", "beta-O-4", "reductive catalytic fractionation", "biorefinery", "aromatic", "depolymerisation"],
    cover: {
      drive: "",
      alt: "Dark brown kraft lignin powder in a glass dish beside a pale wood chip",
      caption: "Kraft lignin, dried. The colour is conjugated fragments, not dirt."
    }
  },
  {
    slug: "conductive-polymers",
    title: "Conductive polymers have an unhappy adolescence",
    deck: "Forty years after the Nobel, a conductive polymer still wants to be a metal and still behaves like a wet sponge. The gap between those two things is where the field actually lives.",
    topic: "Electrochemistry",
    authors: ["kiarash"],
    date: "2026-10-30",
    read: 7,
    keywords: ["PEDOT:PSS", "polyaniline", "doping", "conductivity", "stability", "electrochromic", "bipolaron"],
    cover: {
      drive: "",
      alt: "A pale blue PEDOT:PSS film spin-coated on glass, catching a reflection",
      caption: "PEDOT:PSS on glass. The film is thinner than the wavelength of the light reflecting off it."
    }
  }
];
