/* JEETrack — Canonical 59-day schedule & 55-unit syllabus data (single source of truth) */
export const APP_ID = "jeetrack-2027";
export const EXAM_DATE_PARTS = [2027, 0, 22];      // Jan 22, 2027
export const SYLLABUS_DEADLINE_PARTS = [2027, 0, 7]; // Jan 7, 2027
export const BUFFER_START_ISO = "2027-01-08";

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCqIsIL_SFksIZ5E0Y_P31p-DudYefAUY8",
  authDomain: "jeetrack-2027.firebaseapp.com",
  projectId: "jeetrack-2027",
  storageBucket: "jeetrack-2027.firebasestorage.app",
  messagingSenderId: "1023551552513",
  appId: "1:1023551552513:web:7f7945a86555fb3ea95400",
  measurementId: "G-6R76Z9FHXL"
};

export const SCHEDULE_DATA = [
  {
    "dayNum": 1,
    "date": "2026-11-24",
    "dow": "Tue",
    "week": "Week 1",
    "maths": "Sets, Relations & Functions",
    "physics": "Units & Measurements + Experimental Skills",
    "chem": "POC: Some Basic Concepts in Chemistry",
    "links": {
      "maths": [
        "math-1"
      ],
      "physics": [
        "phy-1",
        "phy-20"
      ],
      "chem": [
        "poc-1"
      ]
    }
  },
  {
    "dayNum": 2,
    "date": "2026-11-25",
    "dow": "Wed",
    "week": "Week 1",
    "maths": "Quadratic Equations & Complex Numbers",
    "physics": "Kinematics (1D & 2D)",
    "chem": "POC: Atomic Structure",
    "links": {
      "maths": [
        "math-2"
      ],
      "physics": [
        "phy-2"
      ],
      "chem": [
        "poc-2"
      ]
    }
  },
  {
    "dayNum": 3,
    "date": "2026-11-26",
    "dow": "Thu",
    "week": "Week 1",
    "maths": "Matrices & Determinants",
    "physics": "Laws of Motion",
    "chem": "IOC: Classification of Elements & Periodicity",
    "links": {
      "maths": [
        "math-3"
      ],
      "physics": [
        "phy-3"
      ],
      "chem": [
        "ioc-9"
      ]
    }
  },
  {
    "dayNum": 4,
    "date": "2026-11-27",
    "dow": "Fri",
    "week": "Week 1",
    "maths": "Matrices & Determinants (Contd.)",
    "physics": "Work, Energy & Power",
    "chem": "IOC/POC: Chemical Bonding & Molecular Structure",
    "links": {
      "maths": [
        "math-3"
      ],
      "physics": [
        "phy-4"
      ],
      "chem": [
        "poc-3"
      ]
    }
  },
  {
    "dayNum": 5,
    "date": "2026-11-28",
    "dow": "Sat",
    "week": "Week 1",
    "maths": "Sequence & Series",
    "physics": "Rotational Motion (Part 1: COM & Torque)",
    "chem": "OC: Purification & Characterisation + GOC (Part 1)",
    "links": {
      "maths": [
        "math-6"
      ],
      "physics": [
        "phy-5"
      ],
      "chem": [
        "oc-13",
        "oc-14"
      ]
    }
  },
  {
    "dayNum": 6,
    "date": "2026-11-29",
    "dow": "Sun",
    "week": "Week 1",
    "maths": "Weekly Revision + Backlog Clearance",
    "physics": "Weekly Revision + 1 Part-Test",
    "chem": "NCERT Revision (Units 1–3, 9, 13–14)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 7,
    "date": "2026-11-30",
    "dow": "Mon",
    "week": "Week 1",
    "maths": "Permutations & Combinations",
    "physics": "Rotational Motion (Part 2: MOI & Rolling)",
    "chem": "OC: Some Basic Principles of Organic Chemistry (GOC Part 2)",
    "links": {
      "maths": [
        "math-4"
      ],
      "physics": [
        "phy-5"
      ],
      "chem": [
        "oc-14"
      ]
    }
  },
  {
    "dayNum": 8,
    "date": "2026-12-01",
    "dow": "Tue",
    "week": "Week 2",
    "maths": "Binomial Theorem",
    "physics": "Gravitation",
    "chem": "POC: Chemical Thermodynamics",
    "links": {
      "maths": [
        "math-5"
      ],
      "physics": [
        "phy-6"
      ],
      "chem": [
        "poc-4"
      ]
    }
  },
  {
    "dayNum": 9,
    "date": "2026-12-02",
    "dow": "Wed",
    "week": "Week 2",
    "maths": "Trigonometry & Inverse Trig Functions",
    "physics": "Properties of Solids & Liquids (Solids/Fluids)",
    "chem": "POC: Solutions",
    "links": {
      "maths": [
        "math-14"
      ],
      "physics": [
        "phy-7"
      ],
      "chem": [
        "poc-5"
      ]
    }
  },
  {
    "dayNum": 10,
    "date": "2026-12-03",
    "dow": "Thu",
    "week": "Week 2",
    "maths": "Limit, Continuity & Differentiability",
    "physics": "Properties of Solids & Liquids (Thermal/Heat)",
    "chem": "IOC: p-Block Elements (Group 13 & 14)",
    "links": {
      "maths": [
        "math-7"
      ],
      "physics": [
        "phy-7"
      ],
      "chem": [
        "ioc-10"
      ]
    }
  },
  {
    "dayNum": 11,
    "date": "2026-12-04",
    "dow": "Fri",
    "week": "Week 2",
    "maths": "Differentiation & Applications (AOD - Part 1)",
    "physics": "Thermodynamics",
    "chem": "IOC: p-Block Elements (Group 15 to 18)",
    "links": {
      "maths": [
        "math-7"
      ],
      "physics": [
        "phy-8"
      ],
      "chem": [
        "ioc-10"
      ]
    }
  },
  {
    "dayNum": 12,
    "date": "2026-12-05",
    "dow": "Sat",
    "week": "Week 2",
    "maths": "Applications of Derivatives (AOD - Part 2)",
    "physics": "Kinetic Theory of Gases (KTG)",
    "chem": "OC: Hydrocarbons (Alkanes & Alkenes)",
    "links": {
      "maths": [
        "math-7"
      ],
      "physics": [
        "phy-9"
      ],
      "chem": [
        "oc-15"
      ]
    }
  },
  {
    "dayNum": 13,
    "date": "2026-12-06",
    "dow": "Sun",
    "week": "Week 2",
    "maths": "Weekly Revision + Backlog Clearance",
    "physics": "Weekly Revision + 1 Part-Test",
    "chem": "NCERT Revision (Units 4–5, 10, 15)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 14,
    "date": "2026-12-07",
    "dow": "Mon",
    "week": "Week 2",
    "maths": "Indefinite Integration",
    "physics": "Oscillations (SHM)",
    "chem": "OC: Hydrocarbons (Alkynes & Aromatic)",
    "links": {
      "maths": [
        "math-8"
      ],
      "physics": [
        "phy-10"
      ],
      "chem": [
        "oc-15"
      ]
    }
  },
  {
    "dayNum": 15,
    "date": "2026-12-08",
    "dow": "Tue",
    "week": "Week 3",
    "maths": "Definite Integration & Properties",
    "physics": "Waves & Sound",
    "chem": "POC: Equilibrium (Chemical Equilibrium)",
    "links": {
      "maths": [
        "math-8"
      ],
      "physics": [
        "phy-10"
      ],
      "chem": [
        "poc-6"
      ]
    }
  },
  {
    "dayNum": 16,
    "date": "2026-12-09",
    "dow": "Wed",
    "week": "Week 3",
    "maths": "Area Under Curves",
    "physics": "Electrostatics (Coulomb's Law, Field & Gauss)",
    "chem": "POC: Equilibrium (Ionic Equilibrium)",
    "links": {
      "maths": [
        "math-8"
      ],
      "physics": [
        "phy-11"
      ],
      "chem": [
        "poc-6"
      ]
    }
  },
  {
    "dayNum": 17,
    "date": "2026-12-10",
    "dow": "Thu",
    "week": "Week 3",
    "maths": "Differential Equations",
    "physics": "Electrostatics (Potential & Capacitors)",
    "chem": "IOC: d- and f-Block Elements",
    "links": {
      "maths": [
        "math-9"
      ],
      "physics": [
        "phy-11"
      ],
      "chem": [
        "ioc-11"
      ]
    }
  },
  {
    "dayNum": 18,
    "date": "2026-12-11",
    "dow": "Fri",
    "week": "Week 3",
    "maths": "Straight Lines",
    "physics": "Current Electricity (Circuits & Kirchhoff)",
    "chem": "IOC: Coordination Compounds (Part 1)",
    "links": {
      "maths": [
        "math-10"
      ],
      "physics": [
        "phy-12"
      ],
      "chem": [
        "ioc-12"
      ]
    }
  },
  {
    "dayNum": 19,
    "date": "2026-12-12",
    "dow": "Sat",
    "week": "Week 3",
    "maths": "Circles",
    "physics": "Current Electricity (Instruments & Bridges)",
    "chem": "IOC: Coordination Compounds (Part 2)",
    "links": {
      "maths": [
        "math-10"
      ],
      "physics": [
        "phy-12"
      ],
      "chem": [
        "ioc-12"
      ]
    }
  },
  {
    "dayNum": 20,
    "date": "2026-12-13",
    "dow": "Sun",
    "week": "Week 3",
    "maths": "Weekly Revision + Backlog Clearance",
    "physics": "Weekly Revision + 1 Part-Test",
    "chem": "NCERT Revision (Units 6, 11–12)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 21,
    "date": "2026-12-14",
    "dow": "Mon",
    "week": "Week 3",
    "maths": "Conic Sections: Parabola",
    "physics": "Magnetic Effects of Current (Biot-Savart & Ampere)",
    "chem": "OC: Organic Compounds Containing Halogens",
    "links": {
      "maths": [
        "math-10"
      ],
      "physics": [
        "phy-13"
      ],
      "chem": [
        "oc-16"
      ]
    }
  },
  {
    "dayNum": 22,
    "date": "2026-12-15",
    "dow": "Tue",
    "week": "Week 4",
    "maths": "Conic Sections: Ellipse & Hyperbola",
    "physics": "Magnetism & Matter",
    "chem": "POC: Redox Reactions & Electrochemistry (Part 1)",
    "links": {
      "maths": [
        "math-10"
      ],
      "physics": [
        "phy-13"
      ],
      "chem": [
        "poc-7"
      ]
    }
  },
  {
    "dayNum": 23,
    "date": "2026-12-16",
    "dow": "Wed",
    "week": "Week 4",
    "maths": "Vector Algebra (Part 1)",
    "physics": "Electromagnetic Induction (EMI)",
    "chem": "POC: Electrochemistry (Part 2)",
    "links": {
      "maths": [
        "math-12"
      ],
      "physics": [
        "phy-14"
      ],
      "chem": [
        "poc-7"
      ]
    }
  },
  {
    "dayNum": 24,
    "date": "2026-12-17",
    "dow": "Thu",
    "week": "Week 4",
    "maths": "Vector Algebra (Part 2)",
    "physics": "Alternating Current (AC)",
    "chem": "OC: Alcohols, Phenols & Ethers (Part 1)",
    "links": {
      "maths": [
        "math-12"
      ],
      "physics": [
        "phy-14"
      ],
      "chem": [
        "oc-17"
      ]
    }
  },
  {
    "dayNum": 25,
    "date": "2026-12-18",
    "dow": "Fri",
    "week": "Week 4",
    "maths": "Three-Dimensional Geometry (Lines & Angles)",
    "physics": "Electromagnetic Waves",
    "chem": "OC: Alcohols, Phenols & Ethers (Part 2)",
    "links": {
      "maths": [
        "math-11"
      ],
      "physics": [
        "phy-15"
      ],
      "chem": [
        "oc-17"
      ]
    }
  },
  {
    "dayNum": 26,
    "date": "2026-12-19",
    "dow": "Sat",
    "week": "Week 4",
    "maths": "Three-Dimensional Geometry (Skew Lines & Distance)",
    "physics": "Ray Optics (Reflection & Refraction)",
    "chem": "OC: Aldehydes & Ketones",
    "links": {
      "maths": [
        "math-11"
      ],
      "physics": [
        "phy-16"
      ],
      "chem": [
        "oc-17"
      ]
    }
  },
  {
    "dayNum": 27,
    "date": "2026-12-20",
    "dow": "Sun",
    "week": "Week 4",
    "maths": "Weekly Revision + Backlog Clearance",
    "physics": "Weekly Revision + 1 Full-Length Mock",
    "chem": "NCERT Revision (Units 7, 16–17)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 28,
    "date": "2026-12-21",
    "dow": "Mon",
    "week": "Week 4",
    "maths": "Statistics",
    "physics": "Ray Optics (Prisms & Optical Instruments)",
    "chem": "OC: Carboxylic Acids",
    "links": {
      "maths": [
        "math-13"
      ],
      "physics": [
        "phy-16"
      ],
      "chem": [
        "oc-17"
      ]
    }
  },
  {
    "dayNum": 29,
    "date": "2026-12-22",
    "dow": "Tue",
    "week": "Week 5",
    "maths": "Probability (Conditional & Bayes' Theorem)",
    "physics": "Wave Optics (Interference & YDSE)",
    "chem": "POC: Chemical Kinetics (Part 1)",
    "links": {
      "maths": [
        "math-13"
      ],
      "physics": [
        "phy-16"
      ],
      "chem": [
        "poc-8"
      ]
    }
  },
  {
    "dayNum": 30,
    "date": "2026-12-23",
    "dow": "Wed",
    "week": "Week 5",
    "maths": "Probability (Distributions)",
    "physics": "Wave Optics (Diffraction & Polarization)",
    "chem": "POC: Chemical Kinetics (Part 2)",
    "links": {
      "maths": [
        "math-13"
      ],
      "physics": [
        "phy-16"
      ],
      "chem": [
        "poc-8"
      ]
    }
  },
  {
    "dayNum": 31,
    "date": "2026-12-24",
    "dow": "Thu",
    "week": "Week 5",
    "maths": "Maths Consolidation: Calculus Mixed PYQs",
    "physics": "Dual Nature of Matter & Radiation",
    "chem": "OC: Organic Compounds Containing Nitrogen (Amines)",
    "links": {
      "maths": [
        "math-7",
        "math-8"
      ],
      "physics": [
        "phy-17"
      ],
      "chem": [
        "oc-18"
      ]
    }
  },
  {
    "dayNum": 32,
    "date": "2026-12-25",
    "dow": "Fri",
    "week": "Week 5",
    "maths": "Maths Consolidation: Coordinate Geometry PYQs",
    "physics": "Atoms",
    "chem": "OC: Diazonium Salts & Biomolecules (Part 1)",
    "links": {
      "maths": [
        "math-10"
      ],
      "physics": [
        "phy-18"
      ],
      "chem": [
        "oc-18",
        "oc-19"
      ]
    }
  },
  {
    "dayNum": 33,
    "date": "2026-12-26",
    "dow": "Sat",
    "week": "Week 5",
    "maths": "Maths Consolidation: Vectors & 3D PYQs",
    "physics": "Nuclei",
    "chem": "OC: Biomolecules (Part 2)",
    "links": {
      "maths": [
        "math-11",
        "math-12"
      ],
      "physics": [
        "phy-18"
      ],
      "chem": [
        "oc-19"
      ]
    }
  },
  {
    "dayNum": 34,
    "date": "2026-12-27",
    "dow": "Sun",
    "week": "Week 5",
    "maths": "Weekly Revision + Backlog Clearance",
    "physics": "Weekly Revision + 1 Full-Length Mock",
    "chem": "NCERT Revision (Units 8, 18–19)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 35,
    "date": "2026-12-28",
    "dow": "Mon",
    "week": "Week 5",
    "maths": "Maths Consolidation: Algebra Mixed PYQs",
    "physics": "Electronic Devices (Semiconductors & Logic Gates)",
    "chem": "IOC/OC: Practical Chemistry (Salt Analysis & Organic Tests)",
    "links": {
      "maths": [],
      "physics": [
        "phy-19"
      ],
      "chem": [
        "ioc-20",
        "oc-20"
      ]
    }
  },
  {
    "dayNum": 36,
    "date": "2026-12-29",
    "dow": "Tue",
    "week": "Week 6",
    "maths": "Dedicated Buffer Day: Spilled-over Maths Topics",
    "physics": "Dedicated Buffer Day: Spilled-over Physics Topics",
    "chem": "Dedicated Buffer Day: Spilled-over Chemistry Topics",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 37,
    "date": "2026-12-30",
    "dow": "Wed",
    "week": "Week 6",
    "maths": "Dedicated Buffer Day: Spilled-over Maths Topics",
    "physics": "Dedicated Buffer Day: Spilled-over Physics Topics",
    "chem": "Dedicated Buffer Day: Spilled-over Chemistry Topics",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 38,
    "date": "2026-12-31",
    "dow": "Thu",
    "week": "Week 6",
    "maths": "Dedicated Buffer Day: Final Syllabus Lock-in",
    "physics": "Dedicated Buffer Day: Final Syllabus Lock-in",
    "chem": "Dedicated Buffer Day: Final Syllabus Lock-in",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 39,
    "date": "2027-01-01",
    "dow": "Fri",
    "week": "Week 6",
    "maths": "Top 50 NTA 2025/2026 PYQs (Algebra & Calculus)",
    "physics": "Rapid Formula Sweep + Top 50 NTA PYQs",
    "chem": "NCERT Highlighted Lines Sweep (IOC)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 40,
    "date": "2027-01-02",
    "dow": "Sat",
    "week": "Week 6",
    "maths": "Top 50 NTA 2025/2026 PYQs (Conics & Vectors/3D)",
    "physics": "Rapid Formula Sweep + Top 50 NTA PYQs",
    "chem": "NCERT Highlighted Lines Sweep (OC)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 41,
    "date": "2027-01-03",
    "dow": "Sun",
    "week": "Week 6",
    "maths": "Weak Chapter Drill & Formula Sheet Review",
    "physics": "Weak Chapter Drill & Formula Sheet Review",
    "chem": "Physical Chemistry Formula & Numerical Sweep",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 42,
    "date": "2027-01-04",
    "dow": "Mon",
    "week": "Week 6",
    "maths": "Full-Length Mock Test #1 (Exam Shift Timing)",
    "physics": "Full-Length Mock Test #1 (Exam Shift Timing)",
    "chem": "Full-Length Mock Test #1 (Exam Shift Timing)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 43,
    "date": "2027-01-05",
    "dow": "Tue",
    "week": "Week 6",
    "maths": "Mock #1 Deep Error-Log Analysis (Maths)",
    "physics": "Mock #1 Deep Error-Log Analysis (Physics)",
    "chem": "Mock #1 Deep Error-Log Analysis (Chemistry)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 44,
    "date": "2027-01-06",
    "dow": "Wed",
    "week": "Week 6",
    "maths": "Full-Length Mock Test #2 (Exam Shift Timing)",
    "physics": "Full-Length Mock Test #2 (Exam Shift Timing)",
    "chem": "Full-Length Mock Test #2 (Exam Shift Timing)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 45,
    "date": "2027-01-07",
    "dow": "Thu",
    "week": "Week 6",
    "maths": "Mock #2 Deep Error-Log Analysis (Maths)",
    "physics": "Mock #2 Deep Error-Log Analysis (Physics)",
    "chem": "Mock #2 Deep Error-Log Analysis (Chemistry)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 46,
    "date": "2027-01-08",
    "dow": "Fri",
    "week": "Phase 2 Buffer",
    "maths": "Full-Length Mock Test #3 (Exam Shift Timing)",
    "physics": "Full-Length Mock Test #3 (Exam Shift Timing)",
    "chem": "Full-Length Mock Test #3 (Exam Shift Timing)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 47,
    "date": "2027-01-09",
    "dow": "Sat",
    "week": "Phase 2 Buffer",
    "maths": "Mock #3 Error Analysis + Weak Topic Patching",
    "physics": "Mock #3 Error Analysis + Weak Topic Patching",
    "chem": "Mock #3 Error Analysis + Weak Topic Patching",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 48,
    "date": "2027-01-10",
    "dow": "Sun",
    "week": "Phase 2 Buffer",
    "maths": "Full-Length Mock Test #4 (Exam Shift Timing)",
    "physics": "Full-Length Mock Test #4 (Exam Shift Timing)",
    "chem": "Full-Length Mock Test #4 (Exam Shift Timing)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 49,
    "date": "2027-01-11",
    "dow": "Mon",
    "week": "Phase 2 Buffer",
    "maths": "Mock #4 Error Analysis + Weak Topic Patching",
    "physics": "Mock #4 Error Analysis + Weak Topic Patching",
    "chem": "Mock #4 Error Analysis + Weak Topic Patching",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 50,
    "date": "2027-01-12",
    "dow": "Tue",
    "week": "Phase 2 Buffer",
    "maths": "Full-Length Mock Test #5 (Exam Shift Timing)",
    "physics": "Full-Length Mock Test #5 (Exam Shift Timing)",
    "chem": "Full-Length Mock Test #5 (Exam Shift Timing)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 51,
    "date": "2027-01-13",
    "dow": "Wed",
    "week": "Phase 2 Buffer",
    "maths": "Mock #5 Error Analysis + Weak Topic Patching",
    "physics": "Mock #5 Error Analysis + Weak Topic Patching",
    "chem": "Mock #5 Error Analysis + Weak Topic Patching",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 52,
    "date": "2027-01-14",
    "dow": "Thu",
    "week": "Phase 2 Buffer",
    "maths": "Full-Length Mock Test #6 (Exam Shift Timing)",
    "physics": "Full-Length Mock Test #6 (Exam Shift Timing)",
    "chem": "Full-Length Mock Test #6 (Exam Shift Timing)",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 53,
    "date": "2027-01-15",
    "dow": "Fri",
    "week": "Phase 2 Buffer",
    "maths": "Mock #6 Error Analysis + Weak Topic Patching",
    "physics": "Mock #6 Error Analysis + Weak Topic Patching",
    "chem": "Mock #6 Error Analysis + Weak Topic Patching",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 54,
    "date": "2027-01-16",
    "dow": "Sat",
    "week": "Phase 2 Buffer",
    "maths": "Final Pass: Algebra & Trigonometry Short Notes",
    "physics": "Final Pass: Mechanics & Thermodynamics Formulas",
    "chem": "Final Pass: IOC Periodic, Bonding & p/d/f-Block Trends",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 55,
    "date": "2027-01-17",
    "dow": "Sun",
    "week": "Phase 2 Buffer",
    "maths": "Final Pass: Calculus Short Notes & Standard Integrals",
    "physics": "Final Pass: Electrodynamics Formulas",
    "chem": "Final Pass: Coordination Compounds & Salt Analysis",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 56,
    "date": "2027-01-18",
    "dow": "Mon",
    "week": "Phase 2 Buffer",
    "maths": "Final Pass: Coordinate Geometry & Vectors/3D Notes",
    "physics": "Final Pass: Optics & Modern Physics Formulas",
    "chem": "Final Pass: OC Named Reactions, Reagents & Biomolecules",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 57,
    "date": "2027-01-19",
    "dow": "Tue",
    "week": "Phase 2 Buffer",
    "maths": "Mistake Notebook Review (All Maths Traps)",
    "physics": "Mistake Notebook Review (All Physics Traps)",
    "chem": "Final Pass: Physical Chemistry Formulas & Graphs",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 58,
    "date": "2027-01-20",
    "dow": "Wed",
    "week": "Phase 2 Buffer",
    "maths": "Light Formula Glance Only (No Heavy Solving)",
    "physics": "Light Formula Glance Only (No Heavy Solving)",
    "chem": "Light NCERT Flashcard Glance Only",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  },
  {
    "dayNum": 59,
    "date": "2027-01-21",
    "dow": "Thu",
    "week": "Phase 2 Buffer",
    "maths": "Rest, Sleep Cycle Alignment & Admit Card Prep",
    "physics": "Rest, Sleep Cycle Alignment & Admit Card Prep",
    "chem": "Rest, Sleep Cycle Alignment & Admit Card Prep",
    "links": {
      "maths": [],
      "physics": [],
      "chem": []
    }
  }
];

