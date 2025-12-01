/* Unified script for all pages - navbar, reveal, modals, counters, and dashboard */

document.addEventListener('DOMContentLoaded', () => {
  // NAVIGATION (hamburger)
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  function toggleNav() {
    if (!hamburger || !navMenu) return;
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('nav-open');
  }

  if (hamburger) hamburger.addEventListener('click', (e) => { e.stopPropagation(); toggleNav(); });
  document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
    if (navMenu) navMenu.classList.remove('active');
    if (hamburger) hamburger.classList.remove('active');
    document.body.classList.remove('nav-open');
  }));

  document.addEventListener('click', (e) => {
    if (!navMenu || !hamburger) return;
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
      document.body.classList.remove('nav-open');
    }
  });

  // REVEAL ON SCROLL - show all reveal elements immediately
  const revealElements = () => {
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('active');
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        // Already visible, no change needed
      }
    });
  };

  window.addEventListener('scroll', revealElements);
  window.addEventListener('load', revealElements);
  revealElements(); // Run immediately on DOMContentLoaded

  // VIDEO MODAL
  const modal = document.getElementById('videoModal');
  const openBtn = document.getElementById('openVideo');
  const closeBtn = document.getElementById('closeVideo');
  const videoFrame = document.getElementById('videoFrame');

  if (openBtn && modal && videoFrame) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('show');
      videoFrame.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
    });
  }

  if (closeBtn && modal && videoFrame) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('show');
      videoFrame.src = '';
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target === modal) { modal.classList.remove('show'); videoFrame && (videoFrame.src = ''); } });
  }

  // SLIDER (defensive)
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  let slideIndex = 0;

  function showSlide(i) {
    if (!slides.length) return;
    slideIndex = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('active', idx === slideIndex));
    dots.forEach((d, idx) => d.classList.toggle('active', idx === slideIndex));
  }

  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(slideIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(slideIndex + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => showSlide(i)));
  showSlide(0);

  // NEWSLETTER FORM (id 'newsletter')
  const newsletterForm = document.getElementById('newsletter');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => { e.preventDefault(); alert('Subscribed successfully!'); });
  }

  // COUNTERS (handle .big, .big-inline, and .num classes)
  function animateCounter(el) {
    const target = Number(el.dataset.target) || 0;
    let count = 0;
    const step = Math.max(1, Math.floor(target / 100));
    function update() {
      count += step;
      if (count > target) count = target;
      el.textContent = count.toLocaleString();
      if (count < target) requestAnimationFrame(update);
    }
    update();
  }
  document.querySelectorAll('.big, .big-inline, .num').forEach(el => animateCounter(el));

  // ===== DASHBOARD CODE =====
  // ---------- Data (from your React arrays) ----------
  const donationData = [
    { month: 'Jan', donations: 120000, donors: 850 },
    { month: 'Feb', donations: 145000, donors: 920 },
    { month: 'Mar', donations: 180000, donors: 1100 },
    { month: 'Apr', donations: 165000, donors: 980 },
    { month: 'May', donations: 210000, donors: 1250 },
    { month: 'Jun', donations: 195000, donors: 1180 },
    { month: 'Jul', donations: 230000, donors: 1350 },
    { month: 'Aug', donations: 245000, donors: 1420 },
    { month: 'Sep', donations: 220000, donors: 1300 },
    { month: 'Oct', donations: 280000, donors: 1550 },
    { month: 'Nov', donations: 310000, donors: 1680 },
    { month: 'Dec', donations: 350000, donors: 1850 }
  ];

  const categoryData = [
    { name: 'Education', value: 35, color: '#059669' },
    { name: 'Healthcare', value: 25, color: '#F97316' },
    { name: 'Clean Water', value: 20, color: '#3B82F6' },
    { name: 'Food Security', value: 12, color: '#8B5CF6' },
    { name: 'Other', value: 8, color: '#EC4899' }
  ];

  const projectProgress = [
    { name: 'School Construction - Kenya', progress: 85, raised: 425000, goal: 500000 },
    { name: 'Medical Camp - India', progress: 92, raised: 184000, goal: 200000 },
    { name: 'Water Wells - Ethiopia', progress: 67, raised: 201000, goal: 300000 },
    { name: 'Food Program - Guatemala', progress: 45, raised: 90000, goal: 200000 }
  ];

  const recentDonations = [
    { donor: 'Sarah Johnson', amount: 5000, project: 'Education Fund', time: '2 hours ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
    { donor: 'Michael Chen', amount: 2500, project: 'Healthcare Initiative', time: '4 hours ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
    { donor: 'Corporate Partner Inc.', amount: 25000, project: 'Clean Water Project', time: '6 hours ago', avatar: null },
    { donor: 'Anonymous', amount: 1000, project: 'General Fund', time: '8 hours ago', avatar: null },
    { donor: 'Emily Rodriguez', amount: 750, project: 'Food Security', time: '12 hours ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100' }
  ];

  const impactMetrics = [
    { label: 'Children Educated', value: 12500, emoji: '🏆' },
    { label: 'Medical Treatments', value: 8750, emoji: '❤️' },
    { label: 'Clean Water Access', value: 15000, emoji: '🌍' },
    { label: 'Meals Provided', value: 45000, emoji: '⚡' }
  ];

  // ---------- Build charts (Chart.js) ----------
  function buildDonationChart(){
    const ctx = document.getElementById('donationChart');
    if (!ctx) return;
    const labels = donationData.map(d => d.month);
    const data = donationData.map(d => d.donations);

    new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Donations ($)',
          data,
          borderColor: '#059669',
          backgroundColor: (context) => {
            const gradient = context.chart.ctx.createLinearGradient(0,0,0,300);
            gradient.addColorStop(0, 'rgba(5,150,105,0.28)');
            gradient.addColorStop(1, 'rgba(5,150,105,0)');
            return gradient;
          },
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          pointHoverRadius: 6
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: { legend:{ display:false }, tooltip:{ mode:'index' } },
        scales: {
          x: { grid:{ display:false } },
          y: { ticks:{ callback: v => '$' + (v/1000) + 'k' } }
        }
      }
    });
  }

  function buildCategoryChart(){
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;
    const labels = categoryData.map(c => c.name);
    const data = categoryData.map(c => c.value);
    const colors = categoryData.map(c => c.color);

    new Chart(ctx, {
      type: 'doughnut',
      data: { labels, datasets:[{ data, backgroundColor: colors, hoverOffset:8 }] },
      options:{
        maintainAspectRatio:false,
        plugins:{ legend:{ display:false }, tooltip:{ callbacks:{ label: (ctx)=> `${ctx.label}: ${ctx.parsed}%` } } }
      }
    });

    const legend = document.getElementById('categoryLegend');
    if (legend) {
      legend.innerHTML = '';
      categoryData.forEach(c=>{
        const div = document.createElement('div');
        div.className = 'item';
        div.innerHTML = `<span style="width:12px;height:12px;background:${c.color};display:inline-block;border-radius:3px"></span> <span style="margin-left:6px">${c.name}</span>`;
        legend.appendChild(div);
      });
    }
  }

  function buildProjects(){
    const el = document.getElementById('projectsList');
    if (!el) return;
    el.innerHTML = '';
    projectProgress.forEach(p=>{
      const row = document.createElement('div');
      row.className = 'project-row reveal';
      row.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div style="font-weight:700">${p.name}</div>
          <div style="color:var(--muted)">${p.progress}%</div>
        </div>
        <div class="progress-wrap"><div class="progress-bar" style="width:0%" data-target="${p.progress}"></div></div>
        <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:13px;color:#6b7280">
          <div>$${p.raised.toLocaleString()} raised</div><div>Goal: $${p.goal.toLocaleString()}</div>
        </div>
      `;
      el.appendChild(row);
    });
  }

  function buildRecent(){
    const el = document.getElementById('recentList');
    if (!el) return;
    el.innerHTML = '';
    recentDonations.forEach(d=>{
      const div = document.createElement('div');
      div.className = 'recent-item reveal';
      div.innerHTML = `
        <div class="recent-avatar">${d.avatar ? `<img src="${d.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover" alt="">` : '<span>🤝</span>'}</div>
        <div class="recent-meta"><div style="font-weight:700">${d.donor}</div><div style="font-size:13px;color:#6b7280">${d.project}</div></div>
        <div style="text-align:right"><div class="recent-amt">$${d.amount.toLocaleString()}</div><div style="font-size:12px;color:#94a3b8">${d.time}</div></div>
      `;
      el.appendChild(div);
    });
  }

  function buildImpact(){
    const el = document.getElementById('impactGrid');
    if (!el) return;
    el.innerHTML = '';
    impactMetrics.forEach(m=>{
      const div = document.createElement('div');
      div.className = 'metric reveal';
      div.style.background = 'linear-gradient(90deg,#059669,#10b981)';
      div.innerHTML = `<div style="font-size:22px">${m.emoji}</div><h4>${m.value.toLocaleString()}+</h4><p>${m.label}</p>`;
      el.appendChild(div);
    });
  }

  function animateProgressBars(){
    document.querySelectorAll('.progress-bar').forEach(bar=>{
      const target = Number(bar.getAttribute('data-target')) || 0;
      bar.style.width = '0%';
      setTimeout(()=>{ bar.style.transition = 'width 1.1s ease'; bar.style.width = target + '%'; }, 120);
    });
  }

  // Initialize dashboard on DOMContentLoaded
  buildDonationChart();
  buildCategoryChart();
  buildProjects();
  buildRecent();
  buildImpact();
  animateProgressBars();

  document.getElementById('exportBtn')?.addEventListener('click', ()=>{
    alert('Export CSV (demo) — implement server-side export.');
  });

  // ===== END DASHBOARD CODE =====
});
