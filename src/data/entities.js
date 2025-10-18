// Unified entity dataset for College + Corporate access and MOU management.
// Schema:
// {
//   id: string,
//   kind: "college" | "corporate",
//   name: string,
//   code: string,
//   address: string,
//   contact: { name, designation, phone, email },
//   mou: {
//     document: string,
//     startDate: string, // ISO
//     endDate: string,   // ISO
//     status: "valid" | "expired" | "hold" | "rejected",
//     reason?: string,
//   },
//   subscription: {
//     base: {
//       noOfUsers: number,
//       servicesCount: number,         // shown as "Default Service" count
//       pricePerUser: number,          // shown as "Price per User"
//       totalPrice?: number,           // optional: can be derived = noOfUsers * pricePerUser
//     },
//     extensions: Array<{
//       key: "ext1" | "ext2" | "ext3",
//       uploadedCsv?: string,
//       startDate?: string,
//       endDate?: string,
//       services?: number,
//       totalUsers?: number,
//       usersUploaded?: number,
//       pricePerUser?: number,
//       paymentStatus?: "Pending" | "Received",
//       status?: "valid" | "hold" | "rejected",
//       reason?: string,
//     }>,
//   },
//   // Optional UI overlay placeholders (can be ignored by domain):
//   servicesCounts?: { aiResume?: number, aiCover?: number, resumeOpt?: number, jobSearch?: number, linkedin?: number, ats?: number },
//   priceOverrides?: { aiResume?: number, aiCover?: number, resumeOpt?: number, jobSearch?: number, linkedin?: number, ats?: number },
// }

