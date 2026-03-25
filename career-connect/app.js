/* ============================================
   CareerConnect — Main JavaScript
   ============================================ */

// ─── Sample Data ───────────────────────────────────────
const JOBS_DATA = [
  {
    id: 1, title: "Frontend Developer Intern", company: "Google", logo: "G",
    location: "Bangalore", type: "Internship", mode: "Remote", salary: "₹25,000/mo",
    experience: "0-1 years", posted: "2 days ago", deadline: "Apr 15, 2026",
    category: "Engineering",
    color: "#4285f4",
    description: "Join Google's frontend team to build world-class user interfaces using React and modern web technologies.",
    requirements: ["Proficiency in HTML, CSS, JavaScript", "Experience with React or Vue.js", "Understanding of responsive design", "Good communication skills"],
    responsibilities: ["Develop and maintain web applications", "Collaborate with design team", "Write clean, maintainable code", "Participate in code reviews"],
    skills: ["React", "JavaScript", "CSS", "Git"]
  },
  {
    id: 2, title: "Data Analyst", company: "Microsoft", logo: "M",
    location: "Hyderabad", type: "Full-time", mode: "Hybrid", salary: "₹8-12 LPA",
    experience: "1-3 years", posted: "1 day ago", deadline: "Apr 20, 2026",
    category: "Data Science",
    color: "#00a4ef",
    description: "Analyze large datasets to derive actionable insights and drive business decisions at Microsoft.",
    requirements: ["Strong SQL skills", "Experience with Python/R", "Knowledge of data visualization tools", "Statistical analysis background"],
    responsibilities: ["Analyze business data and trends", "Create dashboards and reports", "Collaborate with stakeholders", "Present findings to leadership"],
    skills: ["Python", "SQL", "Tableau", "Excel"]
  },
  {
    id: 3, title: "UI/UX Designer", company: "Flipkart", logo: "F",
    location: "Bangalore", type: "Full-time", mode: "On-site", salary: "₹6-10 LPA",
    experience: "0-2 years", posted: "3 days ago", deadline: "Apr 18, 2026",
    category: "Design",
    color: "#f5a623",
    description: "Design beautiful and intuitive user experiences for millions of Flipkart users.",
    requirements: ["Proficiency in Figma/Sketch", "Strong portfolio", "Understanding of design systems", "User research experience"],
    responsibilities: ["Create wireframes and prototypes", "Conduct user research", "Collaborate with developers", "Maintain design system"],
    skills: ["Figma", "UI Design", "Prototyping", "Research"]
  },
  {
    id: 4, title: "Backend Developer", company: "Amazon", logo: "A",
    location: "Mumbai", type: "Full-time", mode: "Hybrid", salary: "₹12-18 LPA",
    experience: "2-4 years", posted: "5 days ago", deadline: "Apr 25, 2026",
    category: "Engineering",
    color: "#ff9900",
    description: "Build scalable microservices and APIs powering Amazon's e-commerce platform.",
    requirements: ["Strong Java/Python skills", "Experience with microservices", "Knowledge of AWS services", "Database design experience"],
    responsibilities: ["Design and build APIs", "Optimize system performance", "Write unit and integration tests", "Participate in architecture decisions"],
    skills: ["Java", "AWS", "Node.js", "MongoDB"]
  },
  {
    id: 5, title: "Marketing Intern", company: "Zomato", logo: "Z",
    location: "Delhi", type: "Internship", mode: "Remote", salary: "₹15,000/mo",
    experience: "0 years", posted: "1 day ago", deadline: "Apr 10, 2026",
    category: "Marketing",
    color: "#e23744",
    description: "Help create engaging marketing campaigns and content strategies for Zomato's brand.",
    requirements: ["Strong written communication", "Social media knowledge", "Creative thinking", "Basic analytics understanding"],
    responsibilities: ["Create social media content", "Assist in campaign planning", "Analyze marketing metrics", "Write blog posts and newsletters"],
    skills: ["Content Writing", "Social Media", "Analytics", "SEO"]
  },
  {
    id: 6, title: "Machine Learning Engineer", company: "Swiggy", logo: "S",
    location: "Bangalore", type: "Full-time", mode: "On-site", salary: "₹15-22 LPA",
    experience: "2-5 years", posted: "4 days ago", deadline: "Apr 30, 2026",
    category: "Data Science",
    color: "#fc8019",
    description: "Develop ML models to optimize delivery logistics and personalize user experience at Swiggy.",
    requirements: ["MS/PhD in CS or related field", "Experience with TensorFlow/PyTorch", "Strong mathematics background", "Publication experience preferred"],
    responsibilities: ["Build and deploy ML models", "Conduct experiments and A/B tests", "Optimize algorithms", "Research new approaches"],
    skills: ["Python", "TensorFlow", "ML", "Statistics"]
  },
  {
    id: 7, title: "Product Manager Intern", company: "Paytm", logo: "P",
    location: "Noida", type: "Internship", mode: "On-site", salary: "₹20,000/mo",
    experience: "0-1 years", posted: "6 days ago", deadline: "Apr 12, 2026",
    category: "Product",
    color: "#00baf2",
    description: "Work with cross-functional teams to define and launch new features for Paytm's fintech platform.",
    requirements: ["Strong analytical skills", "Excellent communication", "Understanding of product lifecycle", "Tech-savvy mindset"],
    responsibilities: ["Define product requirements", "Coordinate with engineering", "Analyze user feedback", "Track product metrics"],
    skills: ["Product Strategy", "Analytics", "Communication", "Agile"]
  },
  {
    id: 8, title: "DevOps Engineer", company: "Infosys", logo: "I",
    location: "Pune", type: "Full-time", mode: "Hybrid", salary: "₹8-14 LPA",
    experience: "1-3 years", posted: "2 days ago", deadline: "Apr 22, 2026",
    category: "Engineering",
    color: "#007cc3",
    description: "Automate CI/CD pipelines and manage cloud infrastructure for enterprise clients.",
    requirements: ["Experience with Docker/Kubernetes", "CI/CD pipeline knowledge", "Linux administration", "Scripting skills"],
    responsibilities: ["Manage cloud infrastructure", "Automate deployment processes", "Monitor system health", "Implement security best practices"],
    skills: ["Docker", "Kubernetes", "AWS", "Linux"]
  },
  {
    id: 9, title: "Content Writer", company: "Unacademy", logo: "U",
    location: "Remote", type: "Internship", mode: "Remote", salary: "₹12,000/mo",
    experience: "0 years", posted: "1 day ago", deadline: "Apr 8, 2026",
    category: "Marketing",
    color: "#08bd80",
    description: "Create educational content and blog posts for one of India's leading edtech platforms.",
    requirements: ["Excellent writing skills in English", "Interest in education sector", "Research abilities", "Basic SEO knowledge"],
    responsibilities: ["Write educational articles", "Edit and proofread content", "Research trending topics", "Optimize content for SEO"],
    skills: ["Writing", "Research", "SEO", "Editing"]
  },
  {
    id: 10, title: "Android Developer", company: "PhonePe", logo: "P",
    location: "Bangalore", type: "Full-time", mode: "On-site", salary: "₹10-16 LPA",
    experience: "1-3 years", posted: "3 days ago", deadline: "Apr 28, 2026",
    category: "Engineering",
    color: "#5f259f",
    description: "Build and improve PhonePe's Android app used by 400M+ users.",
    requirements: ["Strong Kotlin/Java skills", "Android SDK experience", "Knowledge of MVVM architecture", "Performance optimization skills"],
    responsibilities: ["Develop new app features", "Fix bugs and optimize performance", "Write unit tests", "Collaborate with cross-functional teams"],
    skills: ["Kotlin", "Android", "MVVM", "Firebase"]
  },
  {
    id: 11, title: "Cybersecurity Analyst", company: "TCS", logo: "T",
    location: "Chennai", type: "Full-time", mode: "On-site", salary: "₹7-11 LPA",
    experience: "1-2 years", posted: "4 days ago", deadline: "May 1, 2026",
    category: "Engineering",
    color: "#0076a8",
    description: "Protect enterprise systems and networks from security threats and vulnerabilities.",
    requirements: ["Knowledge of network security", "SIEM tool experience", "Security certifications preferred", "Analytical mindset"],
    responsibilities: ["Monitor security alerts", "Conduct vulnerability assessments", "Respond to security incidents", "Implement security policies"],
    skills: ["Network Security", "SIEM", "Ethical Hacking", "Firewall"]
  },
  {
    id: 12, title: "Graphic Design Intern", company: "Canva", logo: "C",
    location: "Remote", type: "Internship", mode: "Remote", salary: "₹18,000/mo",
    experience: "0 years", posted: "2 days ago", deadline: "Apr 14, 2026",
    category: "Design",
    color: "#00c4cc",
    description: "Create stunning visual designs and assets for Canva's marketing campaigns.",
    requirements: ["Proficiency in Adobe Creative Suite", "Strong visual design skills", "Creative portfolio", "Attention to detail"],
    responsibilities: ["Design marketing materials", "Create social media graphics", "Adapt designs for multiple formats", "Collaborate with marketing team"],
    skills: ["Photoshop", "Illustrator", "Visual Design", "Branding"]
  }
];

