export const journeys = [
  {
    "id": "studio",
    "period": "ONGOING",
    "organisation": "A.T Matrix Studio",
    "role": "Co-founder · Robotics, AI & R&D",
    "category": "BUILD",
    "intro": "A place to turn robotics research into prototypes, demonstrations and hands-on learning.",
    "work": [
      "Developing ARGUS as a multi-robot telepresence and control system, connecting a shared operator experience with platform-specific robot adapters.",
      "Bringing mechanical design, electronics and software together in robotics prototypes.",
      "Translating complex engineering into demonstrations and accessible learning experiences."
    ],
    "focus": [
      "System integration",
      "Mechanical design",
      "Engineering education"
    ],
    "artifacts": [
      {
        "type": "website",
        "title": "A.T Matrix Studio website",
        "url": "https://www.atmatrix-studio.com",
        "caption": "The studio’s public website. Open the full site or load it here."
      },
      {
        "type": "model",
        "title": "Robot puppy · 3D concept",
        "src": "assets/cad/robot-puppy-draft.glb",
        "poster": "assets/media/robot-puppy.png",
        "caption": "V0.1 packaging and styling concept. Nine-servo layout; hardware volumes are representative. An unvalidated design study, not a print-ready robot."
      },
      {
        "type": "files",
        "title": "ARGUS cockpit CAD",
        "caption": "Original frame and seat references. These native SolidWorks files can be downloaded and opened in CAD software; they are not browser-renderable meshes or certified structural designs.",
        "files": [
          {
            "title": "2020 aluminium profile · 01",
            "src": "assets/cad/2020Altube_01.SLDPRT",
            "format": "SLDPRT"
          },
          {
            "title": "2020 aluminium profile · 02",
            "src": "assets/cad/2020Altube_02.SLDPRT",
            "format": "SLDPRT"
          },
          {
            "title": "Seat and mounting dimensions",
            "src": "assets/cad/chair_dimensions.SLDPRT",
            "format": "SLDPRT"
          }
        ]
      },
      {
        "type": "video",
        "title": "Dual-arm teleoperation",
        "src": "assets/media/dual-arm.mp4",
        "poster": "assets/media/dual-arm.webp",
        "caption": "Dual six-axis robotic-arm teleoperation demonstration from the studio’s video library."
      }
    ],
    "logo": "assets/organizations/atmatrix-black.jpg"
  },
  {
    "id": "hku",
    "period": "FROM NOV 2025",
    "organisation": "The University of Hong Kong",
    "role": "Active Learning Team Teaching Assistant",
    "category": "TEACH",
    "intro": "Helping first-year engineering students move from an idea to a working system.",
    "work": [
      "Designing learning experiences in Raspberry Pi, AI, computer vision and machine learning.",
      "Mentoring robotics and embedded-system teams through integration, testing and iteration.",
      "Connecting classroom learning to hands-on robotics demonstrations, including bimanual control."
    ],
    "focus": [
      "Computer vision",
      "Embedded systems",
      "Project mentoring"
    ],
    "artifacts": [
      {
        "type": "image",
        "title": "HKU / EMSD demonstration",
        "src": "assets/media/hku-exhibition.webp",
        "caption": "Bimanual leader-arm robotics presented at an HKU exhibition at EMSD Headquarters, as documented in the studio’s project archive."
      },
      {
        "type": "video",
        "title": "Related teleoperation demo",
        "src": "assets/media/dual-arm.mp4",
        "poster": "assets/media/dual-arm.webp",
        "caption": "Related studio demonstration: human motion mapped to dual six-axis robotic arms. This clip is not labelled as footage from a specific class."
      }
    ],
    "logo": "assets/organizations/hku.webp"
  },
  {
    "id": "cityu",
    "period": "SEP – NOV 2025",
    "organisation": "City University of Hong Kong",
    "role": "Research Assistant",
    "category": "RESEARCH",
    "intro": "Building the experimental systems behind metal additive-manufacturing research.",
    "work": [
      "Developed automated testing and monitoring systems for metal additive manufacturing.",
      "Worked on embedded control, sensor fusion and real-time data acquisition.",
      "Connected experimental hardware with software so process behaviour could be observed and investigated."
    ],
    "focus": [
      "Selective Laser Sintering",
      "Sensor fusion",
      "Data acquisition"
    ],
    "artifacts": [
      {
        "type": "notes",
        "title": "Experimental systems",
        "heading": "From a physical process to usable data",
        "sections": [
          {
            "title": "Control",
            "text": "Embedded control connects the experimental hardware with the test procedure."
          },
          {
            "title": "Observe",
            "text": "Sensor fusion and real-time acquisition support monitoring of the manufacturing process."
          },
          {
            "title": "Investigate",
            "text": "Automated tests provide a repeatable basis for comparing process behaviour."
          }
        ],
        "caption": "Experimental systems for metal additive-manufacturing research."
      }
    ],
    "logo": "assets/organizations/cityu.png"
  },
  {
    "id": "ddc",
    "period": "JUL – AUG 2025",
    "organisation": "DDC Academy",
    "role": "Satellite Science Project Teacher",
    "category": "TEACH",
    "intro": "Taking satellite learning from mission concepts to a prototype that can be tested.",
    "work": [
      "Led CanSat and CubeSat learning through mission planning and subsystem design.",
      "Guided sensor integration, PCB design and physical prototyping.",
      "Connected calibration and environmental testing to the decisions students made in their designs."
    ],
    "focus": [
      "CanSat & CubeSat",
      "PCB design",
      "Test & calibration"
    ],
    "artifacts": [
      {
        "type": "notes",
        "title": "Mission-to-prototype workflow",
        "heading": "Learn by building the complete mission",
        "sections": [
          {
            "title": "01 / Define",
            "text": "Start with the mission, the measurements it needs and the constraints on the satellite."
          },
          {
            "title": "02 / Integrate",
            "text": "Combine sensors, electronics, a PCB and a physical structure into a prototype."
          },
          {
            "title": "03 / Validate",
            "text": "Calibrate the measurements and test the system under relevant environmental conditions."
          }
        ],
        "caption": "From mission concepts to sensor integration, prototyping and environmental testing."
      }
    ],
    "logo": "assets/organizations/ddc.png"
  },
  {
    "id": "cern",
    "period": "JUL – SEP 2024",
    "organisation": "CERN",
    "role": "Summer Research Student",
    "category": "RESEARCH",
    "intro": "Connecting autonomous aerial robots with radiation sensing in high-energy physics environments.",
    "work": [
      "Researched autonomous UAV localization and radiation sensing.",
      "Worked on the integration of silicon hybrid pixel detectors with aerial robotic systems.",
      "Explored deep-learning localization and robotic radiation imaging as parts of a combined sensing system."
    ],
    "focus": [
      "UAV localization",
      "Radiation imaging",
      "Detector integration"
    ],
    "artifacts": [
      {
        "type": "notes",
        "title": "Research focus",
        "heading": "Where robotics meets experimental physics",
        "sections": [
          {
            "title": "Locate",
            "text": "Autonomous UAV localization provides the spatial context for sensing."
          },
          {
            "title": "Sense",
            "text": "Silicon hybrid pixel detectors provide a basis for radiation measurements."
          },
          {
            "title": "Connect",
            "text": "Robotic integration brings localization and detector information into a shared experimental workflow."
          }
        ],
        "caption": "Research focus: autonomous localization and radiation sensing in high-energy physics environments."
      }
    ],
    "logo": "assets/organizations/cern.jpg"
  },
  {
    "id": "physics",
    "period": "FEB 2023 – JUN 2024",
    "organisation": "HKUST Physics Department",
    "role": "Undergraduate Researcher",
    "category": "RESEARCH",
    "intro": "Designing physical experiments for soft actuators and responsive composite materials.",
    "work": [
      "Designed experimental platforms for soft robotic actuators.",
      "Developed fabrication methods for composite materials.",
      "Investigated material alignment driven by magnetic fields."
    ],
    "focus": [
      "Soft robotics",
      "Composite fabrication",
      "Experimental design"
    ],
    "artifacts": [
      {
        "type": "notes",
        "title": "Materials & mechanisms",
        "heading": "Design the experiment, then interrogate the material",
        "sections": [
          {
            "title": "Actuation",
            "text": "Experimental platforms connect soft-material behaviour to robotic motion."
          },
          {
            "title": "Fabrication",
            "text": "Composite fabrication methods are part of the design of the actuator itself."
          },
          {
            "title": "Alignment",
            "text": "Magnetic fields provide a way to investigate and control material alignment."
          }
        ],
        "caption": "Experimental platforms for soft actuators, composite fabrication and magnetic-field-driven material alignment."
      }
    ],
    "logo": "assets/organizations/hkust.svg"
  },
  {
    "id": "hko",
    "period": "DEC 2022 – DEC 2023",
    "organisation": "Hong Kong Observatory",
    "role": "Placement Student",
    "category": "RESEARCH",
    "intro": "Connecting environmental instruments to embedded monitoring and public understanding.",
    "work": [
      "Built PCB and ESP32 IoT monitoring systems for meteorological and radiation instrumentation.",
      "Worked across electronics, sensing and instrumentation integration.",
      "Delivered radiation-safety STEM outreach, translating technical ideas for a wider audience."
    ],
    "focus": [
      "ESP32 & IoT",
      "Instrumentation",
      "STEM outreach"
    ],
    "artifacts": [
      {
        "type": "notes",
        "title": "Instrumentation workflow",
        "heading": "Measure. Monitor. Explain.",
        "sections": [
          {
            "title": "Hardware",
            "text": "PCB and ESP32 systems connect to meteorological and radiation instruments."
          },
          {
            "title": "Monitoring",
            "text": "Embedded monitoring brings instrument information into an observable workflow."
          },
          {
            "title": "Outreach",
            "text": "Radiation-safety STEM activities make the underlying science easier to understand."
          }
        ],
        "caption": "Embedded monitoring for meteorological and radiation instrumentation, alongside STEM outreach."
      }
    ],
    "logo": "assets/organizations/hko.png"
  },
  {
    "id": "robocon",
    "period": "OCT 2020 – SEP 2025",
    "organisation": "HKUST Robotics Team",
    "role": "Team Leader & R&D Member",
    "category": "BUILD",
    "intro": "Learning to engineer as a team, with a real robot and a competition deadline.",
    "work": [
      "Led multidisciplinary competition teams across mechanical, electronics and software work.",
      "Developed direct-drive steering, autonomous mechanisms and embedded control systems.",
      "Worked through repeated integration and testing as designs moved from components to complete robots."
    ],
    "focus": [
      "Direct-drive steering",
      "Autonomous mechanisms",
      "Team leadership"
    ],
    "artifacts": [
      {
        "type": "notes",
        "title": "Engineering contributions",
        "heading": "One robot. Many engineering disciplines.",
        "sections": [
          {
            "title": "Mechanisms",
            "text": "Direct-drive steering and autonomous mechanisms connect mechanical design to competition tasks."
          },
          {
            "title": "Control",
            "text": "Embedded systems translate those mechanisms into coordinated behaviour."
          },
          {
            "title": "Integration",
            "text": "Team leadership keeps hardware, electronics and software moving toward a working robot."
          }
        ],
        "caption": "Mechanical design, embedded control and multidisciplinary integration for competition robotics."
      }
    ],
    "logo": "assets/organizations/hkust.svg"
  }
];
