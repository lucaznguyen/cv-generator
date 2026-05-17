const STORAGE_KEY = "resume-builder-github-pages-v2";

const SAMPLE_STATE = {
  theme: {
    accentColor: "#dc3522",
  },
  settings: {
    footerTitle: "Résumé",
    footerDate: "",
  },
  header: {
    firstName: "Luke",
    lastName: "Tran",
    position: "PhD Student",
    address: "Sidious University, Naboo",
    phone: "(+66) 666666666",
    email: "luke.tran@sidious.edu.naboo",
    website: "www.fb.com/luke.tran",
    linkedin: "luketran",
    photoDataUrl: "",
  },
  objective:
    "I am currently pursuing a PhD with a research focus on AI Security. I want a CV builder that feels academic, clean, and fast to use. This starter project recreates the overall look-and-feel of the LaTeX template in a GitHub Pages friendly way.",
  skills: [
    { label: "Orchestration", value: "Dagster" },
    { label: "Containerization", value: "Docker" },
    { label: "Database", value: "MySQL, PostgreSQL, MongoDB" },
    { label: "Dashboard", value: "Power BI, Tableau" },
    { label: "Programming", value: "Python, R, C++, LaTeX" },
    { label: "Languages", value: "Vietnamese, English, Chinese" },
  ],
  publications: [
    {
      authors: "LUKE TRAN, ANAKIN SKYWALKER, YODA WAN",
      title: "Federated Learning with Optimal Transport for Small Fine-Grained Multi-Label Classification",
      venue: "NeurIPS Main Track",
      date: "2023",
      bullets: [
        "This paper introduces a novel approach to federated learning for small fine-grained multi-label classification tasks, leveraging optimal transport to enhance model performance and communication efficiency across distributed clients.",
      ],
    },
    {
      authors: "LUKE TRAN, ANAKIN SKYWALKER, YODA WAN",
      title: "Federated Continual Cold Start Learning",
      venue: "CVPR Main Track",
      date: "2026",
      bullets: [
        "wE propose a novel federated continual learning framework to address the cold start problem in recommendation systems, enabling personalized recommendations for new users while preserving data privacy across distributed clients.",
      ],
    },
  ],
  experience: [
    {
      role: "Research Assistant",
      organization: "Sidious University",
      location: "Naboo",
      date: "Mar. 2024 - Aug. 2024",
      bullets: [
        "Join research activities in the field of Federated Learning.",
        "Communicate with teammates about ongoing projects.",
        "Skills including Python and Deep Learning.",
      ],
    },
    {
      role: "Teaching Assistant",
      organization: "Jedi Academy",
      location: "Tatooine",
      date: "Oct. 2022 - Dec. 2023",
      bullets: [
        "Proposed the outline for a new course in Mathematics Foundation for Data Science.",
        "Used R to demonstrate statistics problems to students.",
        "Skills including Python, R, and Advanced Statistics.",
      ],
    },
  ],
  honorGroups: [
    {
      title: "International",
      items: [
        {
          year: "2025",
          award: "Meritorious Award",
          event: "Sith Olympiad in Informatics",
          location: "USA",
        },
        {
          year: "2023",
          award: "First Prize",
          event: "Anakin Skywalker International Mathematical Competition",
          location: "Canada",
        },
      ],
    },
    {
      title: "Domestic",
      items: [
        {
          year: "2019",
          award: "Algebra Gold Medal",
          event: "Mustafar Mathematical Olympiad for Undergraduate Students",
          location: "Mustafar",
        },
        {
          year: "2017",
          award: "Bronze Medal",
          event: "Mustafar Mathematical Olympiad",
          location: "Mustafar",
        },
      ],
    },
  ],
  education: [
    {
      role: "PhD in AI Security",
      organization: "Sidious University",
      location: "Naboo",
      date: "Aug. 2024 - Present",
      bullets: [
        "Join research activities in AI Security.",
        "Assist teaching AI-related courses.",
      ],
    },
    {
      role: "MSc in Data Science",
      organization: "University of Naboo",
      location: "Naboo",
      date: "Nov. 2021 - Jan. 2024",
      bullets: [
        "Courses include Advanced Statistics, Machine Learning, and Data Mining.",
        "Valedictorian of Data Science.",
      ],
    },
  ],
  activities: [
    {
      role: "President",
      organization: "Jedi Student Association",
      location: "Tatooine",
      date: "Jun. 2020 - Jun. 2022",
      bullets: [
        "Organized monthly events for students.",
        "Connected students with scholarships and learning opportunities.",
        "Managed the association and its activities.",
      ],
    },
  ],
};


const NEW_ITEM_FACTORIES = {
  skills: () => ({ label: "", value: "" }),
  publications: () => ({ authors: "", title: "", venue: "", date: "", bullets: [""] }),
  experience: () => ({ role: "", organization: "", location: "", date: "", bullets: [""] }),
  education: () => ({ role: "", organization: "", location: "", date: "", bullets: [""] }),
  activities: () => ({ role: "", organization: "", location: "", date: "", bullets: [""] }),
  honorGroups: () => ({
    title: "New Group",
    items: [
      {
        year: "",
        award: "",
        event: "",
        location: "",
      },
    ],
  }),
};