const COMPANIES = [
  { name: "Google", logo: "G", color: "#4285f4", openings: 24 },
  { name: "Microsoft", logo: "M", color: "#00a4ef", openings: 18 },
  { name: "Amazon", logo: "A", color: "#ff9900", openings: 31 },
  { name: "Flipkart", logo: "F", color: "#f5a623", openings: 15 },
  { name: "Swiggy", logo: "S", color: "#fc8019", openings: 12 },
  { name: "Paytm", logo: "P", color: "#00baf2", openings: 9 },
  { name: "Infosys", logo: "I", color: "#007cc3", openings: 42 },
  { name: "TCS", logo: "T", color: "#0076a8", openings: 38 }
];

const TESTIMONIALS = [
  {
    text: "CareerConnect helped me land my dream internship at Google! The platform made it super easy to find and apply for relevant opportunities.",
    name: "Priya Sharma", role: "SDE Intern at Google", initials: "PS"
  },
  {
    text: "As a recruiter, I love how easy it is to post jobs and find qualified candidates. The filtering system is excellent!",
    name: "Rajesh Kumar", role: "HR Manager at Flipkart", initials: "RK"
  },
  {
    text: "I went from zero job offers to multiple interviews within two weeks of creating my profile on CareerConnect. Highly recommended!",
    name: "Ananya Patel", role: "Data Analyst at Microsoft", initials: "AP"
  }
];

