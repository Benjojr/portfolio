(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) {
    document.documentElement.classList.add("js-motion");
  }

  var PROJECTS = {
    "rawat-kasih": {
      title: "Rawat Kasih: vital sign module",
      meta: "Course project, team of 4 | May to Nov 2026 | Kotlin, Jetpack Compose, Cloud Firestore, Laravel",
      problem: "Care homes often log blood pressure and glucose on paper, so sudden changes are noticed late and families receive updates slowly. Rawat Kasih is a multi-role Android app for caregivers, families, and facility admins.",
      mine: "I owned Function 3 (Vital Sign Monitoring and 7-Day Trend Analytics): the data entry screen, client and server validation, risk classification, custom 7-day trend charts, Firestore repository and security rules, unit tests, physical-device testing, and pull request integration. Teammates built medication tracking, shift handover, and the first-aid gallery.",
      points: [
        "Validates readings in the app and again in Cloud Firestore Security Rules (systolic greater than diastolic, physiological bounds, and server timestamps).",
        "Classifies readings as Normal, Caution, or Danger, then plots 7-day moving averages and deltas on a custom Compose Canvas line chart.",
        "Sends risk alerts to the family portal and summarizes resident status for admins.",
        "Verified with AnalisisVitalSignTest unit tests and a physical Android phone connected to Firebase Cloud."
      ],
      status: "Finished as a course demo (APK released as v1.0-demo).",
      links: [
        ["Android repository", "https://github.com/dzkyzw/Rawat-Kasih"],
        ["Demo release", "https://github.com/dzkyzw/Rawat-Kasih/releases/tag/v1.0-demo"],
        ["Web Laravel repo", "https://github.com/Benjojr/RawatKasih"]
      ]
    },
    "rab-sps": {
      title: "Budget and expense web app for MMD Group 38",
      meta: "Community service tool | July 2026 | Google Apps Script, Google Sheets, Google Drive",
      problem: "Our 13-member KKN group tracked weekly dues, cash balances, budgets (RAB), and expenses (SPS) across three programs and six divisions in spreadsheets, where manual row edits kept breaking formulas and totals.",
      mine: "As group treasurer, I defined the accounting rules linking cash balances, SPS entries, RAB budget lines, and shared multi-item receipts. I iterated the web app to v24, debugged real usage issues, and compiled the group's final budget realization report.",
      points: [
        "Dynamic row insertion (addSPS) finds the next open row and copies formatting and formulas automatically so totals stay intact.",
        "SPS records sync directly to matching RAB lines, and paid weekly dues register automatically as cash income.",
        "LockService plus client-side request queueing stop simultaneous saves from overwriting each other.",
        "Compresses receipt photos in the browser with Canvas before uploading to Drive, with Google account role-based access."
      ],
      status: "Used during the MMD Group 38 program. Repository stays private because it holds group financial records.",
      links: []
    },
    "bot-sumberkembar": {
      title: "Bookkeeping bot for village businesses",
      meta: "MMD Group 38 | July to September 2026 | Telegram Bot API, Google Apps Script, Gemini API",
      problem: "Village micro-businesses in Desa Sumberkembar kept inconsistent manual records because accounting forms felt too heavy. The bot lets owners log sales and expenses in everyday Indonesian chat messages and saves them into structured Google Sheets.",
      mine: "I designed the multi-tenant sheet structure (one isolated ledger per business) and business rules, including confirming price conflicts, separating discounts from unit prices, and approving drafts before saving. I debugged conversation flows from logs, prepared training materials, and first-authored the workshop article.",
      points: [
        "Parses multi-item, multi-date transactions written in informal Indonesian.",
        "Uses Gemini API with multi-provider fallback (Groq, Cerebras, Mistral), API key rotation, and two-layer product matching (Levenshtein distance plus master-product checks).",
        "Requires draft confirmation before writing, supports edit/delete history, and locks execution against duplicate saves.",
        "Generates HTML and PDF reports alongside a Chart.js web dashboard."
      ],
      status: "Introduced to 16 village businesses during the July 2026 workshop. Source stays private due to API keys and business data.",
      links: []
    },
    "timbul-fishing": {
      title: "BuktiTF: transfer receipt matcher for Timbul Fishing",
      meta: "Business tool and governance | June to October 2026 | Python, Flask, pywebview, Tesseract OCR, SQLite",
      problem: "A fishing-pond business reconciled daily deposits against bank transfer screenshots by hand in Excel, often complicated when one BCA transfer covered several non-consecutive operating days.",
      mine: "I helped draft the three-party operational agreement and reporting rules, defined the reconciliation workflow, directed the UI redesign, split the initial single-file prototype into layered SOLID modules, and packaged the Windows executable.",
      points: [
        "Extracts transfer amounts from BCA receipt screenshots using Tesseract OCR.",
        "Matches one bank transfer across one or multiple non-consecutive operating days and flags differences for manual checks.",
        "Includes a per-session daily deposit calculator, multi-item expense logging, date history, and monthly PDF exports.",
        "Packaged with PyInstaller into a standalone Windows .exe."
      ],
      status: "Runs as a Windows desktop program; source repository published on GitHub.",
      links: [["Repository", "https://github.com/Benjojr/Timbul-Fishing"]]
    },
    "open5gs": {
      title: "5G Standalone core testbed on K3s",
      meta: "Course project, team of 4 | December 2026 | Kubernetes (K3s), Calico, Open5GS, UERANSIM, MongoDB",
      problem: "Validating 5G Standalone Service-Based Architecture (SBA) and Control/User Plane Separation (CUPS) requires running a real cloud-native core and reading live packet traffic.",
      mine: "I set up the Ubuntu Server 22.04 VM in VMware, updated host IPs across Kubernetes manifests, deployed K3s with Calico static IPs, built and imported container images, added MongoDB 8.0 subscriber entries, fixed a GLIBC issue to run UERANSIM, ran connectivity tests, and recorded the packet captures.",
      points: [
        "Deployed 10 Open5GS Network Functions (NRF, SCP, AMF, SMF, UPF, UDM, UDR, AUSF, PCF, NSSF) on 10.10.0.0/24 with external MongoDB.",
        "Measured 45 ms gNB registration, 158 ms UE registration, and 523 ms end-to-end uesimtun0 tunnel setup; 3.26 ms average UPF ping and 36.9 ms internet ping with 0% packet loss.",
        "Dissected 3,358 captured frames across NGAP, 5G-NAS, SBI HTTP/2 (173 requests), PFCP N4 (BUFF to FORW), and GTP-U N3, identifying downlink IPv4 fragmentation (MSS 1460 over MTU 1400)."
      ],
      status: "Working testbed with three technical PDF reports finished.",
      links: []
    },
    "jst-llm": {
      title: "Neural nets from scratch and LLM thesis proposal",
      meta: "Kaggle competition (team) and thesis proposal | Oct to Dec 2026 | Python, NumPy",
      problem: "The JST-2026-Genap competition (60,000 shifted and noisy clothing images) banned PyTorch, TensorFlow, and Keras, requiring every neural network to be written in pure NumPy. Separately, my thesis tests whether an LLM's semantic grasp of code predicts its functional correctness.",
      mine: "Starting from a teammate's baseline notebook, I audited competition rules, ran 16 logged feature and model experiments, and built the deterministic final notebook and submission file. The undergraduate thesis proposal is my individual research design.",
      points: [
        "Wrote Perceptron, mini-batch LVQ1, ELM-LRF, and MLP-Backpropagation (BatchNorm, AdamW, Mixup) strictly in NumPy.",
        "Built a 6,628-feature multi-scale pipeline (CenterBBox, HOG cell 4/7, Local Receptive Fields k=3/5) with Test-Time Augmentation, lifting local validation accuracy from 84.38% to 91.67% (Macro F1 0.9165).",
        "Thesis proposal evaluates 12 candidate LLMs across 7 families, modeling semantic robustness and sensitivity against pass@1 with a Generalized Linear Mixed Model (GLMM)."
      ],
      status: "Final competition notebook runs end-to-end locally (10,000 validated test predictions). Thesis is at the proposal stage before experiment execution.",
      links: []
    },
    "mbankku": {
      title: "MBankKu",
      meta: "Course project | May to June 2025 | Java Swing, Microsoft SQL Server, JDBC",
      problem: "A desktop banking simulator combining account transfers and e-wallet top-ups into one unified transaction history.",
      mine: "Wrote Java Swing screens and SQL schema elements, built the DAO joining transfer and top-up records, moved the database from Azure SQL to SQL Server 2022 Express, and prepared SSMS setup scripts and PlantUML diagrams.",
      points: [
        "Customer registration, login, balance validation, and recipient checks.",
        "Automated transaction numbering via SQL Server database triggers.",
        "Includes PlantUML diagrams and reproducible SSMS setup scripts."
      ],
      status: "Code, SQL scripts, and setup documentation published on GitHub.",
      links: [["Repository", "https://github.com/Benjojr/Projek-Pemlan"]]
    },
    "basdat": {
      title: "Sports field booking and student database",
      meta: "Database Systems course | May to July 2025 | Java Swing, T-SQL, SQL Server",
      problem: "A booking system must prevent double-booking and hide time slots turned off by facility owners.",
      mine: "Built the sport-to-venue booking flow, DAOBookingDetail data layer, and T-SQL queries merging active reservations with owner-disabled slots. Also designed the relational student, course, and grade schema for the Chapter 12 database lab.",
      points: [
        "Composite primary keys, foreign keys, and CHECK constraints enforcing valid grade ranges.",
        "Trigger-generated IDs and relational JOIN queries."
      ],
      status: "Completed coursework; venue booking source published on GitHub.",
      links: [["Repository", "https://github.com/Benjojr/Penyewaan-Lapangan"]]
    },
    "navigationlab": {
      title: "NavigationLab",
      meta: "Mobile Application Development labs (Ch. 5 to 10) | November 2026 | Kotlin, Jetpack Compose",
      problem: "An incremental Android lab series growing a student directory app from basic navigation into an MVVM app with REST sync, local storage, and location permissions.",
      mine: "Built each chapter incrementally, tested directly on a physical Android phone over ADB, fixed Retrofit serialization, ArchitectureTest, and indoor approximate-location null edge cases, and wrote all lab reports.",
      points: [
        "Navigation Compose with typed route arguments and MVVM + Repository structure.",
        "DummyJSON REST integration via Retrofit and Coroutines/Flow with debounced search.",
        "Room Database (KSP) and Preferences DataStore for storage; FusedLocationProviderClient with runtime permission checks."
      ],
      status: "All chapters finished, tested on a physical phone, and published on GitHub.",
      links: [["Repository", "https://github.com/Benjojr/modul-papb"]]
    },
    "laravel": {
      title: "Laravel web labs (CIF64114)",
      meta: "Web Application Development | April to August 2026 | PHP, Laravel, Blade, SQLite/MySQL",
      problem: "Moving web apps from native PHP to structured MVC authentication, authorization policies, and maintainable UI.",
      mine: "Set up Laravel, PHP, and SQLite locally on Windows, built a CRUD blog with PostPolicy authorization, migrated a native PHP app to Laravel with Breeze and role middleware, and fixed polling chat UI bugs (Chapter 10 lab graded 80/100).",
      points: [
        "Public reading with authenticated write rules enforced through PostPolicy.",
        "Username login, role-based redirects, and multiline chat input plus collapsible sidebar fixes."
      ],
      status: "Completed coursework published on GitHub.",
      links: [["Repository", "https://github.com/Benjojr/Web-Laravel"]]
    },
    "lumen": {
      title: "LUMEN: The Fifteen Trials",
      meta: "Computer Graphics final project (solo) | Nov to Dec 2026 | Godot 4, GDScript",
      problem: "Geometric optics is usually taught with flat 2D diagrams. This 3D first-person game lets players rotate mirrors, glass blocks, and prisms inside a dark cave and watch light respond immediately.",
      mine: "Solo developer: built all 15 puzzle rooms, the real-time light solver, room culling, cave PBR lighting, the standalone Windows export, and the project report.",
      points: [
        "Real-time ray solver supporting up to 32 reflections, Snell's law refraction, RGB dispersion, and total internal reflection.",
        "Room culling and triplanar shaders keep frame rates smooth up to 2880 x 1800.",
        "Runs offline as a standalone Windows .exe."
      ],
      status: "Finished, packaged, and source published on GitHub.",
      links: [["Repository", "https://github.com/Benjojr/Komputer-Grafis-Project"]]
    },
    "wifi-l3": {
      title: "Wi-Fi audit and redesign, FILKOM floor 3",
      meta: "Wireless Networking course (group) | Oct to Dec 2026 | Python, PowerShell, NetSpot",
      problem: "Floor 3 of FILKOM Building F (18 classrooms) had slow Wi-Fi during busy hours due to channel overlap and heavy airtime use.",
      mine: "Measured 25 survey points on site, counted ceiling access points physically, ran a 203-second roaming walk with PowerShell and lecturer-provided Python scan scripts, and prepared technical Q&A notes for the presentation.",
      points: [
        "Measured up to 73.7% airtime on one AP, sticky clients at 40% of points, and two handovers over 1,000 ms (TCP 443 fallback because campus blocks ICMP).",
        "Proposed a 12-AP layout across 12 non-overlapping 5 GHz channels (0% CCI) at 14 dBm transmit power.",
        "Calibrated log-distance propagation model (R^2 = 0.69) projected 100% primary and backup coverage."
      ],
      status: "Finished and presented in December 2026.",
      links: []
    },
    "net-sec": {
      title: "Mini-Internet AS 3 and POROS CTF",
      meta: "Computer Networks lab and cybersecurity competition | April & Sept to Nov 2025",
      problem: "Hands-on routing security across Autonomous Systems and investigating web and digital forensics CTF challenges.",
      mine: "Configured IPv6 addressing on routers ZURI and GENE in AS 3, traced a SIT tunnel bug with traceroute, and set up RPKI origin validation. Individually solved 13 challenges in POROS CTF 2025 and wrote the full technical write-up.",
      points: [
        "FRRouting (OSPF, iBGP/eBGP), IPv6 VLANs, SIT tunneling, and RPKI/ROA validation with Krill.",
        "Complete technical write-up documenting steps and evidence for all 13 solved CTF challenges."
      ],
      status: "Finished lab exercises and published final CTF write-up.",
      links: []
    },
    "ml-dp": {
      title: "K-Means from scratch and differential privacy lab",
      meta: "Advanced AI and Information Security labs | April to June 2026 | Python, NumPy, diffprivlib",
      problem: "Writing unsupervised clustering without library shortcuts and measuring how privacy noise changes medical classifier accuracy.",
      mine: "Implemented K-Means and Silhouette Score from scratch in NumPy (plus Elbow analysis and PCA plots) as my credited part of a five-person clustering project, and completed the Differential Privacy experiment on the UCI Heart Disease dataset individually.",
      points: [
        "Six-cluster segmentation on Mall Customers using Euclidean distance and PCA visualization.",
        "Compared standard Logistic Regression, manual noise injection, and DP Logistic Regression across epsilon budgets."
      ],
      status: "Notebooks and individual lab report finished.",
      links: []
    }
  };

  var TRACK_LABELS = {
    all: "all",
    db: "Database & Systems",
    ai: "AI / ML & Data",
    net: "Apps & Networks"
  };

  /* 1. Clark-Style 2-Slide Auto Hero Crossfade + Touch Swipe */
  var heroSlidesEl = document.getElementById("heroSlides");
  var heroSlides = Array.prototype.slice.call(document.querySelectorAll("#heroSlides .hero-slide"));
  var heroDots = Array.prototype.slice.call(document.querySelectorAll("[data-hero-dot]"));
  var heroIdx = 0;
  var heroTimer = null;
  var heroSwapTimer = null;

  function showHeroSlide(nextIdx) {
    if (!heroSlides.length || nextIdx === heroIdx) { return; }
    var currentSlide = heroSlides[heroIdx];
    var nextSlide = heroSlides[nextIdx];
    if (!currentSlide || !nextSlide) { return; }

    heroDots.forEach(function (dot, i) {
      var active = i === nextIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (heroSwapTimer) {
      window.clearTimeout(heroSwapTimer);
      heroSwapTimer = null;
    }

    if (prefersReducedMotion) {
      currentSlide.classList.remove("is-active", "is-leaving", "is-entering");
      currentSlide.setAttribute("aria-hidden", "true");
      currentSlide.hidden = true;
      nextSlide.hidden = false;
      nextSlide.setAttribute("aria-hidden", "false");
      nextSlide.classList.add("is-active");
      heroIdx = nextIdx;
      return;
    }

    currentSlide.classList.add("is-leaving");
    heroSwapTimer = window.setTimeout(function () {
      heroSwapTimer = null;
      currentSlide.classList.remove("is-active", "is-leaving", "is-entering");
      currentSlide.setAttribute("aria-hidden", "true");
      currentSlide.hidden = true;

      nextSlide.hidden = false;
      nextSlide.setAttribute("aria-hidden", "false");
      nextSlide.classList.remove("is-entering");
      void nextSlide.offsetWidth;
      nextSlide.classList.add("is-active", "is-entering");
      heroIdx = nextIdx;
    }, 280);
  }

  function startHeroAuto() {
    if (heroTimer) { window.clearInterval(heroTimer); heroTimer = null; }
    if (prefersReducedMotion || heroSlides.length < 2) { return; }
    heroTimer = window.setInterval(function () {
      showHeroSlide((heroIdx + 1) % heroSlides.length);
    }, 5500);
  }

  heroDots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      var targetIdx = parseInt(dot.getAttribute("data-hero-dot"), 10);
      if (!isNaN(targetIdx)) {
        showHeroSlide(targetIdx);
        startHeroAuto();
      }
    });
  });

  /* Natural horizontal swipe on mobile Android browsers */
  if (heroSlidesEl && heroSlides.length > 1) {
    var swipeStartX = 0;
    var swipeStartY = 0;
    heroSlidesEl.addEventListener("touchstart", function (e) {
      if (!e.touches || e.touches.length !== 1) { return; }
      swipeStartX = e.touches[0].clientX;
      swipeStartY = e.touches[0].clientY;
    }, { passive: true });
    heroSlidesEl.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) { return; }
      var dx = e.changedTouches[0].clientX - swipeStartX;
      var dy = e.changedTouches[0].clientY - swipeStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        var next = dx < 0 ? (heroIdx + 1) % heroSlides.length : (heroIdx - 1 + heroSlides.length) % heroSlides.length;
        showHeroSlide(next);
        startHeroAuto();
      }
    }, { passive: true });
  }
  startHeroAuto();

  /* 2. Accessible Mobile Navigation */
  var siteHeader = document.getElementById("siteHeader");
  var scrollProgress = document.getElementById("scrollProgress");
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("#navMenu .nav-link"));

  function setNavOpen(open) {
    if (!navToggle || !navMenu) { return; }
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!navMenu.classList.contains("is-open"));
    });
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });
  }

  /* 2. Scroll Spy, Header Elevation & Top Progress Hairline */
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 24);
    }
    if (scrollProgress) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      scrollProgress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    var spyPos = scrollY + 150;
    var currentId = sections.length ? sections[0].id : "";
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= spyPos) {
        currentId = sections[i].id;
      }
    }
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24 && sections.length) {
      currentId = sections[sections.length - 1].id;
    }
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 3. Scroll Reveal Observer + Verified Count-Up (MOTION 2) */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var counterEl = document.querySelector("[data-count-target]");
  var counterRan = false;

  function animateCounter(el) {
    if (!el || counterRan) { return; }
    counterRan = true;
    var target = parseInt(el.getAttribute("data-count-target"), 10);
    if (isNaN(target) || prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    var duration = 700;
    var start = null;
    function step(ts) {
      if (!start) { start = ts; }
      var progress = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.max(1, Math.round(eased * target)));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }
    window.requestAnimationFrame(step);
  }

  function revealInViewport() {
    var vh = window.innerHeight || 800;
    revealEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      /* Only reveal once comfortably inside the viewport (matching Clark waypoint offset ~88%) */
      if (rect.top <= vh * 0.88) {
        el.classList.add("is-visible");
      }
    });
    if (counterEl && counterEl.getBoundingClientRect().top <= vh * 0.88) {
      animateCounter(counterEl);
    }
  }

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });

    revealEls.forEach(function (el) { revealObserver.observe(el); });

    if (counterEl) {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(counterEl);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35, rootMargin: "0px 0px -8% 0px" });
      counterObserver.observe(counterEl);
    }

    revealInViewport();
    window.addEventListener("hashchange", function () {
      window.setTimeout(revealInViewport, 120);
    });
  }

  /* 4. Project Track Filter with Sliding Gold Pill & High-Specificity Exit -> Staggered Enter (R-26, R-27) */
  var filterContainer = document.getElementById("projectFilters");
  var filterSlider = document.getElementById("filterSlider");
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var featuredGrid = document.getElementById("featuredGrid");
  var featuredTiles = Array.prototype.slice.call(document.querySelectorAll("#featuredGrid [data-track]"));
  var moreSection = document.getElementById("moreSection");
  var moreList = document.getElementById("moreList");
  var moreItems = Array.prototype.slice.call(document.querySelectorAll("#moreList [data-track]"));
  var filterStatus = document.getElementById("projectFilterStatus");
  var emptyState = document.getElementById("projectEmptyState");
  var resetFilterBtn = document.getElementById("resetFilterBtn");
  var currentTrack = "all";
  var filterTimer = null;

  function positionFilterSlider(activeBtn) {
    if (!filterContainer || !filterSlider || !activeBtn) { return; }
    var cRect = filterContainer.getBoundingClientRect();
    var bRect = activeBtn.getBoundingClientRect();
    var x = bRect.left - cRect.left - 6;
    var y = bRect.top - cRect.top - 6;
    filterSlider.style.width = bRect.width + "px";
    filterSlider.style.height = bRect.height + "px";
    filterSlider.style.transform = "translate3d(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px, 0)";
    filterContainer.classList.add("has-slider");
    filterSlider.classList.add("is-ready");
  }

  function syncActiveSlider() {
    var activeBtn = filterContainer ? filterContainer.querySelector(".filter-btn.is-active") : null;
    if (activeBtn) { positionFilterSlider(activeBtn); }
  }
  window.addEventListener("load", syncActiveSlider);
  window.addEventListener("resize", syncActiveSlider);
  window.addEventListener("orientationchange", function () {
    window.setTimeout(syncActiveSlider, 120);
  });
  window.setTimeout(syncActiveSlider, 60);

  function commitFilter(track, animateEnter) {
    var featuredVisible = 0;
    var moreVisible = 0;

    featuredTiles.forEach(function (tile) {
      var show = track === "all" || tile.getAttribute("data-track") === track;
      tile.hidden = !show;
      if (show) {
        tile.classList.add("is-visible");
        tile.style.setProperty("--enter-delay", (featuredVisible * 70) + "ms");
        featuredVisible++;
      }
    });

    moreItems.forEach(function (item) {
      var show = track === "all" || item.getAttribute("data-track") === track;
      item.hidden = !show;
      if (show) {
        item.style.setProperty("--enter-delay", (moreVisible * 45) + "ms");
        moreVisible++;
      }
    });

    var total = featuredVisible + moreVisible;

    if (featuredGrid) {
      featuredGrid.classList.toggle("is-filtered", track !== "all");
      featuredGrid.hidden = featuredVisible === 0;
      featuredGrid.classList.remove("is-exiting", "is-entering");
      if (animateEnter && !prefersReducedMotion && featuredVisible > 0) {
        void featuredGrid.offsetWidth;
        featuredGrid.classList.add("is-entering");
      }
    }
    if (moreSection) {
      moreSection.hidden = moreVisible === 0;
      moreSection.classList.remove("is-exiting");
      if (moreVisible > 0) { moreSection.classList.add("is-visible"); }
    }
    if (moreList) {
      moreList.classList.remove("is-entering");
      if (animateEnter && !prefersReducedMotion && moreVisible > 0) {
        void moreList.offsetWidth;
        moreList.classList.add("is-entering");
      }
    }
    if (emptyState) {
      emptyState.hidden = total > 0;
    }

    if (filterStatus) {
      filterStatus.textContent = track === "all"
        ? "Showing all " + total + " projects."
        : "Showing " + total + " projects in " + (TRACK_LABELS[track] || track) + ".";
      filterStatus.classList.remove("is-updating");
    }
  }

  function applyFilter(track) {
    if (track === currentTrack && !filterTimer) { return; }
    currentTrack = track;

    var activeBtn = null;
    filterButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === track;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      if (active) { activeBtn = btn; }
    });
    if (activeBtn) { positionFilterSlider(activeBtn); }

    if (filterTimer) {
      window.clearTimeout(filterTimer);
      filterTimer = null;
    }

    if (prefersReducedMotion) {
      commitFilter(track, false);
      return;
    }

    if (filterStatus) { filterStatus.classList.add("is-updating"); }
    if (featuredGrid && !featuredGrid.hidden) {
      featuredGrid.classList.remove("is-entering");
      featuredGrid.classList.add("is-exiting");
    }
    if (moreSection && !moreSection.hidden) { moreSection.classList.add("is-exiting"); }

    filterTimer = window.setTimeout(function () {
      filterTimer = null;
      commitFilter(track, true);
    }, 190);
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", function () {
      applyFilter("all");
      if (filterButtons.length) { filterButtons[0].focus(); }
    });
  }

  /* 5. Accessible Project Detail Modal with Focus Trap & Restore */
  var modal = document.getElementById("projectModal");
  var modalTitle = document.getElementById("projectModalTitle");
  var modalMeta = document.getElementById("projectModalMeta");
  var modalBody = document.getElementById("projectModalBody");
  var modalClose = document.getElementById("projectModalClose");
  var lastTrigger = null;

  function createEl(tag, text) {
    var el = document.createElement(tag);
    if (text !== undefined) { el.textContent = text; }
    return el;
  }

  function openProjectModal(key, triggerEl) {
    if (!modal || !modalTitle || !modalMeta || !modalBody) { return; }
    lastTrigger = triggerEl || document.activeElement;
    modalBody.innerHTML = "";

    var data = PROJECTS[key];
    if (!data) {
      modalTitle.textContent = "Project details unavailable";
      modalMeta.textContent = "Error state";
      modalBody.appendChild(createEl("p", "This project record could not be found. Close this dialog and pick another project from the list."));
    } else {
      modalTitle.textContent = data.title;
      modalMeta.textContent = data.meta;

      modalBody.appendChild(createEl("h3", "The problem"));
      modalBody.appendChild(createEl("p", data.problem));

      modalBody.appendChild(createEl("h3", "What I did"));
      modalBody.appendChild(createEl("p", data.mine));

      modalBody.appendChild(createEl("h3", "What it does"));
      var ul = document.createElement("ul");
      data.points.forEach(function (pt) {
        ul.appendChild(createEl("li", pt));
      });
      modalBody.appendChild(ul);

      modalBody.appendChild(createEl("h3", "Status"));
      modalBody.appendChild(createEl("p", data.status));

      if (data.links && data.links.length) {
        modalBody.appendChild(createEl("h3", "Links"));
        var linksP = document.createElement("p");
        data.links.forEach(function (pair, idx) {
          if (idx > 0) {
            linksP.appendChild(document.createTextNode("  |  "));
          }
          var a = document.createElement("a");
          a.href = pair[1];
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = pair[0];
          linksP.appendChild(a);
        });
        modalBody.appendChild(linksP);
      }
    }

    modal.hidden = false;
    document.body.classList.add("modal-open-lock");
    if (modalClose) { modalClose.focus(); }
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) { return; }
    modal.hidden = true;
    document.body.classList.remove("modal-open-lock");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-project]");
    if (trigger) {
      openProjectModal(trigger.getAttribute("data-project"), trigger);
      return;
    }
    if (event.target.closest("[data-modal-close]") || event.target.closest("#projectModalClose")) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) {
        closeProjectModal();
        return;
      }
      if (navMenu && navMenu.classList.contains("is-open")) {
        setNavOpen(false);
        if (navToggle) { navToggle.focus(); }
      }
      return;
    }

    if (event.key === "Tab" && modal && !modal.hidden) {
      var focusables = Array.prototype.slice.call(
        modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
      if (!focusables.length) { return; }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
