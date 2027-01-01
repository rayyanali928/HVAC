/**
 * ============================================================================
 * REUSABLE CLIENT CONFIGURATION
 * Swap these values to rebrand the entire site (title, header, call links,
 * 3D spatial typography, service area, quote form action, and footer).
 * ============================================================================
 */
const SITE_CONFIG = {
  businessName: "Apex Climate Co.",
  displayPhone: "(555) 019-2834",
  phoneTel: "tel:+15550192834",
  email: "hello@example-apex-demo.invalid",
  hours: "Mon-Sat 8:00 AM - 6:00 PM",
  serviceArea: "Metro Service Area",
  formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID", // Replace YOUR_FORM_ID with your Formspree ID
  creditText: "Demo preview by Rayyan Ali",
  yearsInBusiness: "18+",
  aboutHeadline: "Built on clean work & straight answers.",
  aboutText: [
    "Apex Climate Co. supports homeowners and local operators with punctual diagnostics, tidy mechanical installs, and transparent scope — no guesswork and no surprise line items.",
    "Our field team brings more than 18 years of combined experience across cooling, heating, evaporative conversions, commercial refrigeration, and airflow balancing so systems run quieter and last longer."
  ],
  aboutPhotoPath: "./images/about.jpeg"
};

/**
 * ============================================================================
 * CENTRALIZED SERVICE, GALLERY & CAPABILITY DATA
 * Edit titles, checklists, turnaround tags, or photoPath entries here.
 * Leave photoPath empty ("") to display the blueprint placeholder frame.
 * ============================================================================
 */
