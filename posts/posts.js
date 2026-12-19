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
    name: "Seyed Farbod Farjadi",
    graphName: "Farbod",
    role: "M.Sc. Student in Polymer Chemistry at University of Tehran",
    initials: "SFF",
    bio: "Interested in nanotechnology, organic synthesis, polymer science, and polymer engineering, with a focus on micromotors and nanomotors for drug delivery applications.",
    topics: ["Nanotechnology", "Organic Synthesis", "Polymer Science", "Polymer Engineering"],
    specialties: [
      "Nanotechnology",
      "Organic Synthesis",
      "Polymer Science",
      "Polymer Engineering",
      "Micromotors",
      "Nanomotors",
      "Drug Delivery Applications"
    ],
    linkedin: "https://www.linkedin.com/in/farbodfarjadi/"
  },
  {
    id: "saeed",
    name: "Saeed Abdollahpour Aroshaki",
    graphName: "Saeed",
    role: "M.Sc. Student in Organic Chemistry at Tarbiat Modares University",
    initials: "SAA",
    bio: "Research interests include Organic Synthesis, Electrochemical Organic Synthesis, Photochemical Reactions, and Catalysis. Also interested in Biochemistry, particularly Synthetic Chemical Biology and Peptide Engineering.",
    topics: ["Organic Synthesis", "Electrochemistry", "Photochemistry", "Catalysis", "Biochemistry"],
    specialties: [
      "Organic Synthesis",
      "Electrochemical Organic Synthesis",
      "Photochemical Reactions",
      "Catalysis",
      "Biochemistry",
      "Synthetic Chemical Biology",
      "Peptide Engineering"
    ],
    linkedin: "https://www.linkedin.com/in/saeed-abdollahpour-9a900137a?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
  },
  {
    id: "mohammad",
    name: "Seyed Mohammad Naseri",
    graphName: "Mohammad",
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
    graphName: "Kiarash",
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

window.POSTS = [];