// ─── Utility Functions ─────────────────────────────────

function getFromStorage(key, fallback = null) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
}

function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i> ${message}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(80px)'; setTimeout(() => toast.remove(), 400); }, 3500);
}

function getCurrentUser() {
  return getFromStorage('cc_currentUser');
}

function isLoggedIn() {
  return !!getCurrentUser();
}

// ─── Navigation ────────────────────────────────────────

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  // Scroll effect
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Mobile toggle
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  updateAuthButtons();
}

function updateAuthButtons() {
  const authContainer = document.querySelector('.nav-auth');
  if (!authContainer) return;
  const user = getCurrentUser();
  if (user) {
    const dashLink = user.type === 'recruiter' ? 'recruiter-dashboard.html' : 'student-dashboard.html';
    authContainer.innerHTML = `
      <a href="${dashLink}" class="btn btn-sm btn-primary"><i class="fas fa-user"></i> Dashboard</a>
      <button class="btn btn-sm btn-outline" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</button>
    `;
  }
}

function logout() {
  localStorage.removeItem('cc_currentUser');
  showToast('Logged out successfully');
  setTimeout(() => window.location.href = 'index.html', 800);
}

// ─── Animations ────────────────────────────────────────

function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in, .slide-left, .slide-right').forEach(el => observer.observe(el));
}

// ─── FAQ Accordion ─────────────────────────────────────

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}

// ─── Search & Filter (Jobs Page) ───────────────────────

