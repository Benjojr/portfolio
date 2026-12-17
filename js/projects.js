(function ($) {
  "use strict";

  var P = {
    "rawat-kasih": {
      title: "Rawat Kasih: vital sign module",
      meta: "Course project, team of 4 · May to Nov 2026 · Kotlin, Jetpack Compose, Cloud Firestore",
      problem: "Care homes often log blood pressure and glucose on paper, so sudden changes are noticed late and families receive updates slowly. Rawat Kasih is a multi-role Android app for caregivers, families, and facility admins.",
      mine: "I owned Function 3 (Vital Sign Monitoring & 7-Day Trend Analytics): data entry screen, client and server validation, risk classification, custom 7-day trend charts, Firestore repository and security rules, unit tests, physical-device testing, and pull request integration. Medication, shift handover, and the first-aid gallery were built by teammates.",
      points: [
        "Dual validation in the app and Firestore Security Rules (systolic > diastolic, physiological bounds, server timestamps).",
        "Classifies readings as Normal, Caution, or Danger; displays 7-day moving averages and deltas on a custom Compose Canvas line chart.",
        "Pushes real-time risk alerts to the family portal and summarizes residents for admins.",
        "Verified with AnalisisVitalSignTest unit tests and a physical Android device connected to Firebase Cloud."
      ],
      status: "Completed course demo (APK released as v1.0-demo).",
      links: [
        ["Team repository", "https://github.com/dzkyzw/Rawat-Kasih"],
        ["Demo release", "https://github.com/dzkyzw/Rawat-Kasih/releases/tag/v1.0-demo"]
      ]
    },
    "rab-sps": {
      title: "Budget and expense web app for MMD Kelompok 38",
      meta: "Community service tool · July 2026 · Google Apps Script, Google Sheets, Google Drive",
      problem: "Our 13-member KKN group tracked weekly dues, cash balances, budgets (RAB), and expense records (SPS) across three programs and six divisions in spreadsheets, where manual row edits kept breaking formulas and totals.",
      mine: "As group treasurer, I defined the accounting rules linking cash balances, SPS entries, RAB budget lines, and shared multi-item receipts. I iterated the web app up to v24, debugged real usage issues, and compiled the group's final budget realization report.",
      points: [
        "Dynamic row insertion (addSPS) locates the next available row and copies formatting and formulas automatically so totals stay intact.",
        "SPS records sync directly to matching RAB lines, and paid weekly dues register automatically as cash income.",
        "LockService plus client-side request queueing prevent concurrent saves from overwriting each other.",
        "Compresses receipt photos in the browser via Canvas before uploading to Drive, with Google account role-based access."
      ],
      status: "Used during MMD Group 38 program. Repository kept private because it stores group financial records.",
      links: []
    },
    "bot-sumberkembar": {
      title: "Bookkeeping bot for village businesses",
      meta: "MMD Kelompok 38 · July to September 2026 · Telegram Bot API, Google Apps Script, Gemini API",
      problem: "Village micro-businesses in Desa Sumberkembar kept inconsistent manual records because traditional accounting forms felt too heavy. The bot lets owners log sales and expenses in everyday Indonesian chat messages and saves them into structured Google Sheets.",
      mine: "I designed the multi-tenant sheet structure (one isolated ledger per business) and business rules—such as confirming price conflicts, separating discounts from unit prices, and approving drafts before saving. I debugged conversation flows from logs, prepared training materials, and first-authored the program workshop article.",
      points: [
        "Parses multi-item, multi-date transactions written in informal Indonesian.",
        "Uses Gemini API with multi-provider fallback (Groq, Cerebras, Mistral), API key rotation, and two-layer product matching (Levenshtein distance + master-product verification).",
        "Confirmation workflow before writing, with edit/delete history and execution locks against duplicate saves.",
        "Generates HTML and PDF reports alongside a Chart.js web dashboard."
      ],
      status: "Introduced to 16 local businesses during the July 2026 MMD workshop. Source kept private due to API keys and business data.",
      links: []
    },
    "timbul-fishing": {
      title: "BuktiTF: transfer receipt matcher for Timbul Fishing",
      meta: "Business tool & governance · June to October 2026 · Python, Flask, pywebview, Tesseract OCR, SQLite",
      problem: "A fishing-pond business reconciled daily deposits against bank transfer screenshots manually in Excel, often complicated when a single BCA transfer covered several non-consecutive operating days.",
      mine: "I helped draft the three-party operational agreement and reporting procedures, specified the reconciliation logic, directed the UI redesign, refactored the initial single-file prototype into layered SOLID modules, and packaged the Windows executable.",
      points: [
        "Extracts transfer amounts from BCA receipt screenshots with Tesseract OCR.",
        "Matches one bank transfer across one or multiple non-consecutive operating days and flags discrepancies for manual review.",
        "Includes a per-session daily deposit calculator, multi-item expense logging, date history, and monthly PDF exports.",
        "Packaged with PyInstaller into a standalone Windows .exe."
      ],
      status: "Working Windows desktop tool. Source and data kept private for business confidentiality.",
      links: []
    },
    "open5gs": {
      title: "5G Standalone core testbed on K3s",
      meta: "Course project, team of 4 · December 2026 · Kubernetes (K3s), Calico, Open5GS, UERANSIM, MongoDB",
      problem: "Validating 5G Standalone Service-Based Architecture (SBA) and Control/User Plane Separation (CUPS) requires running a real cloud-native core and inspecting live protocol traffic.",
      mine: "I set up the Ubuntu Server 22.04 VM in VMware, configured host IPs across Kubernetes manifests, deployed K3s with Calico static IPs, built and imported container images, provisioned MongoDB 8.0 subscriber records, fixed a GLIBC runtime issue to run UERANSIM, ran connectivity tests, and recorded packet captures.",
      points: [
        "Deployed 10 Open5GS Network Functions (NRF, SCP, AMF, SMF, UPF, UDM, UDR, AUSF, PCF, NSSF) on 10.10.0.0/24 with external MongoDB.",
        "Achieved 45 ms gNB registration, 158 ms UE registration, and 523 ms end-to-end uesimtun0 tunnel setup; 3.26 ms average UPF ping and 36.9 ms internet ping with 0% loss.",
        "Dissected 3,358 captured frames across NGAP, 5G-NAS, SBI HTTP/2 (173 requests), PFCP N4 (BUFF to FORW), and GTP-U N3, identifying downlink IPv4 fragmentation (MSS 1460 vs MTU 1400)."
      ],
      status: "Working testbed with three technical PDF reports completed.",
      links: []
    },
    "jst-llm": {
      title: "Neural nets from scratch & LLM thesis proposal",
      meta: "Kaggle competition (team) & thesis proposal · Oct to Dec 2026 · Python, NumPy",
      problem: "The JST-2026-Genap competition (60,000 shifted and noisy clothing images) prohibited PyTorch, TensorFlow, and Keras, requiring all neural networks to be implemented in pure NumPy. Separately, my thesis investigates whether an LLM's semantic understanding of code predicts its functional correctness.",
      mine: "Building on a teammate's initial baseline notebook, I audited competition rules, designed and executed 16 logged feature and model experiments, and built the deterministic final notebook and submission file. The undergraduate thesis proposal is my individual research design.",
      points: [
        "Implemented Perceptron, mini-batch LVQ1, ELM-LRF, and MLP-Backpropagation (BatchNorm, AdamW, Mixup) strictly in NumPy.",
        "Built a 6,628-feature multi-scale pipeline (CenterBBox, HOG cell 4/7, Local Receptive Fields k=3/5) with Test-Time Augmentation, lifting local validation accuracy from 84.38% to 91.67% (Macro F1 0.9165).",
        "Thesis proposal: evaluates 12 candidate LLMs across 7 families, modeling semantic robustness and sensitivity against pass@1 with a Generalized Linear Mixed Model (GLMM)."
      ],
      status: "Final competition notebook executes end-to-end locally (10,000 validated test predictions). Thesis is at the proposal stage prior to experiment execution.",
      links: []
    },
    "mbankku": {
      title: "MBankKu",
      meta: "Course project · May to June 2025 · Java Swing, Microsoft SQL Server, JDBC",
      problem: "A desktop banking simulator combining account transfers and e-wallet top-ups into one unified transaction history.",
      mine: "Implemented Java Swing screens and SQL schema elements, built the DAO unifying transfer and top-up records, migrated the database from Azure SQL to SQL Server 2022 Express, and prepared SSMS setup scripts and PlantUML diagrams.",
      points: [
        "Customer registration, login, balance validation, and recipient verification.",
        "Automated transaction ID generation via SQL Server database triggers.",
        "Includes PlantUML architecture diagrams and reproducible SSMS setup scripts."
      ],
      status: "Code, SQL scripts, and documentation published on GitHub.",
      links: [["Repository", "https://github.com/Benjojr/Projek-Pemlan"]]
    },
    "basdat": {
      title: "Sports field booking & student database",
      meta: "Database Systems course · May to July 2025 · Java Swing, T-SQL, SQL Server",
      problem: "A venue booking system must prevent double-booking and exclude time slots disabled by facility owners.",
      mine: "Developed the sport-to-venue booking flow, DAOBookingDetail data layer, and T-SQL queries combining active reservations with owner-disabled slots. Also designed the relational student/course/grade schema for the Chapter 12 database lab.",
      points: [
        "Composite primary keys, foreign keys, and CHECK constraints enforcing valid grade ranges.",
        "Trigger-based ID generation and relational JOIN queries."
      ],
      status: "Completed coursework; source code and lab reports archived locally.",
      links: []
    },
    "navigationlab": {
      title: "NavigationLab",
      meta: "Mobile Application Development labs (Ch. 5–10) · November 2026 · Kotlin, Jetpack Compose",
      problem: "An incremental Android lab series evolving a student directory app from basic routing into an MVVM application with network sync, local persistence, and location permissions.",
      mine: "Implemented each lab chapter incrementally, tested directly on a physical Android device via ADB, resolved Retrofit serialization, ArchitectureTest, and indoor approximate-location edge cases, and authored all lab reports.",
      points: [
        "Navigation Compose with typed route arguments and MVVM + Repository architecture.",
        "Asynchronous DummyJSON REST integration via Retrofit and Coroutines/Flow with debounced search.",
        "Room Database (KSP) and Preferences DataStore for persistence; FusedLocationProviderClient with runtime permission handling."
      ],
      status: "All chapters completed and verified on a physical phone.",
      links: []
    },
    "laravel": {
      title: "Laravel web labs (CIF64114)",
      meta: "Web Application Development · April to August 2026 · PHP, Laravel, Blade, SQLite/MySQL",
      problem: "Transitioning web projects from native PHP to structured MVC authentication, authorization policies, and maintainable UI.",
      mine: "Configured the local Laravel/PHP/SQLite environment on Windows, built a CRUD blog with PostPolicy authorization, migrated a native PHP app to Laravel with Breeze and role middleware, and fixed polling chat UI bugs (Chapter 10 lab graded 80/100).",
      points: [
        "Public read access with authenticated write controls enforced via PostPolicy.",
        "Username-based login, role-based redirects, and responsive multiline chat UI improvements."
      ],
      status: "Completed coursework.",
      links: []
    },
    "lumen": {
      title: "LUMEN: The Fifteen Trials",
      meta: "Computer Graphics final project (solo) · Nov to Dec 2026 · Godot 4, GDScript",
      problem: "Geometric optics is usually taught with static 2D diagrams. This 3D first-person game lets players rotate mirrors, glass blocks, and prisms in a dark cave and see light physics react immediately.",
      mine: "Solo developer: designed all 15 puzzle rooms, implemented the real-time light solver and room culling, configured PBR cave lighting, exported the standalone Windows build, and authored the project documentation.",
      points: [
        "Real-time ray-casting solver supporting up to 32 reflections, Snell's law refraction, RGB chromatic dispersion, and total internal reflection.",
        "Room culling and triplanar shaders keep performance smooth up to 2880 x 1800.",
        "Runs 100% offline as a standalone Windows .exe."
      ],
      status: "Completed and packaged for submission.",
      links: []
    },
    "wifi-l3": {
      title: "Wi-Fi audit & redesign, FILKOM floor 3",
      meta: "Wireless Networking course (group) · Oct to Dec 2026 · Python, PowerShell, NetSpot",
      problem: "Floor 3 of FILKOM Building F (18 classrooms) experienced slow Wi-Fi during peak hours due to channel overlap and high airtime utilization.",
      mine: "Executed on-site field measurements across 25 survey points, physically audited all ceiling access points, ran a 203-second roaming walk with PowerShell and Python survey scripts, and prepared technical Q&A documentation for the presentation.",
      points: [
        "Measured up to 73.7% airtime utilization on one AP, sticky clients at 40% of points, and two handovers exceeding 1,000 ms (TCP 443 fallback due to campus ICMP block).",
        "Proposed a 12-AP topology using 12 non-overlapping 5 GHz channels (0% CCI) at 14 dBm transmit power.",
        "Calibrated log-distance propagation model (R² = 0.69) projected 100% primary and backup coverage."
      ],
      status: "Completed and presented in December 2026.",
      links: []
    },
    "net-sec": {
      title: "Mini-Internet AS 3 & POROS CTF",
      meta: "Computer Networks lab & cybersecurity competition · April & Sept–Nov 2025",
      problem: "Hands-on practice configuring inter-domain routing security across Autonomous Systems and investigating web and digital forensics CTF challenges.",
      mine: "Configured IPv6 addressing on routers ZURI and GENE in AS 3, diagnosed a SIT tunnel issue with traceroute, and implemented RPKI origin validation. Individually solved 13 challenges in POROS CTF 2025 and wrote the full technical write-up.",
      points: [
        "FRRouting (OSPF, iBGP/eBGP), IPv6 VLANs, SIT tunneling, and RPKI/ROA validation with Krill.",
        "Structured technical write-up documenting methodology and flags for all 13 solved CTF challenges."
      ],
      status: "Completed lab exercises and published final CTF write-up.",
      links: []
    },
    "ml-dp": {
      title: "K-Means from scratch & Differential Privacy lab",
      meta: "Advanced AI & Information Security labs · April to June 2026 · Python, NumPy, diffprivlib",
      problem: "Implementing unsupervised clustering without library abstractions and quantifying how privacy noise affects medical classification accuracy.",
      mine: "Credited for implementing K-Means and Silhouette Score from scratch in NumPy (plus Elbow analysis and PCA plots) in a five-member clustering project, and independently completed the Differential Privacy experiment on the UCI Heart Disease dataset.",
      points: [
        "Built 6-cluster customer segmentation on Mall Customers with Euclidean distance and PCA visualization.",
        "Compared standard Logistic Regression, manual noise injection, and DP Logistic Regression across epsilon budgets."
      ],
      status: "Notebooks and individual lab report completed.",
      links: []
    }
  };

  function esc(s) {
    return $("<div>").text(s).html();
  }

  function openProject(key) {
    var d = P[key];
    if (!d) { return; }
    $("#projectModalTitle").text(d.title);
    $("#projectModalMeta").text(d.meta);
    var html = "";
    html += "<h4>The problem</h4><p>" + esc(d.problem) + "</p>";
    html += "<h4>What I did</h4><p>" + esc(d.mine) + "</p>";
    html += "<h4>Key details</h4><ul>" + d.points.map(function (x) {
      return "<li>" + esc(x) + "</li>";
    }).join("") + "</ul>";
    html += "<h4>Status</h4><p>" + esc(d.status) + "</p>";
    if (d.links && d.links.length) {
      html += "<h4>Links</h4><p>" + d.links.map(function (l) {
        return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>";
      }).join(" &nbsp;&middot;&nbsp; ") + "</p>";
    }
    $("#projectModalBody").html(html);
    $("#projectModal").modal("show");
  }

  // Click any link or full project tile to open modal
  $(document).on("click", "[data-project]", function (e) {
    e.preventDefault();
    e.stopPropagation();
    openProject($(this).data("project"));
  });

  $(document).on("click", ".project.tile", function () {
    var key = $(this).find("[data-project]").first().data("project");
    if (key) { openProject(key); }
  });

  // Safety reveal for deep hash links or already-visible sections
  function revealVisible() {
    var winBottom = $(window).scrollTop() + $(window).height() + 80;
    $(".ftco-animate:not(.ftco-animated)").each(function () {
      if ($(this).offset().top <= winBottom) {
        $(this).addClass("fadeInUp ftco-animated");
      }
    });
  }
  $(window).on("load scroll resize hashchange", revealVisible);
})(jQuery);