const entities = [
  // Colleges (Valid)
  {
    id: "COL-001",
    kind: "college",
    name: "Delhi University",
    code: "DU-001",
    address: "Benito Juarez Marg, South Campus, New Delhi, 110021",
    contact: {
      name: "Ramesh Verma",
      designation: "Principal",
      phone: "9876543210",
      email: "r.verma@du.ac.in",
    },
    mou: {
      document: "du_mou.pdf",
      startDate: "2024-01-01",
      endDate: "2025-01-01",
      status: "valid",
    },
    subscription: {
      base: {
        noOfUsers: 2_500,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [
        {
          key: "ext1",
          uploadedCsv: "du_ext1.csv +1",
          startDate: "2024-03-01",
          endDate: "2025-03-01",
          services: 8,
          totalUsers: 2500,
          usersUploaded: 2000,
          pricePerUser: 99,
          paymentStatus: "Pending",
          status: "valid",
        },
        {
          key: "ext2",
          uploadedCsv: "du_ext2.csv +1",
          startDate: "2024-06-01",
          endDate: "2025-06-01",
          services: 8,
          totalUsers: 3000,
          usersUploaded: 2800,
          pricePerUser: 99,
          paymentStatus: "Received",
          status: "valid",
        },
      ],
    },
    servicesCounts: {
      aiResume: 2,
      aiCover: 2,
      resumeOpt: 1,
      jobSearch: 1,
      linkedin: 1,
      ats: 1,
    },
  },
  {
    id: "COL-002",
    kind: "college",
    name: "Christ University",
    code: "CU-002",
    address: "Hosur Rd, Bhavani Nagar, Bengaluru, Karnataka 560029",
    contact: {
      name: "Seema Kulkarni",
      designation: "CMO",
      phone: "9822001122",
      email: "seema@christuniv.edu",
    },
    mou: {
      document: "christ_mou.pdf",
      startDate: "2024-01-01",
      endDate: "2025-01-01",
      status: "valid",
    },
    subscription: {
      base: {
        noOfUsers: 5000,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [],
    },
  },
  {
    id: "COL-004",
    kind: "college",
    name: "Fergusson College",
    code: "FC-004",
    address: "F.C. Road, Shivajinagar, Pune, Maharashtra 411004",
    contact: {
      name: "Rahul Mehta",
      designation: "Principal",
      phone: "9000000001",
      email: "rahul@fergusson.edu",
    },
    mou: {
      document: "fergusson_mou.pdf",
      startDate: "2024-05-18",
      endDate: "2025-05-18",
      status: "valid",
    },
    subscription: {
      base: {
        noOfUsers: 6000,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [
        {
          key: "ext1",
          uploadedCsv: "ferg_ext1.csv +2",
          startDate: "2024-08-18",
          endDate: "2025-08-18",
          services: 8,
          totalUsers: 6000,
          usersUploaded: 6000,
          pricePerUser: 99,
          paymentStatus: "Received",
          status: "valid",
        },
      ],
    },
  },

  // Colleges (Expired / Hold / Rejected)
  {
    id: "COL-003",
    kind: "college",
    name: "Jamia Millia Islamia",
    code: "JMI-003",
    address: "Jamia Nagar, Okhla, New Delhi, Delhi 110025",
    contact: {
      name: "Farah Ali",
      designation: "HR",
      phone: "9811112211",
      email: "farah.hr@jmi.ac.in",
    },
    mou: {
      document: "jmi_mou.pdf",
      startDate: "2023-05-01",
      endDate: "2024-05-01",
      status: "expired",
    },
    subscription: {
      base: {
        noOfUsers: 1555,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [],
    },
  },
  {
    id: "COL-005",
    kind: "college",
    name: "IIT Bombay",
    code: "IITB-005",
    address: "Main Gate Rd, IIT Area, Powai, Mumbai, Maharashtra 400076",
    contact: {
      name: "Karan Desai",
      designation: "Dean",
      phone: "9000010002",
      email: "karan.desai@iitb.ac.in",
    },
    mou: {
      document: "iitb_mou.pdf",
      startDate: "2024-02-15",
      endDate: "2025-02-15",
      status: "hold",
      reason: "Awaiting payment confirmation",
    },
    subscription: {
      base: {
        noOfUsers: 3200,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [
        {
          key: "ext1",
          uploadedCsv: "iitb_ext1.csv",
          startDate: "2024-07-01",
          endDate: "2025-07-01",
          services: 8,
          totalUsers: 3500,
          usersUploaded: 3200,
          pricePerUser: 99,
          paymentStatus: "Pending",
          status: "hold",
          reason: "KYC pending",
        },
      ],
    },
  },
  {
    id: "COL-006",
    kind: "college",
    name: "NIT Trichy",
    code: "NITT-006",
    address: "Tiruchirappalli, Tamil Nadu 620015",
    contact: {
      name: "Divya R",
      designation: "Registrar",
      phone: "9000010003",
      email: "divya.r@nitt.edu",
    },
    mou: {
      document: "nitt_mou.pdf",
      startDate: "2024-03-01",
      endDate: "2025-03-01",
      status: "rejected",
      reason: "Incomplete documentation",
    },
    subscription: {
      base: {
        noOfUsers: 2200,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [
        {
          key: "ext1",
          uploadedCsv: "nitt_ext1.csv",
          startDate: "2024-04-01",
          endDate: "2025-04-01",
          services: 8,
          totalUsers: 2400,
          usersUploaded: 2000,
          pricePerUser: 99,
          paymentStatus: "Pending",
          status: "rejected",
          reason: "CSV format invalid",
        },
      ],
    },
  },

  // Corporates (Valid)
  {
    id: "CORP-001",
    kind: "corporate",
    name: "Infosys Ltd",
    code: "IT-INFY",
    address: "Electronics City, Hosur Road, Bengaluru, Karnataka 560100",
    contact: {
      name: "Anil Sharma",
      designation: "HR Head",
      phone: "9900000001",
      email: "anil.sharma@infosys.com",
    },
    mou: {
      document: "infosys_mou.pdf",
      startDate: "2024-01-01",
      endDate: "2025-01-01",
      status: "valid",
    },
    subscription: {
      base: {
        noOfUsers: 5000,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [
        {
          key: "ext1",
          uploadedCsv: "infy_ext1.csv",
          startDate: "2024-06-01",
          endDate: "2025-06-01",
          services: 8,
          totalUsers: 5500,
          usersUploaded: 5400,
          pricePerUser: 99,
          paymentStatus: "Pending",
          status: "valid",
        },
        {
          key: "ext2",
          uploadedCsv: "infy_ext2.csv",
          startDate: "2024-09-01",
          endDate: "2025-09-01",
          services: 8,
          totalUsers: 6000,
          usersUploaded: 5900,
          pricePerUser: 105,
          paymentStatus: "Received",
          status: "valid",
        },
      ],
    },
  },
  {
    id: "CORP-002",
    kind: "corporate",
    name: "Tata Consultancy Services",
    code: "IT-TCS",
    address: "TCS House, Raveline Street, Fort, Mumbai, Maharashtra 400001",
    contact: {
      name: "Priya Nair",
      designation: "CMO",
      phone: "9900000002",
      email: "priya.nair@tcs.com",
    },
    mou: {
      document: "tcs_mou.pdf",
      startDate: "2024-02-01",
      endDate: "2025-02-01",
      status: "valid",
    },
    subscription: {
      base: {
        noOfUsers: 4700,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [],
    },
  },

  // Corporates (Expired / Hold / Rejected)
  {
    id: "CORP-003",
    kind: "corporate",
    name: "Wipro Ltd",
    code: "IT-WIPRO",
    address: "Doddakannelli, Sarjapur Road, Bengaluru, Karnataka 560035",
    contact: {
      name: "Karthik Rao",
      designation: "Principal HR",
      phone: "9900000003",
      email: "karthik.rao@wipro.com",
    },
    mou: {
      document: "wipro_mou.pdf",
      startDate: "2023-04-10",
      endDate: "2024-04-10",
      status: "expired",
    },
    subscription: {
      base: {
        noOfUsers: 3000,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [],
    },
  },
  {
    id: "CORP-004",
    kind: "corporate",
    name: "HCLTech",
    code: "IT-HCL",
    address: "A-10/11, Sector 3, Noida, Uttar Pradesh 201301",
    contact: {
      name: "Neha Gupta",
      designation: "HR Director",
      phone: "9900000004",
      email: "neha.gupta@hcl.com",
    },
    mou: {
      document: "hcl_mou.pdf",
      startDate: "2024-04-01",
      endDate: "2025-04-01",
      status: "hold",
      reason: "Contract amendment pending",
    },
    subscription: {
      base: {
        noOfUsers: 3800,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [
        {
          key: "ext1",
          uploadedCsv: "hcl_ext1.csv",
          startDate: "2024-05-01",
          endDate: "2025-05-01",
          services: 8,
          totalUsers: 4000,
          usersUploaded: 3700,
          pricePerUser: 99,
          paymentStatus: "Pending",
          status: "hold",
          reason: "Budget approval",
        },
      ],
    },
  },
  {
    id: "CORP-005",
    kind: "corporate",
    name: "Tech Mahindra",
    code: "IT-TECHM",
    address: "Survey No. 62/1A, MIDC, Pune, Maharashtra 411057",
    contact: {
      name: "Arjun Menon",
      designation: "VP Talent",
      phone: "9900000005",
      email: "arjun.menon@techmahindra.com",
    },
    mou: {
      document: "techm_mou.pdf",
      startDate: "2024-03-20",
      endDate: "2025-03-20",
      status: "rejected",
      reason: "Legal compliance issues",
    },
    subscription: {
      base: {
        noOfUsers: 2600,
        servicesCount: 8,
        pricePerUser: 99,
      },
      extensions: [
        {
          key: "ext1",
          uploadedCsv: "techm_ext1.csv",
          startDate: "2024-04-15",
          endDate: "2025-04-15",
          services: 8,
          totalUsers: 2900,
          usersUploaded: 2500,
          pricePerUser: 99,
          paymentStatus: "Pending",
          status: "rejected",
          reason: "Security review failed",
        },
      ],
    },
  },
];

// Optional: derive totalPrice for each base record (if you want it precomputed).
entities.forEach((e) => {
  const base = e.subscription?.base;
  if (
    base &&
    (base.noOfUsers ?? null) != null &&
    (base.pricePerUser ?? null) != null
  ) {
    base.totalPrice = Number(base.noOfUsers) * Number(base.pricePerUser);
  }
});

export default entities;