function initJobSearch() {
  const searchInput = document.getElementById('jobSearchInput');
  const locationFilter = document.getElementById('locationFilter');
  const typeFilters = document.querySelectorAll('input[name="jobType"]');
  const modeFilters = document.querySelectorAll('input[name="jobMode"]');
  const categoryFilters = document.querySelectorAll('input[name="jobCategory"]');
  const resultsContainer = document.getElementById('jobResults');
  const countEl = document.getElementById('jobCount');

  if (!resultsContainer) return;

  function filterJobs() {
    let filtered = [...JOBS_DATA];

    // Search
    const query = searchInput?.value?.toLowerCase() || '';
    if (query) {
      filtered = filtered.filter(j =>
        j.title.toLowerCase().includes(query) ||
        j.company.toLowerCase().includes(query) ||
        j.skills.some(s => s.toLowerCase().includes(query))
      );
    }

    // Location
    const loc = locationFilter?.value || '';
    if (loc) filtered = filtered.filter(j => j.location === loc);

    // Type checkboxes
    const selectedTypes = [...(typeFilters || [])].filter(c => c.checked).map(c => c.value);
    if (selectedTypes.length) filtered = filtered.filter(j => selectedTypes.includes(j.type));

    // Mode checkboxes
    const selectedModes = [...(modeFilters || [])].filter(c => c.checked).map(c => c.value);
    if (selectedModes.length) filtered = filtered.filter(j => selectedModes.includes(j.mode));

    // Category checkboxes
    const selectedCats = [...(categoryFilters || [])].filter(c => c.checked).map(c => c.value);
    if (selectedCats.length) filtered = filtered.filter(j => selectedCats.includes(j.category));

    renderJobCards(filtered, resultsContainer);
    if (countEl) countEl.textContent = filtered.length;
  }

  searchInput?.addEventListener('input', filterJobs);
  locationFilter?.addEventListener('change', filterJobs);
  typeFilters?.forEach(c => c.addEventListener('change', filterJobs));
  modeFilters?.forEach(c => c.addEventListener('change', filterJobs));
  categoryFilters?.forEach(c => c.addEventListener('change', filterJobs));

  filterJobs();
}

function renderJobCards(jobs, container) {
  if (!container) return;
  if (jobs.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:60px 20px;grid-column:1/-1">
        <i class="fas fa-search" style="font-size:3rem;color:var(--gray-300);margin-bottom:16px"></i>
        <h3 style="color:var(--gray-500);margin-bottom:8px">No jobs found</h3>
        <p>Try adjusting your filters or search query</p>
      </div>`;
    return;
  }
  container.innerHTML = jobs.map(job => `
    <a href="job-details.html?id=${job.id}" class="job-card">
      <div class="company-logo" style="background:${job.color}15;color:${job.color}">
        <i class="fas fa-building"></i>
      </div>
      <div class="job-info" style="flex:1">
        <h4>${job.title}</h4>
        <p class="job-company">${job.company}</p>
        <div class="job-meta">
          <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
          <span><i class="fas fa-clock"></i> ${job.posted}</span>
          <span><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
        </div>
        <div class="job-tags">
          <span class="badge badge-blue">${job.type}</span>
          <span class="badge badge-green">${job.mode}</span>
          <span class="badge badge-gray">${job.experience}</span>
        </div>
      </div>
    </a>
  `).join('');
}

// ─── Home Page Functions ───────────────────────────────

function initHomePage() {
  const featuredContainer = document.getElementById('featuredJobs');
  const internshipsContainer = document.getElementById('featuredInternships');
  const companiesContainer = document.getElementById('companiesGrid');
  const testimonialsContainer = document.getElementById('testimonialsGrid');

  // Featured Jobs (first 4 full-time)
  if (featuredContainer) {
    const featured = JOBS_DATA.filter(j => j.type === 'Full-time').slice(0, 4);
    renderJobCards(featured, featuredContainer);
  }

  // Featured Internships
  if (internshipsContainer) {
    const internships = JOBS_DATA.filter(j => j.type === 'Internship').slice(0, 4);
    renderJobCards(internships, internshipsContainer);
  }

  // Companies
  if (companiesContainer) {
    companiesContainer.innerHTML = COMPANIES.map(c => `
      <div class="company-card fade-in">
        <div class="company-icon" style="background:${c.color}15;color:${c.color}">
          <i class="fas fa-building"></i>
        </div>
        <h4>${c.name}</h4>
        <p>${c.openings} open positions</p>
      </div>
    `).join('');
  }

  // Testimonials
  if (testimonialsContainer) {
    testimonialsContainer.innerHTML = TESTIMONIALS.map(t => `
      <div class="testimonial-card fade-in">
        <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.initials}</div>
          <div class="author-info">
            <h4>${t.name}</h4>
            <p>${t.role}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Home search bar
  const heroSearchBtn = document.getElementById('heroSearchBtn');
  if (heroSearchBtn) {
    heroSearchBtn.addEventListener('click', () => {
      const q = document.getElementById('heroSearchInput')?.value || '';
      const loc = document.getElementById('heroLocationSelect')?.value || '';
      window.location.href = `jobs.html?q=${encodeURIComponent(q)}&location=${encodeURIComponent(loc)}`;
    });
  }
}

