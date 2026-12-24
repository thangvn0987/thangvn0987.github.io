/**
 * Bilingual CV Data & Interactive Controls (TopCV 2-Column Olive Theme)
 * Default Language: English (EN) · Toggleable to Vietnamese (VI)
 * Default Theme: Light Mode · Toggleable to Dark Mode
 */

const CV_DATA = {
  en: {
    pageTitle: "Nguyen Minh Thang — Backend Developer CV",
    langSwitchAria: "Language switch",
    sidebarAria: "Profile and Technical Skills",
    contactHeading: "Contact Information",
    downloadPdf: "Download PDF",
    pdfFile: "Nguyen-Minh-Thang-CV-Backend-EN.pdf",
    fullName: "Nguyen Minh Thang",
    roleTitle: "Backend Developer (Intern / Fresher)",
    location: "Ho Chi Minh City, Vietnam",
    copyEmailTitle: "Copy email",
    copyPhoneTitle: "Copy phone number",
    switchToDarkLabel: "Switch to dark mode",
    switchToLightLabel: "Switch to light mode",
    copiedToast: "Copied to clipboard",
    copiedLinkToast: "CV link copied to clipboard",
    copyFailedToast: "Unable to copy automatically — please copy manually",
    summaryHeading: "Career Objective",
    summaryBody:
      "Backend-focused developer experienced in building Node.js/Express microservices, API gateways, real-time WebSocket/TCP relay services, and PostgreSQL/Redis backends with Docker Compose. Brings strong discipline in system integration, database reliability, and automated API/Unit/E2E testing in CI pipelines.",
    skillsHeading: "Technical Skills",
    toolsHeading: "Protocols & Tools",
    educationHeading: "Education",
    eduSchool: "University of Transport Ho Chi Minh City (UTH)",
    eduLocation: "Ho Chi Minh City, Vietnam",
    projectsHeading: "Featured Projects",
    viewSource: "GitHub",
    footerNote: "Built for recruiters · Print-ready 2-column A4 layout",
    copyCvLink: "Copy CV Link",
    skillBars: [
      { name: "Node.js / Express / JavaScript", level: 85 },
      { name: "PostgreSQL / PL/pgSQL / Redis", level: 82 },
      { name: "REST API / Microservices / WS", level: 82 },
      { name: "Docker & Docker Compose", level: 80 },
      { name: "API, Unit & E2E Testing (CI)", level: 85 },
      { name: "Python / Odoo 20 ERP", level: 76 }
    ],
    tools: [
      "API Gateway",
      "Rate Limiting",
      "OAuth 2.0 & JWT",
      "Advisory Locks",
      "SQL Migrations",
      "TCP Tunneling",
      "DB Backup & Restore",
      "ACL Audit",
      "SonarQube",
      "Git / GitHub"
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
          "Prevented duplicate lesson creation under concurrency using <strong>PostgreSQL 16 advisory locks</strong> and automated startup schema updates with an idempotent <code>db-migrator</code> container in <strong>Docker Compose</strong>."
        ],
        stack: ["Node.js", "Express", "PostgreSQL 16", "PL/pgSQL", "Docker Compose", "Google OAuth 2.0", "JWT", "OpenAI API", "Azure Speech"]
      },
      {
        name: "RemoteDesktop — Web Remote Desktop Platform",
        repoLabel: "thangvn0987/RemoteDesktopbBT",
        repoUrl: "https://github.com/thangvn0987/RemoteDesktopbBT",
        role: "Backend Developer",
        scope: "Real-Time Systems · Team of 2",
        summary:
          "Browser-based remote desktop control system pairing Node.js signaling and authentication microservices with a native C++ desktop helper agent.",
        bullets: [
          "Built <strong>signaling-service</strong> (Express + <code>ws</code>) to relay real-time screen frames and low-level control commands (<code>MOVE</code>, <code>CLICK</code>, <code>TYPE</code>, <code>KEY</code>, <code>SCROLL</code>, <code>CAPTURE</code>) between browser clients and host machines.",
          "Designed an <strong>outbound TCP agent tunnel</strong> (<code>--agent</code> mode) allowing target hosts behind NAT/firewalls to connect outbound without port forwarding, secured by JWT (browser WS) and shared-secret token auth (C++ helper).",
          "Implemented <strong>auth-service</strong> with Google OAuth 2.0, JWT, PostgreSQL, and Redis, containerized for multi-service deployment via Docker Compose."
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
          "End-to-end ERP system on Odoo 20.0 Community and PostgreSQL 16 covering Purchase, Inventory, POS Restaurant, Kitchen Display (KDS), and QR Online Meal Booking.",
        bullets: [
          "Integrated end-to-end cross-domain flows from <strong>Purchase → Inventory → POS → Online Meal Booking</strong> and aligned backend data contracts (e.g., computed <code>booked_count</code> synchronization).",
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
        stack: ["API Testing", "Unit & E2E Testing", "CI/CD", "SonarQube", "Spring Boot (QA)", "PostgreSQL", "Redis"]
      }
    ]
  },

  vi: {
    pageTitle: "Nguyễn Minh Thắng — CV Backend Developer",
    langSwitchAria: "Chuyển đổi ngôn ngữ",
    sidebarAria: "Thông tin cá nhân và Kỹ năng kỹ thuật",
    contactHeading: "Thông tin liên hệ",
    downloadPdf: "Tải PDF",
    pdfFile: "Nguyen-Minh-Thang-CV-Backend-VI.pdf",
    fullName: "Nguyễn Minh Thắng",
    roleTitle: "Backend Developer (Intern / Fresher)",
    location: "TP. Hồ Chí Minh, Việt Nam",
    copyEmailTitle: "Sao chép email",
    copyPhoneTitle: "Sao chép số điện thoại",
    switchToDarkLabel: "Chuyển sang giao diện tối",
    switchToLightLabel: "Chuyển sang giao diện sáng",
    copiedToast: "Đã sao chép vào bộ nhớ tạm",
    copiedLinkToast: "Đã sao chép đường link CV",
    copyFailedToast: "Không thể tự sao chép — vui lòng sao chép thủ công",
    summaryHeading: "Mục tiêu nghề nghiệp",
    summaryBody:
      "Lập trình viên định hướng Backend có kinh nghiệm xây dựng hệ thống Microservices bằng Node.js/Express, API Gateway, dịch vụ truyền tải thời gian thực WebSocket/TCP và PostgreSQL/Redis đóng gói bằng Docker Compose. Có nền tảng vững về tích hợp hệ thống, độ tin cậy dữ liệu và kiểm thử tự động (API/Unit/E2E) trong quy trình CI.",
    skillsHeading: "Kỹ năng kỹ thuật",
    toolsHeading: "Giao thức & Công cụ",
    educationHeading: "Học vấn",
    eduSchool: "Trường Đại học Giao thông Vận tải TP.HCM (UTH)",
    eduLocation: "TP. Hồ Chí Minh, Việt Nam",
    projectsHeading: "Dự án tiêu biểu",
    viewSource: "GitHub",
    footerNote: "Tối ưu cho nhà tuyển dụng · Hỗ trợ in PDF 2 cột chuẩn khổ A4",
    copyCvLink: "Sao chép Link CV",
    skillBars: [
      { name: "Node.js / Express / JavaScript", level: 85 },
      { name: "PostgreSQL / PL/pgSQL / Redis", level: 82 },
      { name: "REST API / Microservices / WS", level: 82 },
      { name: "Docker & Docker Compose", level: 80 },
      { name: "Kiểm thử API, Unit & E2E (CI)", level: 85 },
      { name: "Python / Odoo 20 ERP", level: 76 }
    ],
    tools: [
      "API Gateway",
      "Rate Limiting",
      "OAuth 2.0 & JWT",
      "Advisory Locks",
      "SQL Migrations",
      "TCP Tunneling",
      "Backup & Restore DB",
      "ACL Audit",
      "SonarQube",
      "Git / GitHub"
    ],
    projects: [
      {
        name: "AESP — Nền tảng Luyện nói Tiếng Anh AI & Gói thuê bao",
        repoLabel: "thangvn0987/xdoopBT",
        repoUrl: "https://github.com/thangvn0987/xdoopBT",
        role: "Backend Developer",
        scope: "Kiến trúc Microservices · Nhóm 2 người",
        summary:
          "Hệ thống backend đa dịch vụ hỗ trợ tạo lộ trình học AI cá nhân hóa, chấm điểm phát âm thời gian thực, phiên hội thoại hướng dẫn và quản lý gói thuê bao tính phí theo tỷ lệ thời gian (proration).",
        bullets: [
          "Thiết kế <strong>API Gateway</strong> bằng Express (<code>http-proxy-middleware</code>, CORS, <code>express-rate-limit</code>) điều phối và bảo vệ các service độc lập (<code>auth-service</code>, <code>learner-service</code>, <code>pronunciation-assessment</code>, <code>ai-service</code>).",
          "Xây dựng xác thực <strong>Google OAuth 2.0 &amp; JWT</strong>, nâng cấp gói thuê bao tính phí theo tỷ lệ (proration), luồng hội thoại tích hợp OpenAI API và chấm phát âm Azure Speech kèm bộ nhớ đệm TTS.",
          "Ngăn chặn lỗi tranh chấp (race condition) khi tạo bài học đồng thời bằng <strong>PostgreSQL 16 advisory locks</strong> và tự động chạy SQL migration an toàn lặp lại (idempotent) qua container <code>db-migrator</code> trong <strong>Docker Compose</strong>."
        ],
        stack: ["Node.js", "Express", "PostgreSQL 16", "PL/pgSQL", "Docker Compose", "Google OAuth 2.0", "JWT", "OpenAI API", "Azure Speech"]
      },
      {
        name: "RemoteDesktop — Điều khiển Máy tính từ xa qua Web",
        repoLabel: "thangvn0987/RemoteDesktopbBT",
        repoUrl: "https://github.com/thangvn0987/RemoteDesktopbBT",
        role: "Backend Developer",
        scope: "Hệ thống Thời gian thực · Nhóm 2 người",
        summary:
          "Nền tảng điều khiển máy tính từ xa trên trình duyệt, kết hợp các dịch vụ signaling & xác thực Node.js với C++ helper agent chạy trên máy đích (host).",
        bullets: [
          "Phát triển <strong>signaling-service</strong> (Express + <code>ws</code>) trung chuyển khung hình thời gian thực và lệnh điều khiển cấp thấp (<code>MOVE</code>, <code>CLICK</code>, <code>TYPE</code>, <code>KEY</code>, <code>SCROLL</code>, <code>CAPTURE</code>) giữa trình duyệt và máy đích (host).",
          "Thiết kế cơ chế <strong>outbound TCP agent tunnel</strong> (<code>--agent</code> mode) cho phép máy đích sau NAT/firewall chủ động kết nối ra ngoài không cần mở port, bảo vệ bằng JWT (WebSocket) và shared-secret token (C++ helper).",
          "Xây dựng <strong>auth-service</strong> với Google OAuth 2.0, JWT, PostgreSQL và Redis; đóng gói triển khai toàn bộ hệ thống bằng Docker Compose."
        ],
        stack: ["Node.js", "Express", "WebSocket (ws)", "TCP Tunneling", "PostgreSQL", "Redis", "JWT", "C++ Helper", "Docker"]
      },
      {
        name: "UTH Canteen ERP — Hệ thống Quản trị Căn tin Đại học",
        repoLabel: "ThinhNguyen2005/uth-canteen-erp",
        repoUrl: "https://github.com/ThinhNguyen2005/uth-canteen-erp",
        role: "Tích hợp hệ thống, Kiểm thử & DevOps",
        scope: "Hệ thống ERP · Dự án nhóm",
        summary:
          "Hệ thống ERP toàn diện trên Odoo 20.0 Community và PostgreSQL 16 gồm Mua hàng (Purchase), Tồn kho (Inventory), POS nhà hàng, Điều phối bếp (KDS) và Đặt suất ăn bằng QR.",
        bullets: [
          "Tích hợp luồng nghiệp vụ liên phân hệ <strong>Mua hàng → Tồn kho → POS → Đặt suất ăn trực tuyến</strong> và đồng bộ cấu trúc dữ liệu giữa các phân hệ backend (như trường tính toán <code>booked_count</code>).",
          "Xây dựng bộ kiểm thử tích hợp &amp; kiểm thử hồi quy tồn kho tự động, đồng thời triển khai <strong>kiểm toán phân quyền Dual-Mode ACL</strong> trên Odoo 20.",
          "Thiết lập quy trình <strong>backup/restore cơ sở dữ liệu PostgreSQL 16</strong>, đóng gói bản phát hành MVP với Docker Compose và hoàn thiện tài liệu bàn giao kỹ thuật."
        ],
        stack: ["Python 3.12", "Odoo 20 Community", "PostgreSQL 16", "Docker Compose", "Integration Testing", "ACL Audit"]
      },
      {
        name: "NovaTicket — Hệ thống Đặt vé Rạp chiếu phim Đa nền tảng",
        repoLabel: "BinhLN1105/Nova-Cinema-Ticket-Booking",
        repoUrl: "https://github.com/BinhLN1105/Nova-Cinema-Ticket-Booking",
        role: "Kiểm thử Tự động / QA",
        scope: "Monorepo Đa dịch vụ · Dự án nhóm",
        summary:
          "Hệ sinh thái đặt vé & quản lý rạp phim quy mô lớn xây dựng bằng Java 21, Spring Boot 4, PostgreSQL 16 (pgvector), Redis 7, FastAPI AI Assistant, React và Android.",
        bullets: [
          "Xây dựng bộ <strong>CI API tests</strong> độc lập, <strong>Unit tests</strong> cho nghiệp vụ định giá động (dynamic pricing) và <strong>E2E tests</strong> luồng chọn ghế &amp; áp mã combo voucher.",
          "Thực hiện báo cáo kiểm thử phân tích giá trị biên (<strong>BVA</strong>) chi tiết cho các phân hệ đăng ký tài khoản, đánh giá phim và đặt vé.",
          "Khắc phục cảnh báo chất lượng mã nguồn trên <strong>SonarQube</strong> và ổn định pipeline CI bằng cách loại bỏ các assertion dễ lỗi và xử lý chuẩn mã hóa UTF-8."
        ],
        stack: ["API Testing", "Unit & E2E Testing", "CI/CD", "SonarQube", "Spring Boot (QA)", "PostgreSQL", "Redis"]
      }
    ]
  }
};

