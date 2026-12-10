/**
 * Bilingual CV Data & Interactive Controls
 * Default Language: English (EN) · Toggleable to Vietnamese (VI)
 * Default Theme: Light Mode · Toggleable to Dark Mode
 */

const CV_DATA = {
  en: {
    pageTitle: "Nguyen Minh Thang — Backend Developer CV",
    toolbarStatus: "Open to Backend Intern / Fresher",
    downloadPdf: "Download PDF",
    fullName: "Nguyen Minh Thang",
    roleTitle: "Backend Developer (Intern / Fresher)",
    availabilityBadge: "Available for Intern & Fresher Roles",
    location: "Ho Chi Minh City, Vietnam",
    copyEmailTitle: "Copy email",
    copyPhoneTitle: "Copy phone number",
    themeToggleTitle: "Toggle Light / Dark Mode",
    copiedToast: "Copied to clipboard",
    copiedLinkToast: "CV link copied to clipboard",
    summaryHeading: "Profile",
    summaryBody:
      "Backend-focused software developer with hands-on experience building Node.js/Express microservices, API gateways, real-time WebSocket/TCP relay services, and PostgreSQL/Redis backends packaged with Docker Compose. Brings strong discipline in cross-system integration, database reliability (advisory locks, idempotent SQL migrations, backup/restore), and automated API/Unit/E2E testing in CI pipelines.",
    skillsHeading: "Technical Skills",
    projectsHeading: "Featured Projects",
    viewSource: "GitHub",
    educationHeading: "Education",
    eduSchool: "University of Transport Ho Chi Minh City (UTH)",
    eduLocation: "Ho Chi Minh City, Vietnam",
    footerNote: "Built for recruiters · Print-ready A4 layout",
    copyCvLink: "Copy CV Link",
    skills: [
      {
        title: "Backend & Languages",
        items: ["Node.js", "Express.js", "JavaScript (ES6+)", "TypeScript", "Python", "SQL / PL/pgSQL"]
      },
      {
        title: "Databases & Caching",
        items: ["PostgreSQL 16", "Advisory Locks", "SQL Migrations", "Redis", "DB Backup & Restore"]
      },
      {
        title: "Architecture & Protocols",
        items: ["RESTful APIs", "Microservices", "API Gateway", "Rate Limiting", "WebSocket (ws)", "TCP Tunneling", "OAuth 2.0 & JWT"]
      },
      {
        title: "DevOps, QA & Tools",
        items: ["Docker & Docker Compose", "Git / GitHub", "CI API Testing", "Integration & E2E Testing", "Odoo 20 Community", "SonarQube"]
      }
    ],
    projects: [
      {
        name: "AESP — AI English Speaking & Subscription Platform",
        repoLabel: "thangvn0987/xdoopBT",
        repoUrl: "https://github.com/thangvn0987/xdoopBT",
        role: "Backend Developer",
        scope: "Multi-Service Architecture · Team of 2",
        summary:
          "Microservices backend powering personalized AI learning roadmaps, real-time pronunciation assessment, guided speaking sessions, and proration-based subscription billing.",
        bullets: [
          "Architected an Express <strong>API Gateway</strong> using <code>http-proxy-middleware</code>, CORS boundaries, and <code>express-rate-limit</code> to route and protect independent services (<code>auth-service</code>, <code>learner-service</code>, <code>pronunciation-assessment</code>, <code>ai-service</code>).",
          "Implemented <strong>Google OAuth 2.0 &amp; JWT</strong> authentication, proration-based subscription upgrades, OpenAI-compatible conversation workflows, and Azure Speech pronunciation scoring with TTS caching.",
          "Eliminated duplicate lesson creation under concurrency via <strong>PostgreSQL 16 advisory locks</strong> and automated container startup schema updates with an idempotent <code>db-migrator</code> service in <strong>Docker Compose</strong>."
        ],
        stack: ["Node.js", "Express", "PostgreSQL 16", "PL/pgSQL", "Docker Compose", "Google OAuth 2.0", "JWT", "OpenAI API", "Azure Speech"]
      },
      {
        name: "RemoteDesktopbBT — Web Remote Desktop Platform",
        repoLabel: "thangvn0987/RemoteDesktopbBT",
        repoUrl: "https://github.com/thangvn0987/RemoteDesktopbBT",
        role: "Backend Developer",
        scope: "Real-Time Systems · Team of 2",
        summary:
          "Browser-based remote desktop control system pairing Node.js signaling and authentication microservices with a native C++ desktop helper agent.",
        bullets: [
          "Built <strong>signaling-service</strong> (Express + <code>ws</code>) to relay real-time screen frames and low-level control commands (<code>MOVE</code>, <code>CLICK</code>, <code>TYPE</code>, <code>KEY</code>, <code>SCROLL</code>, <code>CAPTURE</code>) between browser clients and host machines.",
          "Designed an <strong>outbound TCP agent tunnel</strong> (<code>--agent</code> mode) allowing controlled hosts behind NAT/firewalls to connect outbound without port forwarding, secured by JWT for browser WebSockets and shared-secret token auth for the C++ helper.",
          "Implemented <strong>auth-service</strong> with Google OAuth 2.0, JWT, PostgreSQL, and Redis, fully containerized for multi-service deployment via Docker Compose."
        ],
        stack: ["Node.js", "Express", "WebSocket (ws)", "TCP Tunneling", "PostgreSQL", "Redis", "JWT", "C++ Helper", "Docker"]
      },
      {
        name: "UTH Canteen ERP — University Canteen Management",
        repoLabel: "ThinhNguyen2005/uth-canteen-erp",
        repoUrl: "https://github.com/ThinhNguyen2005/uth-canteen-erp",
        role: "Integration, Testing & DevOps",
        scope: "Enterprise ERP · Team Project",
        summary:
          "End-to-end ERP system built on Odoo 20.0 Community and PostgreSQL 16 covering Purchase, Inventory, POS Restaurant, Kitchen Display (KDS), and QR Online Meal Booking.",
        bullets: [
          "Integrated end-to-end cross-domain business flows from <strong>Purchase → Inventory → POS → Online Meal Booking</strong> and aligned backend data contracts (e.g., computed <code>booked_count</code> synchronization).",
          "Built automated integration &amp; inventory regression test suites and implemented <strong>Odoo 20 Dual-Mode ACL security audits</strong> to enforce role-based access controls.",
          "Established PostgreSQL 16 <strong>database backup/restore procedures</strong>, Docker Compose operational packaging, and MVP release handover documentation."
        ],
        stack: ["Python 3.12", "Odoo 20 Community", "PostgreSQL 16", "Docker Compose", "Integration Testing", "ACL Audit"]
      },
      {
        name: "NovaTicket — Multi-Platform Cinema Booking System",
        repoLabel: "BinhLN1105/Nova-Cinema-Ticket-Booking",
        repoUrl: "https://github.com/BinhLN1105/Nova-Cinema-Ticket-Booking",
        role: "QA / Automated Tester",
        scope: "Multi-Service Monorepo · Team Project",
        summary:
          "Large-scale cinema ticketing ecosystem built with Java 21, Spring Boot 4, PostgreSQL 16 (pgvector), Redis 7, FastAPI AI Assistant, React, and Android.",
        bullets: [
          "Developed self-contained <strong>CI API test suites</strong>, <strong>dynamic pricing unit tests</strong>, and <strong>customer seat &amp; combo voucher E2E tests</strong> to validate backend business rules across releases.",
          "Authored structured <strong>Boundary Value Analysis (BVA)</strong> test reports covering user registration, movie reviews, and ticket booking workflows.",
          "Resolved static analysis issues in <strong>SonarQube</strong> and stabilized CI pipelines by removing fragile assertions and fixing UTF-8 encoding edge cases."
        ],
        stack: ["API Testing", "Unit & E2E Testing", "CI/CD", "SonarQube", "Spring Boot (System Under Test)", "PostgreSQL", "Redis"]
      }
    ]
  },

  vi: {
    pageTitle: "Nguyễn Minh Thắng — CV Backend Developer",
    toolbarStatus: "Sẵn sàng vị trí Backend Intern / Fresher",
    downloadPdf: "Tải PDF",
    fullName: "Nguyễn Minh Thắng",
    roleTitle: "Backend Developer (Intern / Fresher)",
    availabilityBadge: "Tìm kiếm cơ hội Intern / Fresher Backend",
    location: "TP. Hồ Chí Minh, Việt Nam",
    copyEmailTitle: "Sao chép email",
    copyPhoneTitle: "Sao chép số điện thoại",
    themeToggleTitle: "Chuyển giao diện Sáng / Tối",
    copiedToast: "Đã sao chép vào bộ nhớ tạm",
    copiedLinkToast: "Đã sao chép đường link CV",
    summaryHeading: "Giới thiệu",
    summaryBody:
      "Lập trình viên định hướng Backend với kinh nghiệm thực chiến xây dựng hệ thống Microservices bằng Node.js/Express, API Gateway, dịch vụ truyền tải thời gian thực WebSocket/TCP, và cơ sở dữ liệu PostgreSQL/Redis đóng gói bằng Docker Compose. Có nền tảng vững về tích hợp hệ thống, độ tin cậy dữ liệu (advisory locks, SQL migration tự động, backup/restore) và kiểm thử tự động (API/Unit/E2E) trong quy trình CI.",
    skillsHeading: "Kỹ năng kỹ thuật",
    projectsHeading: "Dự án tiêu biểu",
    viewSource: "GitHub",
    educationHeading: "Học vấn",
    eduSchool: "Trường Đại học Giao thông Vận tải TP.HCM (UTH)",
    eduLocation: "TP. Hồ Chí Minh, Việt Nam",
    footerNote: "Tối ưu cho nhà tuyển dụng · Hỗ trợ in PDF chuẩn khổ A4",
    copyCvLink: "Sao chép Link CV",
    skills: [
      {
        title: "Backend & Ngôn ngữ",
        items: ["Node.js", "Express.js", "JavaScript (ES6+)", "TypeScript", "Python", "SQL / PL/pgSQL"]
      },
      {
        title: "Cơ sở dữ liệu & Caching",
        items: ["PostgreSQL 16", "Advisory Locks", "SQL Migrations", "Redis", "Backup & Restore DB"]
      },
      {
        title: "Kiến trúc & Giao thức",
        items: ["RESTful APIs", "Microservices", "API Gateway", "Rate Limiting", "WebSocket (ws)", "TCP Tunneling", "OAuth 2.0 & JWT"]
      },
      {
        title: "DevOps, Kiểm thử & Công cụ",
        items: ["Docker & Docker Compose", "Git / GitHub", "CI API Testing", "Integration & E2E Testing", "Odoo 20 Community", "SonarQube"]
      }
    ],
    projects: [
      {
        name: "AESP — Nền tảng Luyện nói AI & Gói thuê bao",
        repoLabel: "thangvn0987/xdoopBT",
        repoUrl: "https://github.com/thangvn0987/xdoopBT",
        role: "Backend Developer",
        scope: "Kiến trúc Microservices · Nhóm 2 người",
        summary:
          "Hệ thống backend đa dịch vụ hỗ trợ tạo lộ trình học AI cá nhân hóa, chấm điểm phát âm thời gian thực, phiên hội thoại hướng dẫn và quản lý gói thuê bao tính theo phần còn lại (proration).",
        bullets: [
          "Thiết kế <strong>API Gateway</strong> bằng Express (<code>http-proxy-middleware</code>, CORS, <code>express-rate-limit</code>) điều phối và bảo vệ các service độc lập (<code>auth-service</code>, <code>learner-service</code>, <code>pronunciation-assessment</code>, <code>ai-service</code>).",
          "Xây dựng xác thực <strong>Google OAuth 2.0 &amp; JWT</strong>, nâng cấp gói thuê bao có proration, luồng hội thoại tích hợp OpenAI API và chấm phát âm Azure Speech kèm bộ nhớ đệm TTS.",
          "Ngăn chặn lỗi tranh chấp (race condition) khi tạo bài học đồng thời bằng <strong>PostgreSQL 16 advisory locks</strong> và tự động chạy SQL migration (idempotent) qua container <code>db-migrator</code> trong <strong>Docker Compose</strong>."
        ],
        stack: ["Node.js", "Express", "PostgreSQL 16", "PL/pgSQL", "Docker Compose", "Google OAuth 2.0", "JWT", "OpenAI API", "Azure Speech"]
      },
      {
        name: "RemoteDesktopbBT — Điều khiển Máy tính từ xa qua Web",
        repoLabel: "thangvn0987/RemoteDesktopbBT",
        repoUrl: "https://github.com/thangvn0987/RemoteDesktopbBT",
        role: "Backend Developer",
        scope: "Hệ thống Thời gian thực · Nhóm 2 người",
        summary:
          "Nền tảng điều khiển máy tính từ xa trên trình duyệt, kết hợp các dịch vụ signaling & xác thực Node.js với C++ helper agent chạy trên máy host.",
        bullets: [
          "Phát triển <strong>signaling-service</strong> (Express + <code>ws</code>) trung chuyển khung hình thời gian thực và lệnh điều khiển cấp thấp (<code>MOVE</code>, <code>CLICK</code>, <code>TYPE</code>, <code>KEY</code>, <code>SCROLL</code>, <code>CAPTURE</code>) giữa trình duyệt và máy trạm.",
          "Thiết kế cơ chế <strong>outbound TCP agent tunnel</strong> (<code>--agent</code> mode) cho phép máy bị điều khiển sau NAT/firewall chủ động kết nối ra ngoài không cần mở port, bảo vệ bằng JWT phía WebSocket và shared-secret token phía C++ helper.",
          "Xây dựng <strong>auth-service</strong> với Google OAuth 2.0, JWT, PostgreSQL và Redis; đóng gói triển khai toàn bộ hệ thống bằng Docker Compose."
        ],
        stack: ["Node.js", "Express", "WebSocket (ws)", "TCP Tunneling", "PostgreSQL", "Redis", "JWT", "C++ Helper", "Docker"]
      },
      {
        name: "UTH Canteen ERP — Hệ thống Quản trị Căn tin ĐH UTH",
        repoLabel: "ThinhNguyen2005/uth-canteen-erp",
        repoUrl: "https://github.com/ThinhNguyen2005/uth-canteen-erp",
        role: "Integration, Testing & DevOps",
        scope: "Hệ thống ERP · Dự án nhóm",
        summary:
          "Hệ thống ERP toàn diện trên Odoo 20.0 Community và PostgreSQL 16 gồm Mua hàng (Purchase), Tồn kho (Inventory), POS nhà hàng, Điều phối bếp (KDS) và Đặt suất ăn bằng QR.",
        bullets: [
          "Tích hợp luồng nghiệp vụ liên phân hệ <strong>Purchase → Inventory → POS → Online Meal Booking</strong> và đồng bộ hợp đồng dữ liệu backend (như trường tính toán <code>booked_count</code>).",
          "Xây dựng bộ kiểm thử tích hợp &amp; kiểm thử hồi quy tồn kho tự động, đồng thời triển khai <strong>kiểm toán phân quyền Dual-Mode ACL</strong> trên Odoo 20.",
          "Thiết lập quy trình <strong>backup/restore cơ sở dữ liệu PostgreSQL 16</strong>, đóng gói bản phát hành MVP với Docker Compose và hoàn thiện tài liệu bàn giao kỹ thuật."
        ],
        stack: ["Python 3.12", "Odoo 20 Community", "PostgreSQL 16", "Docker Compose", "Integration Testing", "ACL Audit"]
      },
      {
        name: "NovaTicket — Hệ thống Đặt vé Rạp chiếu phim Đa nền tảng",
        repoLabel: "BinhLN1105/Nova-Cinema-Ticket-Booking",
        repoUrl: "https://github.com/BinhLN1105/Nova-Cinema-Ticket-Booking",
        role: "QA / Automated Tester",
        scope: "Monorepo Đa dịch vụ · Dự án nhóm",
        summary:
          "Hệ sinh thái đặt vé & quản lý rạp phim quy mô lớn xây dựng bằng Java 21, Spring Boot 4, PostgreSQL 16 (pgvector), Redis 7, FastAPI AI Assistant, React và Android.",
        bullets: [
          "Xây dựng bộ <strong>CI API tests</strong> độc lập, <strong>Unit tests</strong> cho nghiệp vụ định giá động (dynamic pricing) và <strong>E2E tests</strong> luồng chọn ghế & áp mã combo voucher.",
          "Thực hiện báo cáo kiểm thử phân tích giá trị biên (<strong>BVA</strong>) chi tiết cho các phân hệ đăng ký tài khoản, đánh giá phim và đặt vé.",
          "Khắc phục cảnh báo chất lượng mã nguồn trên <strong>SonarQube</strong> và ổn định pipeline CI bằng cách loại bỏ các assertion dễ lỗi và xử lý chuẩn mã hóa UTF-8."
        ],
        stack: ["API Testing", "Unit & E2E Testing", "CI/CD", "SonarQube", "Spring Boot (Hệ thống kiểm thử)", "PostgreSQL", "Redis"]
      }
    ]
  }
};