// ─── Job Details Page ──────────────────────────────────

function initJobDetails() {
  const params = new URLSearchParams(window.location.search);
  const jobId = parseInt(params.get('id'));
  const job = JOBS_DATA.find(j => j.id === jobId);
  if (!job) {
    document.querySelector('.job-details-page .container').innerHTML =
      '<div style="text-align:center;padding:80px 0"><h2>Job not found</h2><p>The job you\'re looking for doesn\'t exist.</p><a href="jobs.html" class="btn btn-primary" style="margin-top:20px">Browse Jobs</a></div>';
    return;
  }

  // Populate page
  document.getElementById('jdTitle').textContent = job.title;
  document.getElementById('jdCompany').textContent = job.company;
  document.getElementById('jdLogo').innerHTML = `<i class="fas fa-building"></i>`;
  document.getElementById('jdLogo').style.background = job.color + '15';
  document.getElementById('jdLogo').style.color = job.color;
  document.getElementById('jdDesc').textContent = job.description;
  document.getElementById('jdLocation').textContent = job.location;
  document.getElementById('jdType').textContent = job.type;
  document.getElementById('jdMode').textContent = job.mode;
  document.getElementById('jdSalary').textContent = job.salary;
  document.getElementById('jdExperience').textContent = job.experience;
  document.getElementById('jdDeadline').textContent = job.deadline;
  document.getElementById('jdPosted').textContent = job.posted;

  const reqList = document.getElementById('jdRequirements');
  reqList.innerHTML = job.requirements.map(r => `<li>${r}</li>`).join('');
  const respList = document.getElementById('jdResponsibilities');
  respList.innerHTML = job.responsibilities.map(r => `<li>${r}</li>`).join('');
  const skillsDiv = document.getElementById('jdSkills');
  skillsDiv.innerHTML = job.skills.map(s => `<span class="badge badge-blue">${s}</span>`).join(' ');

  // Apply button
  const applyBtn = document.getElementById('applyBtn');
  applyBtn?.addEventListener('click', () => {
    if (!isLoggedIn()) {
      showToast('Please login to apply', 'error');
      setTimeout(() => window.location.href = 'login.html', 1000);
      return;
    }
    const user = getCurrentUser();
    if (user.type === 'recruiter') {
      showToast('Recruiters cannot apply for jobs', 'error');
      return;
    }
    document.getElementById('applyModal').classList.add('active');
    document.getElementById('applyJobTitle').textContent = job.title;
  });

  // Close modal
  document.getElementById('closeApplyModal')?.addEventListener('click', () => {
    document.getElementById('applyModal').classList.remove('active');
  });

  // Submit application
  document.getElementById('applicationForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const applications = getFromStorage('cc_applications', []);
    const user = getCurrentUser();
    applications.push({
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      userId: user.email,
      userName: user.name,
      coverLetter: document.getElementById('coverLetter')?.value || '',
      appliedDate: new Date().toLocaleDateString(),
      status: 'Applied'
    });
    saveToStorage('cc_applications', applications);
    document.getElementById('applyModal').classList.remove('active');
    showToast(`Application submitted for ${job.title}!`);
    applyBtn.disabled = true;
    applyBtn.textContent = 'Applied ✓';
    applyBtn.style.background = 'var(--success)';

    // Simulate email notification
    setTimeout(() => showToast('Email confirmation sent to ' + user.email, 'info'), 1500);
  });

  // Check if already applied
  const user = getCurrentUser();
  if (user) {
    const applications = getFromStorage('cc_applications', []);
    const alreadyApplied = applications.some(a => a.jobId === job.id && a.userId === user.email);
    if (alreadyApplied) {
      applyBtn.disabled = true;
      applyBtn.textContent = 'Applied ✓';
      applyBtn.style.background = 'var(--success)';
    }
  }

  // Similar jobs
  const similarContainer = document.getElementById('similarJobs');
  if (similarContainer) {
    const similar = JOBS_DATA.filter(j => j.category === job.category && j.id !== job.id).slice(0, 3);
    renderJobCards(similar, similarContainer);
  }
}