const editorForm = document.getElementById("editorForm");
const previewRoot = document.getElementById("cvPreview");
const pageCountBadge = document.getElementById("pageCountBadge");
const printBtn = document.getElementById("printBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonBtn = document.getElementById("importJsonBtn");
const resetBtn = document.getElementById("resetBtn");
const jsonFileInput = document.getElementById("jsonFileInput");

let state = loadState();
let renderTimer = null;

init();

function init() {
  applyTheme();
  renderEditor();
  renderPreview();
  bindEvents();
}

function bindEvents() {
  editorForm.addEventListener("input", handleFormInput);
  editorForm.addEventListener("change", handleFormChange);
  editorForm.addEventListener("click", handleFormClick);

  printBtn.addEventListener("click", () => window.print());
  exportJsonBtn.addEventListener("click", exportJson);
  importJsonBtn.addEventListener("click", () => jsonFileInput.click());
  resetBtn.addEventListener("click", resetSample);
  jsonFileInput.addEventListener("change", importJsonFile);
}

function handleFormInput(event) {
  const target = event.target;
  const path = target.dataset.path;
  if (!path) return;

  let value = target.value;
  if (target.dataset.transform === "lines") {
    value = splitLines(value);
  }
  setByPath(state, path, value);

  if (path === "theme.accentColor") {
    applyTheme();
    const accentHexLabel = document.getElementById("accentHexLabel");
    if (accentHexLabel) accentHexLabel.textContent = normalizeHexColor(value);
  }

  saveState();
  schedulePreviewRender();
}

async function handleFormChange(event) {
  const target = event.target;
  if (target.id === "photoInput" && target.files?.[0]) {
    state.header.photoDataUrl = await fileToDataUrl(target.files[0]);
    saveState();
    renderEditor();
    renderPreview();
  }
}

function handleFormClick(event) {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const action = actionButton.dataset.action;

  if (action === "clear-photo") {
    state.header.photoDataUrl = "";
    saveState();
    renderEditor();
    renderPreview();
    return;
  }

  if (action === "add-item") {
    const arrayName = actionButton.dataset.array;
    const factory = NEW_ITEM_FACTORIES[arrayName];
    if (!factory) return;
    state[arrayName].push(factory());
    afterStructureChange();
    return;
  }

  if (action === "remove-item") {
    const arrayName = actionButton.dataset.array;
    const index = Number(actionButton.dataset.index);
    state[arrayName].splice(index, 1);
    if (!state[arrayName].length && NEW_ITEM_FACTORIES[arrayName]) {
      state[arrayName].push(NEW_ITEM_FACTORIES[arrayName]());
    }
    afterStructureChange();
    return;
  }

  if (action === "move-item") {
    const arrayName = actionButton.dataset.array;
    const index = Number(actionButton.dataset.index);
    const direction = Number(actionButton.dataset.direction);
    moveArrayItem(state[arrayName], index, direction);
    afterStructureChange();
    return;
  }

  if (action === "add-honor-item") {
    const groupIndex = Number(actionButton.dataset.groupIndex);
    state.honorGroups[groupIndex].items.push({ year: "", award: "", event: "", location: "" });
    afterStructureChange();
    return;
  }

  if (action === "remove-honor-item") {
    const groupIndex = Number(actionButton.dataset.groupIndex);
    const itemIndex = Number(actionButton.dataset.itemIndex);
    const group = state.honorGroups[groupIndex];
    group.items.splice(itemIndex, 1);
    if (!group.items.length) {
      group.items.push({ year: "", award: "", event: "", location: "" });
    }
    afterStructureChange();
    return;
  }

  if (action === "move-honor-item") {
    const groupIndex = Number(actionButton.dataset.groupIndex);
    const itemIndex = Number(actionButton.dataset.itemIndex);
    const direction = Number(actionButton.dataset.direction);
    moveArrayItem(state.honorGroups[groupIndex].items, itemIndex, direction);
    afterStructureChange();
    return;
  }

  if (action === "remove-honor-group") {
    const groupIndex = Number(actionButton.dataset.groupIndex);
    state.honorGroups.splice(groupIndex, 1);
    if (!state.honorGroups.length) {
      state.honorGroups.push(NEW_ITEM_FACTORIES.honorGroups());
    }
    afterStructureChange();
    return;
  }

  if (action === "move-honor-group") {
    const groupIndex = Number(actionButton.dataset.groupIndex);
    const direction = Number(actionButton.dataset.direction);
    moveArrayItem(state.honorGroups, groupIndex, direction);
    afterStructureChange();
  }
}

function afterStructureChange() {
  saveState();
  renderEditor();
  renderPreview();
}

function schedulePreviewRender() {
  clearTimeout(renderTimer);
  renderTimer = setTimeout(() => {
    applyTheme();
    renderPreview();
  }, 60);
}

function renderEditor() {
  editorForm.innerHTML = `
    ${renderThemeSection()}
    ${renderPersonalSection()}
    ${renderObjectiveSection()}
    ${renderSkillsSection()}
    ${renderPublicationsSection()}
    ${renderExperienceEditorSection()}
    ${renderHonorsSection()}
    ${renderEducationEditorSection()}
    ${renderActivitiesEditorSection()}
  `;
}

function renderThemeSection() {
  return `
    <section class="form-section">
      <div class="form-section__header">
        <h2>Theme & Print</h2>
        <p class="muted">The page background is fixed to white. You can customize the accent color and the footer text.</p>
      </div>
      <div class="field-grid two-cols">
        <label class="field">
          <span>Accent color</span>
          <div class="color-control">
            <input type="color" data-path="theme.accentColor" value="${escapeHtml(normalizeHexColor(state.theme.accentColor))}" />
            <div class="color-chip" id="accentHexLabel">${escapeHtml(normalizeHexColor(state.theme.accentColor))}</div>
          </div>
        </label>
        <label class="field">
          <span>Footer title</span>
          <input type="text" data-path="settings.footerTitle" value="${escapeHtml(state.settings.footerTitle)}" placeholder="Resume" />
        </label>
        <label class="field">
          <span>Footer date</span>
          <input type="date" data-path="settings.footerDate" value="${escapeHtml(state.settings.footerDate)}" />
        </label>
        <div class="field">
          <span>PDF output</span>
          <div class="note">The preview is already split into real A4 pages. Each page gets a footer and page number before printing.</div>
        </div>
      </div>
    </section>
  `;
}

function renderPersonalSection() {
  return `
    <section class="form-section">
      <div class="form-section__header">
        <h2>Personal Information</h2>
        <p class="muted">Upload a profile image and edit the header fields.</p>
      </div>
      <div class="field-grid two-cols">
        <label class="field">
          <span>First name</span>
          <input type="text" data-path="header.firstName" value="${escapeHtml(state.header.firstName)}" />
        </label>
        <label class="field">
          <span>Last name</span>
          <input type="text" data-path="header.lastName" value="${escapeHtml(state.header.lastName)}" />
        </label>
        <label class="field">
          <span>Position</span>
          <input type="text" data-path="header.position" value="${escapeHtml(state.header.position)}" />
        </label>
        <label class="field">
          <span>Address</span>
          <input type="text" data-path="header.address" value="${escapeHtml(state.header.address)}" />
        </label>
        <label class="field">
          <span>Phone</span>
          <input type="text" data-path="header.phone" value="${escapeHtml(state.header.phone)}" />
        </label>
        <label class="field">
          <span>Email</span>
          <input type="email" data-path="header.email" value="${escapeHtml(state.header.email)}" />
        </label>
        <label class="field">
          <span>Website</span>
          <input type="text" data-path="header.website" value="${escapeHtml(state.header.website)}" placeholder="example.com or full URL" />
        </label>
        <label class="field">
          <span>LinkedIn</span>
          <input type="text" data-path="header.linkedin" value="${escapeHtml(state.header.linkedin)}" placeholder="linkedin username or full URL" />
        </label>
      </div>
      <div class="field" style="margin-top: 12px;">
        <span>Profile photo</span>
        <div class="photo-actions">
          <label class="btn btn-small btn-ghost" for="photoInput">Upload photo</label>
          <input id="photoInput" type="file" accept="image/*" hidden />
          <button class="btn btn-small" type="button" data-action="clear-photo">Remove photo</button>
        </div>
        <div class="note">The image is stored locally in the browser and exported with your JSON file.</div>
      </div>
    </section>
  `;
}

function renderObjectiveSection() {
  return `
    <section class="form-section">
      <div class="form-section__header">
        <h2>Objective</h2>
        <p class="muted">Use one concise paragraph for best pagination.</p>
      </div>
      <label class="field">
        <span>Paragraph</span>
        <textarea data-path="objective">${escapeHtml(state.objective)}</textarea>
      </label>
    </section>
  `;
}

function renderSkillsSection() {
  return renderArraySection({
    title: "Skills",
    description: "Each row becomes one line in the Skills section.",
    arrayName: "skills",
    addLabel: "Add skill row",
    items: state.skills,
    renderItem: (item, index) => `
      <article class="repeater-card">
        ${renderRepeaterToolbar("skills", index, state.skills.length, "Skill Row")}
        <div class="field-grid two-cols">
          <label class="field">
            <span>Category</span>
            <input type="text" data-path="skills.${index}.label" value="${escapeHtml(item.label)}" />
          </label>
          <label class="field">
            <span>Details</span>
            <input type="text" data-path="skills.${index}.value" value="${escapeHtml(item.value)}" />
          </label>
        </div>
      </article>
    `,
  });
}

function renderPublicationsSection() {
  return renderArraySection({
    title: "Publications",
    description: "Descriptions should be one bullet per line.",
    arrayName: "publications",
    addLabel: "Add publication",
    items: state.publications,
    renderItem: (item, index) => `
      <article class="repeater-card">
        ${renderRepeaterToolbar("publications", index, state.publications.length, `Publication ${index + 1}`)}
        <div class="field-grid two-cols">
          <label class="field">
            <span>Authors</span>
            <input type="text" data-path="publications.${index}.authors" value="${escapeHtml(item.authors)}" />
          </label>
          <label class="field">
            <span>Date</span>
            <input type="text" data-path="publications.${index}.date" value="${escapeHtml(item.date)}" />
          </label>
          <label class="field">
            <span>Title</span>
            <input type="text" data-path="publications.${index}.title" value="${escapeHtml(item.title)}" />
          </label>
          <label class="field">
            <span>Venue</span>
            <input type="text" data-path="publications.${index}.venue" value="${escapeHtml(item.venue)}" />
          </label>
        </div>
        <label class="field">
          <span>Description bullets (one per line)</span>
          <textarea data-path="publications.${index}.bullets" data-transform="lines">${escapeHtml(joinLines(item.bullets))}</textarea>
        </label>
      </article>
    `,
  });
}

function renderExperienceEditorSection() {
  return renderEntryEditorSection({
    title: "Experience",
    description: "Each line in the description becomes a separate bullet.",
    arrayName: "experience",
    addLabel: "Add experience",
    items: state.experience,
  });
}

function renderEducationEditorSection() {
  return renderEntryEditorSection({
    title: "Education",
    description: "The layout matches the experience section, with degree on the subtitle line.",
    arrayName: "education",
    addLabel: "Add education entry",
    items: state.education,
  });
}

function renderActivitiesEditorSection() {
  return renderEntryEditorSection({
    title: "Extracurricular Activity",
    description: "Use one bullet per line for cleaner page breaks.",
    arrayName: "activities",
    addLabel: "Add activity",
    items: state.activities,
  });
}

function renderEntryEditorSection({ title, description, arrayName, addLabel, items }) {
  return renderArraySection({
    title,
    description,
    arrayName,
    addLabel,
    items,
    renderItem: (item, index) => `
      <article class="repeater-card">
        ${renderRepeaterToolbar(arrayName, index, items.length, `${title} ${index + 1}`)}
        <div class="field-grid two-cols">
          <label class="field">
            <span>Organization / Institution</span>
            <input type="text" data-path="${arrayName}.${index}.organization" value="${escapeHtml(item.organization)}" />
          </label>
          <label class="field">
            <span>Location</span>
            <input type="text" data-path="${arrayName}.${index}.location" value="${escapeHtml(item.location)}" />
          </label>
          <label class="field">
            <span>Role / Degree</span>
            <input type="text" data-path="${arrayName}.${index}.role" value="${escapeHtml(item.role)}" />
          </label>
          <label class="field">
            <span>Date</span>
            <input type="text" data-path="${arrayName}.${index}.date" value="${escapeHtml(item.date)}" />
          </label>
        </div>
        <label class="field">
          <span>Description bullets (one per line)</span>
          <textarea data-path="${arrayName}.${index}.bullets" data-transform="lines">${escapeHtml(joinLines(item.bullets))}</textarea>
        </label>
      </article>
    `,
  });
}

function renderHonorsSection() {
  const groupsHtml = state.honorGroups
    .map(
      (group, groupIndex) => `
        <article class="repeater-card">
          <div class="repeater-card__header">
            <div class="repeater-card__title">Group ${groupIndex + 1}</div>
            <div class="repeater-tools">
              <button class="btn btn-small" type="button" data-action="move-honor-group" data-group-index="${groupIndex}" data-direction="-1" ${groupIndex === 0 ? "disabled" : ""}>↑</button>
              <button class="btn btn-small" type="button" data-action="move-honor-group" data-group-index="${groupIndex}" data-direction="1" ${groupIndex === state.honorGroups.length - 1 ? "disabled" : ""}>↓</button>
              <button class="btn btn-small" type="button" data-action="remove-honor-group" data-group-index="${groupIndex}">Delete</button>
            </div>
          </div>
          <label class="field">
            <span>Group title</span>
            <input type="text" data-path="honorGroups.${groupIndex}.title" value="${escapeHtml(group.title)}" />
          </label>
          <div class="repeater-stack">
            ${group.items
              .map(
                (item, itemIndex) => `
                  <article class="repeater-card">
                    <div class="repeater-card__header">
                      <div class="repeater-card__title">Award ${itemIndex + 1}</div>
                      <div class="repeater-tools">
                        <button class="btn btn-small" type="button" data-action="move-honor-item" data-group-index="${groupIndex}" data-item-index="${itemIndex}" data-direction="-1" ${itemIndex === 0 ? "disabled" : ""}>↑</button>
                        <button class="btn btn-small" type="button" data-action="move-honor-item" data-group-index="${groupIndex}" data-item-index="${itemIndex}" data-direction="1" ${itemIndex === group.items.length - 1 ? "disabled" : ""}>↓</button>
                        <button class="btn btn-small" type="button" data-action="remove-honor-item" data-group-index="${groupIndex}" data-item-index="${itemIndex}">Delete</button>
                      </div>
                    </div>
                    <div class="field-grid two-cols">
                      <label class="field">
                        <span>Year</span>
                        <input type="text" data-path="honorGroups.${groupIndex}.items.${itemIndex}.year" value="${escapeHtml(item.year)}" />
                      </label>
                      <label class="field">
                        <span>Location</span>
                        <input type="text" data-path="honorGroups.${groupIndex}.items.${itemIndex}.location" value="${escapeHtml(item.location)}" />
                      </label>
                      <label class="field">
                        <span>Award</span>
                        <input type="text" data-path="honorGroups.${groupIndex}.items.${itemIndex}.award" value="${escapeHtml(item.award)}" />
                      </label>
                      <label class="field">
                        <span>Event</span>
                        <input type="text" data-path="honorGroups.${groupIndex}.items.${itemIndex}.event" value="${escapeHtml(item.event)}" />
                      </label>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
          <div class="add-row">
            <button class="btn btn-small btn-ghost" type="button" data-action="add-honor-item" data-group-index="${groupIndex}">Add award</button>
          </div>
        </article>
      `,
    )
    .join("");

  return `
    <section class="form-section">
      <div class="form-section__header">
        <h2>Honors &amp; Awards</h2>
        <p class="muted">Create one or more groups such as International, Domestic, Research, or Scholarships.</p>
      </div>
      <div class="repeater-stack">${groupsHtml}</div>
      <div class="add-row">
        <button class="btn btn-small btn-ghost" type="button" data-action="add-item" data-array="honorGroups">Add award group</button>
      </div>
    </section>
  `;
}

function renderArraySection({ title, description, arrayName, addLabel, items, renderItem }) {
  return `
    <section class="form-section">
      <div class="form-section__header">
        <h2>${escapeHtml(title)}</h2>
        <p class="muted">${escapeHtml(description)}</p>
      </div>
      <div class="repeater-stack">
        ${items.map((item, index) => renderItem(item, index)).join("")}
      </div>
      <div class="add-row">
        <button class="btn btn-small btn-ghost" type="button" data-action="add-item" data-array="${escapeHtml(arrayName)}">${escapeHtml(addLabel)}</button>
      </div>
    </section>
  `;
}

function renderRepeaterToolbar(arrayName, index, total, title) {
  return `
    <div class="repeater-card__header">
      <div class="repeater-card__title">${escapeHtml(title)}</div>
      <div class="repeater-tools">
        <button class="btn btn-small" type="button" data-action="move-item" data-array="${escapeHtml(arrayName)}" data-index="${index}" data-direction="-1" ${index === 0 ? "disabled" : ""}>↑</button>
        <button class="btn btn-small" type="button" data-action="move-item" data-array="${escapeHtml(arrayName)}" data-index="${index}" data-direction="1" ${index === total - 1 ? "disabled" : ""}>↓</button>
        <button class="btn btn-small" type="button" data-action="remove-item" data-array="${escapeHtml(arrayName)}" data-index="${index}">Delete</button>
      </div>
    </div>
  `;
}

function renderPreview() {
  applyTheme();
  previewRoot.innerHTML = "";
  const paginator = createPaginator(previewRoot, state);

  renderParagraphSectionPreview(paginator, "Objective", state.objective);
  renderSkillsPreview(paginator, state.skills);
  renderEntrySectionPreview(paginator, "Publications", state.publications, "publication");
  renderEntrySectionPreview(paginator, "Experience", state.experience, "entry");
  renderHonorsPreview(paginator, state.honorGroups);
  renderEntrySectionPreview(paginator, "Education", state.education, "entry");
  renderEntrySectionPreview(paginator, "Extracurricular Activity", state.activities, "entry");

  paginator.finalize();
  pageCountBadge.textContent = `${paginator.pages.length} ${paginator.pages.length === 1 ? "page" : "pages"}`;
}

function createPaginator(root, currentState) {
  const pages = [];
  let currentPage = null;
  let currentBody = null;

  const addPage = (isFirstPage) => {
    const page = buildPage(currentState, isFirstPage);
    root.appendChild(page);
    pages.push(page);
    currentPage = page;
    currentBody = page.querySelector(".cv-body");
  };

  addPage(true);

  return {
    pages,
    get body() {
      return currentBody;
    },
    nextPage() {
      addPage(false);
    },
    tryFit(nodes) {
      nodes.forEach((node) => currentBody.appendChild(node));
      if (isOverflow(currentBody)) {
        nodes.forEach((node) => node.remove());
        return false;
      }
      return true;
    },
    finalize() {
      const total = pages.length;
      pages.forEach((page, index) => updatePageFooter(page, index + 1, total, currentState));
    },
  };
}

function renderParagraphSectionPreview(paginator, title, paragraph) {
  if (!cleanText(paragraph)) return;
  const titleNode = buildSectionTitle(title);
  const paragraphNode = buildParagraphNode(paragraph);

  if (!paginator.tryFit([titleNode, paragraphNode])) {
    paginator.nextPage();
    if (!paginator.tryFit([titleNode, paragraphNode])) {
      paragraphNode.classList.add("is-compact");
      paginator.tryFit([titleNode, paragraphNode]);
    }
  }
}

function renderSkillsPreview(paginator, skills) {
  const rows = skills.filter((skill) => cleanText(skill.label) || cleanText(skill.value)).map(buildSkillRowNode);
  if (!rows.length) return;

  const titleNode = buildSectionTitle("Skills");
  const firstBundle = [titleNode, rows[0]];
  if (!paginator.tryFit(firstBundle)) {
    paginator.nextPage();
    if (!paginator.tryFit(firstBundle)) {
      firstBundle.forEach((node) => node.classList.add("is-compact"));
      paginator.tryFit(firstBundle);
    }
  }

  rows.slice(1).forEach((row) => {
    if (!paginator.tryFit([row])) {
      paginator.nextPage();
      paginator.tryFit([row]);
    }
  });
}

function renderEntrySectionPreview(paginator, sectionTitle, entries, mode) {
  const normalizedEntries = entries.filter((entry) => hasRenderableEntry(entry, mode));
  if (!normalizedEntries.length) return;

  const titleNode = buildSectionTitle(sectionTitle);
  const firstFragments = buildEntryFragments(normalizedEntries[0], mode, false);
  const leadCount = Math.min(2, firstFragments.length);
  const firstBundle = [titleNode, ...firstFragments.slice(0, leadCount)];

  if (!paginator.tryFit(firstBundle)) {
    paginator.nextPage();
    if (!paginator.tryFit(firstBundle)) {
      firstBundle.forEach((node) => node.classList.add("is-compact"));
      paginator.tryFit(firstBundle);
    }
  }

  placeEntryRemainder(paginator, normalizedEntries[0], mode, firstFragments.slice(leadCount));

  normalizedEntries.slice(1).forEach((entry) => {
    const fragments = buildEntryFragments(entry, mode, false);
    const groupLeadCount = Math.min(2, fragments.length);
    const bundle = fragments.slice(0, groupLeadCount);

    if (!paginator.tryFit(bundle)) {
      paginator.nextPage();
      if (!paginator.tryFit(bundle)) {
        bundle.forEach((node) => node.classList.add("is-compact"));
        paginator.tryFit(bundle);
      }
    }

    placeEntryRemainder(paginator, entry, mode, fragments.slice(groupLeadCount));
  });
}

function placeEntryRemainder(paginator, entry, mode, remainingFragments) {
  remainingFragments.forEach((fragment) => {
    if (paginator.tryFit([fragment])) return;

    paginator.nextPage();
    const continuationHeader = buildEntryHeaderNode(entry, mode, true);
    const bundle = [continuationHeader, fragment];
    if (!paginator.tryFit(bundle)) {
      bundle.forEach((node) => node.classList.add("is-compact"));
      if (!paginator.tryFit(bundle)) {
        const headerOnly = buildEntryHeaderNode(entry, mode, true);
        if (!paginator.tryFit([headerOnly])) {
          headerOnly.classList.add("is-compact");
          paginator.tryFit([headerOnly]);
        }
        fragment.classList.add("is-compact");
        if (!paginator.tryFit([fragment])) {
          paginator.nextPage();
          paginator.tryFit([fragment]);
        }
      }
    }
  });
}

function renderHonorsPreview(paginator, honorGroups) {
  const validGroups = honorGroups
    .map((group) => ({
      title: group.title,
      items: group.items.filter((item) => cleanText(item.year) || cleanText(item.award) || cleanText(item.event) || cleanText(item.location)),
    }))
    .filter((group) => cleanText(group.title) || group.items.length);

  if (!validGroups.length) return;

  const titleNode = buildSectionTitle("Honors & Awards");
  const firstGroupLabel = buildSubsectionLabel(validGroups[0].title || "Awards");
  const firstGroupFirstRow = buildHonorRow(validGroups[0].items[0] || { year: "", award: "", event: "", location: "" });
  const firstBundle = [titleNode, firstGroupLabel, firstGroupFirstRow];

  if (!paginator.tryFit(firstBundle)) {
    paginator.nextPage();
    if (!paginator.tryFit(firstBundle)) {
      firstBundle.forEach((node) => node.classList.add("is-compact"));
      paginator.tryFit(firstBundle);
    }
  }

  validGroups[0].items.slice(1).forEach((item) => {
    const row = buildHonorRow(item);
    if (!paginator.tryFit([row])) {
      paginator.nextPage();
      paginator.tryFit([row]);
    }
  });

  validGroups.slice(1).forEach((group) => {
    const groupLabel = buildSubsectionLabel(group.title || "Awards");
    const rows = group.items.length ? group.items.map(buildHonorRow) : [buildHonorRow({ year: "", award: "", event: "", location: "" })];
    const bundle = [groupLabel, rows[0]];
    if (!paginator.tryFit(bundle)) {
      paginator.nextPage();
      if (!paginator.tryFit(bundle)) {
        bundle.forEach((node) => node.classList.add("is-compact"));
        paginator.tryFit(bundle);
      }
    }
    rows.slice(1).forEach((row) => {
      if (!paginator.tryFit([row])) {
        paginator.nextPage();
        paginator.tryFit([row]);
      }
    });
  });
}

function buildPage(currentState, isFirstPage) {
  const page = document.createElement("section");
  page.className = "cv-page";

  const main = document.createElement("div");
  main.className = "cv-page__main";

  if (isFirstPage) {
    main.appendChild(buildHeader(currentState.header));
  }

  const body = document.createElement("div");
  body.className = "cv-body";
  main.appendChild(body);

  const footer = document.createElement("footer");
  footer.className = "page-footer";
  footer.innerHTML = `
    <div class="page-footer__left"></div>
    <div class="page-footer__center"></div>
    <div class="page-footer__right"></div>
  `;

  page.appendChild(main);
  page.appendChild(footer);
  return page;
}

function updatePageFooter(page, pageNumber, totalPages, currentState) {
  const left = page.querySelector(".page-footer__left");
  const center = page.querySelector(".page-footer__center");
  const right = page.querySelector(".page-footer__right");

  left.textContent = formatFooterDate(currentState.settings.footerDate);
  center.textContent = `${fullName(currentState.header)} · ${currentState.settings.footerTitle || "Resume"}`;
  right.textContent = totalPages > 1 ? String(pageNumber) : String(pageNumber);
}

function buildHeader(header) {
  const wrapper = document.createElement("header");
  wrapper.className = "cv-header";

  const photoArea = document.createElement("div");
  photoArea.className = "cv-header__photo";

  if (header.photoDataUrl) {
    const img = document.createElement("img");
    img.className = "profile-photo";
    img.src = header.photoDataUrl;
    img.alt = "Profile photo";
    photoArea.appendChild(img);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "profile-photo profile-photo--placeholder";
    placeholder.textContent = getInitials(header.firstName, header.lastName);
    photoArea.appendChild(placeholder);
  }

  const info = document.createElement("div");
  info.className = "cv-header__info";

  const nameLine = document.createElement("div");
  nameLine.className = "name-line";
  const firstName = document.createElement("span");
  firstName.className = "first-name";
  firstName.textContent = header.firstName || "First";
  const space = document.createTextNode(" ");
  const lastName = document.createElement("span");
  lastName.className = "last-name";
  lastName.textContent = header.lastName || "Last";
  nameLine.append(firstName, space, lastName);

  const position = document.createElement("div");
  position.className = "header-position";
  position.textContent = header.position || "Position";

  const address = document.createElement("div");
  address.className = "header-address";
  address.textContent = header.address || "Address";

  const social = document.createElement("div");
  social.className = "header-social";

  const socialItems = [
    createSocialItem("phone", header.phone, null),
    createSocialItem("email", header.email, header.email ? `mailto:${header.email}` : null),
    createSocialItem("website", header.website, normalizeWebsiteUrl(header.website)),
    createSocialItem("linkedin", header.linkedin, normalizeLinkedInUrl(header.linkedin)),
  ].filter(Boolean);

  socialItems.forEach((item) => social.appendChild(item));

  info.append(nameLine, position, address);
  if (socialItems.length) info.appendChild(social);

  wrapper.append(photoArea, info);
  return wrapper;
}

function createSocialItem(type, text, href) {
  if (!cleanText(text)) return null;
  const element = href ? document.createElement("a") : document.createElement("span");
  element.className = "social-item";
  if (href) {
    element.href = href;
    element.target = "_blank";
    element.rel = "noreferrer";
  }
  element.innerHTML = `${socialIcon(type)}<span>${escapeHtml(displaySocialText(type, text))}</span>`;
  return element;
}

function buildSectionTitle(title) {
  const block = document.createElement("section");
  block.className = "section-block";

  const titleRow = document.createElement("div");
  titleRow.className = "section-title";
  const heading = document.createElement("h2");
  heading.innerHTML = highlightSectionTitle(title);
  const rule = document.createElement("div");
  rule.className = "rule";

  titleRow.append(heading, rule);
  block.appendChild(titleRow);
  return block;
}

function buildParagraphNode(text) {
  const node = document.createElement("div");
  node.className = "cv-paragraph";
  node.textContent = cleanText(text);
  return node;
}

function buildSkillRowNode(skill) {
  const row = document.createElement("div");
  row.className = "skill-row";
  row.innerHTML = `
    <div class="skill-type">${escapeHtml(skill.label || "")}</div>
    <div class="skill-value">${escapeHtml(skill.value || "")}</div>
  `;
  return row;
}

function buildEntryFragments(entry, mode, continuation = false) {
  const fragments = [buildEntryHeaderNode(entry, mode, continuation)];
  const bullets = splitLines(entry.bullets);
  bullets.forEach((bullet) => {
    const node = document.createElement("div");
    node.className = mode === "publication" ? "publication-description" : "entry-bullet";
    node.textContent = bullet;
    fragments.push(node);
  });
  return fragments;
}

function buildEntryHeaderNode(entry, mode, continuation = false) {
  const node = document.createElement("div");
  node.className = `entry-header${continuation ? " is-continuation" : ""}`;

  const titleText = mode === "publication" ? entry.title : entry.organization;
  const locationText = mode === "publication" ? entry.venue : entry.location;
  const subtitleText = mode === "publication" ? entry.authors : entry.role;
  const dateText = entry.date;

  node.innerHTML = `
    <div class="entry-header__title">${escapeHtml(titleText || "")}</div>
    <div class="entry-header__location">${escapeHtml(locationText || "")}</div>
    <div class="entry-header__subtitle">${escapeHtml(subtitleText || "")}</div>
    <div class="entry-header__date">${escapeHtml(dateText || "")}</div>
  `;

  return node;
}

function buildSubsectionLabel(text) {
  const node = document.createElement("div");
  node.className = "subsection-label";
  node.textContent = cleanText(text) || "Awards";
  return node;
}

function buildHonorRow(item) {
  const row = document.createElement("div");
  row.className = "honor-row";
  row.innerHTML = `
    <div class="honor-year">${escapeHtml(item.year || "")}</div>
    <div class="honor-main"><strong>${escapeHtml(item.award || "")}</strong>${item.event ? ` - ${escapeHtml(item.event)}` : ""}</div>
    <div class="honor-location">${escapeHtml(item.location || "")}</div>
  `;
  return row;
}

function hasRenderableEntry(entry, mode) {
  if (mode === "publication") {
    return Boolean(cleanText(entry.title) || cleanText(entry.authors) || cleanText(entry.venue) || cleanText(entry.date) || splitLines(entry.bullets).length);
  }
  return Boolean(cleanText(entry.organization) || cleanText(entry.role) || cleanText(entry.location) || cleanText(entry.date) || splitLines(entry.bullets).length);
}

function isOverflow(element) {
  return element.scrollHeight - element.clientHeight > 1;
}

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "resume-data.json";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

async function importJsonFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const imported = JSON.parse(text);
    state = normalizeState(imported);
    saveState();
    renderEditor();
    renderPreview();
  } catch (error) {
    alert("The JSON file could not be imported.");
    console.error(error);
  } finally {
    jsonFileInput.value = "";
  }
}

function resetSample() {
  const confirmed = window.confirm("Reset the builder back to the sample data?");
  if (!confirmed) return;
  state = normalizeState(SAMPLE_STATE);
  saveState();
  renderEditor();
  renderPreview();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return normalizeState(SAMPLE_STATE);
    return normalizeState(JSON.parse(raw));
  } catch (error) {
    console.warn("Could not load saved state. Falling back to sample data.", error);
    return normalizeState(SAMPLE_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function normalizeState(candidate) {
  const merged = deepMerge(SAMPLE_STATE, candidate || {});
  merged.theme.accentColor = normalizeHexColor(merged.theme.accentColor);
  merged.settings.footerTitle = cleanText(merged.settings.footerTitle) || "Resume";
  merged.settings.footerDate = cleanDateInput(merged.settings.footerDate);
  merged.header.photoDataUrl = typeof merged.header.photoDataUrl === "string" ? merged.header.photoDataUrl : "";

  ["skills", "publications", "experience", "education", "activities"].forEach((arrayName) => {
    if (!Array.isArray(merged[arrayName]) || !merged[arrayName].length) {
      merged[arrayName] = [NEW_ITEM_FACTORIES[arrayName]()];
    }
  });

  if (!Array.isArray(merged.honorGroups) || !merged.honorGroups.length) {
    merged.honorGroups = [NEW_ITEM_FACTORIES.honorGroups()];
  }

  merged.publications = merged.publications.map((item) => ({
    authors: cleanText(item.authors),
    title: cleanText(item.title),
    venue: cleanText(item.venue),
    date: cleanText(item.date),
    bullets: splitLines(item.bullets),
  }));

  ["experience", "education", "activities"].forEach((arrayName) => {
    merged[arrayName] = merged[arrayName].map((item) => ({
      role: cleanText(item.role),
      organization: cleanText(item.organization),
      location: cleanText(item.location),
      date: cleanText(item.date),
      bullets: splitLines(item.bullets),
    }));
  });

  merged.skills = merged.skills.map((item) => ({
    label: cleanText(item.label),
    value: cleanText(item.value),
  }));

  merged.honorGroups = merged.honorGroups.map((group) => ({
    title: cleanText(group.title),
    items: Array.isArray(group.items) && group.items.length
      ? group.items.map((item) => ({
          year: cleanText(item.year),
          award: cleanText(item.award),
          event: cleanText(item.event),
          location: cleanText(item.location),
        }))
      : [{ year: "", award: "", event: "", location: "" }],
  }));

  return merged;
}

function deepMerge(template, candidate) {
  if (Array.isArray(template)) {
    return Array.isArray(candidate) ? structuredClone(candidate) : structuredClone(template);
  }
  if (isPlainObject(template)) {
    const output = {};
    const keys = new Set([...Object.keys(template), ...Object.keys(candidate || {})]);
    keys.forEach((key) => {
      const base = template[key];
      const next = candidate?.[key];
      if (base === undefined) {
        output[key] = structuredClone(next);
      } else {
        output[key] = deepMerge(base, next);
      }
    });
    return output;
  }
  return candidate === undefined ? template : candidate;
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function getInitials(firstName, lastName) {
  const first = cleanText(firstName).charAt(0);
  const last = cleanText(lastName).charAt(0);
  return `${first}${last}`.trim() || "CV";
}

function applyTheme() {
  document.documentElement.style.setProperty("--accent", normalizeHexColor(state.theme.accentColor));
}

function fullName(header) {
  return [cleanText(header.firstName), cleanText(header.lastName)].filter(Boolean).join(" ") || "Your Name";
}

function formatFooterDate(dateValue) {
  const date = dateValue ? new Date(`${dateValue}T00:00:00`) : new Date();
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
    .format(date)
    .toUpperCase();
}

function moveArrayItem(array, index, direction) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= array.length) return;
  const [item] = array.splice(index, 1);
  array.splice(newIndex, 0, item);
}

function joinLines(value) {
  return splitLines(value).join("\n");
}

function splitLines(value) {
  if (Array.isArray(value)) {
    return value.map((line) => cleanText(line)).filter(Boolean);
  }
  return String(value || "")
    .split(/\r?\n/)
    .map((line) => cleanText(line))
    .filter(Boolean);
}

function setByPath(target, path, value) {
  const keys = path.split(".");
  let pointer = target;
  keys.slice(0, -1).forEach((key) => {
    pointer = pointer[key];
  });
  pointer[keys[keys.length - 1]] = value;
}

function cleanText(value) {
  return String(value ?? "").trim();
}

function cleanDateInput(value) {
  const text = cleanText(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";
}

function normalizeHexColor(value) {
  const text = cleanText(value).replace(/^#/, "");
  return /^[0-9a-fA-F]{6}$/.test(text) ? `#${text.toLowerCase()}` : "#d43a25";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function highlightSectionTitle(title) {
  const safe = escapeHtml(title);
  return `<span class="accent">${safe.slice(0, 3)}</span>${safe.slice(3)}`;
}

function displaySocialText(type, text) {
  if (type === "website") {
    return String(text).replace(/^https?:\/\//i, "").replace(/\/$/, "");
  }
  if (type === "linkedin") {
    return String(text)
      .replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//i, "")
      .replace(/^@/, "")
      .replace(/\/$/, "");
  }
  return text;
}

function normalizeWebsiteUrl(value) {
  const text = cleanText(value);
  if (!text) return null;
  if (/^https?:\/\//i.test(text)) return text;
  return `https://${text}`;
}

function normalizeLinkedInUrl(value) {
  const text = cleanText(value);
  if (!text) return null;
  if (/^https?:\/\//i.test(text)) return text;
  return `https://www.linkedin.com/in/${text.replace(/^\/+/, "")}`;
}

function socialIcon(type) {
  const icons = {
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1v3.49a1 1 0 0 1-1 1A17.49 17.49 0 0 1 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.25 1.01l-2.2 2.21Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.01L12 13l8-5.99V7H4Zm16 10V9.5l-7.4 5.55a1 1 0 0 1-1.2 0L4 9.5V17h16Z"/></svg>',
    website: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm6.92 9h-3.03a15.9 15.9 0 0 0-1.38-5.01A8.03 8.03 0 0 1 18.92 11Zm-6.92 9c-.94 0-2.47-2.15-2.94-7h5.88c-.47 4.85-2 7-2.94 7Zm-3.1-9C9.37 6.15 10.9 4 12 4s2.63 2.15 3.1 7ZM9.49 5.99A15.9 15.9 0 0 0 8.11 11H5.08a8.03 8.03 0 0 1 4.41-5.01ZM5.08 13h3.03a15.9 15.9 0 0 0 1.38 5.01A8.03 8.03 0 0 1 5.08 13Zm9.43 5.01A15.9 15.9 0 0 0 15.89 13h3.03a8.03 8.03 0 0 1-4.41 5.01Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.94 8.5A1.56 1.56 0 1 1 6.93 5.38a1.56 1.56 0 0 1 .01 3.12ZM5.56 9.75h2.76V18H5.56V9.75Zm4.48 0h2.64v1.13h.04c.37-.7 1.27-1.44 2.61-1.44 2.79 0 3.31 1.84 3.31 4.24V18H15.9v-3.83c0-.91-.02-2.08-1.27-2.08-1.28 0-1.48 1-1.48 2.01V18h-2.76V9.75Z"/></svg>',
  };
  return icons[type] || icons.website;
}

async function fileToDataUrl(file) {
  const dataUrl = await readFileAsDataUrl(file);
  return resizeImageDataUrl(dataUrl, 900);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function resizeImageDataUrl(dataUrl, maxDimension = 900) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
      const width = Math.round(image.width * scale);
      const height = Math.round(image.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", 0.9));
    };
    image.onerror = () => resolve(dataUrl);
    image.src = dataUrl;
  });
}
