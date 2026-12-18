/**
 * ==============================================================================
 * COURSE DATA - CEUC202: Computer Organization and Architecture (COA)
 * Department of Information Technology - CSPIT, CHARUSAT
 * Course Faculty: Dr. Aneri Pandya (Assistant Professor)
 * Email: aneripandya.it@charusat.ac.in
 * ==============================================================================
 */

export const courseTemplateData = {
  // 1. Course & Department Identification
  meta: {
    code: "CEUC202",
    shortCode: "CEUC202 - COA",
    name: "Computer Organization and Architecture",
    shortName: "Computer Architecture",
    department: "Information Technology",
    university: "CHARUSAT",
    institute: "CSPIT",
    faculty: "Faculty of Technology and Engineering (FTE)",
    semester: "Semester IV",
    credits: "3.0 Credits (3L + 0P)",
    prerequisites: [
      "Digital Electronics"
    ],
    academicYear: "2026 - 2027",
    description:
      "This course offers a fundamental understanding of the concepts in Computer Organization and Architecture. It provides students with an understanding of the design of fundamental blocks used for building a computer system and interfacing techniques of these blocks to achieve different configurations of an \"entire computer system\". The course emphasizes on computer design & parameter measurement, computer arithmetic used in computing, cache memory configuration and optimization principles.",
    objectives: [
      "To provide introduction to Instruction Set Architecture and Practical exposure through simulation tools/Microprocessor Kits.",
      "To explore the basic concepts of computer organization & computer architecture design, Computer System Components: Processor, Memory, and Performance evaluation.",
      "To provide insight details in Processor Components: Control Unit, Registers, Cache Memory, ALU, and Instruction Execution Unit."
    ],
    syllabusPdfUrl: "https://drive.google.com/file/d/1ksIWQKZgiimaIcCaWuAVwiS5Yt2BdpOA/view?usp=sharing",
    syllabusLocalUrl: "/CEUC202_COA_Syllabus.pdf",
    lessonPlanPreviewUrl: "https://drive.google.com/file/d/1yhrQy4TO881AEStgaP4WIaiNPU7siXi5/preview",
    lessonPlanLocalUrl: "/CEUC202_COA_Lesson_Plan.xlsx",
    presentationsDriveUrl: "https://drive.google.com/drive/folders/19Vqz2Rms_hfF-6XW7nwIyLvpNzsUBfDR?usp=sharing",
    questionBankUrl: "https://drive.google.com/drive/folders/1X_5olyAhuXrBHBM8-xnV1_A5GWmGkfEI?usp=sharing",
    logisimSimulationsUrl: "https://drive.google.com/drive/folders/1w7NCizlBg3g0ks64h8-Izffw30X3RQJg?usp=sharing",
    worksheetsUrl: "https://drive.google.com/drive/folders/14IDZ2QJDNEB6rwUFoJIq1AmU2TrxUs9c?usp=sharing",
    universityPapersUrl: "https://drive.google.com/drive/folders/1aU-wme65smO4zbVPqVvgg2RtbfkAAtRq?usp=sharing",
    assignment1Url: "https://drive.google.com/file/d/1Hp2L_hEYvrp39sHhP8IXZpf7FXz3Vlhq/view?usp=sharing",
    coordinator: "Dr. Aneri Pandya",
    contactEmail: "aneripandya.it@charusat.ac.in"
  },

  // 2. Subject Faculty & Division Teaching Team
  facultyData: {
    coordinator: "Dr. Aneri Pandya",
    divisionAllocations: [
      {
        division: "IT - 1 & IT - 2",
        lectures: ["Dr. Aneri Pandya"],
        labs: []
      }
    ],
    facultyList: [
      {
        name: "Dr. Aneri Pandya",
        role: "Assistant Professor",
        department: "Department of Information Technology, CSPIT",
        allocations: "Theory Lectures & Course Coordination • IT Department",
        initials: "AP",
        email: "aneripandya.it@charusat.ac.in"
      }
    ]
  },

  // Resource Persons alias pointing to faculty list
  resourcePersons: [
    {
      name: "Dr. Aneri Pandya",
      role: "Assistant Professor",
      department: "Department of Information Technology, CSPIT",
      allocations: "Theory Lectures & Course Coordination • IT Department",
      initials: "AP",
      email: "aneripandya.it@charusat.ac.in"
    }
  ],

  // 3. Course Outcomes (CO1 to CO5) - Official from CHARUSAT Syllabus
  courseOutcomes: [
    {
      code: "CO1",
      title: "Arithmetic, Logic, Shift & Control Circuits",
      description: "Understand and Design of Arithmetic circuit, Logic circuit, Shift circuit and Control Unit circuit by using elements of digital logic.",
      bloomLevel: "Understand / Design"
    },
    {
      code: "CO2",
      title: "CPU, Instruction Formats & Pipelining",
      description: "Visualize and understand the working of CPU, different instruction formats, addressing modes, pipeline and vector processing.",
      bloomLevel: "Understand / Analyze"
    },
    {
      code: "CO3",
      title: "Clock Periods, Performance & Throughput",
      description: "Use various metrics to calculate and analyze clock periods, performance, and instruction throughput of single-cycle, multi-cycle, and pipelined implementations of a simple instruction set.",
      bloomLevel: "Apply / Analyze"
    },
    {
      code: "CO4",
      title: "Complement Arithmetic & Multiplication",
      description: "Understand and apply r's and r-1's complement in Addition, Subtraction and Multiplication of signed and unsigned numbers.",
      bloomLevel: "Understand / Apply"
    },
    {
      code: "CO5",
      title: "Cache Design & Virtual Address Mapping",
      description: "Show how cache design parameters affect the performance of program and Map a virtual address into a physical address.",
      bloomLevel: "Apply / Evaluate"
    }
  ],

  // Articulation Matrix (Official CO-PO-PSO Matrix from Syllabus PDF Page 3)
  articulationMatrix: {
    headers: ["CO", "PO1", "PO2", "PO3", "PO4", "PO5", "PO6", "PO7", "PO8", "PO9", "PO10", "PO11", "PO12", "PSO1", "PSO2"],
    rows: [
      { co: "CO1", scores: ["3", "3", "2", "3", "2", "1", "-", "-", "-", "-", "-", "-", "-", "-"] },
      { co: "CO2", scores: ["3", "3", "3", "3", "2", "1", "-", "-", "-", "-", "-", "-", "-", "-"] },
      { co: "CO3", scores: ["3", "3", "3", "3", "3", "1", "-", "-", "-", "-", "-", "-", "-", "-"] },
      { co: "CO4", scores: ["3", "2", "2", "3", "2", "1", "-", "-", "-", "-", "-", "-", "-", "-"] },
      { co: "CO5", scores: ["3", "3", "3", "3", "3", "1", "-", "-", "-", "-", "-", "-", "-", "-"] }
    ]
  },

  // 4. Teaching and Examination Scheme (Official: 3L + 0P, 3 Credits, 100 Marks)
  teachingScheme: {
    lectures: "3 Hours / Week",
    practicals: "0 Hours / Week",
    tutorial: "-",
    credits: "3.0",
    totalHours: 45,
    theoryMarks: {
      continuous: 50,
      endSem: 50,
      total: 100
    },
    practicalMarks: {
      continuous: 0,
      endSem: 0,
      total: 0
    },
    grandTotal: 100
  },

  // 5. Theory Assessment Structure (100 Marks Total: 50 Internal + 50 University)
  theoryAssessment: {
    totalMarks: 100,
    internalMarks: 50,
    endSemMarks: 50,
    components: [
      {
        id: "tablet-exam",
        name: "Tablet-Based Exam",
        marks: 20,
        type: "Objective & Analytical",
        badgeType: "badge-blue",
        description: "Institutional mid-semester digital examination conducted on tablets evaluating core COA concepts and problem solving."
      },
      {
        id: "gate-assignments",
        name: "GATE Based Assignments + Viva",
        marks: 10,
        type: "Continuous Evaluation",
        badgeType: "badge-cyan",
        description: "Problem-solving assignments inspired by GATE Computer Organization & Architecture questions, followed by individual viva."
      },
      {
        id: "cat",
        name: "Continuous Assessment Test",
        marks: 10,
        type: "Periodic Test",
        badgeType: "badge-purple",
        description: "Unit-wise continuous assessment test tracking conceptual clarity and numerical accuracy throughout the semester."
      },
      {
        id: "xr-demo",
        name: "XR Based COA Concept Demonstration",
        marks: 10,
        type: "Experiential Learning",
        badgeType: "badge-emerald",
        description: "Interactive Extended Reality (XR) based demonstration visualizing CPU, ALU, pipeline, or memory hierarchy concepts."
      }
    ],
    universityPapers: {
      name: "Previous Year University Papers",
      url: "https://drive.google.com/drive/folders/1aU-wme65smO4zbVPqVvgg2RtbfkAAtRq?usp=sharing"
    },
    assignments: [
      {
        id: "asg-1",
        number: "Assignment 1",
        title: "Register Transfer, Microoperations & Basic Computer Design",
        deadline: "As announced in class",
        weightage: "Part of 10 Marks",
        topics: "RTL notation, common bus design using multiplexers and tri-state buffers, arithmetic/logic/shift circuits, instruction formats, and basic computer design.",
        submissionStatus: "Available on Drive",
        url: "https://drive.google.com/file/d/1Hp2L_hEYvrp39sHhP8IXZpf7FXz3Vlhq/view?usp=sharing"
      },
      {
        id: "asg-2",
        number: "Assignment 2",
        title: "CPU Pipelining, Performance Measures, Arithmetic & Memory Organization",
        deadline: "To be announced",
        weightage: "Part of 10 Marks",
        topics: "Addressing modes, instruction pipeline hazards, Amdahl's law & CPU performance calculations, signed complement arithmetic, and cache mapping analysis.",
        submissionStatus: "Upcoming",
        url: null
      }
    ]
  },

  // 6. Course Materials & References (Exact Links from CE COA Material Page & Syllabus PDF)
  materialsData: {
    presentationsDriveUrl: "https://drive.google.com/drive/folders/19Vqz2Rms_hfF-6XW7nwIyLvpNzsUBfDR?usp=sharing",
    questionBankUrl: "https://drive.google.com/drive/folders/1X_5olyAhuXrBHBM8-xnV1_A5GWmGkfEI?usp=sharing",
    logisimSimulationsUrl: "https://drive.google.com/drive/folders/1w7NCizlBg3g0ks64h8-Izffw30X3RQJg?usp=sharing",
    worksheetsUrl: "https://drive.google.com/drive/folders/14IDZ2QJDNEB6rwUFoJIq1AmU2TrxUs9c?usp=sharing",

    simulationTools: [
      {
        id: "tool-logisim",
        title: "Logisim Digital Logic Simulator",
        description: "Open-source educational tool for designing and simulating digital logic circuits, adders, ALUs, registers, and control units.",
        url: "https://sourceforge.net/projects/circuit/",
        badge: "Simulation Tool"
      },
      {
        id: "tool-cpulator",
        title: "CPUlator Computer System Simulator",
        description: "Web-based simulator and debugger for ARM, Nios II, MIPS, and RISC-V computer systems, registers, and memory.",
        url: "https://cpulator.01xz.net/",
        badge: "Online Simulator"
      }
    ],

    youtubePlaylists: [
      {
        id: "yt-1",
        title: "Introduction to Computer Organization & Architecture - Neso Academy",
        topics: "Structured beginner-friendly lectures covering digital logic fundamentals, CPU organization, instruction execution, pipelining, and memory systems.",
        url: "https://www.youtube.com/watch?v=Ol8D69VKX2k&list=PLBlnK6fEyqRgLLlzdgiTUKULKJPYc0A4q",
        badge: "Neso Academy"
      },
      {
        id: "yt-2",
        title: "Computer Organization and Architecture - Gate Smashers",
        topics: "GATE-oriented playlist covering addressing modes, instruction formats, pipelining, cache mapping, and numerical problem solving.",
        url: "https://www.youtube.com/watch?v=L9X7XXfHYdU&list=PLxCzCOWd7aiHMonh3G6QNKq53C6oNXGrX",
        badge: "Gate Smashers"
      },
      {
        id: "yt-3",
        title: "Computer Organization and Architecture - Sanchit Jain",
        topics: "Comprehensive theory and numerical walkthroughs aligned with university exams and GATE Computer Science / IT syllabus.",
        url: "https://www.youtube.com/watch?v=q5nwPZ0fNnY&list=PLmXKhU9FNesS4B30OmgxP7nrzq1UhiMiv",
        badge: "Sanchit Jain"
      },
      {
        id: "yt-4",
        title: "Ben Eater: Building an 8-bit Computer from Scratch",
        topics: "Hands-on visual hardware series showing registers, ALU, clock pulses, RAM, bus transfers, and control logic built on breadboards.",
        url: "https://www.youtube.com/c/BenEater",
        badge: "Hands-on Hardware"
      }
    ],

    onlineCourseMaterials: [
      {
        id: "mat-1",
        title: "NAND2TETRIS: From Nand to Tetris",
        description: "Build a modern general-purpose computer system from first principles, starting from basic NAND logic gates up to assembler and architecture.",
        url: "https://www.nand2tetris.org/course",
        badge: "Online Course"
      },
      {
        id: "mat-2",
        title: "MIT OpenCourseWare 6.004: Computation Structures",
        description: "MIT's classic Spring 2017 course covering digital systems, processor architecture, pipelining, caches, and virtual memory.",
        url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
        badge: "MIT OCW"
      },
      {
        id: "mat-3",
        title: "NPTEL: High Performance Computer Architecture - Prof. Ajit Pal (IIT Kharagpur)",
        description: "Official syllabus-recommended NPTEL course with deep coverage of cache memory organization and pipelining.",
        url: "https://nptel.ac.in/courses/106105033",
        badge: "NPTEL / IIT Kharagpur"
      },
      {
        id: "mat-4",
        title: "NPTEL: Computer Organization and Architecture - A Pedagogical Aspect",
        description: "Comprehensive NPTEL online course focusing on clear pedagogical explanations of COA fundamentals and CPU design.",
        url: "https://onlinecourses.nptel.ac.in/noc21_cs37/course",
        badge: "NPTEL / SWAYAM"
      },
      {
        id: "mat-5",
        title: "GeeksforGeeks: Computer Organization & Architecture Tutorials",
        description: "Concise written tutorials, diagrams, and solved GATE practice problems across all COA units.",
        url: "https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-and-architecture-tutorials/",
        badge: "Reference Website"
      },
      {
        id: "mat-6",
        title: "William Stallings - Computer Organization & Architecture Book Website",
        description: "Companion website for the prescribed William Stallings reference book with slides, links, and supplementary resources.",
        url: "http://williamstallings.com/ComputerOrganization/",
        badge: "Book Companion"
      }
    ],

    // Prescribed Textbooks from Official Syllabus PDF
    textbooks: [
      {
        id: "tb-1",
        title: "Computer System Architecture",
        authors: "M. Morris Mano",
        edition: "3rd Edition",
        publisher: "Prentice Hall",
        type: "Prescribed Text Book"
      },
      {
        id: "tb-2",
        title: "Computer Organization and Design MIPS Edition: The Hardware/Software Interface",
        authors: "John L. Hennessy & David A. Patterson",
        edition: "MIPS Edition",
        publisher: "Morgan Kaufmann Series in Computer Architecture and Design",
        type: "Prescribed Text Book"
      }
    ],

    // Prescribed Reference Books from Official Syllabus PDF & Material Page
    referenceBooks: [
      {
        id: "rb-1",
        title: "Structured Computer Organization",
        authors: "Andrew S. Tanenbaum",
        edition: "Reference",
        publisher: "Pearson Education",
        description: "Layered view of computer architecture from digital logic gates to microarchitecture and ISA levels.",
        type: "Reference Book"
      },
      {
        id: "rb-2",
        title: "Computer Organization & Architecture: Designing for Performance",
        authors: "William Stallings",
        edition: "8th Edition",
        publisher: "Pearson Prentice Hall",
        description: "Strong emphasis on performance evaluation, cache hierarchy, pipelining, and modern processor design.",
        type: "Reference Book"
      },
      {
        id: "rb-3",
        title: "The Essentials of Computer Organization and Architecture",
        authors: "Linda Null & Julia Lobur",
        edition: "Reference",
        publisher: "Jones & Bartlett Learning",
        description: "Clear conceptual introduction to Boolean logic, computer arithmetic, MARIE architecture, and memory.",
        type: "Reference Book"
      },
      {
        id: "rb-4",
        title: "Computer Architecture & Organization",
        authors: "John P. Hayes",
        edition: "Reference",
        publisher: "McGraw-Hill",
        description: "Classic reference covering processor design, control units, arithmetic circuits, and system organization.",
        type: "Reference Book"
      },
      {
        id: "rb-5",
        title: "Computer Architecture: Pipelined and Parallel Processor Design",
        authors: "Michael J. Flynn",
        edition: "4th Edition",
        publisher: "Jones & Bartlett",
        description: "Focused treatment of pipelining, Flynn's taxonomy, and parallel processor architectures.",
        type: "Reference Book"
      }
    ]
  },

  // 7. Lesson Planning Units / Lecture Plan (Exact 5 Units & 45 Lecture Hours from Official Syllabus PDF & Excel)
  lessonPlanning: {
    title: "Lesson Planning",
    previewUrl: "https://drive.google.com/file/d/1yhrQy4TO881AEStgaP4WIaiNPU7siXi5/preview",
    localXlsxUrl: "/CEUC202_COA_Lesson_Plan.xlsx",
    prerequisitesList: [
      {
        id: "pr-1",
        topic: "Digital Electronics Fundamentals (Number Systems, Logic Gates, Boolean Algebra & K-Maps)",
        reference: "Course Pre-requisite (Official Syllabus)",
        url: null
      },
      {
        id: "pr-2",
        topic: "Combinational Circuits: Adders, Multiplexers, Decoders & Encoders",
        reference: "Logisim Practice & Unit 1 Foundation",
        url: "https://sourceforge.net/projects/circuit/"
      },
      {
        id: "pr-3",
        topic: "Sequential Circuits: Flip-Flops, Registers, Counters & Clock Signals",
        reference: "Morris Mano Digital Design Basics",
        url: "https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-and-architecture-tutorials/"
      }
    ],
    units: [
      {
        unit: 1,
        title: "Register Transfer and Microoperations & Basic Computer Organization and Design",
        coMapped: "CO1",
        hours: 13,
        weightage: "29%",
        topics: [
          "1.1 Register Transfer Language",
          "1.2 Register Transfer",
          "1.3 Bus and Memory Transfers",
          "1.4 Arithmetic, Logic and Shift Micro-Operations",
          "1.5 Arithmetic Logic Shift Unit",
          "1.6 Instruction Codes",
          "1.7 Computer Registers, Computer Instructions",
          "1.8 Timing and Control, Instruction Cycle",
          "1.9 Memory Reference, Instructions, Input-Output and Interrupt",
          "1.10 Complete Computer Description, Design of Basic Computer, Design of Accumulator Logic"
        ],
        selfStudyLinks: [
          { name: "Logisim Simulation Tool", url: "https://sourceforge.net/projects/circuit/" },
          { name: "Ben Eater: 8-bit Computer", url: "https://www.youtube.com/c/BenEater" },
          { name: "Logisim Simulations Folder", url: "https://drive.google.com/drive/folders/1w7NCizlBg3g0ks64h8-Izffw30X3RQJg?usp=sharing" }
        ]
      },
      {
        unit: 2,
        title: "Central Processing Unit & Pipeline and Vector Processing",
        coMapped: "CO2",
        hours: 12,
        weightage: "26%",
        topics: [
          "2.1 General Register Organization & Stack Organization",
          "2.2 Instruction Formats, Addressing Modes",
          "2.3 Parallel Processing & Pipelining",
          "2.4 Arithmetic Pipeline & Instruction Pipeline",
          "2.5 RISC Pipeline"
        ],
        selfStudyLinks: [
          { name: "CPUlator Simulator", url: "https://cpulator.01xz.net/" },
          { name: "MIT 6.004 Computation Structures", url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/" },
          { name: "Gate Smashers COA Playlist", url: "https://www.youtube.com/watch?v=L9X7XXfHYdU&list=PLxCzCOWd7aiHMonh3G6QNKq53C6oNXGrX" }
        ]
      },
      {
        unit: 3,
        title: "Performance Measures",
        coMapped: "CO3",
        hours: 4,
        weightage: "9%",
        topics: [
          "3.1 Performance and Cost, Purchasing perspective",
          "3.2 Design perspective Notions of Performance: Latency and throughput, Performance and time, computer clocks, Computing CPU time and cycles, Improving Performance",
          "3.3 Linking instruction, cycles and time, CIPS and MIPS examples, Computer Benchmarks, Sources of Benchmark: SPEC 89 and SPEC 95",
          "3.4 Amdahl's law, Estimating performance improvements, poor performance metrics"
        ],
        selfStudyLinks: [
          { name: "William Stallings Book Website", url: "http://williamstallings.com/ComputerOrganization/" },
          { name: "GeeksforGeeks COA Tutorials", url: "https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-and-architecture-tutorials/" }
        ]
      },
      {
        unit: 4,
        title: "Computer Arithmetic",
        coMapped: "CO4",
        hours: 8,
        weightage: "18%",
        topics: [
          "4.1 Introduction: Binary, Octal, Decimal, Hexadecimal representation",
          "4.2 Integer Numbers: Sign-Magnitude, 1's complement, 2's complement",
          "4.3 Addition, Subtraction & Multiplication Algorithm"
        ],
        selfStudyLinks: [
          { name: "Floating-Point Representation Notes (UW)", url: "http://pages.cs.wisc.edu/~markhill/cs354/Fall2008/notes/flpt.apprec.html" },
          { name: "Neso Academy COA Playlist", url: "https://www.youtube.com/watch?v=Ol8D69VKX2k&list=PLBlnK6fEyqRgLLlzdgiTUKULKJPYc0A4q" }
        ]
      },
      {
        unit: 5,
        title: "Memory Organization",
        coMapped: "CO5",
        hours: 8,
        weightage: "18%",
        topics: [
          "5.1 Memory construction, size, speed, cost and data unit, Tradeoffs between them",
          "5.2 PROM, EEPROM, DRAM, SRAM, Memory Technologies, Hierarchical organization",
          "5.3 Principle of locality, Simple Cache organization, Miss rate, block size, cache policies",
          "5.4 Cache Organization: Mapping alternatives - direct, associative and set associative, processor performance with cache, memory organization and miss penalty",
          "5.5 Policies for read, load, fetch, replacement and write, How Caches work, Size of tags, Performance analysis examples"
        ],
        selfStudyLinks: [
          { name: "NPTEL: High Performance Computer Architecture", url: "https://nptel.ac.in/courses/106105033/" },
          { name: "Memory Organization Reference (BOU PDF)", url: "https://www.ebookbou.edu.bd/Books/Text/SST/DCSA/dcsa_2301/Unit-08.pdf" },
          { name: "Memory Hierarchy Video Reference", url: "https://www.youtube.com/watch?v=qlH4-oHnBb8" }
        ]
      }
    ],

    // Exact 45-Hour Lecture Schedule parsed from Official CEUC202 Lesson Plan.xlsx
    lectures: [
      { id: "L01", unit: 1, topic: "Introduction and Register Transfer Language", detail: "Syllabus, Pedagogy, Rubrics, Course Objectives & Outcomes, Evaluation Scheme, Digital System Overview, Modular Design, Registers, Micro-operations, RTL", aids: "PPT | Discussion", ref: "Morris Mano [4.1]", co: "CO1" },
      { id: "L02", unit: 1, topic: "Register Transfer, Bus and Memory Transfers", detail: "Registers, register transfer, control functions, block & timing diagrams, basic symbols, Common Bus concept, Bus Selection using Multiplexers", aids: "PPT | Chalk Board | Logisim", ref: "Morris Mano [4.2, 4.3]", co: "CO1" },
      { id: "L03", unit: 1, topic: "Bus and Memory Transfers, Arithmetic, Logic & Shift Micro-Operations", detail: "Tri-State Buffers, Common Bus with Tri-State Buffers & Decoder, Memory Read/Write, Binary Adder, Adder-Subtractor, Incrementer, Arithmetic Circuit", aids: "PPT | Chalk Board | Logisim", ref: "Morris Mano [4.3, 4.4]", co: "CO1" },
      { id: "L04", unit: 1, topic: "Arithmetic, Logic and Shift Micro-Operations", detail: "Logical Micro-operations, Special Symbols, Logic Circuit design, Shift Micro-operations (Logical, Circular, Arithmetic), Combinational Shifter Circuit", aids: "PPT | Chalk Board | Logisim", ref: "Morris Mano [4.5, 4.6]", co: "CO1" },
      { id: "L05", unit: 1, topic: "Arithmetic Logic Shift Unit (ALSU)", detail: "One stage of Arithmetic Logic Shift Unit, Function Table, Design and Analysis examples of ALSU", aids: "PPT | Chalk Board | Logisim", ref: "Morris Mano [4.7]", co: "CO1" },
      { id: "L06", unit: 1, topic: "Instruction Codes, Computer Registers", detail: "Instruction Codes, Opcode and Operand, Stored Program Organization, Accumulator, Immediate/Direct/Indirect Addressing, Basic Computer Registers on Common Bus", aids: "PPT | Chalk Board", ref: "Morris Mano [5.1, 5.2]", co: "CO1" },
      { id: "L07", unit: 1, topic: "Computer Registers, Computer Instructions", detail: "Control Signals for Data Transfers, Memory/Register/I-O Reference Instruction Formats, Hexadecimal Codes, Instruction Set Completeness", aids: "PPT | Logisim | Worksheet", ref: "Morris Mano [5.2, 5.3]", co: "CO1" },
      { id: "L08", unit: 1, topic: "Timing and Control", detail: "Clock Pulses, Hardwired vs Micro-programmed Control Unit, Basic Processor Control Unit, Timing Signals, Control Signals & Mnemonics", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [5.4]", co: "CO1" },
      { id: "L09", unit: 1, topic: "Instruction Cycle", detail: "Phases of Instruction Cycle, Fetch and Decode Phase, Micro-operations, Control Circuit Design, Determining Instruction Type, Flowchart", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [5.4]", co: "CO1" },
      { id: "L10", unit: 1, topic: "Register Reference and Memory Reference Instructions", detail: "Execution of Register-Reference Instructions, Execution of Memory-Reference Instructions, Subroutine Call", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [5.5, 5.6]", co: "CO1" },
      { id: "L11", unit: 1, topic: "Input-Output and Interrupt", detail: "I/O Configuration, Input/Output Registers, I/O Instructions, Program Interrupt, Flowchart & Demonstration of Interrupt Cycle, Modified Fetch Phase", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [5.7]", co: "CO1" },
      { id: "L12", unit: 1, topic: "Complete Computer Description & Design of Basic Computer", detail: "Flowchart for Computer Operation, Control Functions & Micro-operations, Control Logic Gates, Control of AR, Flip-flop, Common-Bus & Encoder", aids: "PPT | Logisim | Design Reasoning", ref: "Morris Mano [5.8, 5.9]", co: "CO1" },
      { id: "L13", unit: 1, topic: "Design of Basic Computer & Accumulator Logic", detail: "Design of Accumulator Logic, Circuit associated with AC, Control of AC Register, One stage of Adder and Logic Circuit", aids: "PPT | Logisim | Worksheet", ref: "Morris Mano [5.9, 5.10]", co: "CO1" },
      { id: "L14", unit: 2, topic: "General Register Organization", detail: "General Register Organization Block Diagram, Control Word, Encoding of Register Selection Field and ALU Operations, CPU Micro-operation examples", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [8.2]", co: "CO2" },
      { id: "L15", unit: 2, topic: "Stack Organization", detail: "LIFO, Stack Pointer, Register Stack (64-word), PUSH/POP operations, Memory Stack, Stack Limits, Reverse Polish Notation (RPN)", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [8.3]", co: "CO2" },
      { id: "L16", unit: 2, topic: "Instruction Formats (Part 1)", detail: "Instruction Formats across Single Accumulator Organization, General Register Organization, and Stack Organization", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [8.4]", co: "CO2" },
      { id: "L17", unit: 2, topic: "Instruction Formats (Part 2)", detail: "Example codes with Three-Address, Two-Address, One-Address, Zero-Address field instructions, and RISC Instructions", aids: "PPT | Chalk Board", ref: "Morris Mano [8.4]", co: "CO2" },
      { id: "L18", unit: 2, topic: "Addressing Modes (Part 1)", detail: "Mode Field, Immediate, Register, Register Indirect, Auto-increment/Auto-decrement, Direct, Indirect, Relative, Indexed, Base Register modes", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [8.5]", co: "CO2" },
      { id: "L19", unit: 2, topic: "Addressing Modes (Part 2)", detail: "Worked examples and cost-comparison analysis across different addressing modes", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [8.5]", co: "CO2" },
      { id: "L20", unit: 2, topic: "Parallel Processing", detail: "Parallel Processing, Throughput, Processor with Multiple Functional Units, Flynn's Classification", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [9.1]", co: "CO2" },
      { id: "L21", unit: 2, topic: "Pipelining Fundamentals", detail: "Pipeline Processing Example, Register Contents, Space-Time Diagram, Four-Segment Pipeline, Speedup, Multiple Functional Units", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [9.2]", co: "CO2" },
      { id: "L22", unit: 2, topic: "Arithmetic Pipeline", detail: "Four-Segment Arithmetic Pipeline for Floating-Point Arithmetic Operations", aids: "PPT | Discussion | Chalk Board", ref: "Morris Mano [9.3]", co: "CO2" },
      { id: "L23", unit: 2, topic: "Instruction Pipeline", detail: "Six-Segment Instruction Cycle, Four-Segment CPU Pipeline, Timing of Instruction Pipeline", aids: "PPT | Chalk Board", ref: "Morris Mano [9.4]", co: "CO2" },
      { id: "L24", unit: 2, topic: "Pipeline Conflicts & Solutions", detail: "Pipeline Hazards: Resource Conflicts, Data Dependency Conflicts, Branch Difficulties and Solutions", aids: "PPT | Chalk Board | Worksheet", ref: "Morris Mano [9.4]", co: "CO2" },
      { id: "L25", unit: 2, topic: "RISC Pipeline", detail: "Single-cycle Instruction Execution, Three-Segment Instruction Pipeline, Delayed Load, Delayed Branch", aids: "PPT | Chalk Board", ref: "Morris Mano [9.5]", co: "CO2" },
      { id: "L26", unit: 3, topic: "Performance and Cost (Purchasing Perspective)", detail: "Performance and Cost trade-offs from a purchasing perspective", aids: "PPT | Chalk Board", ref: "Hennessy & Patterson [Ch. 1] | Stallings [Ch. 2]", co: "CO3" },
      { id: "L27", unit: 3, topic: "Notions of Performance & CPU Time", detail: "Latency and throughput, Performance and execution time, Computer clocks, Computing CPU time and cycles, Improving Performance", aids: "PPT | Chalk Board", ref: "Hennessy & Patterson [Ch. 1] | Stallings [Ch. 2]", co: "CO3" },
      { id: "L28", unit: 3, topic: "Cycles, MIPS & Benchmarks", detail: "Linking instructions, cycles and time, CPI and MIPS examples, Computer Benchmarks: SPEC 89 and SPEC 95", aids: "PPT | Chalk Board", ref: "Hennessy & Patterson [Ch. 1] | Stallings [Ch. 2]", co: "CO3" },
      { id: "L29", unit: 3, topic: "Amdahl's Law & Poor Performance Metrics", detail: "Amdahl's Law, Estimating performance improvements, analyzing poor performance metrics", aids: "PPT | Chalk Board", ref: "Hennessy & Patterson [Ch. 1] | Stallings [Ch. 2]", co: "CO3" },
      { id: "L30", unit: 4, topic: "Introduction: Binary, Octal, Decimal", detail: "Introduction to Number Systems and Computer Arithmetic, Binary, Decimal, and Octal representations", aids: "Chalk Board", ref: "Lecture Notes", co: "CO4" },
      { id: "L31", unit: 4, topic: "Hexadecimal Representation", detail: "Hexadecimal number system conversions and usage in computer architecture", aids: "Chalk Board", ref: "Lecture Notes", co: "CO4" },
      { id: "L32", unit: 4, topic: "Integer Numbers: Sign-Magnitude", detail: "Signed and unsigned numbers, Sign-Magnitude representation, range, limitations, and examples", aids: "PPT | Chalk Board | Discussion", ref: "Morris Mano / Notes", co: "CO4" },
      { id: "L33", unit: 4, topic: "1's Complement Representation", detail: "Concept of 1's complement, negative number representation, addition/subtraction, end-around carry examples", aids: "PPT | Chalk Board", ref: "Morris Mano / Notes", co: "CO4" },
      { id: "L34", unit: 4, topic: "2's Complement Representation", detail: "Concept of 2's complement, range, advantages over sign-magnitude & 1's complement, addition/subtraction & overflow", aids: "PPT | Chalk Board", ref: "Morris Mano / Notes", co: "CO4" },
      { id: "L35", unit: 4, topic: "Addition & Subtraction Algorithms", detail: "Binary addition algorithm, binary subtraction using 2's complement, step-by-step worked examples", aids: "PPT | Chalk Board", ref: "Morris Mano / Notes", co: "CO4" },
      { id: "L36", unit: 4, topic: "Multiplication Algorithm (Part 1)", detail: "Binary multiplication, Shift-and-Add algorithm, signed multiplication fundamentals", aids: "PPT | Chalk Board", ref: "Morris Mano / Notes", co: "CO4" },
      { id: "L37", unit: 4, topic: "Multiplication Algorithm (Part 2)", detail: "Worked examples and hardware walkthrough of binary multiplication algorithms", aids: "PPT | Chalk Board", ref: "Morris Mano / Notes", co: "CO4" },
      { id: "L38", unit: 5, topic: "Memory Construction & Memory Size", detail: "Role of memory in computer system, Memory construction, Parameters: size, speed, cost, data unit", aids: "PPT | Chalk Board", ref: "Stallings / Notes", co: "CO5" },
      { id: "L39", unit: 5, topic: "Memory Speed, Cost & Data Unit", detail: "Detailed analysis of memory access speed, cost per bit, and data transfer units", aids: "PPT | Chalk Board", ref: "Stallings / Notes", co: "CO5" },
      { id: "L40", unit: 5, topic: "Memory Trade-offs", detail: "Speed vs Cost and Size vs Speed trade-offs, Cost per bit concept, Registers, Cache, Main & Secondary Memory examples", aids: "PPT | Chalk Board", ref: "Stallings / Notes", co: "CO5" },
      { id: "L41", unit: 5, topic: "PROM & EEPROM", detail: "Read-Only Memory technologies: Programmable ROM (PROM) and Electrically Erasable PROM (EEPROM)", aids: "PPT | Chalk Board", ref: "Stallings / Notes", co: "CO5" },
      { id: "L42", unit: 5, topic: "DRAM & SRAM", detail: "Dynamic RAM vs Static RAM architecture, refresh cycles, speed, density, and cache vs main memory roles", aids: "PPT | Chalk Board", ref: "Stallings / Notes", co: "CO5" },
      { id: "L43", unit: 5, topic: "Memory Technologies (Overview)", detail: "Comparative overview of modern semiconductor memory technologies and characteristics", aids: "PPT | Chalk Board", ref: "Stallings / Notes", co: "CO5" },
      { id: "L44", unit: 5, topic: "Hierarchical Organization & Principle of Locality", detail: "Memory hierarchy levels, temporal and spatial locality principles", aids: "PPT | Chalk Board | Discussion", ref: "Stallings / Notes", co: "CO5" },
      { id: "L45", unit: 5, topic: "Cache Organization, Miss Rate, Block Size & Policies", detail: "Direct, associative & set-associative mapping, tag sizing, hit/miss rate, replacement & write policies, performance analysis", aids: "PPT | Chalk Board | Discussion", ref: "Stallings / Notes", co: "CO5" }
    ]
  }
};