const CANONICAL_BASE_URL = "https://thangvn0987.github.io/";

const EXTERNAL_LINK_ICON = `
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
`;

let currentLang = "en";
let toastTimer = null;
let toastClearTimer = null;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHttpsUrl(url) {
  return typeof url === "string" && url.startsWith("https://") ? url : "#";
}

function initAvatar() {
  const img = document.getElementById("avatar-photo");
  const fallback = document.getElementById("avatar-fallback");
  if (!img || !fallback) return;

  const showPhoto = () => {
    img.classList.remove("hidden");
    fallback.classList.remove("visible");
  };

  const showFallback = () => {
    img.classList.add("hidden");
    fallback.classList.add("visible");
  };

  img.addEventListener("load", showPhoto);
  img.addEventListener("error", showFallback);
  if (img.complete) {
    if (img.naturalWidth > 0) showPhoto();
    else showFallback();
  }
}

function renderSkillBars(skillBars) {
  const container = document.getElementById("skill-bars-container");
  if (!container) return;

  container.innerHTML = skillBars
    .map((skill) => {
      const safeName = escapeHtml(skill.name);
      const safeLevel = Math.max(0, Math.min(100, Number(skill.level) || 0));
      return `
        <div class="skill-bar-item">
          <div class="skill-bar-label">${safeName}</div>
          <div class="skill-bar-track" role="progressbar" aria-valuenow="${safeLevel}" aria-valuemin="0" aria-valuemax="100" aria-label="${safeName}">
            <div class="skill-bar-fill" style="width: ${safeLevel}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderTools(tools) {
  const container = document.getElementById("sidebar-chips-container");
  if (!container) return;

  container.innerHTML = tools
    .map((item) => `<span class="sidebar-chip">${escapeHtml(item)}</span>`)
    .join("");
}

function renderProjects(projects, viewSourceLabel) {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const safeViewLabel = escapeHtml(viewSourceLabel);
  container.innerHTML = projects
    .map((project) => {
      const safeName = escapeHtml(project.name);
      const safeRole = escapeHtml(project.role);
      const safeScope = escapeHtml(project.scope);
      const safeRepoLabel = escapeHtml(project.repoLabel);
      const safeRepoUrl = escapeHtml(sanitizeHttpsUrl(project.repoUrl));
      const safeSummary = escapeHtml(project.summary);
      const stackHtml = project.stack
        .map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`)
        .join("");

      return `
        <article class="project-item">
          <div class="project-header">
            <div class="project-title-block">
              <h3 class="project-title">${safeName}</h3>
              <div class="project-role-line">
                <span class="role-label">${safeRole}</span>
                <span class="scope-label">${safeScope}</span>
              </div>
            </div>
            <a
              class="repo-link"
              href="${safeRepoUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${safeViewLabel}: ${safeRepoLabel}"
            >
              <span>${safeRepoLabel}</span>
              ${EXTERNAL_LINK_ICON}
            </a>
          </div>

          <p class="project-summary">${safeSummary}</p>

          <ul class="project-bullets">
            ${project.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>

          <div class="project-stack">${stackHtml}</div>
        </article>
      `;
    })
    .join("");
}