const SERVICE_ICONS = {
  wrench: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>`,
  install: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="12" cy="12" r="4" /><line x1="12" y1="3" x2="12" y2="8" /></svg>`,
  heat: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>`,
  water: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" /></svg>`,
  wind: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" /></svg>`,
  shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>`,
  building: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><line x1="9" y1="6" x2="9" y2="6.01" /><line x1="15" y1="6" x2="15" y2="6.01" /><line x1="9" y1="10" x2="9" y2="10.01" /><line x1="15" y1="10" x2="15" y2="10.01" /><line x1="9" y1="14" x2="9" y2="14.01" /><line x1="15" y1="14" x2="15" y2="14.01" /><path d="M10 22v-4h4v4" /></svg>`,
  snowflake: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="22" y2="12" /><line x1="12" y1="2" x2="12" y2="22" /><path d="M20 16l-4-4 4-4" /><path d="M4 8l4 4-4 4" /><path d="M16 4l-4 4-4-4" /><path d="M8 20l4-4 4 4" /></svg>`
};

const SERVICES_DATA = {
  residential: [
    {
      id: "res-ac-repair",
      title: "AC Repair & Diagnostics",
      category: "Residential",
      tag: "SAME-DAY",
      icon: "wrench",
      summary: "Fault isolation, refrigerant checks, capacitor, and compressor repair.",
      overview:
        "Fast residential cooling diagnostics pinpointing electrical, airflow, or refrigerant failures before any part is swapped. Most single-unit repairs are completed on the first visit.",
      included: [
        "Electrical amp-draw & capacitor testing",
        "Superheat / subcooling refrigerant readings",
        "Condensate drain & float switch check",
        "Written flat quote prior to repair"
      ],
      photoLabel: "RES-01 // AC DIAGNOSTICS",
      photoPath: "./images/res-1.jpeg"
    },
    {
      id: "res-new-install",
      title: "New System Installation",
      category: "Residential",
      tag: "1–2 DAYS",
      icon: "install",
      summary: "Load-sized condenser replacements, line-sets, and full commissioning.",
      overview:
        "Complete central AC and heat-pump replacements engineered for quiet output, balanced airflow, and clean outdoor pad presentation.",
      included: [
        "Room-by-room cooling load & sizing check",
        "Level pad, new whip, disconnect & line-set flush",
        "Nitrogen purge brazing & vacuum decay test",
        "Full startup delta-T & thermostat commissioning"
      ],
      photoLabel: "RES-02 // CONDENSER SWAP",
      photoPath: "./images/res-1.jpeg"
    },
    {
      id: "res-heating",
      title: "Heating & Furnace Service",
      category: "Residential",
      tag: "SAME-DAY",
      icon: "heat",
      summary: "Ignition diagnostics, heat-exchanger inspection, and blower tuning.",
      overview:
        "Thorough troubleshooting and seasonal safety checks for gas furnaces, air handlers, and heat pumps to restore dependable winter heating.",
      included: [
        "Flame sensor, igniter & gas-valve verification",
        "Heat-exchanger visual & CO safety inspection",
        "Limit switch & blower static pressure check",
        "Temperature-rise calibration to spec"
      ],
      photoLabel: "RES-03 // FURNACE SERVICE",
      photoPath: "./images/res-2.jpeg"
    },
    {
      id: "res-swamp-conv",
      title: "Evaporative / Swamp Cooler Conversions",
      category: "Residential",
      tag: "2–4 DAYS",
      icon: "water",
      summary: "Evaporative unit upgrades, pad changeovers, or refrigerated air conversions.",
      overview:
        "Practical transitions from aging evaporative coolers to modern high-efficiency central air or mini-split systems, plus targeted swamp cooler servicing.",
      included: [
        "Roof/curb sealing & water-line cap-off",
        "New duct transition or mini-split routing",
        "Dedicated electrical circuit coordination",
        "Balanced register distribution & startup test"
      ],
      photoLabel: "RES-04 // EVAP CONVERSION",
      photoPath: "./images/res-2.jpeg"
    },
    {
      id: "res-ductwork",
      title: "Air Duct Maintenance",
      category: "Residential",
      tag: "SCHEDULED",
      icon: "wind",
      summary: "Static pressure balancing, plenum sealing, and supply/return upkeep.",
      overview:
        "Restore lost airflow to hot or stuffy rooms by eliminating hidden duct leaks, crushed flex runs, and restrictive return plenums.",
      included: [
        "Mastic sealing on accessible boots & plenums",
        "Collapsed or detached flex-duct repair",
        "Total external static pressure measurement",
        "Damper balancing across living zones"
      ],
      photoLabel: "RES-05 // DUCTWORK & AIR",
      photoPath: "./images/res-3.jpeg"
    },
    {
      id: "res-tuneup",
      title: "Preventative Tune-Ups",
      category: "Residential",
      tag: "BI-ANNUAL",
      icon: "shield",
      summary: "Coil wash, amp-draw logging, capacitor checks, and delta-T readings.",
      overview:
        "Structured spring and fall inspections designed to catch worn contactors, fouled coils, and weak capacitors before peak-season failures hit.",
      included: [
        "Outdoor condenser coil wash & fin check",
        "Contactor, relay & capacitor health log",
        "Drain-line flush & pan treatment",
        "Baseline cooling/heating delta-T report"
      ],
      photoLabel: "RES-06 // TUNE-UP LOG",
      photoPath: "./images/about.jpeg"
    }
  ],
  commercial: [
    {
      id: "com-hvac-repair",
      title: "Commercial HVAC Repairs",
      category: "Commercial",
      tag: "PRIORITY",
      icon: "building",
      summary: "Rooftop package units, split systems, economizers, and controls repair.",
      overview:
        "Responsive troubleshooting for offices, retail storefronts, and light industrial sites to minimize occupant downtime and protect equipment life.",
      included: [
        "RTU blower, belt, bearing & motor service",
        "Economizer actuator & control-board diagnostics",
        "Three-phase electrical & compressor checks",
        "Clear post-visit service log for facility managers"
      ],
      photoLabel: "COM-01 // RTU SERVICE",
      photoPath: "./images/com-1.jpeg"
    },
    {
      id: "com-walkin",
      title: "Walk-In Cooler Installation & Maintenance",
      category: "Commercial",
      tag: "PRIORITY",
      icon: "snowflake",
      summary: "Box commissioning, condensing racks, evaporator fans, and defrost tuning.",
      overview:
        "Dependable installation and preventative upkeep for commercial walk-in coolers and prep refrigeration where steady box temperature is critical.",
      included: [
        "Condensing unit & evaporator coil matching",
        "TXV superheat, defrost clock & gasket checks",
        "Door-sweep, drain heater & probe calibration",
        "Quarterly coil wash & temp-compliance logs"
      ],
      photoLabel: "COM-02 // WALK-IN COOLER",
      photoPath: "./images/com-2.jpeg"
    },
    {
      id: "com-sys-install",
      title: "Commercial System Installation",
      category: "Commercial",
      tag: "MULTI-DAY",
      icon: "install",
      summary: "RTU changeouts, curb adapters, split systems, and startup balancing.",
      overview:
        "Scheduled commercial equipment installations built around tenant hours, crane logistics, and clean code-ready mechanical execution.",
      included: [
        "Curb adapter, rigging & lift coordination",
        "New economizer, smoke detector & thermostat setup",
        "Refrigerant recovery, pressure test & evacuation",
        "Start-up sheet & airflow commissioning report"
      ],
      photoLabel: "COM-03 // RTU INSTALL",
      photoPath: "./images/com-1.jpeg"
    },
    {
      id: "com-remodel",
      title: "Remodeling & System Modifications",
      category: "Commercial",
      tag: "SCHEDULED",
      icon: "wind",
      summary: "Tenant build-outs, ductwork reroutes, zoning shifts, and diffuser layouts.",
      overview:
        "Mechanical modifications for renovated floorplans, new partition walls, and added heat loads so conditioned air reaches every updated zone.",
      included: [
        "Existing ductwork survey & reroute planning",
        "Supply/return relocation & new branch runs",
        "Thermostat & zone sensor repositioning",
        "Post-remodel balancing & static verification"
      ],
      photoLabel: "COM-04 // TENANT BUILD",
      photoPath: "./images/com-3.jpeg"
    }
  ]
};

const GALLERY_DATA = {
  residential: [
    { label: "RES-G1 // PAD & CONDENSER", caption: "Outdoor unit placeholder", photoPath: "" },
    { label: "RES-G2 // AIR HANDLER", caption: "Indoor coil placeholder", photoPath: "" },
    { label: "RES-G3 // DUCT PLENUM", caption: "Airflow finish placeholder", photoPath: "" }
  ],
  commercial: [
    { label: "COM-G1 // ROOFTOP RTU", caption: "Commercial roof placeholder", photoPath: "" },
    { label: "COM-G2 // WALK-IN BOX", caption: "Cold-storage placeholder", photoPath: "" },
    { label: "COM-G3 // TENANT DUCTS", caption: "Remodel run placeholder", photoPath: "" }
  ]
};

const CAPABILITIES_DATA = [
  {
    id: "cap-diagnostics",
    code: "SPEC 01 // < 4 HR",
    title: "Same-Day Diagnostics",
    category: "Capability",
    tag: "< 4 HR WINDOW",
    summary: "Rapid triage across residential and light commercial faults.",
    overview:
      "Structured diagnostic workflow focused on isolating the root mechanical or electrical fault first—reducing repeat trips and unnecessary part swaps.",
    included: [
      "Meter-verified electrical & control testing",
      "Refrigerant pressure & superheat checks",
      "Clear explanation of failed components",
      "Upfront repair path before work begins"
    ],
    photoLabel: "SPEC-01 // DIAGNOSTICS",
    photoPath: "./images/about.jpeg",
    formValue: "AC Repair & Diagnostics"
  },
  {
    id: "cap-load-airflow",
    code: "SPEC 02 // STATIC + CFM",
    title: "Load & Airflow Testing",
    category: "Capability",
    tag: "STATIC + CFM",
    summary: "Measured duct pressure, delta-T, and capacity verification.",
    overview:
      "Every installation and major retrofit is verified with real airflow and thermal readings so equipment matches the actual building load.",
    included: [
      "Total external static pressure test",
      "Supply-to-return delta-T logging",
      "Room-by-room airflow balance check",
      "Proper system tonnage verification"
    ],
    photoLabel: "SPEC-02 // AIRFLOW LAB",
    photoPath: "./images/res-3.jpeg",
    formValue: "Air Duct Maintenance"
  },
  {
    id: "cap-code-install",
    code: "SPEC 03 // PERMIT READY",
    title: "Code-Compliant Installs",
    category: "Capability",
    tag: "PERMIT READY",
    summary: "Clean line routing, proper brazing, and inspection-ready pads.",
    overview:
      "Tidy mechanical craftsmanship built to meet local clearance, electrical disconnect, condensate, and refrigerant handling requirements.",
    included: [
      "Level condenser pads & secure anchoring",
      "Properly insulated line-sets & tidy whips",
      "Secondary drain protection where required",
      "Startup test record ready for inspection"
    ],
    photoLabel: "SPEC-03 // CODE INSTALL",
    photoPath: "./images/res-1.jpeg",
    formValue: "New System Installation"
  },
  {
    id: "cap-flat-quotes",
    code: "SPEC 04 // UPFRONT",
    title: "Transparent Flat Quotes",
    category: "Capability",
    tag: "UPFRONT SCOPE",
    summary: "Written line-item scope before any repair work starts.",
    overview:
      "Clear, written pricing with zero surprise hourly creep or vague add-ons—so homeowners and facility managers can approve work confidently.",
    included: [
      "Written flat-rate repair & install options",
      "Repair-vs-replace comparison when warranted",
      "Explicit labor & parts scope breakdown",
      "No unapproved charges on completion"
    ],
    photoLabel: "SPEC-04 // FLAT SCOPE",
    photoPath: "./images/com-1.jpeg",
    formValue: "Preventative Tune-Ups"
  }
];

import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
 * 1. CONFIG SYNC & FORM HANDLING
 * ============================================================================ */

function getHeroWordmark(name) {
  return name
    .replace(/\s+(co\.?|llc\.?|inc\.?|corp\.?|ltd\.?)$/i, "")
    .trim()
    .toUpperCase();
}

function applySiteConfig() {
  const heroWordmark = getHeroWordmark(SITE_CONFIG.businessName);
  const configView = { ...SITE_CONFIG, heroWordmark };

  document.title = `${SITE_CONFIG.businessName} — HVAC Showcase Demo`;

  const brandLink = document.getElementById("brand-link");
  if (brandLink) {
    brandLink.setAttribute("aria-label", `${SITE_CONFIG.businessName} Home`);
  }

  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (key in configView) {
      el.textContent = configView[key];
    }
  });

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.dataset.configHref;
    if (key in SITE_CONFIG) {
      el.setAttribute("href", SITE_CONFIG[key]);
    }
  });

  document.querySelectorAll("[data-config-mailto]").forEach((el) => {
    const key = el.dataset.configMailto;
    if (key in SITE_CONFIG) {
      el.setAttribute("href", `mailto:${SITE_CONFIG[key]}`);
    }
  });

  document.querySelectorAll("[data-config-action]").forEach((el) => {
    const key = el.dataset.configAction;
    if (key in SITE_CONFIG) {
      el.setAttribute("action", SITE_CONFIG[key]);
    }
  });

  // Render About paragraphs dynamically from SITE_CONFIG.aboutText
  const aboutContainer = document.getElementById("about-paragraphs");
  if (aboutContainer && Array.isArray(SITE_CONFIG.aboutText)) {
    aboutContainer.innerHTML = SITE_CONFIG.aboutText
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
  }

  // Sync About <img> src with SITE_CONFIG.aboutPhotoPath if present
  const aboutImg = document.querySelector("#about-photo img");
  if (aboutImg && SITE_CONFIG.aboutPhotoPath) {
    aboutImg.src = SITE_CONFIG.aboutPhotoPath;
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderBlueprintSlot(photoPath, label, caption) {
  if (photoPath) {
    return `<img src="${escapeHtml(photoPath)}" alt="${escapeHtml(label)}" loading="lazy" />`;
  }
  return `
    <span class="corner tl" aria-hidden="true"></span>
    <span class="corner tr" aria-hidden="true"></span>
    <span class="corner bl" aria-hidden="true"></span>
    <span class="corner br" aria-hidden="true"></span>
    <div class="blueprint-content">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E65100" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span class="blueprint-code">${escapeHtml(label)}</span>
      <span class="blueprint-caption">${escapeHtml(caption)}</span>
    </div>
  `;
}

// Smooth-scroll bridge shared by anchor links, modal scroll lock, and CTA scroll
const scrollBridge = {
  lenis: null,
  stop() {
    if (this.lenis) this.lenis.stop();
  },
  start() {
    if (this.lenis) this.lenis.start();
  },
  scrollTo(target) {
    if (this.lenis) {
      this.lenis.scrollTo(target, { offset: -20, duration: 1.05 });
    } else if (target && typeof target.scrollIntoView === "function") {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
};

const serviceDropdown = {
  setValue() {},
  reset() {},
  focus() {},
  getValue() {
    return "";
  }
};

function initServiceDropdown() {
  const root = document.getElementById("service-dropdown");
  const trigger = document.getElementById("service-trigger");
  const valueEl = document.getElementById("service-value");
  const hiddenInput = document.getElementById("service-input");
  const listbox = document.getElementById("service-listbox");
  if (!root || !trigger || !valueEl || !hiddenInput || !listbox) return;

  const checkSvg = `<svg class="dropdown-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>`;

  // Build Residential + Commercial grouped options from SERVICES_DATA
  const allOptions = [];
  const fragments = [];
  [
    ["Residential", SERVICES_DATA.residential],
    ["Commercial", SERVICES_DATA.commercial]
  ].forEach(([groupLabel, items]) => {
    fragments.push(`<div class="dropdown-group-label" role="presentation">${escapeHtml(groupLabel)}</div>`);
    items.forEach((item) => {
      const idx = allOptions.length;
      const optId = `service-opt-${idx}`;
      allOptions.push({ value: item.title, id: optId });
      fragments.push(
        `<div id="${optId}" class="dropdown-option" role="option" aria-selected="false" data-value="${escapeHtml(item.title)}" data-idx="${idx}"><span>${escapeHtml(item.title)}</span>${checkSvg}</div>`
      );
    });
  });
  listbox.innerHTML = fragments.join("");

  const optionEls = Array.from(listbox.querySelectorAll(".dropdown-option"));
  let isOpen = false;
  let activeIndex = -1;
  let selectedValue = "";

  const setActive = (idx, scrollIntoView = true) => {
    optionEls.forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
    });
    activeIndex = idx;
    if (idx >= 0 && optionEls[idx]) {
      listbox.setAttribute("aria-activedescendant", optionEls[idx].id);
      if (scrollIntoView) {
        optionEls[idx].scrollIntoView({ block: "nearest" });
      }
    } else {
      listbox.removeAttribute("aria-activedescendant");
    }
  };

  const updateFlip = () => {
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const desired = Math.min(listbox.scrollHeight || 296, 296) + 18;
    const shouldFlip = spaceBelow < desired && spaceAbove > spaceBelow;
    root.classList.toggle("is-flipped", shouldFlip);
  };

  const openMenu = () => {
    if (isOpen) return;
    isOpen = true;
    listbox.hidden = false;
    updateFlip();
    trigger.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      root.classList.add("is-open");
      const currentIdx = allOptions.findIndex((o) => o.value === selectedValue);
      setActive(currentIdx >= 0 ? currentIdx : 0, true);
    });
  };

  const closeMenu = (restoreFocus = false) => {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
    setActive(-1, false);
    window.setTimeout(() => {
      if (!isOpen) {
        listbox.hidden = true;
        root.classList.remove("is-flipped");
      }
    }, 170);
    if (restoreFocus) trigger.focus({ preventScroll: true });
  };

  const selectValue = (val, highlight = false) => {
    selectedValue = val;
    hiddenInput.value = val;
    valueEl.textContent = val || "Select service";
    trigger.classList.toggle("is-placeholder", !val);

    optionEls.forEach((el) => {
      el.setAttribute("aria-selected", el.dataset.value === val ? "true" : "false");
    });

    if (highlight) {
      trigger.classList.remove("is-highlighted");
      void trigger.offsetWidth;
      trigger.classList.add("is-highlighted");
    }
  };

  trigger.addEventListener("click", () => {
    if (isOpen) closeMenu(false);
    else openMenu();
  });

  trigger.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) {
        openMenu();
      } else {
        setActive((activeIndex + 1) % optionEls.length, true);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen) {
        openMenu();
      } else {
        setActive((activeIndex - 1 + optionEls.length) % optionEls.length, true);
      }
    } else if (e.key === "Home" && isOpen) {
      e.preventDefault();
      setActive(0, true);
    } else if (e.key === "End" && isOpen) {
      e.preventDefault();
      setActive(optionEls.length - 1, true);
    } else if (e.key === "Enter" || e.key === " ") {
      if (isOpen && activeIndex >= 0 && allOptions[activeIndex]) {
        e.preventDefault();
        selectValue(allOptions[activeIndex].value, false);
        closeMenu(true);
      }
    } else if (e.key === "Escape" && isOpen) {
      e.preventDefault();
      e.stopPropagation();
      closeMenu(true);
    } else if (e.key === "Tab" && isOpen) {
      closeMenu(false);
    }
  });

  optionEls.forEach((el, idx) => {
    el.addEventListener("mouseenter", () => {
      if (isOpen) setActive(idx, false);
    });
    el.addEventListener("click", () => {
      selectValue(el.dataset.value, false);
      closeMenu(true);
    });
  });

  document.addEventListener("click", (e) => {
    if (isOpen && !root.contains(e.target)) {
      closeMenu(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) {
      e.stopPropagation();
      closeMenu(true);
    }
  });

  window.addEventListener("resize", () => {
    if (isOpen) updateFlip();
  });

  serviceDropdown.setValue = (val, highlight = false) => {
    const exists = allOptions.some((o) => o.value === val);
    if (exists) selectValue(val, highlight);
  };
  serviceDropdown.reset = () => selectValue("", false);
  serviceDropdown.focus = () => trigger.focus({ preventScroll: true });
  serviceDropdown.getValue = () => hiddenInput.value;
}