const EXTERNAL_LINK_ICON = `
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
`;

let currentLang = "en";
let toastTimer = null;

function renderSkills(skills) {
  const container = document.getElementById("skills-container");
  container.innerHTML = skills
    .map(
      (group) => `
      <div class="skill-group">
        <h3 class="skill-group-title">${group.title}</h3>
        <div class="skill-tags">
          ${group.items.map((item) => `<span class="skill-tag">${item}</span>`).join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function renderProjects(projects, viewSourceLabel) {
  const container = document.getElementById("projects-container");
  container.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        <div class="project-top">
          <div class="project-title-wrap">
            <h3 class="project-title">${project.name}</h3>
            <div class="project-meta">
              <span class="role-badge">${project.role}</span>
              <span class="scope-badge">· ${project.scope}</span>
            </div>
          </div>
          <a
            class="repo-link"
            href="${project.repoUrl}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${viewSourceLabel}: ${project.repoLabel}"
          >
            <span>${project.repoLabel}</span>
            ${EXTERNAL_LINK_ICON}
          </a>
          <span class="print-repo-url">${project.repoUrl.replace("https://", "")}</span>
        </div>

        <p class="project-summary">${project.summary}</p>

        <ul class="project-bullets">
          ${project.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
        </ul>

        <div class="project-stack">
          ${project.stack.map((tech) => `<span class="tech-pill">${tech}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

function applyLanguage(lang) {
  const data = CV_DATA[lang] || CV_DATA.en;
  currentLang = lang in CV_DATA ? lang : "en";

  document.documentElement.lang = currentLang;
  document.title = data.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (data[key] !== undefined) {
      el.textContent = data[key];
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (data[key] !== undefined) {
      el.setAttribute("title", data[key]);
    }
  });

  renderSkills(data.skills);
  renderProjects(data.projects, data.viewSource);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem("cv-lang", currentLang);
  } catch {
    // Ignore storage errors in private contexts
  }
}