// ─── Auth (Login/Register) ─────────────────────────────

function initAuth() {
  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');
  const loginForm = document.getElementById('loginFormSection');
  const registerForm = document.getElementById('registerFormSection');
  const studentToggle = document.getElementById('studentToggle');
  const recruiterToggle = document.getElementById('recruiterToggle');

  loginTab?.addEventListener('click', () => {
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
  });

  registerTab?.addEventListener('click', () => {
    registerTab.classList.add('active');
    loginTab.classList.remove('active');
    registerForm.style.display = 'block';
    loginForm.style.display = 'none';
  });

  studentToggle?.addEventListener('click', () => {
    studentToggle.classList.add('active');
    recruiterToggle.classList.remove('active');
    document.getElementById('userTypeField').value = 'student';
    document.getElementById('regCollegeGroup').style.display = 'block';
    document.getElementById('regCompanyGroup').style.display = 'none';
  });

  recruiterToggle?.addEventListener('click', () => {
    recruiterToggle.classList.add('active');
    studentToggle.classList.remove('active');
    document.getElementById('userTypeField').value = 'recruiter';
    document.getElementById('regCollegeGroup').style.display = 'none';
    document.getElementById('regCompanyGroup').style.display = 'block';
  });

  // Login
  document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const users = getFromStorage('cc_users', []);
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      saveToStorage('cc_currentUser', user);
      showToast(`Welcome back, ${user.name}!`);
      const dest = user.type === 'recruiter' ? 'recruiter-dashboard.html' : 'student-dashboard.html';
      setTimeout(() => window.location.href = dest, 800);
    } else {
      showToast('Invalid email or password', 'error');
    }
  });

  // Register
  document.getElementById('registerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const type = document.getElementById('userTypeField').value;
    const college = document.getElementById('regCollege')?.value || '';
    const company = document.getElementById('regCompany')?.value || '';

    const users = getFromStorage('cc_users', []);
    if (users.some(u => u.email === email)) {
      showToast('Email already registered', 'error');
      return;
    }

    const newUser = { name, email, password, type, college, company, createdAt: new Date().toISOString() };
    users.push(newUser);
    saveToStorage('cc_users', users);
    saveToStorage('cc_currentUser', newUser);
    showToast('Registration successful!');
    const dest = type === 'recruiter' ? 'recruiter-dashboard.html' : 'student-dashboard.html';
    setTimeout(() => window.location.href = dest, 800);
  });
}

// ─── Student Dashboard ─────────────────────────────────

