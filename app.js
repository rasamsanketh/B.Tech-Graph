document.addEventListener("DOMContentLoaded", () => {
  // Check that ACADEMIC_DATA is loaded
  if (typeof ACADEMIC_DATA === "undefined") {
    console.error("ACADEMIC_DATA is not defined. Make sure data.js is loaded first.");
    return;
  }

  // --- CORE APP STATE ---
  const state = {
    currentTab: "dashboard",
    theme: localStorage.getItem("theme") || "dark",
    searchQuery: "",
    categoryFilter: "all",
    gradeFilter: "all"
  };

  // --- DOM ELEMENTS ---
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".content-section");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const themeIcon = document.getElementById("theme-icon");
  const courseSearch = document.getElementById("course-search");
  const categoryFilter = document.getElementById("category-filter");
  const gradeFilter = document.getElementById("grade-filter");
  const semestersAccordionList = document.getElementById("semesters-accordion-list");

  // Chart instances to destroy before recreating
  let growthChartInstance = null;
  let gradeChartInstance = null;
  let radarChartInstance = null;
  let creditsChartInstance = null;
  let theoryVsLabChartInstance = null;

  // --- INITIALIZE APPLICATION ---
  initTheme();
  initNavigation();
  initMetrics();
  initDashboardCharts();
  renderDetailedResults();
  initFilters();
  initAnalyticsCharts();
  renderResume();

  // --- THEME TOGGLE LOGIC ---
  function initTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    updateThemeIcon();

    themeToggleBtn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      localStorage.setItem("theme", state.theme);
      updateThemeIcon();
      
      // Re-render charts to update colors for the new theme
      recreateAllCharts();
    });
  }

  function updateThemeIcon() {
    if (state.theme === "dark") {
      themeIcon.className = "fa-solid fa-sun";
      themeToggleBtn.title = "Toggle Light Theme";
    } else {
      themeIcon.className = "fa-solid fa-moon";
      themeToggleBtn.title = "Toggle Dark Theme";
    }
  }

  function getThemeColors() {
    const isDark = state.theme === "dark";
    return {
      grid: isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)",
      text: isDark ? "#9ca3af" : "#475569",
      tooltipBg: isDark ? "rgba(15, 19, 26, 0.95)" : "rgba(255, 255, 255, 0.95)",
      tooltipBorder: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
      tooltipText: isDark ? "#f3f4f6" : "#0f172a"
    };
  }

  // --- NAVIGATION TAB TOGGLING ---
  function initNavigation() {
    navItems.forEach(item => {
      item.addEventListener("click", () => {
        const tab = item.getAttribute("data-tab");
        if (state.currentTab === tab) return;

        // Update Nav Menu UI
        navItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");

        // Toggle Content Sections
        sections.forEach(sec => {
          sec.classList.remove("active");
          if (sec.id === tab) {
            sec.classList.add("active");
          }
        });

        state.currentTab = tab;
        
        // Handle tab specific renders or animation restarts
        if (tab === "dashboard") {
          setTimeout(recreateDashboardCharts, 50);
        } else if (tab === "analytics") {
          setTimeout(recreateAnalyticsCharts, 50);
        }
      });
    });
  }

  // --- CALCULATE AND RENDER SUMMARY METRICS ---
  function initMetrics() {
    // Basic stats are hardcoded in index.html, but let's dynamic check if needed.
    // In this application, we have predefined metrics: Overall CGPA: 8.41, Credits: 160.
  }

  // --- RECREATE CHARTS ON THEME CHANGE ---
  function recreateAllCharts() {
    recreateDashboardCharts();
    recreateAnalyticsCharts();
  }

  function recreateDashboardCharts() {
    if (growthChartInstance) growthChartInstance.destroy();
    if (gradeChartInstance) gradeChartInstance.destroy();
    initDashboardCharts();
  }

  function recreateAnalyticsCharts() {
    if (radarChartInstance) radarChartInstance.destroy();
    if (creditsChartInstance) creditsChartInstance.destroy();
    if (theoryVsLabChartInstance) theoryVsLabChartInstance.destroy();
    initAnalyticsCharts();
  }

  // --- CHARTS FOR DASHBOARD OVERVIEW ---
  function initDashboardCharts() {
    const sems = ACADEMIC_DATA.semesters;
    const labels = sems.map(s => s.shortName);
    const sgpas = sems.map(s => s.sgpa);
    const cgpas = sems.map(s => s.cgpa);

    const themeColors = getThemeColors();

    // 1. SGPA vs CGPA Growth Trend (Line Chart)
    const ctxLine = document.getElementById("growthTrendChart").getContext("2d");
    
    // Gradient backgrounds
    const gradSGPA = ctxLine.createLinearGradient(0, 0, 0, 300);
    gradSGPA.addColorStop(0, "rgba(99, 102, 241, 0.25)");
    gradSGPA.addColorStop(1, "rgba(99, 102, 241, 0.0)");

    const gradCGPA = ctxLine.createLinearGradient(0, 0, 0, 300);
    gradCGPA.addColorStop(0, "rgba(6, 182, 212, 0.25)");
    gradCGPA.addColorStop(1, "rgba(6, 182, 212, 0.0)");

    growthChartInstance = new Chart(ctxLine, {
      type: "line",
      data: {
        labels: labels.map(l => `Sem ${l}`),
        datasets: [
          {
            label: "Semester SGPA",
            data: sgpas,
            borderColor: "#6366f1",
            backgroundColor: gradSGPA,
            fill: true,
            tension: 0.35,
            borderWidth: 3,
            pointBackgroundColor: "#6366f1",
            pointBorderColor: "rgba(255, 255, 255, 0.8)",
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7
          },
          {
            label: "Cumulative CGPA",
            data: cgpas,
            borderColor: "#06b6d4",
            backgroundColor: gradCGPA,
            fill: true,
            tension: 0.35,
            borderWidth: 3,
            pointBackgroundColor: "#06b6d4",
            pointBorderColor: "rgba(255, 255, 255, 0.8)",
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top",
            labels: {
              color: themeColors.text,
              font: { family: "Outfit", size: 12, weight: "500" },
              padding: 15
            }
          },
          tooltip: {
            backgroundColor: themeColors.tooltipBg,
            titleColor: themeColors.tooltipText,
            bodyColor: themeColors.tooltipText,
            borderColor: themeColors.tooltipBorder,
            borderWidth: 1,
            titleFont: { family: "Outfit", weight: "600" },
            bodyFont: { family: "Outfit" },
            padding: 10,
            cornerRadius: 8,
            displayColors: true
          }
        },
        scales: {
          x: {
            grid: { color: themeColors.grid },
            ticks: { color: themeColors.text, font: { family: "Outfit" } }
          },
          y: {
            min: 7.0,
            max: 9.5,
            grid: { color: themeColors.grid },
            ticks: { color: themeColors.text, font: { family: "Outfit" }, stepSize: 0.5 }
          }
        }
      }
    });

    // 2. Grade Distribution (Doughnut Chart)
    // Let's count letter grades
    const gradesCount = { "O": 0, "A+": 0, "A": 0, "B+": 0, "B": 0, "C": 0 };
    sems.forEach(s => {
      s.courses.forEach(c => {
        if (c.grade in gradesCount) {
          gradesCount[c.grade]++;
        }
      });
    });

    const ctxDoughnut = document.getElementById("gradeDistChart").getContext("2d");
    gradeChartInstance = new Chart(ctxDoughnut, {
      type: "doughnut",
      data: {
        labels: Object.keys(gradesCount).map(k => `Grade ${k}`),
        datasets: [{
          data: Object.values(gradesCount),
          backgroundColor: [
            "#10b981", // O (Emerald)
            "#06b6d4", // A+ (Cyan)
            "#6366f1", // A (Indigo)
            "#f59e0b", // B+ (Amber)
            "#f59e0b", // B (Yellowish)
            "#ef4444"  // C (Rose/Red)
          ],
          borderWidth: themeColors.tooltipBg === "rgba(255, 255, 255, 0.95)" ? 2 : 0,
          borderColor: themeColors.tooltipBg === "rgba(255, 255, 255, 0.95)" ? "#ffffff" : "transparent"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "right",
            labels: {
              color: themeColors.text,
              font: { family: "Outfit", size: 12 },
              boxWidth: 15,
              padding: 10
            }
          },
          tooltip: {
            backgroundColor: themeColors.tooltipBg,
            bodyColor: themeColors.tooltipText,
            borderColor: themeColors.tooltipBorder,
            borderWidth: 1,
            bodyFont: { family: "Outfit" },
            padding: 8,
            cornerRadius: 6
          }
        },
        cutout: "70%"
      }
    });
  }

  // --- CHARTS FOR ANALYTICS PAGE ---
  function initAnalyticsCharts() {
    const themeColors = getThemeColors();
    const sems = ACADEMIC_DATA.semesters;

    // 1. Radar Chart: Specialization Categories
    // Group subjects by category and compute average grade points
    const categoriesMap = {};
    sems.forEach(s => {
      s.courses.forEach(c => {
        if (c.grade === "PASS") return; // skip non-credit courses
        if (!categoriesMap[c.category]) {
          categoriesMap[c.category] = { totalPoints: 0, count: 0 };
        }
        categoriesMap[c.category].totalPoints += c.gradePoints;
        categoriesMap[c.category].count += 1;
      });
    });

    const radarLabels = Object.keys(categoriesMap);
    const radarData = radarLabels.map(cat => {
      const avg = categoriesMap[cat].totalPoints / categoriesMap[cat].count;
      return parseFloat(avg.toFixed(2));
    });

    const ctxRadar = document.getElementById("categoryRadarChart").getContext("2d");
    radarChartInstance = new Chart(ctxRadar, {
      type: "radar",
      data: {
        labels: radarLabels,
        datasets: [{
          label: "Average Grade Point (Max 10)",
          data: radarData,
          backgroundColor: "rgba(99, 102, 241, 0.2)",
          borderColor: "#6366f1",
          pointBackgroundColor: "#6366f1",
          pointBorderColor: "#fff",
          pointHoverBackgroundColor: "#fff",
          pointHoverBorderColor: "#6366f1",
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: themeColors.text, font: { family: "Outfit" } }
          },
          tooltip: {
            backgroundColor: themeColors.tooltipBg,
            bodyColor: themeColors.tooltipText,
            borderColor: themeColors.tooltipBorder,
            borderWidth: 1,
            bodyFont: { family: "Outfit" }
          }
        },
        scales: {
          r: {
            angleLines: { color: themeColors.grid },
            grid: { color: themeColors.grid },
            pointLabels: { color: themeColors.text, font: { family: "Outfit", size: 10, weight: "500" } },
            ticks: { color: themeColors.text, backdropColor: "transparent", font: { size: 10 } },
            min: 5,
            max: 10
          }
        }
      }
    });

    // 2. Bar Chart: Credit Accumulation Semester-wise
    let cumulativeCredits = 0;
    const creditsData = sems.map(s => {
      // Calculate credits in that semester
      let semCredits = s.courses.reduce((sum, c) => sum + (c.grade === "PASS" ? 0 : c.credits), 0);
      cumulativeCredits += semCredits;
      return cumulativeCredits;
    });

    const ctxBar = document.getElementById("creditsBarChart").getContext("2d");
    creditsChartInstance = new Chart(ctxBar, {
      type: "bar",
      data: {
        labels: sems.map(s => `Sem ${s.shortName}`),
        datasets: [{
          label: "Cumulative Credits",
          data: creditsData,
          backgroundColor: "rgba(6, 182, 212, 0.85)",
          hoverBackgroundColor: "#06b6d4",
          borderRadius: 8,
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: themeColors.text, font: { family: "Outfit" } }
          },
          tooltip: {
            backgroundColor: themeColors.tooltipBg,
            bodyColor: themeColors.tooltipText,
            borderColor: themeColors.tooltipBorder,
            borderWidth: 1,
            bodyFont: { family: "Outfit" }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: themeColors.text, font: { family: "Outfit" } }
          },
          y: {
            grid: { color: themeColors.grid },
            ticks: { color: themeColors.text, font: { family: "Outfit" } }
          }
        }
      }
    });

    // 3. Theory vs Lab Performance (Horizontal Bar Chart)
    let theoryPoints = 0, theoryCredits = 0;
    let labPoints = 0, labCredits = 0;

    sems.forEach(s => {
      s.courses.forEach(c => {
        if (c.grade === "PASS") return; // skip non-credit courses
        if (c.type === "Theory") {
          theoryPoints += c.gradePoints * c.credits;
          theoryCredits += c.credits;
        } else if (c.type === "Lab") {
          labPoints += c.gradePoints * c.credits;
          labCredits += c.credits;
        }
      });
    });

    const theoryGPA = theoryPoints / theoryCredits;
    const labGPA = labPoints / labCredits;

    const ctxTheoryLab = document.getElementById("theoryVsLabChart").getContext("2d");
    theoryVsLabChartInstance = new Chart(ctxTheoryLab, {
      type: "bar",
      data: {
        labels: ["Theory Course Average", "Laboratory Course Average"],
        datasets: [
          {
            label: "Average Grade Points",
            data: [theoryGPA.toFixed(2), labGPA.toFixed(2)],
            backgroundColor: ["#6366f1", "#10b981"],
            borderRadius: 6,
            maxBarThickness: 40
          }
        ]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: themeColors.tooltipBg,
            bodyColor: themeColors.tooltipText,
            borderColor: themeColors.tooltipBorder,
            borderWidth: 1,
            bodyFont: { family: "Outfit" }
          }
        },
        scales: {
          x: {
            min: 5,
            max: 10,
            grid: { color: themeColors.grid },
            ticks: { color: themeColors.text, font: { family: "Outfit" } }
          },
          y: {
            grid: { display: false },
            ticks: { color: themeColors.text, font: { family: "Outfit", weight: "600" } }
          }
        }
      }
    });
  }

  // --- FILTERS LOGIC FOR SEMESTERS VIEW ---
  function initFilters() {
    courseSearch.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      renderDetailedResults();
    });

    categoryFilter.addEventListener("change", (e) => {
      state.categoryFilter = e.target.value;
      renderDetailedResults();
    });

    gradeFilter.addEventListener("change", (e) => {
      state.gradeFilter = e.target.value;
      renderDetailedResults();
    });
  }

  // --- RENDER DETAILED SEMESTER ACCORDIONS ---
  function renderDetailedResults() {
    semestersAccordionList.innerHTML = "";
    
    // Flags to check if we are filtering
    const isFiltering = state.searchQuery !== "" || state.categoryFilter !== "all" || state.gradeFilter !== "all";

    ACADEMIC_DATA.semesters.forEach((sem, semIndex) => {
      // Filter courses
      const filteredCourses = sem.courses.filter(course => {
        const matchesSearch = course.code.toLowerCase().includes(state.searchQuery) || 
                              course.title.toLowerCase().includes(state.searchQuery);
        const matchesCategory = state.categoryFilter === "all" || course.category === state.categoryFilter;
        const matchesGrade = state.gradeFilter === "all" || course.grade === state.gradeFilter;
        return matchesSearch && matchesCategory && matchesGrade;
      });

      // If we are filtering and this semester has no matched courses, hide it
      if (isFiltering && filteredCourses.length === 0) {
        return;
      }

      // Compute stats for current semester (prefiltered/unfiltered context)
      const visibleCoursesCount = filteredCourses.length;

      // Expand accordion if filtering is active, otherwise default to collapsed/first sem open
      const isExpanded = isFiltering || semIndex === 0;

      const semRow = document.createElement("div");
      semRow.className = `sem-row ${isExpanded ? "expanded" : ""}`;
      
      let rowsHTML = "";
      filteredCourses.forEach(c => {
        // Fix spaces or special chars in grade class names
        const gradeClass = c.grade.replace("+", "-plus");
        rowsHTML += `
          <tr>
            <td><span class="course-code">${c.code}</span></td>
            <td><span class="course-title">${c.title}</span></td>
            <td><span class="grade-badge grade-${gradeClass}">${c.grade}</span></td>
            <td><strong>${c.credits.toFixed(1)}</strong></td>
            <td><span style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">${c.category}</span></td>
            <td>${c.type}</td>
          </tr>
        `;
      });

      semRow.innerHTML = `
        <div class="sem-header" data-index="${semIndex}">
          <div class="sem-title-block">
            <span class="sem-badge">${sem.shortName}</span>
            <span class="sem-name">${sem.semester}</span>
          </div>
          <div class="sem-stats">
            <div class="sem-stat-item">
              <span class="sem-stat-lbl">SGPA</span>
              <span class="sem-stat-val" style="color: var(--accent-primary);">${sem.sgpa.toFixed(2)}</span>
            </div>
            <div class="sem-stat-item">
              <span class="sem-stat-val" style="font-size: 0.9rem; color: var(--text-muted); font-weight: 500;">
                ${visibleCoursesCount} course${visibleCoursesCount !== 1 ? 's' : ''}
              </span>
            </div>
            <div class="sem-stat-item">
              <span class="sem-stat-lbl">Exam Date</span>
              <span class="sem-stat-val" style="font-size: 0.85rem; font-weight:500;">${sem.examDate}</span>
            </div>
            <i class="fa-solid fa-chevron-down sem-arrow"></i>
          </div>
        </div>
        <div class="sem-body" style="${isExpanded ? 'max-height: 1000px;' : 'max-height: 0;'}">
          <div class="sem-body-content">
            <div class="table-responsive">
              <table class="results-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Course Title</th>
                    <th>Grade</th>
                    <th>Credits</th>
                    <th>Category</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  ${rowsHTML || '<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">No matching courses found.</td></tr>'}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      semestersAccordionList.appendChild(semRow);
    });

    // Accordion Toggle Event Handling
    const headers = semestersAccordionList.querySelectorAll(".sem-header");
    headers.forEach(header => {
      header.addEventListener("click", () => {
        const row = header.parentElement;
        const body = row.querySelector(".sem-body");
        const isExpanded = row.classList.contains("expanded");

        if (isExpanded) {
          row.classList.remove("expanded");
          body.style.maxHeight = "0";
        } else {
          row.classList.add("expanded");
          body.style.maxHeight = body.scrollHeight + "px";
        }
      });
    });
  }

  // --- RENDER PROFILE / RESUME DATA ---
  function renderResume() {
    const resume = ACADEMIC_DATA.resume;

    // Set simple details
    document.getElementById("resume-name").innerText = resume.name;
    document.getElementById("resume-title").innerText = resume.title;
    document.getElementById("resume-objective").innerText = resume.objective;

    // Contact details
    const contactsContainer = document.getElementById("resume-contacts");
    contactsContainer.innerHTML = `
      <div class="contact-item">
        <i class="fa-solid fa-envelope"></i>
        <a href="mailto:${resume.contact.email}">${resume.contact.email}</a>
      </div>
      <div class="contact-item">
        <i class="fa-solid fa-phone"></i>
        <span>${resume.contact.mobile}</span>
      </div>
      <div class="contact-item">
        <i class="fa-solid fa-location-dot"></i>
        <span>${resume.contact.location}</span>
      </div>
      <div class="contact-item" style="border-top: 1px solid var(--border-color); padding-top: 0.75rem; margin-top: 0.5rem;">
        <i class="fa-brands fa-github"></i>
        <a href="${resume.contact.github}" target="_blank">github.com/rasamsanketh</a>
      </div>
      <div class="contact-item">
        <i class="fa-brands fa-linkedin"></i>
        <a href="${resume.contact.linkedin}" target="_blank">linkedin.com/in/rasam-sanketh</a>
      </div>
    `;

    // Skills
    const skillsContainer = document.getElementById("resume-skills");
    skillsContainer.innerHTML = "";
    const skillsGroups = [
      { name: "Languages", data: resume.skills.languages },
      { name: "Front-End", data: resume.skills.frontend },
      { name: "Back-End", data: resume.skills.backend },
      { name: "Databases", data: resume.skills.database },
      { name: "Tools & Platforms", data: resume.skills.tools },
      { name: "Professional", data: resume.skills.professional }
    ];

    skillsGroups.forEach(group => {
      if (!group.data || group.data.length === 0) return;

      const groupDiv = document.createElement("div");
      groupDiv.innerHTML = `
        <h4 class="skills-group-title">${group.name}</h4>
        <div class="chips-list">
          ${group.data.map(skill => `<span class="chip">${skill}</span>`).join("")}
        </div>
      `;
      skillsContainer.appendChild(groupDiv);
    });

    // Projects
    const projectsContainer = document.getElementById("resume-projects");
    projectsContainer.innerHTML = "";
    resume.projects.forEach(proj => {
      const projDiv = document.createElement("div");
      projDiv.className = "project-card";

      const linkHTML = proj.link 
        ? `<a href="${proj.link}" target="_blank" class="project-link" title="View Source Code"><i class="fa-brands fa-github"></i></a>` 
        : "";

      projDiv.innerHTML = `
        <div class="project-title-row">
          <h4 class="project-name">${proj.title}</h4>
          ${linkHTML}
        </div>
        <p class="project-description">${proj.description}</p>
        <div class="project-tech">
          ${proj.techStack.map(t => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
      `;
      projectsContainer.appendChild(projDiv);
    });

    // Experience
    const expContainer = document.getElementById("resume-experience");
    expContainer.innerHTML = "";
    resume.experience.forEach(exp => {
      const expDiv = document.createElement("div");
      expDiv.className = "timeline-item";

      const bulletPoints = exp.highlights.map(h => `<li>${h}</li>`).join("");

      expDiv.innerHTML = `
        <div class="timeline-header">
          <h4 class="timeline-title">${exp.role}</h4>
          <span class="timeline-meta">${exp.company}</span>
        </div>
        <div class="timeline-date" style="margin-bottom: 0.5rem;"><i class="fa-regular fa-calendar"></i> ${exp.duration}</div>
        <ul class="timeline-list">
          ${bulletPoints}
        </ul>
      `;
      expContainer.appendChild(expDiv);
    });

    // Education
    const eduContainer = document.getElementById("resume-education");
    eduContainer.innerHTML = "";
    resume.education.forEach(edu => {
      const eduDiv = document.createElement("div");
      eduDiv.className = "timeline-item";

      eduDiv.innerHTML = `
        <div class="timeline-header">
          <h4 class="timeline-title">${edu.degree}</h4>
          <span class="timeline-meta">${edu.score}</span>
        </div>
        <div class="timeline-date" style="margin-bottom: 0.25rem;">${edu.duration}</div>
        <div class="timeline-desc">${edu.institution}</div>
      `;
      eduContainer.appendChild(eduDiv);
    });

    // Certifications
    const certsContainer = document.getElementById("resume-certificates");
    certsContainer.innerHTML = "";
    resume.certificates.forEach(cert => {
      const certDiv = document.createElement("div");
      certDiv.className = "cert-item";
      certDiv.innerHTML = `
        <i class="fa-solid fa-award"></i>
        <div>
          <strong>${cert.name}</strong>
          <span style="font-size: 0.8rem; color: var(--text-muted); display: block;">${cert.area}</span>
        </div>
      `;
      certsContainer.appendChild(certDiv);
    });
  }

});
