const ACADEMIC_DATA = {
  studentName: "Rasam Sanketh",
  rollNumber: "22VE1A05Q3",
  branch: "Computer Science and Engineering",
  college: "Sreyas Institute of Engineering and Technology",
  overallCGPA: 8.41,
  totalCreditsEarned: 160,
  semesters: [
    {
      semester: "I Year - I Semester",
      shortName: "1-1",
      sgpa: 7.80,
      cgpa: 7.80,
      totalCredits: 20,
      examDate: "March 2023",
      courses: [
        { code: "A1008", title: "MATRICES AND CALCULUS", grade: "B+", gradePoints: 7, credits: 4, type: "Theory", category: "Mathematics" },
        { code: "A1003", title: "ENGINEERING CHEMISTRY", grade: "A+", gradePoints: 9, credits: 4, type: "Theory", category: "Basic Sciences" },
        { code: "A1505", title: "PROGRAMMING FOR PROBLEM SOLVING", grade: "B", gradePoints: 6, credits: 3, type: "Theory", category: "Programming" },
        { code: "A1401", title: "BASIC ELECTRICAL ENGINEERING", grade: "A", gradePoints: 8, credits: 2, type: "Theory", category: "Engineering Sciences" },
        { code: "A1301", title: "COMPUTER AIDED ENGINEERING GRAPHICS", grade: "B+", gradePoints: 7, credits: 3, type: "Theory", category: "Engineering Sciences" },
        { code: "A1504", title: "ELEMENTS OF COMPUTER SCIENCE & ENGINEERING", grade: "A+", gradePoints: 9, credits: 1, type: "Theory", category: "Core CS" },
        { code: "A1004", title: "ENGINEERING CHEMISTRY LABORATORY", grade: "O", gradePoints: 10, credits: 1, type: "Lab", category: "Basic Sciences" },
        { code: "A1506", title: "PROGRAMMING FOR PROBLEM SOLVING LABORATORY", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Programming" },
        { code: "A1402", title: "BASIC ELECTRICAL ENGINEERING LABORATORY", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Engineering Sciences" }
      ]
    },
    {
      semester: "I Year - II Semester",
      shortName: "1-2",
      sgpa: 8.53,
      cgpa: 8.16,
      totalCredits: 20,
      examDate: "August 2023",
      courses: [
        { code: "A1010", title: "ORDINARY DIFFERENTIAL EQUATIONS AND VECTOR CALCULUS", grade: "A", gradePoints: 8, credits: 4, type: "Theory", category: "Mathematics" },
        { code: "A1001", title: "APPLIED PHYSICS", grade: "A", gradePoints: 8, credits: 4, type: "Theory", category: "Basic Sciences" },
        { code: "A1303", title: "ENGINEERING WORKSHOP", grade: "O", gradePoints: 10, credits: 2.5, type: "Lab", category: "Engineering Sciences" },
        { code: "A1005", title: "ENGLISH FOR SKILL ENHANCEMENT", grade: "A", gradePoints: 8, credits: 2, type: "Theory", category: "Humanities" },
        { code: "A1508", title: "DATA STRUCTURES", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1002", title: "APPLIED PHYSICS LABORATORY", grade: "A+", gradePoints: 9, credits: 1.5, type: "Lab", category: "Basic Sciences" },
        { code: "A1509", title: "DATA STRUCTURES LABORATORY", grade: "O", gradePoints: 10, credits: 1, type: "Lab", category: "Core CS" },
        { code: "A1006", title: "ENGLISH LANGUAGE AND COMMUNICATION SKILLS LABORATORY", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Humanities" },
        { code: "A1512", title: "IT WORKSHOP", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Core CS" },
        { code: "A1007", title: "ENVIRONMENTAL SCIENCE", grade: "PASS", gradePoints: 0, credits: 0, type: "Non-Credit", category: "Basic Sciences" }
      ]
    },
    {
      semester: "II Year - I Semester",
      shortName: "2-1",
      sgpa: 8.45,
      cgpa: 8.26,
      totalCredits: 20,
      examDate: "February 2024",
      courses: [
        { code: "A1406", title: "ANALOG AND DIGITAL ELECTRONICS", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Engineering Sciences" },
        { code: "A1513", title: "PYTHON PROGRAMMING", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Programming" },
        { code: "A1011", title: "COMPUTER ORIENTED STATISTICAL METHODS", grade: "A+", gradePoints: 9, credits: 4, type: "Theory", category: "Mathematics" },
        { code: "A1515", title: "COMPUTER ORGANIZATION AND ARCHITECTURE", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1516", title: "DATABASE MANAGEMENT SYSTEMS", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1514", title: "PYTHON PROGRAMMING LAB", grade: "A+", gradePoints: 9, credits: 1.5, type: "Lab", category: "Programming" },
        { code: "A1517", title: "DATABASE MANAGEMENT SYSTEMS LAB", grade: "A+", gradePoints: 9, credits: 1.5, type: "Lab", category: "Core CS" },
        { code: "A1018", title: "GENDER SENSITIZATION LAB", grade: "PASS", gradePoints: 0, credits: 0, type: "Non-Credit", category: "Humanities" },
        { code: "A1518", title: "SKILL DEVELOPMENT COURSE (DATA VISUALIZATION - R)", grade: "O", gradePoints: 10, credits: 1, type: "Lab", category: "Data Science" },
        { code: "A1009", title: "HUMAN VALUES & ETHICS", grade: "PASS", gradePoints: 0, credits: 0, type: "Non-Credit", category: "Humanities" }
      ]
    },
    {
      semester: "II Year - II Semester",
      shortName: "2-2",
      sgpa: 8.75,
      cgpa: 8.38,
      totalCredits: 20,
      examDate: "July 2024",
      courses: [
        { code: "A1519", title: "DISCRETE MATHEMATICS", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Mathematics" },
        { code: "A1016", title: "BUSINESS ECONOMICS & FINANCIAL ANALYSIS", grade: "A+", gradePoints: 9, credits: 3, type: "Theory", category: "Humanities" },
        { code: "A1603", title: "OPERATING SYSTEMS", grade: "A+", gradePoints: 9, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1520", title: "OBJECT ORIENTED PROGRAMMING THROUGH JAVA", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Programming" },
        { code: "A1601", title: "SOFTWARE ENGINEERING", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1604", title: "OPERATING SYSTEMS LABORATORY", grade: "O", gradePoints: 10, credits: 1, type: "Lab", category: "Core CS" },
        { code: "A1521", title: "OBJECT ORIENTED PROGRAMMING THROUGH JAVA LABORATORY", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Programming" },
        { code: "A1522", title: "REAL-TIME RESEARCH PROJECT/SOCIETAL RELATED PROJECT", grade: "O", gradePoints: 10, credits: 2, type: "Project", category: "Projects" },
        { code: "A1605", title: "SKILL DEVELOPMENT COURSE (NODE JS / REACT JS / DJANGO)", grade: "O", gradePoints: 10, credits: 1, type: "Lab", category: "Web Technologies" },
        { code: "A1017", title: "CONSTITUTION OF INDIA", grade: "PASS", gradePoints: 0, credits: 0, type: "Non-Credit", category: "Humanities" }
      ]
    },
    {
      semester: "III Year - I Semester",
      shortName: "3-1",
      sgpa: 8.15,
      cgpa: 8.34,
      totalCredits: 20,
      examDate: "January 2025",
      courses: [
        { code: "A1019", title: "ADVANCED ENGLISH COMMUNICATION SKILLS LAB", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Humanities" },
        { code: "A1020", title: "INTELLECTUAL PROPERTY RIGHTS", grade: "PASS", gradePoints: 0, credits: 0, type: "Non-Credit", category: "Humanities" },
        { code: "A1021", title: "LOGICAL REASONING - 1", grade: "C", gradePoints: 5, credits: 1, type: "Theory", category: "Mathematics" },
        { code: "A1523", title: "DESIGN AND ANALYSIS OF ALGORITHMS", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1524", title: "COMPUTER NETWORKS", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1525", title: "COMPUTER NETWORKS LAB", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Core CS" },
        { code: "A1526", title: "WEB TECHNOLOGIES", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Web Technologies" },
        { code: "A1527", title: "WEB TECHNOLOGIES LAB", grade: "O", gradePoints: 10, credits: 1, type: "Lab", category: "Web Technologies" },
        { code: "A1528", title: "SKILL DEVELOPMENT COURSE (UI DESIGN-FLUTTER)", grade: "O", gradePoints: 10, credits: 1, type: "Lab", category: "Mobile Technologies" },
        { code: "A1553", title: "DATA ANALYTICS", grade: "B+", gradePoints: 7, credits: 3, type: "Theory", category: "Data Science" },
        { code: "A1558", title: "INFORMATION RETRIEVAL SYSTEMS", grade: "A+", gradePoints: 9, credits: 3, type: "Theory", category: "Core CS" }
      ]
    },
    {
      semester: "III Year - II Semester",
      shortName: "3-2",
      sgpa: 8.30,
      cgpa: 8.33,
      totalCredits: 20,
      examDate: "June 2025",
      courses: [
        { code: "A1529", title: "CLOUD COMPUTING", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1606", title: "AUTOMATA THEORY AND COMPILER DESIGN", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1611", title: "MACHINE LEARNING", grade: "A+", gradePoints: 9, credits: 3, type: "Theory", category: "AI & ML" },
        { code: "A1560", title: "FULL STACK DEVELOPMENT", grade: "B+", gradePoints: 7, credits: 3, type: "Theory", category: "Web Technologies" },
        { code: "A1191", title: "DISASTER PREPAREDNESS & PLANNING MANAGEMENT", grade: "A+", gradePoints: 9, credits: 3, type: "Theory", category: "Other Sciences" },
        { code: "A1612", title: "MACHINE LEARNING LAB", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "AI & ML" },
        { code: "A1561", title: "FULL STACK DEVELOPMENT LAB", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Web Technologies" },
        { code: "A1530", title: "CLOUD COMPUTING LAB", grade: "O", gradePoints: 10, credits: 1, type: "Lab", category: "Core CS" },
        { code: "A1022", title: "LOGICAL REASONING - II", grade: "B", gradePoints: 6, credits: 1, type: "Theory", category: "Mathematics" },
        { code: "A1531", title: "INDUSTRIAL ORIENTED MINI PROJECT / INTERNSHIP / BIG DATA-SPARK", grade: "A+", gradePoints: 9, credits: 1, type: "Project", category: "Projects" }
      ]
    },
    {
      semester: "IV Year - I Semester",
      shortName: "4-1",
      sgpa: 8.65,
      cgpa: 8.38,
      totalCredits: 20,
      examDate: "November 2025",
      courses: [
        { code: "A1532", title: "CRYPTOGRAPHY AND NETWORK SECURITY", grade: "A+", gradePoints: 9, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1754", title: "DATA MINING", grade: "A+", gradePoints: 9, credits: 3, type: "Theory", category: "Data Science" },
        { code: "A1534", title: "DEVOPS", grade: "A+", gradePoints: 9, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1394", title: "PRINCIPLES OF ENTREPRENEURSHIP", grade: "B+", gradePoints: 7, credits: 3, type: "Theory", category: "Humanities" },
        { code: "A1576", title: "SOFTWARE PROCESS & PROJECT MANAGEMENT", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Core CS" },
        { code: "A1533", title: "CRYPTOGRAPHY AND NETWORK SECURITY LAB", grade: "A+", gradePoints: 9, credits: 1, type: "Lab", category: "Core CS" },
        { code: "A1535", title: "DEVOPS LAB", grade: "A", gradePoints: 8, credits: 1, type: "Lab", category: "Core CS" },
        { code: "A1536", title: "PROJECT STAGE-I", grade: "O", gradePoints: 10, credits: 3, type: "Project", category: "Projects" }
      ]
    },
    {
      semester: "IV Year - II Semester",
      shortName: "4-2",
      sgpa: 8.65,
      cgpa: 8.41,
      totalCredits: 20,
      examDate: "April 2026",
      courses: [
        { code: "A1199", title: "ENVIRONMENTAL POLLUTION AND CONTROL", grade: "A", gradePoints: 8, credits: 3, type: "Theory", category: "Other Sciences" },
        { code: "A1579", title: "HUMAN COMPUTER INTERACTION", grade: "B+", gradePoints: 7, credits: 3, type: "Theory", category: "Humanities" },
        { code: "A1024", title: "ORGANIZATIONAL BEHAVIOR", grade: "B", gradePoints: 6, credits: 3, type: "Theory", category: "Humanities" },
        { code: "A1537", title: "PROJECT STAGE-II INCLUDING SEMINAR", grade: "O", gradePoints: 10, credits: 11, type: "Project", category: "Projects" }
      ]
    }
  ],
  resume: {
    name: "Rasam Sanketh",
    title: "Computer Science Engineering Student",
    contact: {
      email: "rasamsanketh126@gmail.com",
      mobile: "9063612385",
      location: "Hyderabad City, HYD 500065",
      github: "https://github.com/rasamsanketh",
      linkedin: "https://www.linkedin.com/in/rasam-sanketh"
    },
    objective: "Motivated and detail-driven Computer Science Engineering student with a strong background in web development and modern software practices. Passionate about building efficient full-stack applications using technologies like HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB. Proficient in developing both client-side and server-side solutions, integrating APIs, and crafting responsive, user-friendly interfaces. Excited to contribute to impactful projects and continue growing as a developer in a dynamic, team-oriented environment.",
    education: [
      { degree: "B. Tech CSE", institution: "Sreyas Institute of Engineering and Technology", duration: "2022 – 2026", score: "Percentage: 84% (CGPA: 8.41)" },
      { degree: "Intermediate", institution: "Balapur Chaitanya Junior College", duration: "2021 – 2022", score: "Percentage: 92%" }
    ],
    skills: {
      languages: ["HTML", "CSS", "JavaScript", "Php", "Python", "Java"],
      frontend: ["React.js", "Responsive Design", "Bootstrap"],
      backend: ["Node.js", "Express.js"],
      database: ["MongoDB", "MySQL"],
      tools: ["Git", "GitHub", "Visual Studio Code"],
      professional: ["Leadership", "Communication", "Time Management"]
    },
    projects: [
      {
        title: "IPL Score Prediction",
        link: "https://github.com/rasamsanketh/IPL-SCORE-PREDICTION",
        description: "Built a web-based application to predict IPL match scores using machine learning models in Python and an interactive JavaScript frontend. Designed APIs for seamless communication between the ML backend and UI, enabling real-time prediction display.",
        techStack: ["Python", "Scikit-learn", "JavaScript", "HTML", "CSS"]
      },
      {
        title: "Airline Reservation System",
        description: "Developed a simulated platform for flight booking and management with features like passenger registration, flight scheduling, and ticket reservation. Implemented CRUD operations for managing bookings and ensured a structured, user-friendly workflow for travellers and administrators.",
        techStack: ["React", "MySQL", "HTML/CSS", "JavaScript"]
      },
      {
        title: "Eventzy – Event Management Startup",
        link: "https://github.com/rasamsanketh/EVENTZY",
        description: "Contributed to developing a digital event management platform by building responsive interfaces, integrating APIs, and optimizing workflows to enhance user experience and scalability.",
        techStack: ["React.js", "Node.js"]
      }
    ],
    experience: [
      {
        role: "Software Development Intern",
        company: "NeuroInkX",
        duration: "AUG 2025 – NOV 2025",
        highlights: [
          "Built and optimized web features using HTML, CSS, JavaScript, React.js.",
          "Collaborated in UI/UX development, debugging, and testing.",
          "Worked with Git/GitHub in an agile team environment."
        ]
      }
    ],
    certificates: [
      { name: "Internship at Cognifyz Technologies", area: "Web Development" },
      { name: "Certification by Goldman Sachs", area: "Password Cracking Challenge" },
      { name: "Certification by Wipro", area: "Java FullStack (TalentNextCourse)" }
    ],
    languagesKnown: ["English", "Telugu", "Hindi"]
  }
};