function initStudentDashboard() {
  const user = getCurrentUser();
  if (!user || user.type !== 'student') {
    window.location.href = 'login.html';
    return;
  }

  // Profile display
  document.getElementById('sdName').textContent = user.name;
  document.getElementById('sdEmail').textContent = user.email;
  document.getElementById('sdInitials').textContent = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
  document.getElementById('sdCollege').textContent = user.college || 'Not specified';

  // Tab navigation
  const tabs = document.querySelectorAll('.sidebar-nav a[data-tab]');
  const sections = document.querySelectorAll('.dash-section');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      sections.forEach(s => s.style.display = 'none');
      document.getElementById(tab.dataset.tab).style.display = 'block';
    });
  });

  // Applied jobs
  const applications = getFromStorage('cc_applications', []).filter(a => a.userId === user.email);
  document.getElementById('appliedCount').textContent = applications.length;
  const tbody = document.getElementById('appliedJobsBody');
  if (tbody) {
    if (applications.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--gray-400)">No applications yet</td></tr>';
    } else {
      tbody.innerHTML = applications.map(a => `
        <tr>
          <td><strong>${a.jobTitle}</strong></td>
          <td>${a.company}</td>
          <td>${a.appliedDate}</td>
          <td><span class="badge badge-blue">${a.status}</span></td>
          <td><a href="job-details.html?id=${a.jobId}" class="btn btn-sm btn-outline">View</a></td>
        </tr>
      `).join('');
    }
  }

  // Profile form
  document.getElementById('profileForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    user.name = document.getElementById('editName').value || user.name;
    user.phone = document.getElementById('editPhone').value || '';
    user.college = document.getElementById('editCollege').value || user.college;
    user.skills = document.getElementById('editSkills').value || '';
    user.bio = document.getElementById('editBio').value || '';
    saveToStorage('cc_currentUser', user);
    const users = getFromStorage('cc_users', []);
    const idx = users.findIndex(u => u.email === user.email);
    if (idx >= 0) { users[idx] = user; saveToStorage('cc_users', users); }
    showToast('Profile updated successfully!');
  });

  // Pre-fill profile form
  document.getElementById('editName').value = user.name || '';
  document.getElementById('editPhone').value = user.phone || '';
  document.getElementById('editCollege').value = user.college || '';
  document.getElementById('editSkills').value = user.skills || '';
  document.getElementById('editBio').value = user.bio || '';

  // Resume upload
  const resumeUpload = document.getElementById('resumeUpload');
  const resumeInput = document.getElementById('resumeInput');
  const resumeStatus = document.getElementById('resumeStatus');

  resumeUpload?.addEventListener('click', () => resumeInput?.click());
  resumeUpload?.addEventListener('dragover', (e) => { e.preventDefault(); resumeUpload.style.borderColor = 'var(--primary)'; });
  resumeUpload?.addEventListener('dragleave', () => { resumeUpload.style.borderColor = 'var(--gray-300)'; });
  resumeUpload?.addEventListener('drop', (e) => {
    e.preventDefault();
    resumeUpload.style.borderColor = 'var(--gray-300)';
    handleResumeFile(e.dataTransfer.files[0]);
  });
  resumeInput?.addEventListener('change', (e) => {
    if (e.target.files[0]) handleResumeFile(e.target.files[0]);
  });

  function handleResumeFile(file) {
    if (!file) return;
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      showToast('Please upload a PDF or Word document', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('File size must be under 5MB', 'error');
      return;
    }
    user.resume = file.name;
    saveToStorage('cc_currentUser', user);
    resumeStatus.innerHTML = `<i class="fas fa-file-pdf" style="color:var(--danger);margin-right:8px"></i> ${file.name} <span class="badge badge-green" style="margin-left:8px">Uploaded</span>`;
    showToast('Resume uploaded successfully!');
  }

  if (user.resume) {
    resumeStatus.innerHTML = `<i class="fas fa-file-pdf" style="color:var(--danger);margin-right:8px"></i> ${user.resume} <span class="badge badge-green" style="margin-left:8px">Uploaded</span>`;
  }

  // Stats
  document.getElementById('savedCount').textContent = getFromStorage('cc_savedJobs', []).length;
  document.getElementById('viewedCount').textContent = Math.floor(Math.random() * 20) + 5;
}

// ─── Recruiter Dashboard ───────────────────────────────

