const Screens = {
  // ============================================
  // SCREEN 1: SPLASH / WELCOME
  // ============================================
  splash() {
    return `
    <div class="page splash-page active" data-screen="splash">
      <div class="splash-logo">🤝</div>
      <div class="splash-name">${__('app.name')}</div>
      <div class="splash-tagline">${__('app.tagline')}</div>
      <div class="splash-subtitle">${__('splash.subtitle')}</div>
      <div class="splash-btn-container">
        <button class="md-btn ripple" data-action="navigate" data-screen="language">${__('splash.start')}</button>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 2: LANGUAGE SELECTION
  // ============================================
  languageSelect() {
    const selected = App.state.language || 'pl';
    return `
    <div class="page lang-page active" data-screen="language">
      ${this.statusBar()}
      <div class="lang-header">
        <h1>${__('lang.title')}</h1>
        <p>${__('lang.select')}</p>
      </div>
      <div class="lang-cards">
        <div class="lang-card ${selected === 'pl' ? 'selected' : ''}" data-action="select-language" data-lang="pl">
          <div class="flag">🇵🇱</div>
          <div class="lang-info">
            <h3>${__('lang.pl')}</h3>
            <p>Polski</p>
          </div>
          <div class="check">✓</div>
        </div>
        <div class="lang-card ${selected === 'en' ? 'selected' : ''}" data-action="select-language" data-lang="en">
          <div class="flag">🇬🇧</div>
          <div class="lang-info">
            <h3>${__('lang.en')}</h3>
            <p>English</p>
          </div>
          <div class="check">✓</div>
        </div>
      </div>
      <div class="lang-continue bottom-fixed">
        <button class="md-btn md-btn-filled md-btn-full ripple ${!selected ? 'disabled' : ''}" data-action="navigate" data-screen="role" ${!selected ? 'disabled' : ''}>${__('lang.continue')}</button>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 3: ROLE SELECTION
  // ============================================
  roleSelect() {
    return `
    <div class="page role-page active" data-screen="role">
      ${this.statusBar()}
      <div class="role-header">
        <h1>${__('role.title')}</h1>
        <p>${__('role.subtitle')}</p>
      </div>
      <div class="role-cards">
        <div class="role-card role-card-senior ripple" data-action="select-role" data-role="senior">
          <div class="role-icon">👴</div>
          <h3>${__('role.senior')}</h3>
          <p>${__('role.senior.desc')}</p>
        </div>
        <div class="role-card role-card-volunteer ripple" data-action="select-role" data-role="volunteer">
          <div class="role-icon">🦸</div>
          <h3>${__('role.volunteer')}</h3>
          <p>${__('role.volunteer.desc')}</p>
        </div>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 4: SENIOR HOME (Zofia)
  // ============================================
  seniorHome() {
    const hour = new Date().getHours();
    let greetingKey = 'senior.greeting.morning';
    if (hour >= 13 && hour < 18) greetingKey = 'senior.greeting.afternoon';
    else if (hour >= 18) greetingKey = 'senior.greeting.evening';

    const now = new Date();
    const timeStr = now.toLocaleTimeString(i18n.currentLang === 'pl' ? 'pl-PL' : 'en-US', { hour: '2-digit', minute: '2-digit' });

    const volunteersNearbyCount = 3;

    return `
    <div class="page senior-home-page active" data-screen="senior-home">
      <div class="senior-top">
        <div class="senior-header">
          <div>
            <div class="senior-greeting">${__(greetingKey)} 👋</div>
            <div class="senior-time">${timeStr}</div>
            <div class="senior-location">📍 ${__('senior.location')}</div>
          </div>
          <div class="senior-header-actions">
            <button class="senior-avatar-btn ripple-dark" data-action="seniorProfile" title="${__('profile.view_profile')}">
              <span class="sab-initials">ZK</span>
            </button>
            <button class="lang-toggle-btn ripple-dark" data-action="toggle-language" title="Toggle language">🌐</button>
          </div>
        </div>
      </div>
      <div class="senior-actions">
        <button class="senior-btn senior-btn-primary ripple" data-action="navigate" data-screen="task-categories">
          <div class="senior-btn-icon">🛠️</div>
          <div class="senior-btn-text">
            <div class="senior-btn-title">${__('senior.need_help')}</div>
            <div class="senior-btn-desc">${__('senior.need_help.desc')}</div>
          </div>
        </button>
        <button class="senior-btn senior-btn-error ripple" data-action="navigate" data-screen="emergency">
          <div class="senior-btn-icon">🆘</div>
          <div class="senior-btn-text">
            <div class="senior-btn-title">${__('senior.emergency')}</div>
            <div class="senior-btn-desc">${__('senior.emergency.desc')}</div>
          </div>
        </button>
      </div>
      <div class="senior-info-card">
        <div class="info-icon">👥</div>
        <span>${volunteersNearbyCount} ${__('senior.volunteers_nearby')}</span>
      </div>
      ${this.bottomNav('home')}
    </div>`;
  },

  // ============================================
  // SCREEN 5: TASK CATEGORIES (Senior)
  // ============================================
  taskCategories() {
    const tasks = [
      { id: 'tv', emoji: '📺', name: __('tasks.tv'), time: __('tasks.tv.time'), desc: __('tasks.tv.desc') },
      { id: 'phone', emoji: '📱', name: __('tasks.phone'), time: __('tasks.phone.time'), desc: __('tasks.phone.desc') },
      { id: 'groceries', emoji: '🛒', name: __('tasks.groceries'), time: __('tasks.groceries.time'), desc: __('tasks.groceries.desc') },
      { id: 'repair', emoji: '🔧', name: __('tasks.repair'), time: __('tasks.repair.time'), desc: __('tasks.repair.desc') },
      { id: 'documents', emoji: '📄', name: __('tasks.documents'), time: __('tasks.documents.time'), desc: __('tasks.documents.desc') },
      { id: 'company', emoji: '☕', name: __('tasks.company'), time: __('tasks.company.time'), desc: __('tasks.company.desc') }
    ];

    const selected = App.state.selectedTask;

    const taskCards = tasks.map(t => `
      <div class="task-card ripple-dark ${selected === t.id ? 'selected' : ''}" data-action="select-task" data-task="${t.id}" style="position:relative;">
        <div class="task-emoji">${t.emoji}</div>
        <div class="task-name">${t.name}</div>
        <div class="task-time">${t.time}</div>
        <div class="task-desc">${t.desc}</div>
        <div class="task-check" style="position:absolute;top:8px;right:8px;font-size:20px;color:var(--md-primary);opacity:${selected === t.id ? '1' : '0'};">✓</div>
      </div>
    `).join('');

    return `
    <div class="page tasks-page active" data-screen="task-categories">
      ${this.appBar(__('tasks.title'), true)}
      <div class="content">
        <div class="tasks-subtitle">${__('tasks.subtitle')}</div>
        <div class="tasks-grid">
          ${taskCards}
        </div>
      </div>
      <div class="bottom-fixed" style="padding:12px 16px;padding-bottom:calc(12px + var(--safe-bottom));">
        <button class="md-btn md-btn-filled md-btn-full ripple" data-action="confirm-task" ${!selected ? 'disabled' : ''}>${selected ? __('tasks.selected') + ' ✓' : __('tasks.confirm')}</button>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 6: TASK CONFIRMATION (Senior)
  // ============================================
  taskConfirmation() {
    const taskMap = {
      tv: { emoji: '📺', name: __('tasks.tv'), desc: __('tasks.tv.desc') },
      phone: { emoji: '📱', name: __('tasks.phone'), desc: __('tasks.phone.desc') },
      groceries: { emoji: '🛒', name: __('tasks.groceries'), desc: __('tasks.groceries.desc') },
      repair: { emoji: '🔧', name: __('tasks.repair'), desc: __('tasks.repair.desc') },
      documents: { emoji: '📄', name: __('tasks.documents'), desc: __('tasks.documents.desc') },
      company: { emoji: '☕', name: __('tasks.company'), desc: __('tasks.company.desc') }
    };

    const task = taskMap[App.state.selectedTask] || taskMap.tv;
    const confirmState = App.state.confirmState || 'initial';

    return `
    <div class="page confirm-page active" data-screen="task-confirmation">
      <div class="content">
        <div class="confirm-check">✅</div>
        <div class="confirm-title">${__('confirm.title')}</div>

        <div class="confirm-senior-card ripple-dark" data-action="seniorProfile" style="cursor:pointer;">
          <div class="confirm-avatar" style="background:var(--md-secondary-container);color:var(--md-on-secondary-container);">ZK</div>
          <div class="confirm-vol-info">
            <h4>Zofia Kowalska</h4>
            <div class="vol-details">
              <span>78 ${__('profile.years')}</span>
              <span class="badge">★★★★☆ 4.8</span>
            </div>
            <div style="font-size:12px;color:var(--md-on-surface-variant);margin-top:2px;">
              📅 ${__('profile.memberSince')}
            </div>
          </div>
          <div style="margin-left:auto;font-size:22px;color:var(--md-on-surface-variant);">›</div>
        </div>

        <div class="confirm-volunteer-card">
          <div class="confirm-avatar">MN</div>
          <div class="confirm-vol-info">
            <h4>${__('volunteer.name')}</h4>
            <div class="vol-details">
              <span>${__('volunteer.age')}</span>
              <span class="badge">⭐ 4.9</span>
              <span class="badge">✓ ${__('volunteer.verified')}</span>
            </div>
            <div style="font-size:12px;color:var(--md-on-surface-variant);margin-top:4px;">
              ${__('volunteer.helped_count')} 23 ${__('volunteer.helped_label')}
            </div>
          </div>
        </div>

        <div class="confirm-details">
          <div class="confirm-detail-item">
            <span class="cd-icon">🚶</span>
            <span>${__('confirm.arrival')}</span>
          </div>
          <div class="confirm-detail-item">
            <span class="cd-icon">📍</span>
            <span>${__('confirm.location')}</span>
          </div>
          <div class="confirm-detail-item">
            <span class="cd-icon">📋</span>
            <span>${__('confirm.task_label')}: ${task.emoji} ${task.desc}</span>
          </div>
        </div>

        <div class="confirm-timer" id="task-timer">
          ⏱ <span class="timer-value" id="timer-display">00:00</span>
        </div>

        <div class="confirm-actions">
          ${confirmState === 'initial' ? `
            <button class="md-btn md-btn-filled md-btn-full ripple" data-action="senior-ready">${__('confirm.waiting')} ✅</button>
            <button class="md-btn md-btn-outlined md-btn-full ripple" data-action="cancel-task">${__('confirm.cancel')}</button>
          ` : confirmState === 'waiting' ? `
            <div style="text-align:center;font-size:18px;font-weight:700;color:var(--md-primary);padding:8px;">${__('confirm.arrived')}</div>
            <button class="md-btn md-btn-filled md-btn-full ripple" data-action="volunteer-arrived">${__('confirm.arrived_btn')}</button>
            <button class="md-btn md-btn-text" data-action="cancel-task">${__('confirm.cancel')}</button>
          ` : ``}
        </div>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 7: EMERGENCY (Senior)
  // ============================================
  emergency() {
    return `
    <div class="page emergency-page active" data-screen="emergency">
      <div class="emergency-header">
        <span class="emergency-icon">🆘</span>
        <h2>${__('emergency.title')}</h2>
      </div>
      <div class="emergency-actions">
        <button class="emergency-action-card ea-red ripple" data-action="emergency" data-type="ambulance">
          <span class="ea-icon">🚑</span>
          <div class="ea-text">
            <h4>${__('emergency.ambulance')}</h4>
            <p>${__('emergency.ambulance.desc')}</p>
          </div>
        </button>
        <button class="emergency-action-card ea-orange ripple" data-action="emergency" data-type="family">
          <span class="ea-icon">👨‍👩‍👧‍👧</span>
          <div class="ea-text">
            <h4>${__('emergency.family')}</h4>
            <p>${__('emergency.family.desc')}</p>
          </div>
        </button>
        <button class="emergency-action-card ea-yellow ripple" data-action="emergency" data-type="volunteers">
          <span class="ea-icon">🆘</span>
          <div class="ea-text">
            <h4>${__('emergency.volunteers')}</h4>
            <p>${__('emergency.volunteers.desc')}</p>
          </div>
        </button>
      </div>
      <div class="emergency-back">
        <button data-action="go-back">← ${__('emergency.back')}</button>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 8: EMERGENCY CONFIRMATION
  // ============================================
  emergencyConfirmation() {
    const type = App.state.emergencyType || 'ambulance';
    const typeMsgs = {
      ambulance: __('emergency.confirm.ambulance'),
      family: __('emergency.confirm.family'),
      volunteers: __('emergency.confirm.volunteers')
    };

    return `
    <div class="page emergency-confirm-page active" data-screen="emergency-confirmation">
      <div class="big-check">✅</div>
      <h2>${__('emergency.confirm.title')}</h2>
      <div class="ec-info">${typeMsgs[type] || typeMsgs.ambulance}</div>
      <div class="ec-detail">
        <div class="ec-arrival">${__('emergency.confirm.arrival')}</div>
        <div>${__('emergency.confirm.location_shared')}</div>
        <div>${__('emergency.confirm.stay')}</div>
      </div>
      <button class="md-btn ripple" data-action="navigate" data-screen="senior-home">${__('emergency.confirm.ok')}</button>
    </div>`;
  },

  // ============================================
  // SCREEN 9: VOLUNTEER HOME (Map View)
  // ============================================
  volunteerHome() {
    const tasks = [
      {
        emoji: '📺', title: __('task.card1.title'),
        distance: __('task.distance.1'), duration: __('task.duration.10'),
        senior: __('task.card1.senior'), tags: [__('tag.easy'), __('tag.at_home')],
        urgent: false, dataTask: 'tv'
      },
      {
        emoji: '🛒', title: __('task.card2.title'),
        distance: __('task.distance.2'), duration: __('task.duration.15'),
        senior: __('task.card2.senior'), tags: [__('tag.medium'), __('tag.at_home')],
        urgent: false, dataTask: 'groceries'
      },
      {
        emoji: '🔧', title: __('task.card3.title'),
        distance: __('task.distance.3'), duration: __('task.duration.20'),
        senior: __('task.card3.senior'), tags: [__('tag.tools')],
        urgent: true, dataTask: 'repair'
      }
    ];

    const taskCards = tasks.map((t, i) => `
      <div class="sheet-task-card ${t.urgent ? 'urgent-card' : ''} ripple-dark" data-action="navigate" data-screen="task-detail" data-task="${t.dataTask}">
        <div class="stc-header">
          <span class="stc-emoji">${t.emoji}</span>
          <span class="stc-title">${t.title}</span>
          ${t.urgent ? `<span class="urgent-badge">🔴 ${__('tag.urgent')}</span>` : ''}
        </div>
        <div class="stc-info">
          <span>📍 ${t.distance}</span>
          <span>⏱ ${t.duration}</span>
        </div>
        <div class="stc-senior">${t.senior} ✓</div>
        <div class="stc-tags">
          ${t.tags.map(tag => `<span class="md-chip md-chip-${t.urgent ? 'error' : 'primary'}">${tag}</span>`).join('')}
        </div>
        <div class="stc-actions" data-action="none">
          <button class="md-btn md-btn-outlined ripple" data-action="reject-task" data-task="${t.dataTask}">${__('volunteer.reject')}</button>
          <button class="md-btn md-btn-filled ripple" data-action="accept-task" data-task="${t.dataTask}">${__('volunteer.accept')}</button>
        </div>
      </div>
    `).join('');

    return `
    <div class="page map-page active" data-screen="volunteer-home">
      <div class="map-top-bar">
        <span class="map-logo">🤝 ${__('app.name')}</span>
        <div class="map-actions">
          <button class="map-action-btn ripple-dark" data-action="navigate" data-screen="mytasks">📋</button>
          <button class="map-action-btn ripple-dark" data-action="toggle-language">🌐</button>
        </div>
      </div>
      <div class="map-area">
        <div class="map-grid"></div>
        <span class="map-street" style="bottom:30%;left:15%;">Os. Kosmonautów</span>
        <span class="map-street" style="top:35%;right:10%;">ul. Głogowska</span>
        <span class="map-street" style="top:60%;left:45%;">ul. Hetmańska</span>
        <span class="map-street" style="bottom:15%;right:25%;">ul. Wspólna</span>
        <span class="map-street" style="top:20%;left:50%;">ul. Przybyszewskiego</span>
        <div class="map-pin user-location" style="bottom:45%;left:50%;"></div>
        <div class="map-pin" style="bottom:52%;left:42%;" data-action="navigate" data-screen="task-detail" data-task="tv">📌</div>
        <div class="map-pin" style="bottom:38%;left:55%;" data-action="navigate" data-screen="task-detail" data-task="groceries">📌</div>
        <div class="map-pin urgent" style="bottom:60%;left:58%;color:var(--md-error);" data-action="navigate" data-screen="task-detail" data-task="repair">📍</div>
      </div>
      <div class="map-bottom-sheet">
        <div class="sheet-handle"></div>
        <div class="sheet-title">${__('volunteer.nearby_tasks')}</div>
        <div class="sheet-tasks">
          ${taskCards}
        </div>
      </div>
      ${this.bottomNav('map')}
    </div>`;
  },

  // ============================================
  // SCREEN 10: TASK DETAIL
  // ============================================
  taskDetail() {
    const taskMap = {
      tv: {
        emoji: '📺', name: __('task.card1.title'), time: __('task.duration.10'),
        distance: __('task.distance.1'), location: __('detail.location_full'),
        seniorName: __('detail.senior_name'), seniorInitials: 'ZK',
        desc: __('detail.task_desc'), dataTask: 'tv'
      },
      groceries: {
        emoji: '🛒', name: __('task.card2.title'), time: __('task.duration.15'),
        distance: __('task.distance.2'), location: __('detail.location_full'),
        seniorName: 'Jan W., 78 lat', seniorInitials: 'JW',
        desc: 'Potrzebuję zakupów z Biedronki: chleb, mleko, masło, jajka, jabłka. Lista na lodówce.',
        dataTask: 'groceries'
      },
      repair: {
        emoji: '🔧', name: __('task.card3.title'), time: __('task.duration.20'),
        distance: __('task.distance.3'), location: __('detail.location_full'),
        seniorName: 'Helena M., 70 lat', seniorInitials: 'HM',
        desc: 'Klamka w drzwiach wejściowych poluzowała się i wypadła. Drzwi się nie domykają. Potrzebny śrubokręt.',
        dataTask: 'repair'
      }
    };

    const task = taskMap[App.state.selectedTask] || taskMap.tv;

    return `
    <div class="page detail-page active" data-screen="task-detail">
      ${this.appBar(__('detail.title'), true)}
      <div class="content">
        <div class="detail-header">
          <div class="detail-big-emoji">${task.emoji}</div>
          <h2>${task.name}</h2>
        </div>

        <div class="detail-info-grid">
          <div class="detail-info-row">
            <span class="dir-icon">🕐</span>
            <span>${__('detail.time_label')}: ${task.time}</span>
          </div>
          <div class="detail-info-row">
            <span class="dir-icon">📍</span>
            <span>${__('detail.distance_label')}: ${task.distance}</span>
          </div>
          <div class="detail-info-row">
            <span class="dir-icon">🏠</span>
            <span>${__('detail.location_label')}: ${task.location}</span>
          </div>
        </div>

        <div class="detail-senior-card ripple-dark" data-action="seniorProfile" style="cursor:pointer;">
          <div class="detail-senior-avatar">${task.seniorInitials}</div>
          <div class="detail-senior-info">
            <h4>${task.seniorName}</h4>
            <div class="ds-details">
              <span>✓ ${__('detail.verified_profile')}</span>
              <span>🏠 ${__('detail.senior_lives_alone')}</span>
              <span>⭐ 10 ${__('detail.tasks_completed')}</span>
            </div>
            <div class="ds-stars">⭐⭐⭐⭐⭐</div>
          </div>
          <div class="ds-chevron">›</div>
        </div>

        <div class="detail-description">
          ${task.desc}
        </div>
      </div>

      <div class="detail-bottom-bar">
        <button class="md-btn md-btn-outlined ripple-dark" data-action="go-back">${__('detail.decline')}</button>
        <button class="md-btn md-btn-filled ripple" data-action="navigate" data-screen="task-accepted" data-task="${task.dataTask}">${__('detail.accept')}</button>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 11: TASK ACCEPTED → DIRECTIONS
  // ============================================
  taskAccepted() {
    const arrivedState = App.state.volunteerArrived || false;
    const taskStarted = App.state.taskStarted || false;

    let buttonHtml;
    if (taskStarted) {
      buttonHtml = `
        <button class="md-btn md-btn-filled md-btn-full ripple" data-action="navigate" data-screen="volunteer-summary">${__('volunteer_summary.title')}</button>
      `;
    } else if (arrivedState) {
      buttonHtml = `
        <button class="md-btn md-btn-filled md-btn-full ripple" data-action="start-task">${__('accepted.start_task')}</button>
      `;
    } else {
      buttonHtml = `
        <button class="md-btn md-btn-filled md-btn-full ripple" data-action="start-nav">🗺️ ${__('accepted.start_nav')}</button>
        <button class="md-btn md-btn-outlined md-btn-full ripple-dark" data-action="mark-arrived">✅ ${__('accepted.arrived_btn')}</button>
      `;
    }

    return `
    <div class="page accepted-page active" data-screen="task-accepted">
      ${this.appBar('', true)}
      <div class="content">
        <div class="accepted-header">
          <div class="ac-check">✅</div>
          <h2>${__('accepted.title')}</h2>
          <p>${__('accepted.subtitle')}</p>
        </div>

        <div class="accepted-summary">${__('accepted.summary')}</div>

        <div class="directions-map">
          <div class="map-grid"></div>
          <div class="dm-user" style="bottom:35%;left:30%;"></div>
          <div class="dm-pin" style="bottom:50%;left:65%;">📍</div>
          <div class="dm-path" style="bottom:42%;left:30%;width:35%;transform:rotate(25deg);"></div>
          <div class="dm-distance" style="bottom:45%;left:48%;">150m</div>
          <span style="position:absolute;font-size:8px;color:rgba(0,0,0,0.2);bottom:32%;left:28%;">Ty</span>
          <span style="position:absolute;font-size:8px;color:rgba(0,0,0,0.2);bottom:53%;left:67%;">Zofia K.</span>
        </div>

        <div class="directions-text">${__('accepted.turn')}</div>
        <div class="directions-dest">📍 ${__('accepted.destination')}</div>

        <div class="accepted-actions">
          ${buttonHtml}
        </div>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 12: POST-TASK SUMMARY (Volunteer)
  // ============================================
  volunteerSummary() {
    return `
    <div class="page vol-summary-page active" data-screen="volunteer-summary">
      ${this.appBar('', true)}
      <div class="content">
        <div class="vs-big">🎉</div>
        <h2>${__('volunteer_summary.title')} 🎉</h2>
        <div class="vs-helped">${__('volunteer_summary.helped')}</div>
        <div class="vs-task">${__('volunteer_summary.task')}</div>

        <div class="vs-stats">
          <div class="vs-stat">
            <span class="vs-label">⏱ ${__('volunteer_summary.time')}</span>
            <span class="vs-value">8 min</span>
          </div>
          <div class="vs-stat">
            <span class="vs-label">💪 ${__('volunteer_summary.saved')}</span>
            <span class="vs-value">2h</span>
          </div>
          <div class="vs-stat">
            <span class="vs-label">❤️ ${__('volunteer_summary.satisfaction')}</span>
            <span class="vs-value">😊😊😊😊😊</span>
          </div>
        </div>

        <div class="vs-actions">
          <button class="md-btn md-btn-filled md-btn-full ripple" data-action="navigate" data-screen="impact-dashboard">📊 ${__('volunteer_summary.see_impact')}</button>
          <button class="md-btn md-btn-outlined md-btn-full ripple-dark" data-action="navigate" data-screen="volunteer-home">🏠 ${__('volunteer_summary.back_map')}</button>
        </div>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 13: POST-HELP SUMMARY (Senior)
  // ============================================
  seniorSummary() {
    const rating = App.state.rating || 0;
    const problemSolved = App.state.problemSolved; // null, 'yes', 'no'

    const starsHtml = [1,2,3,4,5].map(i => `
      <span class="ss-star ${i <= rating ? 'active' : ''}" data-action="set-rating" data-rating="${i}">${i <= rating ? '★' : '☆'}</span>
    `).join('');

    return `
    <div class="page senior-summary-page active" data-screen="senior-summary">
      ${this.appBar('', true)}
      <div class="content">
        <div class="ss-thanks">
          <div class="ss-icon">🙏</div>
          <h2>${__('senior_summary.title')} 🙏</h2>
          <p>${__('volunteer.name')} ${__('senior_summary.helped_by')}</p>
        </div>

        <div class="ss-vol-card">
          <div class="ss-vol-avatar">MN</div>
          <div class="ss-vol-info">
            <h4>${__('volunteer.full_name')}</h4>
            <p>⏱ 8 min • 📺 ${__('tasks.tv')}</p>
          </div>
        </div>

        <div class="ss-rating">
          <h3>${__('senior_summary.rate_help')}</h3>
          <div class="ss-stars">
            ${starsHtml}
          </div>
        </div>

        <div class="ss-problem">
          <h3>${__('senior_summary.problem_solved')}</h3>
          <div class="ss-problem-options">
            <button class="ss-problem-btn ${problemSolved === 'yes' ? 'selected' : ''}" data-action="set-problem-solved" data-value="yes">
              ✅ ${__('senior_summary.solved_yes')}
            </button>
            <button class="ss-problem-btn ${problemSolved === 'no' ? 'selected' : ''}" data-action="set-problem-solved" data-value="no">
              ❌ ${__('senior_summary.solved_no')}
            </button>
          </div>
        </div>

        <div class="ss-comment">
          <label for="rating-comment">${__('senior_summary.comment')}</label>
          <input type="text" id="rating-comment" placeholder="${__('senior_summary.comment')}..." />
        </div>

        <button class="md-btn md-btn-filled md-btn-full ripple" data-action="submit-rating" ${rating === 0 ? 'disabled' : ''}>
          ${__('senior_summary.submit')}
        </button>

        <button class="md-btn md-btn-text md-btn-full ripple-dark" data-action="navigate" data-screen="senior-home" style="margin-bottom:16px;">
          🏠 ${__('senior_summary.back_home')}
        </button>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 14: IMPACT DASHBOARD
  // ============================================
  impactDashboard() {
    return `
    <div class="page impact-page active" data-screen="impact-dashboard">
      ${this.appBar(__('impact.title'))}
      <div class="content">
        <div class="impact-hero">
          <div class="impact-number">7</div>
          <div class="impact-label">${__('impact.people_helped')}</div>
          <div class="impact-period">${__('impact.this_month')}</div>
        </div>

        <div class="impact-grid">
          <div class="impact-card">
            <div class="ic-icon">⏱</div>
            <div class="ic-number">14h</div>
            <div class="ic-label">${__('impact.time_saved')}</div>
          </div>
          <div class="impact-card">
            <div class="ic-icon">🏆</div>
            <div class="ic-number">23</div>
            <div class="ic-label">${__('impact.tasks_done')}</div>
          </div>
          <div class="impact-card">
            <div class="ic-icon">⭐</div>
            <div class="ic-number">4.9</div>
            <div class="ic-label">${__('impact.avg_rating')}</div>
          </div>
          <div class="impact-card">
            <div class="ic-icon">❤️</div>
            <div class="ic-number">5</div>
            <div class="ic-label">${__('impact.regular_seniors')}</div>
          </div>
        </div>

        <div class="impact-tasks-list">
          <h3>📋 ${__('mytasks.history')}</h3>
          <div class="impact-task-item">
            <span class="iti-emoji">📺</span>
            <span class="iti-text">${__('task.card1.title')} — Zofia K.</span>
            <span class="iti-time">8 min 🕐</span>
          </div>
          <div class="impact-task-item">
            <span class="iti-emoji">🛒</span>
            <span class="iti-text">${__('task.card2.title')} — Jan W.</span>
            <span class="iti-time">15 min 🕐</span>
          </div>
          <div class="impact-task-item">
            <span class="iti-emoji">🔧</span>
            <span class="iti-text">${__('task.card3.title')} — Helena M.</span>
            <span class="iti-time">12 min 🕐</span>
          </div>
        </div>

        <div class="impact-share">
          <button class="md-btn md-btn-outlined md-btn-full ripple-dark">
            📤 ${__('impact.share')}
          </button>
        </div>
      </div>
      ${this.bottomNav('impact')}
    </div>`;
  },

  // ============================================
  // SCREEN 15: TASKS LIST (Volunteer)
  // ============================================
  myTasks() {
    const activeTab = App.state.activeTasksTab || 'active';

    return `
    <div class="page mytasks-page active" data-screen="mytasks">
      ${this.appBar(__('mytasks.title'))}
      <div class="content no-padding">
        <div class="mytasks-tabs">
          <button class="mytasks-tab ${activeTab === 'active' ? 'active' : ''}" data-action="switch-tasks-tab" data-tab="active">${__('mytasks.active')}</button>
          <button class="mytasks-tab ${activeTab === 'history' ? 'active' : ''}" data-action="switch-tasks-tab" data-tab="history">${__('mytasks.history')}</button>
        </div>

        <div class="mytasks-list">
          ${activeTab === 'active' ? `
            <div class="mytask-card">
              <div class="mt-header">
                <span class="mt-emoji">📺</span>
                <span class="mt-title">${__('task.card1.title')}</span>
              </div>
              <div class="mt-senior">Zofia K. • 72 ${__('common.age_years')}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="mt-status mt-status-active">🚶 ${__('mytasks.on_way')}</span>
                <button class="md-btn md-btn-text ripple-dark" style="font-size:13px;padding:4px 12px;min-height:32px;" data-action="navigate" data-screen="task-accepted">📍 ${__('mytasks.show_route')}</button>
              </div>
            </div>
          ` : `
            <div class="mytask-card">
              <div class="mt-header">
                <span class="mt-emoji">🛒</span>
                <span class="mt-title">${__('task.card2.title')}</span>
              </div>
              <div class="mt-senior">Jan W. • 78 ${__('common.age_years')}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="mt-status mt-status-done">✅ ${__('mytasks.completed_2h')}</span>
                <span class="mt-stars">★★★★★</span>
              </div>
            </div>
            <div class="mytask-card">
              <div class="mt-header">
                <span class="mt-emoji">🔧</span>
                <span class="mt-title">${__('task.card3.title')}</span>
              </div>
              <div class="mt-senior">Helena M. • 70 ${__('common.age_years')}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="mt-status mt-status-done">✅ ${__('mytasks.completed_yesterday')}</span>
                <span class="mt-stars">★★★★☆</span>
              </div>
            </div>
          `}
        </div>
      </div>
      ${this.bottomNav('tasks')}
    </div>`;
  },

  // ============================================
  // CANCEL STATE SCREEN
  // ============================================
  cancelRequest() {
    return `
    <div class="page cancel-page active" data-screen="cancel-request">
      ${this.appBar('', true)}
      <div class="content">
        <div class="cancel-icon">😔</div>
        <h2>${__('cancel.title')}</h2>
        <p>${__('cancel.text')}</p>
        <div class="cancel-actions">
          <button class="md-btn md-btn-filled md-btn-full ripple" data-action="navigate" data-screen="task-categories">${__('cancel.try_again')}</button>
          <button class="md-btn md-btn-outlined md-btn-full ripple-dark" data-action="navigate" data-screen="senior-home">${__('cancel.back_home')}</button>
        </div>
      </div>
    </div>`;
  },

  // ============================================
  // SCREEN 17: SENIOR PROFILE (Zofia Kowalska)
  // ============================================
  seniorProfile() {
    const lang = App.state.language || 'pl';
    const age = lang === 'pl' ? '78 lat' : '78 years';

    return `
    <div class="page profile-page active" data-screen="senior-profile">
      ${this.appBar(__('profile.title'), true)}
      <div class="content profile-container">
        <!-- Avatar -->
        <div class="profile-avatar">ZK</div>

        <!-- Name & Basic Info -->
        <div class="profile-header-text">
          <div class="profile-name">Zofia Kowalska</div>
          <div class="profile-age-location">
            ${age} • ${__('senior.location')}
          </div>
          <div class="profile-member-since">📅 ${__('profile.memberSince')}</div>
        </div>

        <!-- Rating -->
        <div class="profile-rating">
          <span class="profile-stars">★★★★☆</span>
          <span class="profile-rating-value">4.8</span>
        </div>

        <!-- Bio -->
        <div class="profile-card">
          <div class="profile-card-title">📖 ${__('common.loading').replace('...', '')}</div>
          <p class="profile-bio-text">${__('profile.bio')}</p>
        </div>

        <!-- Detail Rows -->
        <div class="profile-card">
          <div class="profile-detail-row">
            <span class="pdr-icon">📍</span>
            <span class="pdr-label">${__('profile.location')}:</span>
            <span class="pdr-value">Osiedle Zielone, Kraków</span>
          </div>
          <div class="profile-detail-row">
            <span class="pdr-icon">🎂</span>
            <span class="pdr-label">${__('profile.age')}:</span>
            <span class="pdr-value">78 ${__('profile.years')}</span>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="profile-stats-grid">
          <div class="profile-stat-card">
            <div class="psc-icon">🆘</div>
            <div class="psc-number">12</div>
            <div class="psc-label">${__('profile.helpReceived')}</div>
          </div>
          <div class="profile-stat-card">
            <div class="psc-icon">⏱</div>
            <div class="psc-number">8h</div>
            <div class="psc-label">${__('profile.timeSaved')}</div>
          </div>
        </div>

        <!-- Badges -->
        <div class="profile-badges">
          <div class="profile-badge">${__('profile.badge1')}</div>
          <div class="profile-badge">${__('profile.badge2')}</div>
        </div>
      </div>
    </div>`;
  },

  // ============================================
  // HELPERS
  // ============================================

  statusBar() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    return `
    <div class="status-bar">
      <span class="time">${h}:${m}</span>
      <span class="icons">📶 📶 🔋</span>
    </div>`;
  },

  appBar(title, showBack = true) {
    return `
    <div class="app-bar">
      ${showBack ? `<button class="back-btn ripple-dark" data-action="go-back">‹</button>` : `<div style="width:48px;"></div>`}
      <span class="title">${title}</span>
      <button class="app-bar-action ripple-dark" data-action="toggle-language">🌐</button>
    </div>`;
  },

  bottomNav(active) {
    const items = [
      { id: 'home', icon: '🏠', label: __('nav.home'), screen: 'senior-home' },
      { id: 'map', icon: '🗺️', label: __('nav.map'), screen: 'volunteer-home' },
      { id: 'tasks', icon: '📋', label: __('nav.tasks'), screen: 'mytasks' },
      { id: 'impact', icon: '📊', label: __('nav.impact'), screen: 'impact-dashboard' },
      { id: 'profile', icon: '👤', label: __('nav.profile'), screen: 'volunteer-home' }
    ];

    // For senior view, use simpler nav
    const seniorNav = [
      { id: 'home', icon: '🏠', label: __('nav.home'), screen: 'senior-home' },
      { id: 'tasks', icon: '📋', label: __('nav.tasks'), screen: 'task-categories' },
      { id: 'profile', icon: '👤', label: __('nav.profile'), screen: 'senior-home' }
    ];

    const navItems = App.state.role === 'senior' ? seniorNav : items;

    return `
    <div class="bottom-nav">
      ${navItems.map(item => `
        <button class="bottom-nav-item ${active === item.id ? 'active' : ''}" data-action="bottom-nav" data-screen="${item.screen}">
          <span class="nav-icon">${item.icon}</span>
          <span class="nav-label">${item.label}</span>
        </button>
      `).join('')}
    </div>`;
  }
};