function initModalAndCards() {
  const modal = document.getElementById("detail-modal");
  if (!modal) return;

  const dialog = modal.querySelector(".modal-dialog");
  const closeBtn = document.getElementById("modal-close");
  const cancelBtn = document.getElementById("modal-cancel");
  const ctaBtn = document.getElementById("modal-cta");
  const catEl = document.getElementById("modal-category");
  const tagEl = document.getElementById("modal-tag");
  const titleEl = document.getElementById("modal-title");
  const overviewEl = document.getElementById("modal-overview");
  const checklistEl = document.getElementById("modal-checklist");
  const photoEl = document.getElementById("modal-photo");

  let activeItem = null;
  let lastTrigger = null;

  const checkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>`;

  const openModal = (item, triggerEl) => {
    activeItem = item;
    lastTrigger = triggerEl || null;

    catEl.textContent = item.category.toUpperCase();
    tagEl.textContent = item.tag;
    titleEl.textContent = item.title;
    overviewEl.textContent = item.overview;
    checklistEl.innerHTML = item.included
      .map((line) => `<li>${checkSvg}<span>${escapeHtml(line)}</span></li>`)
      .join("");
    photoEl.innerHTML = renderBlueprintSlot(
      item.photoPath,
      item.photoLabel || item.title.toUpperCase(),
      "Swap with jobsite photo"
    );

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    scrollBridge.stop();

    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      if (dialog) dialog.focus({ preventScroll: true });
    });
  };

  const closeModal = (restoreFocus = true) => {
    if (modal.hidden) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    scrollBridge.start();

    window.setTimeout(() => {
      modal.hidden = true;
      if (restoreFocus && lastTrigger) {
        lastTrigger.focus({ preventScroll: true });
      }
    }, 200);
  };

  closeBtn?.addEventListener("click", () => closeModal(true));
  cancelBtn?.addEventListener("click", () => closeModal(true));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(true);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal(true);
    }
  });

  ctaBtn?.addEventListener("click", () => {
    const targetService = activeItem ? activeItem.formValue || activeItem.title : "";
    closeModal(false);

    window.setTimeout(() => {
      const contact = document.getElementById("contact");
      if (targetService) {
        serviceDropdown.setValue(targetService, true);
      }
      if (contact) {
        scrollBridge.scrollTo(contact);
      }
    }, 220);
  });

  // Render Services Grid & 3-Slot Gallery for active tab
  const servicesGrid = document.getElementById("services-grid");
  const galleryGrid = document.getElementById("tab-gallery");
  const galleryLabel = document.getElementById("gallery-label");
  const servicesPanel = document.getElementById("services-panel");
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn[data-tab]"));

  const renderServicesTab = (tabKey) => {
    const items = SERVICES_DATA[tabKey] || [];
    const gallery = GALLERY_DATA[tabKey] || [];

    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (servicesPanel) {
      servicesPanel.setAttribute("aria-labelledby", `tab-${tabKey}`);
    }

    if (servicesGrid) {
      servicesGrid.innerHTML = items
        .map(
          (item) => `
          <button type="button" class="service-card" data-service-id="${escapeHtml(item.id)}">
            <div class="service-top">
              <span class="service-icon" aria-hidden="true">${SERVICE_ICONS[item.icon] || SERVICE_ICONS.wrench}</span>
              <span class="service-tag">${escapeHtml(item.tag)}</span>
            </div>
            <h3 class="service-name">${escapeHtml(item.title)}</h3>
            <p class="service-desc">${escapeHtml(item.summary)}</p>
            <span class="card-action">VIEW DETAILS &rarr;</span>
          </button>
        `
        )
        .join("");

      servicesGrid.querySelectorAll("[data-service-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = items.find((i) => i.id === btn.dataset.serviceId);
          if (item) openModal(item, btn);
        });
      });
    }

    if (galleryLabel) {
      galleryLabel.textContent = `${tabKey.toUpperCase()} JOBSITE SLOTS // PLACEHOLDERS`;
    }

    if (galleryGrid) {
      galleryGrid.querySelectorAll("[data-gallery-panel]").forEach((panel) => {
        const isMatch = panel.dataset.galleryPanel === tabKey;
        panel.hidden = !isMatch;
        panel.classList.toggle("is-active", isMatch);
      });
    }

    // Recalculate ScrollTrigger positions after tab height change
    ScrollTrigger.refresh();
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderServicesTab(btn.dataset.tab);
    });
  });

  // Render Clickable Capabilities / Skills Cards
  const capGrid = document.getElementById("capabilities-grid");
  if (capGrid) {
    capGrid.innerHTML = CAPABILITIES_DATA.map(
      (item) => `
        <button type="button" class="spec-item" data-cap-id="${escapeHtml(item.id)}">
          <span class="spec-code">${escapeHtml(item.code)}</span>
          <h3 class="spec-name">${escapeHtml(item.title)}</h3>
          <p class="spec-desc">${escapeHtml(item.summary)}</p>
          <span class="card-action">VIEW DETAILS &rarr;</span>
        </button>
      `
    ).join("");

    capGrid.querySelectorAll("[data-cap-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = CAPABILITIES_DATA.find((i) => i.id === btn.dataset.capId);
        if (item) openModal(item, btn);
      });
    });
  }

  renderServicesTab("residential");
}

