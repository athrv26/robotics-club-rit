export const previewData = {
  projects: [
    {
      id: "1",
      title: "Disease Diagnosis Treatment Rover",
      description:
        "Led development of a tracked all-terrain rover integrating a 3-DOF robotic arm, spraying mechanism, Pi Camera, LiDAR, MPU6050, and depth cameras for crop monitoring, obstacle avoidance, and targeted disease treatment. Combined robotics, computer vision, and autonomous systems into an integrated agricultural platform.",
      technologies: [
        "ROS2",
        "Arduino Mega",
        "Python",
        "LiDAR",
        "Computer Vision",
        "Depth Camera",
        "Fusion 360"
      ],
      githubUrl: "https://github.com/attu0/Spartan",
      liveUrl: "",
      mediaUrl: "",
      image: "images/projects/Spartan.jpeg",
      imagePosition: "center",
      isWinner: true
    },
    {
      id: "2",
      title: "Benzene — Autonomous Diff-Drive Robot",
      description:
        "Built a complete ROS2 autonomous mobile-robot stack with SLAM, AMCL, Nav2, AprilTag-based docking, and frontier-based exploration. Validated autonomous navigation and localization in Gazebo before deploying the system to real hardware, with custom messages and system-level integration tests.",
      technologies: [
        "ROS2",
        "C++",
        "Python",
        "Nav2",
        "Gazebo",
        "SLAM",
        "AMCL",
        "AprilTag",
        "Raspberry Pi",
        "Arduino Uno",
        "Docker"
      ],
      githubUrl: "https://github.com/attu0/benzene",
      liveUrl: "https://benzene-site.vercel.app/",
      mediaUrl: "",
      image: "images/projects/BenzeneNew.jpeg",
      imagePosition: "center",
      isWinner: true
    },
    {
      id: "4",
      title: "PCB Generating Pipeline",
      description:
        "Designed and implemented an automated PCB generation pipeline that converts natural-language requirements into manufacturable board layouts. Built Python-based automation for component placement, routing optimization, and design-rule checks to reduce manual effort and accelerate PCB prototyping.",
      technologies: [
        "Python",
        "Automation",
        "PCB Design",
        "Electronics",
        "AI"
      ],
      githubUrl: "https://github.com/attu0/Elmaze.git",
      liveUrl: "",
      mediaUrl: "",
      image: "images/projects/pcb.png",
      imagePosition: "center",
      isWinner: true
    },
    {
      id: "3",
      title: "Plant Disease Detection | Crop Care",
      description:
        "Developed an end-to-end CNN-based plant disease classification system achieving 98% accuracy on a 16GB dataset. Built a FastAPI backend for model serving and a React interface for image upload, real-time prediction visualization, and natural remedy recommendations.",
      technologies: [
        "Python",
        "TensorFlow",
        "CNN",
        "FastAPI",
        "React",
        "Computer Vision"
      ],
      githubUrl: "https://github.com/attu0/Plant-Disease-Detection",
      liveUrl: "https://plant-disease-detection-bay.vercel.app/",
      mediaUrl: "",
      image: "images/projects/image.png",
      imagePosition: "center",
      isWinner: false
    },
    {
      id: "5",
      title: "FANUC LR Mate 200iD — Arm Motion Planning",
      description:
        "Built a ROS2 and MoveIt2 motion-planning simulation for the FANUC LR Mate 200iD using the official robot description package. Configured collision-aware motion planning for a 6-DOF industrial manipulator in RViz, extending the project portfolio into industrial robot kinematics and motion planning.",
      technologies: [
        "ROS2",
        "MoveIt2",
        "RViz2",
        "URDF",
        "SDF",
        "Motion Planning",
        "Robot Kinematics"
      ],
      githubUrl: "https://github.com/attu0/fanuc_ws",
      liveUrl: "",
      mediaUrl: "",
      image: "images/projects/fanuc_ws.png",
      imagePosition: "center",
      isWinner: false
    },
    {
      id: "6",
      title: "Yahboom ROSMaster — Mecanum Robot Simulation & Navigation",
      description:
        "Set up a modular ROS2 workspace for the Yahboom ROSMaster mecanum-wheeled robot with dedicated description, Gazebo simulation, bringup, localization, and navigation packages. Developed a custom mecanum drive controller to enable holonomic motion and autonomous navigation in simulation.",
      technologies: [
        "ROS2",
        "Gazebo",
        "Nav2",
        "URDF",
        "ros2_control",
        "Mecanum Drive",
        "Autonomous Navigation"
      ],
      githubUrl: "https://github.com/attu0/yahboom",
      liveUrl: "",
      mediaUrl: "",
      image: "images/projects/yahboom.png",
      imagePosition: "center",
      isWinner: false
    }
  ],
  publications: [
    {
      id: "pat-1",
      category: "Patent",
      status: "Filed",
      referenceNumber: "APP_NO // PLACEHOLDER_01",
      year: "2026",
      title: "Autonomous Agricultural Disease Diagnosis & Treatment Rover",
      venue: "Patent Filing Placeholder",
      authors: "Robotics Club RIT",
      summary:
        "Placeholder patent entry corresponding to the Disease Diagnosis Treatment Rover project. Replace with the official patent title, application number, inventors, and abstract.",
      url: ""
    },
    {
      id: "pat-2",
      category: "Patent",
      status: "Filed",
      referenceNumber: "APP_NO // PLACEHOLDER_02",
      year: "2026",
      title: "Patent Filing 02 — Placeholder Title",
      venue: "Patent Filing Placeholder",
      authors: "Robotics Club RIT",
      summary:
        "Placeholder entry for the second filed patent referenced in the portfolio. Replace with the official patent title, application number, and technical summary.",
      url: ""
    },
    {
      id: "pat-3",
      category: "Patent",
      status: "Filed",
      referenceNumber: "APP_NO // PLACEHOLDER_03",
      year: "2026",
      title: "Patent Filing 03 — Placeholder Title",
      venue: "Patent Filing Placeholder",
      authors: "Robotics Club RIT",
      summary:
        "Placeholder entry for the third filed patent referenced in the portfolio. Replace with the official patent title, application number, and technical summary.",
      url: ""
    },
    {
      id: "paper-1",
      category: "Research Paper",
      status: "Draft / Placeholder",
      referenceNumber: "DOI // PLACEHOLDER_01",
      year: "2026",
      title: "Research Paper 01 — Placeholder Title",
      venue: "Conference / Journal Name Placeholder",
      authors: "Robotics Club RIT",
      summary:
        "Placeholder entry for a robotics or AI research paper. Replace with the published paper title, conference or journal name, DOI, and abstract.",
      url: ""
    },
    {
      id: "paper-2",
      category: "Research Paper",
      status: "Draft / Placeholder",
      referenceNumber: "DOI // PLACEHOLDER_02",
      year: "2026",
      title: "Research Paper 02 — Placeholder Title",
      venue: "Conference / Journal Name Placeholder",
      authors: "Robotics Club RIT",
      summary:
        "Placeholder entry for a second research paper. Replace with the published paper title, conference or journal name, DOI, and abstract.",
      url: ""
    }
  ],
  events: [
    {
      title: "Event Title 01",
      date: "DD / MM / YYYY",
      description:
        "Placeholder event description loaded from the local preview data.",
      registerUrl: "#"
    },
    {
      title: "Event Title 02",
      date: "DD / MM / YYYY",
      description:
        "Registration information and event details will appear here.",
      registerUrl: "#"
    },
    {
      title: "Event Title 03",
      date: "DD / MM / YYYY",
      description:
        "Registration information and event details will appear here.",
      registerUrl: "#"
    }
  ],
  achievements: [
    {
      year: "July 2026",
      rank: "Attended ACM India Summer School at IISc",
      event: "ACM India · Indian Institute of Science (IISc), Bengaluru",
      type: "Event",
      image: "images/achievements/20260707_085758.jpg",
      highlights: [
        "Got the opportunity to attend the ACM India Summer School at IISc and learn from expert sessions on advanced computing and research-oriented problem solving."
      ]
    },
    {
      year: "2026",
      rank: "1st Rank - National Level 24-Hour Hackathon",
      event: "KE Society's Rajarambapu Institute of Technology",
      type: "Achievement",
      image: "images/achievements/rit_hackathon.png",
      highlights: [
        "Secured 1st rank in a 24-hour national-level hackathon held at KE Society's Rajarambapu Institute of Technology."
      ]
    },
    {
      year: "48+ Hours",
      rank: "National Level Hackathon Finalist (Hardware Track)",
      event: "ADCET, Ashta",
      type: "Achievement",
      image: "images/achievements/adcet%20finalist.jpg",
      highlights: [
        "My team and I were finalists in a national-level 48+ hour hackathon in the hardware track at ADCET, Ashta."
      ]
    },
    {
      year: "Pune",
      rank: "Attended ROSCon Pune",
      event: "ROS Community Event",
      type: "Event",
      image: "images/achievements/rosconpune.jpg",
      highlights: [
        "Participated in ROSCon Pune and explored robotics talks, sessions, and community innovations."
      ]
    },
    {
      year: "2025",
      rank: "Qualified Internal Hackathon - SIH 2025",
      event: "Smart India Hackathon",
      type: "Achievement",
      image: "images/achievements/sih.jpg",
      highlights: [
        "Qualified the internal hackathon round for Smart India Hackathon 2025."
      ]
    },
    {
      year: "2026",
      rank: "Project Showcase at Kaneri Math",
      event: "College Representation",
      type: "Event",
      image: "images/achievements/20260404_104832.jpg",
      highlights: [
        "We visited Kaneri Math to represent our college and showcase our projects."
      ]
    },
    {
      year: "2026",
      rank: "Gemini API Spotlight - Cash Award",
      event: "Physical AI Hackathon",
      type: "Achievement",
      image: "images/achievements/Kochi.jpeg",
      highlights: [
        "Won a ₹10,000 cash award for a distinctive use of the Gemini API, recognized for clear product sense, responsible design, and a memorable demo at the Physical AI Hackathon."
      ]
    },
    {
      year: "2026",
      rank: "Quantum 2k26 - Cash Award",
      event: "RIT",
      type: "Achievement",
      image: "images/achievements/quantum2k26.jpeg",
      highlights: [
        "Won a ₹3,000 cash award for developing an Autonomous Rover (Benzene)."
      ]
    }
  ],
  sponsors: [
    { name: "SPONSOR_01", logo: "" },
    { name: "SPONSOR_02", logo: "" },
    { name: "SPONSOR_03", logo: "" },
    { name: "SPONSOR_04", logo: "" },
    { name: "SPONSOR_05", logo: "" },
    { name: "SPONSOR_06", logo: "" }
  ],
  team: [
    {
      name: "Member Name",
      role: "Captain",
      phone: "+91 00000 00000",
      photo: ""
    },
    {
      name: "Member Name",
      role: "Vice Captain",
      phone: "+91 00000 00000",
      photo: ""
    },
    {
      name: "Member Name",
      role: "Technical Lead",
      phone: "",
      photo: ""
    },
    {
      name: "Member Name",
      role: "Team Member",
      phone: "",
      photo: ""
    },
    {
      name: "Member Name",
      role: "Team Member",
      phone: "",
      photo: ""
    },
    {
      name: "Member Name",
      role: "Team Member",
      phone: "",
      photo: ""
    },
    {
      name: "Member Name",
      role: "Team Member",
      phone: "",
      photo: ""
    },
    {
      name: "Member Name",
      role: "Team Member",
      phone: "",
      photo: ""
    }
  ]
};