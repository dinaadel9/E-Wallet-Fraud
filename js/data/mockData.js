/* Mock transaction, case, user and alert data — extracted from the original app.js */
/* =========================================================
   FraudGuard Frontend Application Logic (Vanilla JS)
   ========================================================= */

// 1. MOCK DATABASE (Transactions, Fraud Cases, Users, Alerts)
const APP_DATA = {
  transactions: [
    {
      id: "FG-TX-1042",
      userId: "U-101",
      user: "Omar Khaled",
      wallet: "Vodafone Cash",
      amount: 4250.00,
      time: "23 Nov 2026, 18:15",
      score: 94,
      riskLevel: "critical",
      status: "Flagged",
      device: "Samsung Galaxy A54 • IP 197.54.22.11",
      signals: [
        "Transfer velocity exceeded 4x user hourly baseline",
        "New unrecognized device fingerprint detected",
        "Recipient wallet created less than 24 hours ago"
      ]
    },
    {
      id: "FG-TX-1041",
      userId: "U-102",
      user: "Mariam Adel",
      wallet: "InstaPay",
      amount: 18500.00,
      time: "23 Nov 2026, 17:48",
      score: 86,
      riskLevel: "high",
      status: "Under Review",
      device: "iPhone 15 Pro • IP 41.234.19.80",
      signals: [
        "High-value transfer outside normal working hours",
        "Unusual IP subnet change within 15 minutes"
      ]
    },
    {
      id: "FG-TX-1040",
      userId: "U-103",
      user: "Youssef Samir",
      wallet: "Etisalat Cash",
      amount: 1900.00,
      time: "23 Nov 2026, 16:30",
      score: 72,
      riskLevel: "high",
      status: "Flagged",
      device: "Xiaomi Redmi Note 13 • IP 156.201.44.12",
      signals: [
        "Multiple consecutive small transfers to same beneficiary",
        "Device geolocation mismatch"
      ]
    },
    {
      id: "FG-TX-1039",
      userId: "U-104",
      user: "Mona Mostafa",
      wallet: "WE Pay",
      amount: 640.00,
      time: "23 Nov 2026, 15:12",
      score: 18,
      riskLevel: "low",
      status: "Approved",
      device: "iPhone 13 • IP 197.32.11.45",
      signals: [
        "Trusted device and known recurring beneficiary"
      ]
    },
    {
      id: "FG-TX-1038",
      userId: "U-105",
      user: "Karim Nabil",
      wallet: "Vodafone Cash",
      amount: 9800.00,
      time: "23 Nov 2026, 14:05",
      score: 91,
      riskLevel: "critical",
      status: "Blocked",
      device: "Emulator / Rooted Android • IP 102.44.88.19",
      signals: [
        "Rooted environment & proxy IP detected",
        "Automated script behavior on OTP screen"
      ]
    },
    {
      id: "FG-TX-1037",
      userId: "U-106",
      user: "Salma Ashraf",
      wallet: "InstaPay",
      amount: 3120.00,
      time: "23 Nov 2026, 12:40",
      score: 48,
      riskLevel: "medium",
      status: "Approved",
      device: "Samsung S23 • IP 41.44.102.9",
      signals: [
        "Slightly elevated transaction amount compared to 30-day average"
      ]
    }
  ],

  cases: [
    {
      id: "FG-CASE-204",
      txId: "FG-TX-1042",
      user: "Omar Khaled",
      wallet: "Vodafone Cash",
      amount: 4250.00,
      riskLevel: "critical",
      score: 94,
      created: "23 Nov 2026",
      status: "Under Investigation",
      analyst: "Nour Hassan",
      signals: [
        "Unusual transaction velocity (4 transfers in 12 mins)",
        "New device login from Alexandria",
        "High-risk beneficiary wallet"
      ],
      notes: [
        {
          author: "System AI Engine",
          time: "23 Nov 2026, 18:15",
          text: "Case automatically generated due to risk score 94/100."
        },
        {
          author: "Nour Hassan",
          time: "23 Nov 2026, 18:22",
          text: "Initiated outbound verification call to customer; waiting for response."
        }
      ]
    },
    {
      id: "FG-CASE-203",
      txId: "FG-TX-1038",
      user: "Karim Nabil",
      wallet: "Vodafone Cash",
      amount: 9800.00,
      riskLevel: "critical",
      score: 91,
      created: "23 Nov 2026",
      status: "Confirmed Fraud",
      analyst: "Nour Hassan",
      signals: [
        "Rooted Android device signature",
        "Known phishing mule account destination"
      ],
      notes: [
        {
          author: "Nour Hassan",
          time: "23 Nov 2026, 14:30",
          text: "Customer confirmed account takeover via phishing link. Funds frozen."
        }
      ]
    },
    {
      id: "FG-CASE-202",
      txId: "FG-TX-1041",
      user: "Mariam Adel",
      wallet: "InstaPay",
      amount: 18500.00,
      riskLevel: "high",
      score: 86,
      created: "23 Nov 2026",
      status: "Awaiting Verification",
      analyst: "Ahmed Tarek",
      signals: [
        "Large InstaPay transfer above daily median",
        "New IP address detected"
      ],
      notes: [
        {
          author: "Ahmed Tarek",
          time: "23 Nov 2026, 17:55",
          text: "Sent SMS verification prompt to registered mobile number."
        }
      ]
    },
    {
      id: "FG-CASE-201",
      txId: "FG-TX-1040",
      user: "Youssef Samir",
      wallet: "Etisalat Cash",
      amount: 1900.00,
      riskLevel: "high",
      score: 72,
      created: "22 Nov 2026",
      status: "Escalated",
      analyst: "Sara Mahmoud",
      signals: [
        "Repeated split-amount transfers structuring pattern"
      ],
      notes: [
        {
          author: "Sara Mahmoud",
          time: "22 Nov 2026, 20:10",
          text: "Escalated to AML & Compliance for structuring pattern review."
        }
      ]
    },
    {
      id: "FG-CASE-200",
      txId: "FG-TX-1037",
      user: "Salma Ashraf",
      wallet: "InstaPay",
      amount: 3120.00,
      riskLevel: "medium",
      score: 48,
      created: "21 Nov 2026",
      status: "False Positive",
      analyst: "Nour Hassan",
      signals: [
        "First-time merchant payment"
      ],
      notes: [
        {
          author: "Nour Hassan",
          time: "21 Nov 2026, 13:15",
          text: "Verified legitimate university tuition payment with customer."
        }
      ]
    }
  ],

  users: [
    {
      id: "U-101",
      name: "Omar Khaled",
      initials: "OK",
      phone: "+20 100 482 9104",
      wallets: ["Vodafone Cash", "InstaPay"],
      registered: "14 Jan 2025",
      transactionsCount: 184,
      totalVolume: "EGP 412,850.00",
      suspiciousCount: 9,
      fraudCasesCount: 2,
      status: "Active",
      walletDetails: [
        { provider: "Vodafone Cash", number: "0100 •••• 9104", state: "Connected" },
        { provider: "InstaPay", number: "omar.khaled@instapay", state: "Connected" }
      ],
      securityActivity: [
        "🚨 Flagged transaction FG-TX-1042 (EGP 4,250.00) — 23 Nov 2026, 18:15",
        "📱 New device login (Samsung Galaxy A54) — 23 Nov 2026, 18:12",
        "🔑 Password changed via OTP — 10 Nov 2026, 09:40"
      ]
    },
    {
      id: "U-102",
      name: "Mariam Adel",
      initials: "MA",
      phone: "+20 101 992 3410",
      wallets: ["InstaPay"],
      registered: "03 Mar 2025",
      transactionsCount: 96,
      totalVolume: "EGP 289,400.00",
      suspiciousCount: 3,
      fraudCasesCount: 0,
      status: "Under Investigation",
      walletDetails: [
        { provider: "InstaPay", number: "mariam.adel@instapay", state: "Connected" }
      ],
      securityActivity: [
        "⚠️ High-value transfer FG-TX-1041 held for verification — 23 Nov 2026, 17:48",
        "✅ 2FA Authenticator verified — 02 Oct 2026, 14:20"
      ]
    },
    {
      id: "U-103",
      name: "Youssef Samir",
      initials: "YS",
      phone: "+20 111 730 5521",
      wallets: ["Etisalat Cash", "Vodafone Cash"],
      registered: "19 May 2025",
      transactionsCount: 142,
      totalVolume: "EGP 198,200.00",
      suspiciousCount: 6,
      fraudCasesCount: 1,
      status: "Under Investigation",
      walletDetails: [
        { provider: "Etisalat Cash", number: "0111 •••• 5521", state: "Connected" },
        { provider: "Vodafone Cash", number: "0106 •••• 1120", state: "Suspended" }
      ],
      securityActivity: [
        "🚨 Case FG-CASE-201 escalated to AML team — 22 Nov 2026, 20:10"
      ]
    },
    {
      id: "U-104",
      name: "Mona Mostafa",
      initials: "MM",
      phone: "+20 155 219 8840",
      wallets: ["WE Pay", "InstaPay"],
      registered: "11 Jul 2025",
      transactionsCount: 64,
      totalVolume: "EGP 74,150.00",
      suspiciousCount: 0,
      fraudCasesCount: 0,
      status: "Active",
      walletDetails: [
        { provider: "WE Pay", number: "0155 •••• 8840", state: "Connected" }
      ],
      securityActivity: [
        "✅ Routine monthly security check passed — 15 Nov 2026"
      ]
    },
    {
      id: "U-105",
      name: "Karim Nabil",
      initials: "KN",
      phone: "+20 109 641 0092",
      wallets: ["Vodafone Cash"],
      registered: "28 Aug 2025",
      transactionsCount: 211,
      totalVolume: "EGP 530,900.00",
      suspiciousCount: 14,
      fraudCasesCount: 3,
      status: "Restricted",
      walletDetails: [
        { provider: "Vodafone Cash", number: "0109 •••• 0092", state: "Restricted" }
      ],
      securityActivity: [
        "⛔ Wallet access restricted after confirmed fraud FG-CASE-203 — 23 Nov 2026",
        "🚨 Blocked transaction FG-TX-1038 (EGP 9,800.00) — 23 Nov 2026"
      ]
    }
  ],

  alerts: [
    {
      id: "ALT-01",
      risk: "Critical",
      score: 94,
      text: "FG-TX-1042 • Rapid Vodafone Cash transfer of EGP 4,250.00 from new device",
      caseId: "FG-CASE-204"
    },
    {
      id: "ALT-02",
      risk: "High",
      score: 86,
      text: "FG-TX-1041 • Unusual InstaPay transfer of EGP 18,500.00 awaiting verification",
      caseId: "FG-CASE-202"
    },
    {
      id: "ALT-03",
      risk: "Critical",
      score: 91,
      text: "FG-TX-1038 • Rooted device attempt blocked automatically (EGP 9,800.00)",
      caseId: "FG-CASE-203"
    }
  ]
};

