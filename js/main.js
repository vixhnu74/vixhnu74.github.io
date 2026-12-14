(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenu(open) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", () => setMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     Active Nav Link Highlight & Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Skills Category Filter
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Security Terminal
     ------------------------------------------------------------------------ */
  const terminalOutput = document.getElementById("terminal-output");
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const quickCmdButtons = document.querySelectorAll(".term-chip");

  const COMMANDS = {
    help: [
      { text: "Available commands:", cls: "term-cyan" },
      { text: "  whoami     - Identity, role & certification summary" },
      { text: "  skills     - Core tools, domains, languages & protocols" },
      { text: "  labs       - Hands-on lab & assessment tracks" },
      { text: "  cert       - OCSP certification & BCA education details" },
      { text: "  contact    - Email, phone & location" },
      { text: "  clear      - Clear terminal screen" }
    ],
    whoami: [
      { text: "VISHNU P — Offenso Certified Security Professional (OCSP)", cls: "term-success" },
      { text: "Role     : Junior Penetration Tester | Security Researcher" },
      { text: "Education: BCA Graduate (2023-2025), University of Kerala" },
      { text: "Location : Kollam, Kerala, India" },
      { text: "Focus    : Web App Security, Android Pentesting, AD Enum, Network Analysis" }
    ],
    skills: [
      { text: "[Tools]     Burp Suite, Nmap, JADX, Wireshark, Metasploit, NetExec, Impacket, Drozer", cls: "term-cyan" },
      { text: "[Domains]   Web Pentesting, Android Pentesting, OWASP Top 10, AD Enum, SOC, RCA" },
      { text: "[Languages] Python, C, C++, Java" },
      { text: "[Protocols] TCP/IP, DNS, HTTP/HTTPS, SMB, NTLM, WinRM" }
    ],
    labs: [
      { text: "[*] PortSwigger Web Security Academy — Web Application Security Labs", cls: "term-success" },
      { text: "    -> Exploited SQLi, XSS, CSRF & authentication flaws via Burp Suite" },
      { text: "    -> Verified HTTP anomalies and effective remediation controls" },
      { text: "[*] OCSP Practical Labs:", cls: "term-cyan" },
      { text: "    -> Android static/dynamic testing (JADX, Drozer)" },
      { text: "    -> Active Directory enumeration (NetExec, Impacket, SMB/NTLM/WinRM)" },
      { text: "    -> Network scanning & packet forensics (Nmap, Wireshark)" }
    ],
    cert: [
      { text: "[CERT] Offenso Certified Security Professional (OCSP)", cls: "term-success" },
      { text: "       Issuer: Offenso Hackers Academy" },
      { text: "[EDU]  Bachelor of Computer Applications (BCA) | 2023 - 2025", cls: "term-cyan" },
      { text: "       Sree Vidyadhiraja Arts and Science College, University of Kerala" }
    ],
    contact: [
      { text: "Email   : vvishnup25@gmail.com", cls: "term-success" },
      { text: "Phone   : +91 7994648381" },
      { text: "Location: Kollam, Kerala" }
    ]
  };

  function appendLine(text, cls = "") {
    if (!terminalOutput) return;
    const div = document.createElement("div");
    div.className = `term-line ${cls}`.trim();
    div.textContent = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function appendCommandEcho(cmd) {
    if (!terminalOutput) return;
    const div = document.createElement("div");
    div.className = "term-line";

    const promptSpan = document.createElement("span");
    promptSpan.className = "term-prompt";
    promptSpan.textContent = "vishnu@sec:~$";

    const cmdSpan = document.createElement("span");
    cmdSpan.className = "term-cmd";
    cmdSpan.textContent = cmd;

    div.appendChild(promptSpan);
    div.appendChild(cmdSpan);
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function runTerminalCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      terminalOutput.textContent = "";
      return;
    }

    appendCommandEcho(cmd);

    const lines = COMMANDS[cmd];
    if (!lines) {
      appendLine(`zsh: command not found: ${cmd}. Type 'help' for available commands.`, "term-muted");
      return;
    }

    lines.forEach((line) => appendLine(line.text, line.cls || ""));
  }

  // Initial terminal boot readout
  function initTerminal() {
    if (!terminalOutput) return;

    const bootLines = [
      { type: "cmd", text: "whoami" },
      ...COMMANDS.whoami.map((l) => ({ type: "out", ...l })),
      { type: "cmd", text: "labs --summary" },
      { type: "out", text: "[+] PortSwigger Web Security Academy (SQLi, XSS, CSRF, Burp Suite)", cls: "term-success" },
      { type: "out", text: "[+] OCSP Labs: Android (JADX/Drozer) | AD (NetExec/Impacket) | Wireshark", cls: "term-cyan" },
      { type: "out", text: "Type 'help' or click a quick command above to inspect profile.", cls: "term-muted" }
    ];

    if (prefersReducedMotion) {
      bootLines.forEach((item) => {
        if (item.type === "cmd") appendCommandEcho(item.text);
        else appendLine(item.text, item.cls || "");
      });
      return;
    }

    bootLines.forEach((item, index) => {
      setTimeout(() => {
        if (item.type === "cmd") appendCommandEcho(item.text);
        else appendLine(item.text, item.cls || "");
      }, index * 110);
    });
  }

  initTerminal();

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCommand(terminalInput.value);
      terminalInput.value = "";
    });
  }

  quickCmdButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.dataset.cmd || "";
      runTerminalCommand(cmd);
    });
  });

  /* ------------------------------------------------------------------------
     CV Preview & Download Modal
     ------------------------------------------------------------------------ */
  const cvModal = document.getElementById("cv-modal");
  const cvModalClose = document.getElementById("cv-modal-close");
  const cvPrintBtn = document.getElementById("cv-print-btn");
  const cvTriggers = document.querySelectorAll(".js-open-cv");

  function openCvModal() {
    if (!cvModal) return;
    cvModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (cvModalClose) cvModalClose.focus();
  }

  function closeCvModal() {
    if (!cvModal) return;
    cvModal.hidden = true;
    document.body.style.overflow = "";
  }

  cvTriggers.forEach((btn) => btn.addEventListener("click", openCvModal));
  if (cvModalClose) cvModalClose.addEventListener("click", closeCvModal);

  if (cvModal) {
    cvModal.addEventListener("click", (e) => {
      if (e.target === cvModal) closeCvModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (cvModal && !cvModal.hidden) closeCvModal();
      setMobileMenu(false);
    }
  });

  if (cvPrintBtn) {
    cvPrintBtn.addEventListener("click", () => {
      const iframe = cvModal ? cvModal.querySelector("iframe") : null;
      try {
        if (iframe && iframe.contentWindow) {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
          return;
        }
      } catch (_err) {
        // Fallback if frame printing is blocked under local file:// restrictions
      }
      window.open("cv.html", "_blank", "noopener");
    });
  }

  /* ------------------------------------------------------------------------
     Copy Contact Details & Mailto Form
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch (_err) {
        showToast(`Contact: ${value}`);
      }
    });
  });

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const subject = document.getElementById("sender-subject").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:vvishnup25@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      showToast("Opening your email client...");
      window.location.href = mailtoUrl;
    });
  }

  /* ------------------------------------------------------------------------
     Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