function initRecruiterDashboard() {
  const user = getCurrentUser();
  if (!user || user.type !== 'recruiter') {
    window.location.href = 'login.html';
    return;
  }

  document.getElementById('rdName').textContent = user.name;
  document.getElementById('rdEmail').textContent = user.email;
  document.getElementById('rdInitials').textContent = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
  document.getElementById('rdCompany').textContent = user.company || 'Not specified';

  // Tab navigation
  const tabs = document.querySelectorAll('.sidebar-nav a[data-tab]');
  const sections = document.querySelectorAll('.dash-section');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      sections.forEach(s => s.style.display = 'none');
      document.getElementById(tab.dataset.tab).style.display = 'block';
    });
  });

  // Load posted jobs
  const postedJobs = getFromStorage('cc_postedJobs', []).filter(j => j.postedBy === user.email);
  const allApplications = getFromStorage('cc_applications', []);

  document.getElementById('postedCount').textContent = postedJobs.length;
  document.getElementById('applicantCount').textContent = allApplications.filter(a => postedJobs.some(j => j.id === a.jobId)).length;
  document.getElementById('activeCount').textContent = postedJobs.length;

  // Render posted jobs table
  const jobsTbody = document.getElementById('postedJobsBody');
  if (jobsTbody) {
    if (postedJobs.length === 0) {
      jobsTbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--gray-400)">No jobs posted yet</td></tr>';
    } else {
      jobsTbody.innerHTML = postedJobs.map(j => {
        const appCount = allApplications.filter(a => a.jobId === j.id).length;
        return `
          <tr>
            <td><strong>${j.title}</strong></td>
            <td>${j.type}</td>
            <td>${j.postedDate}</td>
            <td>${appCount} applicants</td>
            <td><span class="badge badge-green">Active</span></td>
          </tr>`;
      }).join('');
    }
  }

  // Render applicants
  const appTbody = document.getElementById('applicantsBody');
  if (appTbody) {
    const myApplicants = allApplications.filter(a => postedJobs.some(j => j.id === a.jobId));
    if (myApplicants.length === 0) {
      appTbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--gray-400)">No applicants yet</td></tr>';
    } else {
      appTbody.innerHTML = myApplicants.map(a => `
        <tr>
          <td><strong>${a.userName}</strong></td>
          <td>${a.jobTitle}</td>
          <td>${a.appliedDate}</td>
          <td><span class="badge badge-blue">${a.status}</span></td>
          <td>
            <button class="btn btn-sm btn-primary" onclick="updateAppStatus('${a.userId}', ${a.jobId}, 'Shortlisted')">Shortlist</button>
            <button class="btn btn-sm btn-outline" onclick="updateAppStatus('${a.userId}', ${a.jobId}, 'Rejected')">Reject</button>
          </td>
        </tr>
      `).join('');
    }
  }

  // Post job form
  document.getElementById('postJobForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const postedJobs = getFromStorage('cc_postedJobs', []);
    const newJob = {
      id: Date.now(),
      title: document.getElementById('pjTitle').value,
      company: user.company || 'Company',
      location: document.getElementById('pjLocation').value,
      type: document.getElementById('pjType').value,
      mode: document.getElementById('pjMode').value,
      salary: document.getElementById('pjSalary').value,
      experience: document.getElementById('pjExperience').value,
      description: document.getElementById('pjDescription').value,
      requirements: document.getElementById('pjRequirements').value.split('\n').filter(Boolean),
      responsibilities: document.getElementById('pjResponsibilities').value.split('\n').filter(Boolean),
      skills: document.getElementById('pjSkills').value.split(',').map(s => s.trim()).filter(Boolean),
      category: document.getElementById('pjCategory').value,
      postedBy: user.email,
      postedDate: new Date().toLocaleDateString(),
      posted: 'Just now',
      deadline: document.getElementById('pjDeadline').value,
      logo: user.company?.[0] || 'C',
      color: '#2563eb'
    };
    postedJobs.push(newJob);
    saveToStorage('cc_postedJobs', postedJobs);

    // Add to main JOBS_DATA for session
    JOBS_DATA.push(newJob);

    showToast('Job posted successfully!');
    e.target.reset();
    setTimeout(() => location.reload(), 800);
  });
}

function updateAppStatus(userId, jobId, status) {
  const apps = getFromStorage('cc_applications', []);
  const app = apps.find(a => a.userId === userId && a.jobId === jobId);
  if (app) {
    app.status = status;
    saveToStorage('cc_applications', apps);
    showToast(`Application ${status.toLowerCase()}!`);
    setTimeout(() => location.reload(), 600);
  }
}

// ─── Contact Form ──────────────────────────────────────

function initContactForm() {
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent! We\'ll get back to you soon.');
    e.target.reset();
  });
}

// ─── Counter Animation ─────────────────────────────────

function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
    }, 16);
  });
}

// ─── Init on DOM Ready ─────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAnimations();
  initFAQ();

  // Page-specific inits
  const page = document.body.dataset.page;
  switch (page) {
    case 'home': initHomePage(); animateCounters(); break;
    case 'jobs': initJobSearch(); break;
    case 'job-details': initJobDetails(); break;
    case 'auth': initAuth(); break;
    case 'student-dashboard': initStudentDashboard(); break;
    case 'recruiter-dashboard': initRecruiterDashboard(); break;
    case 'contact': initContactForm(); break;
  }

  // Preload URL params on jobs page
  if (page === 'jobs') {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    const loc = params.get('location');
    if (q) document.getElementById('jobSearchInput').value = q;
    if (loc) document.getElementById('locationFilter').value = loc;
    initJobSearch();
  }
});