function syncUrlLanguage(lang) {
  try {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const url = new URL(window.location.href);
    if (lang === "vi") {
      url.searchParams.set("lang", "vi");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState(null, "", url.toString());
  } catch {
    // Ignore history API errors in restricted contexts
  }
}

function buildShareUrl(lang) {
  try {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      const url = new URL(window.location.href);
      if (lang === "vi") url.searchParams.set("lang", "vi");
      else url.searchParams.delete("lang");
      return url.toString();
    }
  } catch {
    // Fall back to canonical URL below
  }
  return lang === "vi" ? `${CANONICAL_BASE_URL}?lang=vi` : CANONICAL_BASE_URL;
}

function updateThemeButtonA11y() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const data = CV_DATA[currentLang] || CV_DATA.en;
  const label = isDark ? data.switchToLightLabel : data.switchToDarkLabel;
  btn.setAttribute("aria-pressed", String(isDark));
  btn.setAttribute("aria-label", label);
  btn.setAttribute("title", label);
}

function applyLanguage(lang, { syncUrl = true } = {}) {
  const resolved = lang in CV_DATA ? lang : "en";
  const data = CV_DATA[resolved];
  currentLang = resolved;

  document.documentElement.lang = currentLang;
  document.title = data.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && data[key] !== undefined) {
      el.textContent = data[key];
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key && data[key] !== undefined) {
      el.setAttribute("title", data[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (key && data[key] !== undefined) {
      el.setAttribute("aria-label", data[key]);
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (key && data[key] !== undefined) {
      el.setAttribute("alt", data[key]);
    }
  });

  renderSkillBars(data.skillBars);
  renderTools(data.tools);
  renderProjects(data.projects, data.viewSource);
  updateThemeButtonA11y();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (syncUrl) {
    syncUrlLanguage(currentLang);
  }
}

function applyTheme(theme) {
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", resolved);
  updateThemeButtonA11y();
  try {
    localStorage.setItem("cv-theme", resolved);
  } catch {
    // Ignore storage errors
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  if (toastTimer) clearTimeout(toastTimer);
  if (toastClearTimer) clearTimeout(toastClearTimer);

  toast.textContent = "";
  void toast.offsetWidth;
  toast.textContent = message;
  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    toastClearTimer = setTimeout(() => {
      toast.textContent = "";
    }, 240);
  }, 2200);
}

