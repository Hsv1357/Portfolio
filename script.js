const projectData = {
  phishing: {
    kicker: "PROJECT 01 / THREAT INVESTIGATION",
    title: "Phishing Email Investigation & IOC Analysis",
    summary: "A simulated email-security investigation focused on deciding whether a suspicious message was malicious, using evidence from its headers, links and threat-intelligence checks.",
    sections: [
      ["Why I built it", "I wanted to understand how a SOC analyst investigates a suspicious email reported by an employee and determines whether it is malicious."],
      ["Objective", "Analyse a simulated phishing email, identify indicators of compromise (IOCs) and document the investigation."],
      ["Tools & techniques", "Email header analysis, VirusTotal, CyberChef, URL/domain analysis and threat-intelligence sources."],
      ["What I did", ["Analysed the email headers and sender infrastructure.", "Extracted URLs and other potential indicators.", "Reviewed suspicious links and domains.", "Checked indicators against threat-intelligence sources.", "Documented the evidence and reached a final verdict."]],
      ["Skills developed", "Suspicious-email analysis, IOC extraction, threat-intelligence research, evidence handling and clear investigation reporting."],
      ["Outcome", "Created a structured phishing investigation report containing the evidence, analysis and final verdict."],
      ["Real-world relevance", "These are foundational triage steps used by security operations teams when users report suspicious emails. The investigation helps an analyst preserve indicators, assess risk and communicate findings."]
    ],
    evidence: ["Investigation report", "Analysis screenshots", "Sample email headers", "IOC list"]
  },
  soc: {
    kicker: "PROJECT 02 / HOME SOC LAB",
    title: "Home SOC / Threat Detection Lab",
    summary: "A small security-monitoring environment built to generate Windows events, collect telemetry in Splunk and investigate suspicious PowerShell activity.",
    sections: [
      ["Why I built it", "I wanted practical experience with how security analysts collect logs, investigate suspicious activity and create detections in a realistic environment."],
      ["Objective", "Build a home lab where I could generate security events, collect logs and investigate suspicious activity."],
      ["Tools & technologies", "Windows virtual machine, Sysmon, Splunk, Windows Event Logs and PowerShell."],
      ["What I did", ["Set up a Windows virtual machine.", "Installed and configured Sysmon.", "Generated different security events.", "Collected and searched logs in Splunk.", "Investigated suspicious PowerShell activity.", "Created a basic detection query.", "Documented the investigation process."]],
      ["Skills developed", "Windows security logging, SIEM fundamentals, log analysis, basic detection engineering and threat investigation."],
      ["Outcome", "Built a working home SOC environment and created a basic detection for suspicious PowerShell activity."],
      ["Real-world relevance", "Endpoint telemetry and SIEM searches are central to SOC workflows. This lab demonstrates the basic cycle of generating events, collecting logs, investigating behaviour and writing a detection."]
    ],
    evidence: ["Architecture diagram", "Lab screenshots", "Splunk detection query", "Sample logs", "Investigation notes", "GitHub repository"]
  }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalKicker = document.getElementById("modalKicker");
const modalSummary = document.getElementById("modalSummary");
const modalContent = document.getElementById("modalContent");
const modalEvidence = document.getElementById("modalEvidence");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderProject(key) {
  const project = projectData[key];
  if (!project) return;
  modalKicker.textContent = project.kicker;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.summary;
  modalContent.replaceChildren();

  project.sections.forEach(([heading, content]) => {
    const block = document.createElement("article");
    block.className = "detail-block";
    const title = document.createElement("h3");
    title.textContent = heading;
    block.append(title);
    if (Array.isArray(content)) {
      const list = document.createElement("ul");
      content.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      block.append(list);
    } else {
      const paragraph = document.createElement("p");
      paragraph.textContent = content;
      block.append(paragraph);
    }
    modalContent.append(block);
  });

  modalEvidence.replaceChildren();
  project.evidence.forEach(label => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${label} · add link`;
    button.addEventListener("click", () => showToast(`Add your real ${label.toLowerCase()} URL in script.js or link it from this project.`));
    modalEvidence.append(button);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => renderProject(card.dataset.project));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      renderProject(card.dataset.project);
    }
  });
});

document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".placeholder-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showToast(`Replace the placeholder: ${link.dataset.placeholder || "evidence link"}.`);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Gentle reveal-on-scroll for sections
document.documentElement.classList.add("js");
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealItems.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("in"));
}