function initQuoteForm() {
  const form = document.getElementById("quote-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!serviceDropdown.getValue()) {
      statusEl.className = "form-status is-accent";
      statusEl.textContent = "Please select a service before submitting.";
      serviceDropdown.focus();
      return;
    }

    const endpoint = SITE_CONFIG.formspreeEndpoint || "";
    const submitBtn = form.querySelector('button[type="submit"]');

    // Guard placeholder ID so demo visitors see clear guidance instead of a 404 page
    if (!endpoint || endpoint.includes("YOUR_FORM_ID")) {
      statusEl.className = "form-status is-accent";
      statusEl.textContent =
        "Demo mode: set your Formspree ID in SITE_CONFIG.formspreeEndpoint.";
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    statusEl.className = "form-status";
    statusEl.textContent = "Sending request...";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        form.reset();
        serviceDropdown.reset();
        statusEl.className = "form-status is-ok";
        statusEl.textContent = "Request sent. We will follow up shortly.";
      } else {
        statusEl.className = "form-status is-accent";
        statusEl.textContent = "Submission failed. Please call directly.";
      }
    } catch {
      statusEl.className = "form-status is-accent";
      statusEl.textContent = "Network error. Please call directly.";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/* ============================================================================
 * 2. PROCEDURAL CANVAS TEXTURES
 * ============================================================================ */

function createBrushedMetalTextures(baseHex = "#2a313c") {
  const size = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Subtle horizontal brushed streaks
  for (let i = 0; i < 1800; i++) {
    const y = Math.random() * size;
    const x = Math.random() * size;
    const w = 40 + Math.random() * 140;
    const alpha = 0.015 + Math.random() * 0.04;
    ctx.fillStyle = Math.random() > 0.5
      ? `rgba(255,255,255,${alpha})`
      : `rgba(0,0,0,${alpha * 1.15})`;
    ctx.fillRect(x, y, w, 1 + Math.random() * 0.8);
  }

  // Subtle powder-coat micro-speckle
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  for (let i = 0; i < 2400; i++) {
    const v = 108 + Math.floor(Math.random() * 40);
    bCtx.fillStyle = `rgb(${v},${v},${v})`;
    bCtx.fillRect(Math.random() * size, Math.random() * size, 30 + Math.random() * 60, 1);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function createCoilFinTextures() {
  const width = 512;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#2b323b";
  ctx.fillRect(0, 0, width, height);

  // Fine horizontal aluminum micro-channel fins
  for (let y = 0; y < height; y += 4) {
    ctx.fillStyle = "#9aa6b2";
    ctx.fillRect(0, y, width, 1.9);
    ctx.fillStyle = "#1c222a";
    ctx.fillRect(0, y + 2, width, 1.2);
  }

  // Subtle vertical copper tube shadows behind fins
  for (let x = 24; x < width; x += 64) {
    const grad = ctx.createLinearGradient(x - 10, 0, x + 10, 0);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(0.5, "rgba(184,115,68,0.28)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(x - 10, 0, 20, height);
  }

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d");
  bCtx.fillStyle = "#202020";
  bCtx.fillRect(0, 0, width, height);
  for (let y = 0; y < height; y += 4) {
    bCtx.fillStyle = "#dcdcdc";
    bCtx.fillRect(0, y, width, 2);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { map, bumpMap };
}

function createFloorGridTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#0e1319";
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(166, 182, 200, 0.08)";
  ctx.lineWidth = 1;
  const step = 64;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Concentric technical calibration rings centered under unit
  const cx = size / 2;
  const cy = size / 2;
  [120, 220, 340, 460].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle =
      idx === 1 ? "rgba(230, 81, 0, 0.2)" : "rgba(166, 182, 200, 0.11)";
    ctx.lineWidth = idx === 1 ? 1.5 : 1;
    ctx.stroke();
  });

  // Soft edge fade
  const grad = ctx.createRadialGradient(cx, cy, 120, cx, cy, 500);
  grad.addColorStop(0, "rgba(11, 15, 20, 0)");
  grad.addColorStop(1, "rgba(11, 15, 20, 1)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createBadgeTexture(topLine, bottomLine, accent = "#E65100") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#161c24";
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = "rgba(180,196,214,0.28)";
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 172);

  ctx.fillStyle = accent;
  ctx.fillRect(28, 30, 12, 132);

  ctx.fillStyle = "#eef2f6";
  ctx.font = '700 44px "Space Grotesk", system-ui, sans-serif';
  ctx.textBaseline = "middle";
  ctx.fillText(topLine, 60, 74);

  ctx.fillStyle = "#95a3b3";
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText(bottomLine, 60, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSpatialTextTexture(text, options = {}) {
  const {
    width = 2048,
    height = 512,
    font = '700 210px "Space Grotesk", system-ui, sans-serif',
    fill = "rgba(238, 242, 246, 0.92)",
    stroke = null,
    strokeWidth = 4,
    letterSpacing = 0.02
  } = options;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, width, height);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Scale font down gracefully if a client supplies a longer business name
  let fontSize = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)?.[1] || "120");
  const maxAllowed = width * 0.92;
  const measureTotal = (px) => {
    ctx.font = font.replace(/(\d+(?:\.\d+)?)px/, `${px}px`);
    const chars = Array.from(text);
    const extra = px * letterSpacing;
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    return { chars, extra, widths, total: widths.reduce((a, b) => a + b, 0) + extra * (chars.length - 1) };
  };

  let measured = measureTotal(fontSize);
  if (measured.total > maxAllowed && measured.total > 0) {
    fontSize = Math.floor(fontSize * (maxAllowed / measured.total));
    measured = measureTotal(fontSize);
  }

  let cursor = (width - measured.total) / 2;
  ctx.textAlign = "left";

  for (let i = 0; i < measured.chars.length; i++) {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fillText(measured.chars[i], cursor, height / 2);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = strokeWidth;
      ctx.strokeText(measured.chars[i], cursor, height / 2);
    }
    cursor += measured.widths[i] + measured.extra;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createDustTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,0.95)");
  grad.addColorStop(0.35, "rgba(220,232,245,0.45)");
  grad.addColorStop(1, "rgba(220,232,245,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

/* ============================================================================
 * 3. PROCEDURAL MULTI-PART 3D CONDENSER UNIT
 * ============================================================================ */

function makeRoundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function buildCondenserUnit(materials) {
  const unitRoot = new THREE.Group();
  const parts = {};
  const calloutAnchors = {};

  const registerPart = (name, group, explodeVec, anchorLocal) => {
    group.userData.basePos = group.position.clone();
    group.userData.explodeDir = explodeVec.clone();
    unitRoot.add(group);
    parts[name] = group;
    if (anchorLocal) {
      calloutAnchors[name] = {
        group,
        local: anchorLocal.clone()
      };
    }
  };

  // --- A. MOUNTING FRAME (base pan, rubber feet, skid rails, junction box) ---
  const frame = new THREE.Group();

  // Heavy lower skid rails
  const railGeo = new THREE.BoxGeometry(2.04, 0.11, 0.22);
  [-0.78, 0.78].forEach((z) => {
    const rail = new THREE.Mesh(railGeo, materials.frameDark);
    rail.position.set(0, 0.125, z);
    rail.castShadow = true;
    rail.receiveShadow = true;
    frame.add(rail);
  });

  // 4 ribbed rubber isolation pads
  const footGeo = new THREE.CylinderGeometry(0.11, 0.125, 0.07, 16);
  [
    [-0.84, -0.78],
    [0.84, -0.78],
    [-0.84, 0.78],
    [0.84, 0.78]
  ].forEach(([x, z]) => {
    const foot = new THREE.Mesh(footGeo, materials.rubber);
    foot.position.set(x, 0.035, z);
    foot.castShadow = true;
    foot.receiveShadow = true;
    frame.add(foot);
  });

  // Chamfered steel base pan
  const panShape = makeRoundedRectShape(2.02, 2.02, 0.11);
  const panGeo = new THREE.ExtrudeGeometry(panShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 3
  });
  panGeo.rotateX(-Math.PI / 2);
  const panMesh = new THREE.Mesh(panGeo, materials.frameDark);
  panMesh.position.y = 0.17;
  panMesh.castShadow = true;
  panMesh.receiveShadow = true;
  frame.add(panMesh);

  // Orange accent perimeter rail strip on front edge
  const trimStrip = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 0.026, 0.02),
    materials.accent
  );
  trimStrip.position.set(0, 0.24, 1.038);
  frame.add(trimStrip);

  // 4 corner structural posts (short anchors on frame)
  const boltGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.05, 6);
  [
    [-0.88, -0.88],
    [0.88, -0.88],
    [-0.88, 0.88],
    [0.88, 0.88]
  ].forEach(([x, z]) => {
    const bolt = new THREE.Mesh(boltGeo, materials.steelBright);
    bolt.position.set(x, 0.33, z);
    frame.add(bolt);
  });

  // Rear electrical disconnect whip box
  const jBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.42, 0.18),
    materials.steelDark
  );
  jBox.position.set(0.7, 0.42, -1.04);
  jBox.castShadow = true;
  frame.add(jBox);

  const conduitRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12),
    materials.accent
  );
  conduitRing.rotation.z = Math.PI / 2;
  conduitRing.position.set(0.87, 0.42, -1.04);
  frame.add(conduitRing);

  registerPart(
    "frame",
    frame,
    new THREE.Vector3(0, -0.86, 0),
    new THREE.Vector3(0.95, 0.2, 0.85)
  );

  // --- B. COMPRESSOR BLOCK (scroll shell, dome cap, copper loops, valves) ---
  const compressor = new THREE.Group();
  compressor.position.set(0.04, 0.31, 0.06);

  // Cast base flange
  const compFlange = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.49, 0.06, 28),
    materials.castIron
  );
  compFlange.position.y = 0.04;
  compFlange.castShadow = true;
  compFlange.receiveShadow = true;
  compressor.add(compFlange);

  // Main cylindrical scroll compressor body
  const bodyMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.38, 0.92, 32),
    materials.compressorEnamel
  );
  bodyMesh.position.y = 0.53;
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  compressor.add(bodyMesh);

  // Domed top cap
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    materials.compressorEnamel
  );
  domeMesh.scale.y = 0.52;
  domeMesh.position.y = 0.99;
  domeMesh.castShadow = true;
  compressor.add(domeMesh);

  // Acoustic wrap ribs
  [0.28, 0.54, 0.78].forEach((y) => {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(0.378, 0.018, 10, 32),
      materials.rubber
    );
    rib.rotation.x = Math.PI / 2;
    rib.position.y = y;
    compressor.add(rib);
  });

  // Orange industrial nameplate band on front of compressor
  const compBadge = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.14, 0.02),
    materials.accent
  );
  compBadge.position.set(0, 0.65, 0.375);
  compressor.add(compBadge);

  // Dual copper refrigerant loops (discharge + suction)
  const dischargeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.14, 1.15, 0.02),
    new THREE.Vector3(0.16, 1.38, -0.05),
    new THREE.Vector3(0.45, 1.36, -0.18),
    new THREE.Vector3(0.62, 0.92, -0.32),
    new THREE.Vector3(0.62, 0.45, -0.45)
  ]);
  const dischargeTube = new THREE.Mesh(
    new THREE.TubeGeometry(dischargeCurve, 36, 0.032, 12, false),
    materials.copper
  );
  dischargeTube.castShadow = true;
  compressor.add(dischargeTube);

  const suctionCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.34, 0.72, 0.08),
    new THREE.Vector3(-0.52, 0.7, 0.1),
    new THREE.Vector3(-0.56, 0.42, -0.22),
    new THREE.Vector3(-0.46, 0.25, -0.48)
  ]);
  const suctionTube = new THREE.Mesh(
    new THREE.TubeGeometry(suctionCurve, 32, 0.04, 12, false),
    materials.copper
  );
  suctionTube.castShadow = true;
  compressor.add(suctionTube);

  // Service accumulator cylinder beside compressor
  const accum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.64, 24),
    materials.steelBright
  );
  accum.position.set(-0.48, 0.38, 0.2);
  accum.castShadow = true;
  compressor.add(accum);

  const accumCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 20, 12),
    materials.steelBright
  );
  accumCap.position.set(-0.48, 0.7, 0.2);
  compressor.add(accumCap);

  // Terminal junction cap on compressor side
  const termBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.22, 0.14),
    materials.castIron
  );
  termBox.position.set(0.35, 0.44, 0.18);
  compressor.add(termBox);

  // Brass service valve stems
  const valveGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.14, 12);
  [0.24, 0.42].forEach((x) => {
    const valve = new THREE.Mesh(valveGeo, materials.brass);
    valve.position.set(x, 0.12, 0.42);
    compressor.add(valve);
  });

  registerPart(
    "compressor",
    compressor,
    new THREE.Vector3(-0.14, 0.08, 0.04),
    new THREE.Vector3(-0.34, 0.92, 0.18)
  );

  // --- C. COIL CORE (wrap-around 3-sided aluminum fin bank + copper U-bends) ---
  const coil = new THREE.Group();
  coil.position.set(0, 0.31, 0);

  const finHeight = 1.62;
  const finThick = 0.095;

  // Back fin wall
  const coilBack = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, finHeight, finThick),
    materials.coilFins
  );
  coilBack.position.set(0, finHeight / 2 + 0.04, -0.68);
  coilBack.castShadow = true;
  coilBack.receiveShadow = true;
  coil.add(coilBack);

  // Left fin wall
  const coilLeft = new THREE.Mesh(
    new THREE.BoxGeometry(finThick, finHeight, 1.32),
    materials.coilFins
  );
  coilLeft.position.set(-0.71, finHeight / 2 + 0.04, -0.05);
  coilLeft.castShadow = true;
  coilLeft.receiveShadow = true;
  coil.add(coilLeft);

  // Right fin wall
  const coilRight = new THREE.Mesh(
    new THREE.BoxGeometry(finThick, finHeight, 1.32),
    materials.coilFins
  );
  coilRight.position.set(0.71, finHeight / 2 + 0.04, -0.05);
  coilRight.castShadow = true;
  coilRight.receiveShadow = true;
  coil.add(coilRight);

  // Top & bottom aluminum collar caps
  const capBack = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.045, 0.13),
    materials.steelBright
  );
  capBack.position.set(0, finHeight + 0.06, -0.68);
  coil.add(capBack);

  [-0.71, 0.71].forEach((x) => {
    const capSide = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.045, 1.36),
      materials.steelBright
    );
    capSide.position.set(x, finHeight + 0.06, -0.05);
    coil.add(capSide);

    // Copper vertical manifold pipes at front coil ends
    const manifold = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, finHeight + 0.08, 12),
      materials.copper
    );
    manifold.position.set(x * 0.99, finHeight / 2 + 0.04, 0.62);
    coil.add(manifold);
  });

  // Stacked copper U-bend end headers along right-front tube sheet
  const uBendGeo = new THREE.TorusGeometry(0.048, 0.015, 8, 16, Math.PI);
  for (let i = 0; i < 11; i++) {
    const y = 0.22 + i * 0.135;
    const bendL = new THREE.Mesh(uBendGeo, materials.copper);
    bendL.position.set(-0.71, y, 0.61);
    bendL.rotation.y = Math.PI / 2;
    bendL.rotation.z = -Math.PI / 2;
    coil.add(bendL);

    const bendR = new THREE.Mesh(uBendGeo, materials.copper);
    bendR.position.set(0.71, y, 0.61);
    bendR.rotation.y = Math.PI / 2;
    bendR.rotation.z = -Math.PI / 2;
    coil.add(bendR);
  }

  // Interior subtle orange heat-exchanger tie bars
  const tieGeo = new THREE.BoxGeometry(1.58, 0.03, 0.03);
  [0.5, 1.2].forEach((y) => {
    const bar = new THREE.Mesh(tieGeo, materials.accent);
    bar.position.set(0, y, -0.74);
    coil.add(bar);
  });

  registerPart(
    "coil",
    coil,
    new THREE.Vector3(0, 0.12, -0.82),
    new THREE.Vector3(-0.74, 1.38, -0.68)
  );

  // --- D. HOUSING PANELS (4 modular panels exploding outward along normals) ---
  const panelH = 1.84;
  const panelY = 1.22;

  const buildLouverStack = (width, count, yStart, stepY) => {
    const group = new THREE.Group();
    const slatGeo = new THREE.BoxGeometry(width, 0.022, 0.068);
    for (let i = 0; i < count; i++) {
      const slat = new THREE.Mesh(slatGeo, materials.steelDark);
      slat.position.set(0, yStart + i * stepY, 0.015);
      slat.rotation.x = 0.48;
      slat.castShadow = true;
      group.add(slat);
    }
    return group;
  };

  // Front Panel (+Z)
  const panelFront = new THREE.Group();
  panelFront.position.set(0, panelY, 0.96);

  // Outer perimeter frame
  const fTop = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.14, 0.06), materials.steelDark);
  fTop.position.y = panelH / 2 - 0.07;
  const fBot = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.56, 0.06), materials.steelDark);
  fBot.position.y = -panelH / 2 + 0.28;
  const fLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, panelH, 0.06), materials.steelDark);
  fLeft.position.x = -0.9;
  const fRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, panelH, 0.06), materials.steelDark);
  fRight.position.x = 0.9;
  [fTop, fBot, fLeft, fRight].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    panelFront.add(m);
  });

  // Recessed front louver intake
  panelFront.add(buildLouverStack(1.66, 12, -0.26, 0.095));

  // Center vertical structural mullion
  const fMullion = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 1.15, 0.075),
    materials.steelDark
  );
  fMullion.position.set(0, 0.26, 0.012);
  panelFront.add(fMullion);

  // Industrial nameplate badge on lower service apron
  const badgeWordmark = getHeroWordmark(SITE_CONFIG.businessName).slice(0, 12);
  const badgeMat = new THREE.MeshStandardMaterial({
    map: createBadgeTexture(badgeWordmark || "APEX", "SERIES-09 // DEMO"),
    roughness: 0.35,
    metalness: 0.5
  });
  const frontBadge = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.21, 0.02), badgeMat);
  frontBadge.position.set(-0.46, -0.64, 0.036);
  panelFront.add(frontBadge);

  // Subtle recessed LED status indicator + orange accent rule
  const ledMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.02, 12, 12),
    new THREE.MeshBasicMaterial({ color: "#FF6A1A" })
  );
  ledMesh.position.set(0.7, -0.64, 0.034);
  panelFront.add(ledMesh);

  const frontAccentBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.018, 0.018),
    materials.accent
  );
  frontAccentBar.position.set(0.49, -0.64, 0.034);
  panelFront.add(frontAccentBar);

  // Corner hex fasteners
  const screwGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.02, 6);
  screwGeo.rotateX(Math.PI / 2);
  [
    [-0.9, 0.85],
    [0.9, 0.85],
    [-0.9, -0.85],
    [0.9, -0.85]
  ].forEach(([x, y]) => {
    const s = new THREE.Mesh(screwGeo, materials.steelBright);
    s.position.set(x, y, 0.034);
    panelFront.add(s);
  });

  registerPart(
    "panelFront",
    panelFront,
    new THREE.Vector3(0, 0.02, 1.38),
    new THREE.Vector3(0.86, -0.1, 0.08)
  );

  // Left Louvered Panel (-X)
  const panelLeft = new THREE.Group();
  panelLeft.position.set(-0.96, panelY, 0);
  panelLeft.rotation.y = -Math.PI / 2;

  const lTop = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.14, 0.06), materials.steelDark);
  lTop.position.y = panelH / 2 - 0.07;
  const lBot = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.22, 0.06), materials.steelDark);
  lBot.position.y = -panelH / 2 + 0.11;
  const lLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, panelH, 0.06), materials.steelDark);
  lLeft.position.x = -0.9;
  const lRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, panelH, 0.06), materials.steelDark);
  lRight.position.x = 0.9;
  [lTop, lBot, lLeft, lRight].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    panelLeft.add(m);
  });
  panelLeft.add(buildLouverStack(1.66, 15, -0.62, 0.095));

  registerPart("panelLeft", panelLeft, new THREE.Vector3(-1.42, 0, 0));

  // Right Service Access Panel (+X)
  const panelRight = new THREE.Group();
  panelRight.position.set(0.96, panelY, 0);
  panelRight.rotation.y = Math.PI / 2;

  const rBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.92, panelH, 0.055),
    materials.steelDark
  );
  rBody.castShadow = true;
  rBody.receiveShadow = true;
  panelRight.add(rBody);

  // Embossed service door outline & orange latch
  const rSeam = new THREE.Mesh(
    new THREE.BoxGeometry(1.26, 1.38, 0.016),
    materials.frameDark
  );
  rSeam.position.set(0.08, -0.02, 0.028);
  panelRight.add(rSeam);

  const rLatch = new THREE.Mesh(
    new THREE.BoxGeometry(0.055, 0.22, 0.032),
    materials.accent
  );
  rLatch.position.set(0.56, 0.05, 0.042);
  panelRight.add(rLatch);

  // Landscape service spec stencil plate (matches 512x192 texture ratio)
  const rPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.23, 0.016),
    new THREE.MeshStandardMaterial({
      map: createBadgeTexture("HV-410", "SERVICE PANEL", "#E65100"),
      roughness: 0.42,
      metalness: 0.45
    })
  );
  rPlate.position.set(-0.08, 0.34, 0.04);
  panelRight.add(rPlate);

  registerPart("panelRight", panelRight, new THREE.Vector3(1.42, 0, 0));

  // Rear Guard Panel (-Z)
  const panelRear = new THREE.Group();
  panelRear.position.set(0, panelY, -0.96);
  panelRear.rotation.y = Math.PI;

  const bTop = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.14, 0.06), materials.steelDark);
  bTop.position.y = panelH / 2 - 0.07;
  const bBot = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.2, 0.06), materials.steelDark);
  bBot.position.y = -panelH / 2 + 0.1;
  const bLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, panelH, 0.06), materials.steelDark);
  bLeft.position.x = -0.9;
  const bRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, panelH, 0.06), materials.steelDark);
  bRight.position.x = 0.9;
  [bTop, bBot, bLeft, bRight].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    panelRear.add(m);
  });
  panelRear.add(buildLouverStack(1.66, 15, -0.62, 0.095));

  registerPart("panelRear", panelRear, new THREE.Vector3(0, 0, -1.62));

  // --- E. ROTATING FAN BLADES (motor hub, spider mounts, 5 pitched airfoil blades) ---
  const blades = new THREE.Group();
  blades.position.set(0, 2.02, 0);

  const rotorSpinGroup = new THREE.Group();
  blades.add(rotorSpinGroup);

  // Motor housing suspended inside shroud
  const motorBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.26, 28),
    materials.castIron
  );
  motorBody.position.y = -0.16;
  motorBody.castShadow = true;
  blades.add(motorBody);

  // 4 stationary spider support struts
  for (let i = 0; i < 4; i++) {
    const strut = new THREE.Mesh(
      new THREE.BoxGeometry(1.26, 0.028, 0.042),
      materials.steelBright
    );
    strut.rotation.y = (i * Math.PI) / 4;
    strut.position.y = -0.26;
    blades.add(strut);
  }

  // Spinning machined hub + nose cap
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.19, 0.11, 24),
    materials.steelBright
  );
  hub.castShadow = true;
  rotorSpinGroup.add(hub);

  const noseCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.16, 0.055, 24),
    materials.accent
  );
  noseCap.position.y = 0.075;
  rotorSpinGroup.add(noseCap);

  // Swept airfoil blade shape
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0.12, -0.055);
  bladeShape.quadraticCurveTo(0.45, -0.11, 0.72, -0.06);
  bladeShape.quadraticCurveTo(0.79, 0.0, 0.73, 0.11);
  bladeShape.quadraticCurveTo(0.48, 0.18, 0.15, 0.08);
  bladeShape.closePath();

  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.02,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.006,
    bevelSegments: 2
  });
  bladeGeo.rotateX(-Math.PI / 2);

  for (let i = 0; i < 5; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i * Math.PI * 2) / 5;

    const blade = new THREE.Mesh(bladeGeo, materials.bladeMetal);
    blade.rotation.x = 0.44; // realistic ~25° aerodynamic pitch
    blade.position.y = 0.01;
    blade.castShadow = true;
    blade.receiveShadow = true;

    pivot.add(blade);
    rotorSpinGroup.add(pivot);
  }

  registerPart(
    "blades",
    blades,
    new THREE.Vector3(0, 0.92, 0),
    new THREE.Vector3(-0.68, 0.06, 0.15)
  );

  // --- F. FAN SHROUD & WIRE SAFETY GRILLE (extruded deck + bellmouth + grille) ---
  const shroud = new THREE.Group();
  shroud.position.set(0, 2.18, 0);

  const deckShape = makeRoundedRectShape(2.04, 2.04, 0.12);
  const fanHole = new THREE.Path();
  fanHole.absarc(0, 0, 0.78, 0, Math.PI * 2, true);
  deckShape.holes.push(fanHole);

  const deckGeo = new THREE.ExtrudeGeometry(deckShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.028,
    bevelSegments: 3
  });
  deckGeo.rotateX(-Math.PI / 2);

  const deckMesh = new THREE.Mesh(deckGeo, materials.steelDark);
  deckMesh.position.y = -0.04;
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  shroud.add(deckMesh);

  // Bellmouth lip collar
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.79, 0.042, 16, 48),
    materials.steelBright
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.09;
  collar.castShadow = true;
  shroud.add(collar);

  // Signature anodized orange accent ring
  const accentRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.845, 0.016, 10, 56),
    materials.accent
  );
  accentRing.rotation.x = Math.PI / 2;
  accentRing.position.y = 0.092;
  shroud.add(accentRing);

  // Concentric wire safety grille rings
  [0.2, 0.36, 0.52, 0.68].forEach((r) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.01, 8, 48),
      materials.wireGrille
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.125;
    shroud.add(ring);
  });

  // Radial grille spokes
  const spokeGeo = new THREE.CylinderGeometry(0.009, 0.009, 1.56, 8);
  spokeGeo.rotateZ(Math.PI / 2);
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(spokeGeo, materials.wireGrille);
    spoke.rotation.y = (i * Math.PI) / 4;
    spoke.position.y = 0.128;
    shroud.add(spoke);
  }

  // Center grille medallion
  const medallion = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.12, 0.025, 24),
    materials.frameDark
  );
  medallion.position.y = 0.132;
  shroud.add(medallion);

  const medRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.075, 0.01, 8, 24),
    materials.accent
  );
  medRing.rotation.x = Math.PI / 2;
  medRing.position.y = 0.146;
  shroud.add(medRing);

  // 8 perimeter top hex bolts
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const b = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.024, 6),
      materials.steelBright
    );
    b.position.set(Math.cos(a) * 0.92, 0.095, Math.sin(a) * 0.92);
    shroud.add(b);
  }

  registerPart(
    "shroud",
    shroud,
    new THREE.Vector3(0, 1.58, 0),
    new THREE.Vector3(0.76, 0.11, 0.6)
  );

  return { unitRoot, parts, rotorSpinGroup, calloutAnchors };
}