async function copyText(text, successMessage) {
  if (!text) return;
  const failMessage = (CV_DATA[currentLang] || CV_DATA.en).copyFailedToast;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMessage);
      return;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.setAttribute("aria-hidden", "true");
  textarea.tabIndex = -1;
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";

  let copied = false;
  try {
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    textarea.remove();
  }

  showToast(copied ? successMessage : failMessage);
}

function init() {
  initAvatar();

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const initialLang = urlLang === "vi" ? "vi" : "en";
  applyLanguage(initialLang, { syncUrl: false });

  let initialTheme = document.documentElement.getAttribute("data-theme") || "light";
  try {
    const savedTheme = localStorage.getItem("cv-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      initialTheme = savedTheme;
    }
  } catch {
    // Keep default theme
  }
  applyTheme(initialTheme);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang) applyLanguage(targetLang, { syncUrl: true });
    });
  });

  const themeToggle = document.getElementById("theme-toggle");
  themeToggle?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  const printBtn = document.getElementById("print-btn");
  printBtn?.addEventListener("click", () => {
    const file = (CV_DATA[currentLang] || CV_DATA.en).pdfFile;
    if (file) {
      const link = document.createElement("a");
      link.href = `./${file}`;
      link.download = file;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else {
      window.print();
    }
  });

  document.querySelectorAll(".copy-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-copy");
      if (value) {
        copyText(value, (CV_DATA[currentLang] || CV_DATA.en).copiedToast);
      }
    });
  });

  const shareBtn = document.getElementById("share-link-btn");
  shareBtn?.addEventListener("click", () => {
    const shareUrl = buildShareUrl(currentLang);
    copyText(shareUrl, (CV_DATA[currentLang] || CV_DATA.en).copiedLinkToast);
  });
}

document.addEventListener("DOMContentLoaded", init);