export const SYLLABUS_DATA = [
  {
    "id": "poc-1",
    "subject": "POC",
    "unit": "Unit 1",
    "name": "Some Basic Concepts in Chemistry",
    "target": "Nov 24"
  },
  {
    "id": "poc-2",
    "subject": "POC",
    "unit": "Unit 2",
    "name": "Atomic Structure",
    "target": "Nov 25"
  },
  {
    "id": "poc-3",
    "subject": "POC",
    "unit": "Unit 3",
    "name": "Chemical Bonding and Molecular Structure",
    "target": "Nov 27"
  },
  {
    "id": "poc-4",
    "subject": "POC",
    "unit": "Unit 4",
    "name": "Chemical Thermodynamics",
    "target": "Dec 01"
  },
  {
    "id": "poc-5",
    "subject": "POC",
    "unit": "Unit 5",
    "name": "Solutions",
    "target": "Dec 02"
  },
  {
    "id": "poc-6",
    "subject": "POC",
    "unit": "Unit 6",
    "name": "Equilibrium",
    "target": "Dec 08 – Dec 09"
  },
  {
    "id": "poc-7",
    "subject": "POC",
    "unit": "Unit 7",
    "name": "Redox Reactions and Electrochemistry",
    "target": "Dec 15 – Dec 16"
  },
  {
    "id": "poc-8",
    "subject": "POC",
    "unit": "Unit 8",
    "name": "Chemical Kinetics",
    "target": "Dec 22 – Dec 23"
  },
  {
    "id": "ioc-9",
    "subject": "IOC",
    "unit": "Unit 9",
    "name": "Classification of Elements and Periodicity in Properties",
    "target": "Nov 26"
  },
  {
    "id": "ioc-10",
    "subject": "IOC",
    "unit": "Unit 10",
    "name": "p-Block Elements (Group 13 to Group 18)",
    "target": "Dec 03 – Dec 04"
  },
  {
    "id": "ioc-11",
    "subject": "IOC",
    "unit": "Unit 11",
    "name": "d- and f-Block Elements",
    "target": "Dec 10"
  },
  {
    "id": "ioc-12",
    "subject": "IOC",
    "unit": "Unit 12",
    "name": "Coordination Compounds",
    "target": "Dec 11 – Dec 12"
  },
  {
    "id": "ioc-20",
    "subject": "IOC",
    "unit": "Unit 20 (Part)",
    "name": "Principles Related to Practical Chemistry (Inorganic Salt Analysis & Volumetric Titrations)",
    "target": "Dec 28"
  },
  {
    "id": "oc-13",
    "subject": "OC",
    "unit": "Unit 13",
    "name": "Purification and Characterisation of Organic Compounds",
    "target": "Nov 28"
  },
  {
    "id": "oc-14",
    "subject": "OC",
    "unit": "Unit 14",
    "name": "Some Basic Principles of Organic Chemistry (GOC)",
    "target": "Nov 28 – Nov 30"
  },
  {
    "id": "oc-15",
    "subject": "OC",
    "unit": "Unit 15",
    "name": "Hydrocarbons",
    "target": "Dec 05 – Dec 07"
  },
  {
    "id": "oc-16",
    "subject": "OC",
    "unit": "Unit 16",
    "name": "Organic Compounds Containing Halogens",
    "target": "Dec 14"
  },
  {
    "id": "oc-17",
    "subject": "OC",
    "unit": "Unit 17",
    "name": "Organic Compounds Containing Oxygen (Alcohols, Phenols, Ethers, Aldehydes, Ketones, Carboxylic Acids)",
    "target": "Dec 17 – Dec 21"
  },
  {
    "id": "oc-18",
    "subject": "OC",
    "unit": "Unit 18",
    "name": "Organic Compounds Containing Nitrogen (Amines & Diazonium Salts)",
    "target": "Dec 24 – Dec 25"
  },
  {
    "id": "oc-19",
    "subject": "OC",
    "unit": "Unit 19",
    "name": "Biomolecules",
    "target": "Dec 25 – Dec 26"
  },
  {
    "id": "oc-20",
    "subject": "OC",
    "unit": "Unit 20 (Part)",
    "name": "Principles Related to Practical Chemistry (Organic Functional Group Tests & Preparations)",
    "target": "Dec 28"
  },
  {
    "id": "math-1",
    "subject": "Mathematics",
    "unit": "Unit 1",
    "name": "Sets, Relations and Functions",
    "target": "Nov 24"
  },
  {
    "id": "math-2",
    "subject": "Mathematics",
    "unit": "Unit 2",
    "name": "Complex Numbers and Quadratic Equations",
    "target": "Nov 25"
  },
  {
    "id": "math-3",
    "subject": "Mathematics",
    "unit": "Unit 3",
    "name": "Matrices and Determinants",
    "target": "Nov 26 – Nov 27"
  },
  {
    "id": "math-4",
    "subject": "Mathematics",
    "unit": "Unit 4",
    "name": "Permutations and Combinations",
    "target": "Nov 30"
  },
  {
    "id": "math-5",
    "subject": "Mathematics",
    "unit": "Unit 5",
    "name": "Binomial Theorem and its Simple Applications",
    "target": "Dec 01"
  },
  {
    "id": "math-6",
    "subject": "Mathematics",
    "unit": "Unit 6",
    "name": "Sequence and Series",
    "target": "Nov 28"
  },
  {
    "id": "math-7",
    "subject": "Mathematics",
    "unit": "Unit 7",
    "name": "Limit, Continuity and Differentiability",
    "target": "Dec 03 – Dec 05"
  },
  {
    "id": "math-8",
    "subject": "Mathematics",
    "unit": "Unit 8",
    "name": "Integral Calculus",
    "target": "Dec 07 – Dec 09"
  },
  {
    "id": "math-9",
    "subject": "Mathematics",
    "unit": "Unit 9",
    "name": "Differential Equations",
    "target": "Dec 10"
  },
  {
    "id": "math-10",
    "subject": "Mathematics",
    "unit": "Unit 10",
    "name": "Co-ordinate Geometry (Straight Lines, Circles, Conic Sections)",
    "target": "Dec 11 – Dec 15"
  },
  {
    "id": "math-11",
    "subject": "Mathematics",
    "unit": "Unit 11",
    "name": "Three Dimensional Geometry",
    "target": "Dec 18 – Dec 19"
  },
  {
    "id": "math-12",
    "subject": "Mathematics",
    "unit": "Unit 12",
    "name": "Vector Algebra",
    "target": "Dec 16 – Dec 17"
  },
  {
    "id": "math-13",
    "subject": "Mathematics",
    "unit": "Unit 13",
    "name": "Statistics and Probability",
    "target": "Dec 21 – Dec 23"
  },
  {
    "id": "math-14",
    "subject": "Mathematics",
    "unit": "Unit 14",
    "name": "Trigonometry (Identities, Functions & Inverse Trigonometric Functions)",
    "target": "Dec 02"
  },
  {
    "id": "phy-1",
    "subject": "Physics",
    "unit": "Unit 1",
    "name": "Units and Measurements",
    "target": "Nov 24"
  },
  {
    "id": "phy-2",
    "subject": "Physics",
    "unit": "Unit 2",
    "name": "Kinematics",
    "target": "Nov 25"
  },
  {
    "id": "phy-3",
    "subject": "Physics",
    "unit": "Unit 3",
    "name": "Laws of Motion",
    "target": "Nov 26"
  },
  {
    "id": "phy-4",
    "subject": "Physics",
    "unit": "Unit 4",
    "name": "Work, Energy and Power",
    "target": "Nov 27"
  },
  {
    "id": "phy-5",
    "subject": "Physics",
    "unit": "Unit 5",
    "name": "Rotational Motion",
    "target": "Nov 28 – Nov 30"
  },
  {
    "id": "phy-6",
    "subject": "Physics",
    "unit": "Unit 6",
    "name": "Gravitation",
    "target": "Dec 01"
  },
  {
    "id": "phy-7",
    "subject": "Physics",
    "unit": "Unit 7",
    "name": "Properties of Solids and Liquids",
    "target": "Dec 02 – Dec 03"
  },
  {
    "id": "phy-8",
    "subject": "Physics",
    "unit": "Unit 8",
    "name": "Thermodynamics",
    "target": "Dec 04"
  },
  {
    "id": "phy-9",
    "subject": "Physics",
    "unit": "Unit 9",
    "name": "Kinetic Theory of Gases",
    "target": "Dec 05"
  },
  {
    "id": "phy-10",
    "subject": "Physics",
    "unit": "Unit 10",
    "name": "Oscillations and Waves",
    "target": "Dec 07 – Dec 08"
  },
  {
    "id": "phy-11",
    "subject": "Physics",
    "unit": "Unit 11",
    "name": "Electrostatics",
    "target": "Dec 09 – Dec 10"
  },
  {
    "id": "phy-12",
    "subject": "Physics",
    "unit": "Unit 12",
    "name": "Current Electricity",
    "target": "Dec 11 – Dec 12"
  },
  {
    "id": "phy-13",
    "subject": "Physics",
    "unit": "Unit 13",
    "name": "Magnetic Effects of Current and Magnetism",
    "target": "Dec 14 – Dec 15"
  },
  {
    "id": "phy-14",
    "subject": "Physics",
    "unit": "Unit 14",
    "name": "Electromagnetic Induction and Alternating Currents",
    "target": "Dec 16 – Dec 17"
  },
  {
    "id": "phy-15",
    "subject": "Physics",
    "unit": "Unit 15",
    "name": "Electromagnetic Waves",
    "target": "Dec 18"
  },
  {
    "id": "phy-16",
    "subject": "Physics",
    "unit": "Unit 16",
    "name": "Optics (Ray Optics & Wave Optics)",
    "target": "Dec 19 – Dec 23"
  },
  {
    "id": "phy-17",
    "subject": "Physics",
    "unit": "Unit 17",
    "name": "Dual Nature of Matter and Radiation",
    "target": "Dec 24"
  },
  {
    "id": "phy-18",
    "subject": "Physics",
    "unit": "Unit 18",
    "name": "Atoms and Nuclei",
    "target": "Dec 25 – Dec 26"
  },
  {
    "id": "phy-19",
    "subject": "Physics",
    "unit": "Unit 19",
    "name": "Electronic Devices",
    "target": "Dec 28"
  },
  {
    "id": "phy-20",
    "subject": "Physics",
    "unit": "Unit 20",
    "name": "Experimental Skills",
    "target": "Nov 24"
  }
];

export const SYLLABUS_MAP = Object.fromEntries(SYLLABUS_DATA.map((item) => [item.id, item]));