/* ============================================================================
 * 4. THREE.JS SCENE, DEPTH OF FIELD, SPATIAL TYPE & SCROLL CAMERA RIG
 * ============================================================================ */

function initScene() {
  const canvas = document.getElementById("scene-canvas");
  const fallback = document.getElementById("webgl-fallback");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
  } catch {
    if (fallback) fallback.hidden = false;
    return;
  }

  // Cap pixelRatio strictly at 1.5 for smooth playback on integrated graphics
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0f14);
  scene.fog = new THREE.FogExp2(0x0b0f14, 0.052);

  // Subtle procedural studio environment for metallic steel reflections
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.68;

  const camera = new THREE.PerspectiveCamera(
    window.innerWidth < 680 ? 48 : 39,
    window.innerWidth / window.innerHeight,
    0.1,
    80
  );

  // --- Lighting Rig ---
  const hemi = new THREE.HemisphereLight(0xaec6df, 0x10141a, 0.55);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xeef4ff, 2.35);
  keyLight.position.set(5.5, 9.2, 6.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 26;
  const sc = 4.2;
  keyLight.shadow.camera.left = -sc;
  keyLight.shadow.camera.right = sc;
  keyLight.shadow.camera.top = sc;
  keyLight.shadow.camera.bottom = -sc;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  // Warm industrial rim light picking out chamfered steel silhouettes
  const rimLight = new THREE.DirectionalLight(0xff8c42, 1.45);
  rimLight.position.set(-6.5, 4.8, -5.5);
  scene.add(rimLight);

  // Cool side edge fill
  const fillLight = new THREE.DirectionalLight(0x6e8fb0, 0.72);
  fillLight.position.set(-5.2, 2.4, 4.2);
  scene.add(fillLight);

  // Subtle interior orange cavity light that blooms gently as the unit explodes
  const coreLight = new THREE.PointLight(0xe65100, 0.35, 5.5, 1.8);
  coreLight.position.set(0, 1.25, 0.15);
  scene.add(coreLight);

  // --- Shared PBR Hardware Materials ---
  const brushedDark = createBrushedMetalTextures("#2c3440");
  const brushedBright = createBrushedMetalTextures("#8d9aa8");
  const coilTex = createCoilFinTextures();

  const materials = {
    frameDark: new THREE.MeshStandardMaterial({
      color: 0x1d232b,
      metalness: 0.72,
      roughness: 0.42
    }),
    steelDark: new THREE.MeshStandardMaterial({
      map: brushedDark.map,
      bumpMap: brushedDark.bumpMap,
      bumpScale: 0.008,
      metalness: 0.76,
      roughness: 0.34
    }),
    steelBright: new THREE.MeshStandardMaterial({
      map: brushedBright.map,
      bumpMap: brushedBright.bumpMap,
      bumpScale: 0.005,
      metalness: 0.88,
      roughness: 0.24
    }),
    bladeMetal: new THREE.MeshStandardMaterial({
      color: 0x45505e,
      metalness: 0.82,
      roughness: 0.28
    }),
    wireGrille: new THREE.MeshStandardMaterial({
      color: 0x626f7e,
      metalness: 0.86,
      roughness: 0.32
    }),
    castIron: new THREE.MeshStandardMaterial({
      color: 0x191f26,
      metalness: 0.6,
      roughness: 0.62
    }),
    compressorEnamel: new THREE.MeshStandardMaterial({
      color: 0x1d2630,
      metalness: 0.68,
      roughness: 0.26
    }),
    rubber: new THREE.MeshStandardMaterial({
      color: 0x14171c,
      metalness: 0.08,
      roughness: 0.9
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xc27a48,
      metalness: 0.92,
      roughness: 0.24
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xc8a45c,
      metalness: 0.88,
      roughness: 0.28
    }),
    coilFins: new THREE.MeshStandardMaterial({
      map: coilTex.map,
      bumpMap: coilTex.bumpMap,
      bumpScale: 0.035,
      metalness: 0.78,
      roughness: 0.36
    }),
    accent: new THREE.MeshStandardMaterial({
      color: 0xe65100,
      emissive: 0x421400,
      emissiveIntensity: 0.45,
      metalness: 0.42,
      roughness: 0.32
    })
  };

  // --- Studio Floor (circular mesh + matte fade so horizon melts seamlessly into #0B0F14) ---
  const floorTex = createFloorGridTexture();
  const floorMesh = new THREE.Mesh(
    new THREE.CircleGeometry(18, 64),
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.92,
      metalness: 0.06
    })
  );
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = 0;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  // Subtle architectural background pillars (softly defocused by BokehPass)
  const bgGroup = new THREE.Group();
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x161d26,
    metalness: 0.55,
    roughness: 0.65
  });
  const pillarConfigs = [
    [-7.5, 4.5, -10.5, 1.3, 9, 1.3],
    [-3.2, 5.2, -13.5, 1.1, 10.4, 1.1],
    [3.8, 4.8, -12.8, 1.4, 9.6, 1.4],
    [8.2, 4.1, -9.8, 1.2, 8.2, 1.2]
  ];
  pillarConfigs.forEach(([x, y, z, w, h, d]) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), pillarMat);
    col.position.set(x, y, z);
    bgGroup.add(col);
  });

  // Subtle distant orange beacon strip for rich bokeh highlight
  const bgStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 3.8, 0.08),
    new THREE.MeshBasicMaterial({ color: "#E65100" })
  );
  bgStrip.position.set(-6.8, 3.2, -9.7);
  bgGroup.add(bgStrip);

  const bgStrip2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 2.4, 0.06),
    new THREE.MeshBasicMaterial({ color: "#3d5a78" })
  );
  bgStrip2.position.set(7.5, 2.6, -9.1);
  bgGroup.add(bgStrip2);

  scene.add(bgGroup);

  // Floating atmospheric dust motes spanning foreground & background depths
  const moteCount = 160;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 18;
    motePositions[i * 3 + 1] = 0.25 + Math.random() * 6.5;
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * 16;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
  const dustPoints = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      map: createDustTexture(),
      size: 0.09,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  scene.add(dustPoints);

  // --- Condenser Unit ---
  const { unitRoot, parts, rotorSpinGroup, calloutAnchors } = buildCondenserUnit(materials);
  scene.add(unitRoot);

  // --- Spatial Typography INSIDE the 3D Scene ---
  const spatialTextMeshes = [];
  const mainTitleText = getHeroWordmark(SITE_CONFIG.businessName);

  const mainTextMat = new THREE.MeshBasicMaterial({
    map: createSpatialTextTexture(mainTitleText, {
      width: 2400,
      height: 512,
      font: '700 225px "Space Grotesk", system-ui, sans-serif',
      fill: "rgba(238, 242, 246, 0.90)",
      letterSpacing: 0.03
    }),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const mainTextPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 2.05),
    mainTextMat
  );
  // Centered cleanly behind the unit so shroud/blades & exploded parts pass in front of and behind it
  mainTextPlane.position.set(0, 2.48, -1.18);
  scene.add(mainTextPlane);
  spatialTextMeshes.push(mainTextPlane);

  // Redraw high-res spatial typography once web fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      mainTextMat.map.dispose();
      mainTextMat.map = createSpatialTextTexture(mainTitleText, {
        width: 2400,
        height: 512,
        font: '700 225px "Space Grotesk", system-ui, sans-serif',
        fill: "rgba(238, 242, 246, 0.90)",
        letterSpacing: 0.03
      });
      mainTextMat.needsUpdate = true;
    });
  }

  // --- Post-Processing Pipeline: EffectComposer + BokehPass + OutputPass ---
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bokehPass = new BokehPass(scene, camera, {
    focus: 6.8,
    aperture: 0.00072,
    maxblur: 0.0042
  });

  // Hide transparent spatial text quads ONLY during BokehPass depth pre-pass
  // (readBuffer already holds the color render with proper 3D occlusion).
  // This prevents flat rectangular depth halos around transparent text planes.
  const originalBokehRender = bokehPass.render.bind(bokehPass);
  bokehPass.render = function (rendererInst, writeBuffer, readBuffer, deltaTime, maskActive) {
    const savedVis = spatialTextMeshes.map((m) => m.visible);
    spatialTextMeshes.forEach((m) => {
      m.visible = false;
    });
    originalBokehRender(rendererInst, writeBuffer, readBuffer, deltaTime, maskActive);
    spatialTextMeshes.forEach((m, i) => {
      m.visible = savedVis[i];
    });
  };

  composer.addPass(bokehPass);
  composer.addPass(new OutputPass());

  // --- Scroll Camera Rig State ---
  const isNarrow = () => window.innerWidth < 680;
  const radiusScale = () => (isNarrow() ? 1.32 : 1.0);

  const rig = {
    camAngle: 0.34,
    camRadius: 7.25,
    camHeight: 2.32,
    lookX: 0.0,
    lookY: 1.42,
    lookZ: 0.0,
    explode: 0.0,
    textFade: 1.0
  };

  // --- Smooth Scrolling via Lenis synced to GSAP ScrollTrigger ---
  const lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.92
  });
  scrollBridge.lenis = lenis;

  let scrollVelocity = 0;
  lenis.on("scroll", (e) => {
    scrollVelocity = Math.min(Math.abs(e.velocity || 0), 30);
    ScrollTrigger.update();
  });

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling inside Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        scrollBridge.scrollTo(target);
      }
    });
  });

  // --- Master ScrollTrigger Timelines ---
  const header = document.getElementById("site-header");
  const progressFill = document.getElementById("progress-fill");
  const meterBar = document.getElementById("meter-bar");
  const meterPct = document.getElementById("meter-pct");
  const meterState = document.getElementById("meter-state");

  ScrollTrigger.create({
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      if (progressFill) {
        progressFill.style.transform = `scaleY(${self.progress.toFixed(4)})`;
      }
      if (header) {
        header.classList.toggle("is-scrolled", self.scroll() > 48);
      }
    }
  });

  // Beat 01 -> 02: Orbit & gentle zoom toward side louver intake
  gsap.to(rig, {
    camAngle: 1.08,
    camRadius: 5.85,
    camHeight: 2.02,
    lookY: 1.22,
    ease: "none",
    scrollTrigger: {
      trigger: "#architecture",
      start: "top bottom",
      end: "top 15%",
      scrub: 0.7
    }
  });

  // Beat 03: Exploded View — separate outward, hold open for labels, then reassemble cleanly
  const explodeTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#exploded",
      start: "top 65%",
      end: "bottom bottom",
      scrub: 0.65
    }
  });

  explodeTl
    // Separate outward
    .to(rig, {
      explode: 1.0,
      camAngle: -0.66,
      camRadius: 10.2,
      camHeight: 4.55,
      lookX: 0.0,
      lookY: 1.78,
      lookZ: -0.1,
      textFade: 0.2,
      duration: 0.34,
      ease: "power2.inOut",
      immediateRender: false
    })
    // Hold open while subtly orbiting across technical anatomy
    .to(rig, {
      explode: 1.0,
      camAngle: -0.24,
      camRadius: 9.75,
      camHeight: 4.25,
      lookY: 1.82,
      duration: 0.3,
      ease: "none",
      immediateRender: false
    })
    // Clean reassembly
    .to(rig, {
      explode: 0.0,
      camAngle: 0.28,
      camRadius: 6.35,
      camHeight: 1.92,
      lookY: 1.28,
      lookZ: 0.0,
      textFade: 0.78,
      duration: 0.36,
      ease: "power2.inOut",
      immediateRender: false
    });

  // Beat 04 -> 05 (Services / Specs / Coverage / Lead-Gen): Calm wide pullback behind dark glass stack
  gsap.to(rig, {
    camAngle: -0.2,
    camRadius: 7.45,
    camHeight: 2.55,
    lookY: 1.32,
    textFade: 0.16,
    ease: "none",
    immediateRender: false,
    scrollTrigger: {
      trigger: "#services",
      start: "top 95%",
      end: "top 15%",
      scrub: 0.8
    }
  });

  // Subtle low-key reveal for lead-gen blocks
  gsap.utils.toArray(".reveal-block").forEach((block) => {
    gsap.fromTo(
      block,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: {
          trigger: block,
          start: "top 88%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // --- Callout Elements Map ---
  const calloutEls = {};
  document.querySelectorAll(".callout[data-part]").forEach((el) => {
    calloutEls[el.dataset.part] = el;
  });

  const projVec = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();
  const clock = new THREE.Clock();

  // Gentle pointer parallax on hero (desktop only)
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  // --- Resize Handler ---
  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.fov = w < 680 ? 48 : 39;
    camera.updateProjectionMatrix();

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h);
    composer.setSize(w, h);
    if (bokehPass.uniforms?.aspect) {
      bokehPass.uniforms.aspect.value = w / h;
    }
    ScrollTrigger.refresh();
  };
  window.addEventListener("resize", handleResize);

  // --- Render Loop ---
  let prevExplode = 0;

  function renderFrame() {
    requestAnimationFrame(renderFrame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // Smooth pointer drift
    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    // Decay scroll velocity for tactile blade spin boost
    scrollVelocity *= 0.92;
    const baseSpin = prefersReducedMotion ? 0.35 : 2.1;
    rotorSpinGroup.rotation.y += (baseSpin + scrollVelocity * 0.22) * dt;

    // Subtle floating dust drift
    dustPoints.rotation.y = elapsed * 0.015;
    dustPoints.position.y = Math.sin(elapsed * 0.25) * 0.12;

    // Apply exploded-view separation along each part's outward normal
    const exp = rig.explode;
    Object.values(parts).forEach((group) => {
      const base = group.userData.basePos;
      const dir = group.userData.explodeDir;
      group.position.set(
        base.x + dir.x * exp,
        base.y + dir.y * exp,
        base.z + dir.z * exp
      );
    });

    // Warm internal cavity light grows slightly when opened
    coreLight.intensity = 0.35 + exp * 3.8;

    // Sync HUD exploded meter
    if (meterBar && meterPct && meterState) {
      const pct = Math.round(exp * 100);
      meterBar.style.transform = `scaleX(${exp.toFixed(3)})`;
      meterPct.textContent = `${String(pct).padStart(2, "0")}%`;
      if (pct >= 96) {
        meterState.textContent = "EXPLODED";
      } else if (exp < prevExplode - 0.001) {
        meterState.textContent = "REASSEMBLING";
      } else {
        meterState.textContent = "SEPARATING";
      }
    }
    prevExplode = exp;

    // Smooth spatial text atmospheric opacity
    mainTextMat.opacity = rig.textFade;

    // Update orbital camera rig + gentle pointer parallax
    const parallaxX = prefersReducedMotion ? 0 : pointer.x * 0.08;
    const parallaxY = prefersReducedMotion ? 0 : -pointer.y * 0.14;
    const angle = rig.camAngle + parallaxX;
    const radius = rig.camRadius * radiusScale();

    lookTarget.set(rig.lookX, rig.lookY, rig.lookZ);
    camera.position.set(
      lookTarget.x + Math.sin(angle) * radius,
      rig.camHeight + parallaxY,
      lookTarget.z + Math.cos(angle) * radius
    );
    camera.lookAt(lookTarget);

    // Keep BokehPass focus locked dynamically on the focal condenser unit
    if (bokehPass.uniforms?.focus) {
      bokehPass.uniforms.focus.value = camera.position.distanceTo(lookTarget);
    }

    // Update 3D world matrices before projecting callout pins
    unitRoot.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);

    // Project minimal layer callouts cleanly when unit is exploded
    const calloutAlpha = THREE.MathUtils.clamp((exp - 0.34) / 0.32, 0, 1);
    const w = window.innerWidth;
    const h = window.innerHeight;

    Object.entries(calloutAnchors).forEach(([key, anchor]) => {
      const el = calloutEls[key];
      if (!el) return;

      if (calloutAlpha <= 0.01) {
        el.style.opacity = "0";
        return;
      }

      projVec.copy(anchor.local).applyMatrix4(anchor.group.matrixWorld);
      projVec.project(camera);

      // Hide if behind camera
      if (projVec.z > 1) {
        el.style.opacity = "0";
        return;
      }

      const x = (projVec.x * 0.5 + 0.5) * w;
      const y = (-projVec.y * 0.5 + 0.5) * h;
      const isLeft = x < w * 0.46;

      el.classList.toggle("is-left", isLeft);
      el.style.opacity = calloutAlpha.toFixed(3);
      if (isLeft) {
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-100%, -50%)`;
      } else {
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(0, -50%)`;
      }
    });

    // Render scene through EffectComposer + BokehPass + OutputPass
    composer.render();
  }

  requestAnimationFrame(renderFrame);
}

/* ============================================================================
 * 5. BOOTSTRAP
 * ============================================================================ */

applySiteConfig();
initServiceDropdown();
initQuoteForm();
initModalAndCards();
initScene();