function applyTheme(theme) {
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", resolved);
  try {
    localStorage.setItem("cv-theme", resolved);
  } catch {
    // Ignore storage errors in private contexts
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

async function copyText(text, toastMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(toastMessage);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    showToast(toastMessage);
  }
}

function init() {
  // Always default to English unless user explicitly switched via URL query (?lang=vi)
  // On fresh visits, EN is always the default as requested.
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const initialLang = urlLang === "vi" ? "vi" : "en";
  applyLanguage(initialLang);

  // Default to Light Mode unless previously toggled in this browser
  let initialTheme = "light";
  try {
    const savedTheme = localStorage.getItem("cv-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      initialTheme = savedTheme;
    }
  } catch {
    // Default light
  }
  applyTheme(initialTheme);

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Theme toggle
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Print / Download PDF
  document.getElementById("print-btn").addEventListener("click", () => {
    window.print();
  });

  // Copy email / phone buttons
  document.querySelectorAll(".copy-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-copy");
      copyText(value, CV_DATA[currentLang].copiedToast);
    });
  });

  // Share / copy CV URL button
  document.getElementById("share-link-btn").addEventListener("click", () => {
    copyText(window.location.href, CV_DATA[currentLang].copiedLinkToast);
  });
}

document.addEventListener("DOMContentLoaded", init);
