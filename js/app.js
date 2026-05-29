// ============================================
// PomocSąsiedzka / NeighborHelp - Core Application
// ============================================

const App = {
  currentScreen: null,
  history: [],
  transitionInProgress: false,

  state: {
    language: 'pl',
    role: null,
    selectedTask: null,
    emergencyType: null,
    confirmState: 'initial', // senior: 'initial' | 'waiting' | 'arrived'
    volunteerArrived: false, // volunteer: has arrived at senior's home
    taskStarted: false,
    rating: 0,
    problemSolved: null,
    activeTasksTab: 'active'
  },

  // ============================================
  // INITIALIZATION
  // ============================================
  init() {
    const savedLang = localStorage.getItem('pomoc-lang');
    if (savedLang) {
      this.state.language = savedLang;
      i18n.currentLang = savedLang;
    }

    const savedRole = localStorage.getItem('pomoc-role');
    if (savedRole) {
      this.state.role = savedRole;
    }

    // Register event delegation
    document.getElementById('app').addEventListener('click', this.handleClick.bind(this));

    // Handle back button (popstate)
    window.addEventListener('popstate', (e) => {
      if (this.history.length > 1) {
        this.goBack(true);
      }
    });

    // Start with splash or skip based on state
    // Clear history for fresh start
    this.history = [];

    // If returning after full flow, start from appropriate screen
    if (this.state.role === 'senior') {
      this.navigate('senior-home', 'forward', true);
    } else if (this.state.role === 'volunteer') {
      this.navigate('volunteer-home', 'forward', true);
    } else {
      this.navigate('splash', 'forward', true);
    }

    // Start timer for confirmation screen if needed
    this.startTimer();
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigate(screenName, direction, skipHistory) {
    if (this.transitionInProgress) return;
    if (this.currentScreen === screenName) return;

    this.transitionInProgress = true;

    const appEl = document.getElementById('app');
    const prevScreen = this.currentScreen;
    let screenContent;

    // Get screen HTML
    switch (screenName) {
      case 'splash': screenContent = Screens.splash(); break;
      case 'language': screenContent = Screens.languageSelect(); break;
      case 'role': screenContent = Screens.roleSelect(); break;
      case 'senior-home': screenContent = Screens.seniorHome(); break;
      case 'task-categories': screenContent = Screens.taskCategories(); break;
      case 'task-confirmation': screenContent = Screens.taskConfirmation(); break;
      case 'emergency': screenContent = Screens.emergency(); break;
      case 'emergency-confirmation': screenContent = Screens.emergencyConfirmation(); break;
      case 'volunteer-home': screenContent = Screens.volunteerHome(); break;
      case 'task-detail': screenContent = Screens.taskDetail(); break;
      case 'task-accepted': screenContent = Screens.taskAccepted(); break;
      case 'volunteer-summary': screenContent = Screens.volunteerSummary(); break;
      case 'senior-summary': screenContent = Screens.seniorSummary(); break;
      case 'impact-dashboard': screenContent = Screens.impactDashboard(); break;
      case 'mytasks': screenContent = Screens.myTasks(); break;
      case 'senior-profile': screenContent = Screens.seniorProfile(); break;
      case 'cancel-request': screenContent = Screens.cancelRequest(); break;
      default:
        console.error('Unknown screen:', screenName);
        this.transitionInProgress = false;
        return;
    }

    // Create new page element
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = screenContent;
    const newPage = tempDiv.firstElementChild;

    if (!newPage || !newPage.classList.contains('page')) {
      console.error('Invalid screen content for:', screenName);
      this.transitionInProgress = false;
      return;
    }

    // Remove active from new page (will be added after transition)
    newPage.classList.remove('active');

    // Determine animation direction
    const dir = direction || 'forward';
    const inAnim = dir === 'forward' ? 'slide-in-right' : 'slide-in-left';
    const outAnim = dir === 'forward' ? 'slide-out-left' : 'slide-out-right';

    // Append new page
    appEl.appendChild(newPage);

    // Animate previous page out
    const prevPageEl = appEl.querySelector(`.page[data-screen="${prevScreen}"]`);
    if (prevPageEl) {
      prevPageEl.classList.add(outAnim);
      setTimeout(() => {
        if (prevPageEl.parentNode) {
          prevPageEl.parentNode.removeChild(prevPageEl);
        }
      }, 300);
    }

    // Animate new page in
    requestAnimationFrame(() => {
      newPage.classList.add('animating', inAnim);
      requestAnimationFrame(() => {
        newPage.classList.add('active');
      });
    });

    // Update state
    this.currentScreen = screenName;

    // Set history
    if (!skipHistory && prevScreen) {
      this.history.push(prevScreen);
    }

    // After render hooks
    this.afterRender(screenName);

    // Scroll to top
    const contentEl = newPage.querySelector('.content');
    if (contentEl) contentEl.scrollTop = 0;

    // Release transition lock after animation completes
    setTimeout(() => {
      this.transitionInProgress = false;
    }, 350);
  },

  // ============================================
  // GO BACK
  // ============================================
  goBack(skipPop) {
    if (this.transitionInProgress) return;
    if (this.history.length === 0) return;

    const prev = this.history.pop();
    if (prev) {
      this.navigate(prev, 'back', true);
    }

    if (!skipPop) {
      // Don't push extra history state
    }
  },

  // ============================================
  // AFTER RENDER HOOKS
  // ============================================
  afterRender(screenName) {
    if (screenName === 'task-confirmation') {
      this.startTimer();
    }
  },

  // ============================================
  // TIMER
  // ============================================
  timerInterval: null,
  timerStartTime: null,

  startTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    if (this.currentScreen !== 'task-confirmation') return;

    if (!this.timerStartTime) {
      this.timerStartTime = Date.now();
    }

    this.timerInterval = setInterval(() => {
      const el = document.getElementById('timer-display');
      if (!el) {
        clearInterval(this.timerInterval);
        return;
      }

      const elapsed = Math.floor((Date.now() - this.timerStartTime) / 1000);
      const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const secs = String(elapsed % 60).padStart(2, '0');
      el.textContent = `${mins}:${secs}`;
    }, 1000);
  },

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  },

  resetTimer() {
    this.stopTimer();
    this.timerStartTime = null;
  },

  // ============================================
  // EVENT DELEGATION
  // ============================================
  handleClick(e) {
    // Ripple effect on any ripple element
    this.applyRipple(e);

    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;

    // Don't process if button is disabled
    if (target.disabled) return;

    // Ignore placeholder action
    if (action === 'none' || action === 'ignore') return;

    switch (action) {
      case 'navigate':
        this.handleNavigate(target);
        break;

      case 'go-back':
        this.goBack();
        break;

      case 'select-language':
        this.handleSelectLanguage(target);
        break;

      case 'toggle-language':
        this.handleToggleLanguage();
        break;

      case 'select-role':
        this.handleSelectRole(target);
        break;

      case 'select-task':
        this.handleSelectTask(target);
        break;

      case 'confirm-task':
        this.handleConfirmTask();
        break;

      case 'cancel-task':
        this.handleCancelTask();
        break;

      case 'emergency':
        this.handleEmergency(target);
        break;

      case 'senior-ready':
        this.handleSeniorReady();
        break;

      case 'volunteer-arrived':
        this.handleVolunteerArrived();
        break;

      case 'mark-arrived':
        this.handleMarkArrived();
        break;

      case 'start-task':
        this.handleStartTask();
        break;

      case 'accept-task':
        this.handleAcceptTask(target);
        break;

      case 'reject-task':
        // Simply do nothing / go back
        break;

      case 'set-rating':
        this.handleSetRating(target);
        break;

      case 'set-problem-solved':
        this.handleSetProblemSolved(target);
        break;

      case 'submit-rating':
        this.handleSubmitRating();
        break;

      case 'bottom-nav':
        this.handleBottomNav(target);
        break;

      case 'start-nav':
        alert(i18n.currentLang === 'pl'
          ? '🗺️ Nawigacja uruchomiona: Osiedle Kosmonautów 5/12 (150m)'
          : '🗺️ Navigation started: Osiedle Kosmonautów 5/12 (150m)');
        break;

      case 'switch-tasks-tab':
        this.handleSwitchTasksTab(target);
        break;

      case 'seniorProfile':
        this.handleSeniorProfile();
        break;

      default:
        console.log('Unknown action:', action);
    }
  },

  // ============================================
  // RIPPLE EFFECT
  // ============================================
  applyRipple(e) {
    const rippleEl = e.target.closest('.ripple, .ripple-dark');
    if (!rippleEl) return;

    const rect = rippleEl.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    rippleEl.style.setProperty('--ripple-x', x + '%');
    rippleEl.style.setProperty('--ripple-y', y + '%');

    // Remove and re-add to restart animation
    rippleEl.classList.remove('ripple-active');
    void rippleEl.offsetWidth;
    rippleEl.classList.add('ripple-active');
    setTimeout(() => rippleEl.classList.remove('ripple-active'), 500);
  },

  // ============================================
  // ACTION HANDLERS
  // ============================================

  handleNavigate(target) {
    const screen = target.dataset.screen;
    const task = target.dataset.task;
    if (task) {
      this.state.selectedTask = task;
    }
    this.navigate(screen, 'forward');
  },

  handleSelectLanguage(target) {
    const lang = target.dataset.lang;
    this.state.language = lang;
    i18n.currentLang = lang;
    localStorage.setItem('pomoc-lang', lang);

    // Re-render screen with new language
    this.reRenderCurrentScreen();
  },

  handleToggleLanguage() {
    const newLang = this.state.language === 'pl' ? 'en' : 'pl';
    this.state.language = newLang;
    i18n.currentLang = newLang;
    localStorage.setItem('pomoc-lang', newLang);

    // Re-render current screen completely with new language
    // We need to rebuild the current screen
    this.reRenderCurrentScreen();
  },

  reRenderCurrentScreen() {
    const screenName = this.currentScreen;
    if (!screenName) return;

    const appEl = document.getElementById('app');

    // Remove current screen
    const oldPage = appEl.querySelector(`.page[data-screen="${screenName}"]`);
    if (oldPage) {
      oldPage.parentNode.removeChild(oldPage);
    }

    // Get new content
    let screenContent;
    switch (screenName) {
      case 'splash': screenContent = Screens.splash(); break;
      case 'language': screenContent = Screens.languageSelect(); break;
      case 'role': screenContent = Screens.roleSelect(); break;
      case 'senior-home': screenContent = Screens.seniorHome(); break;
      case 'task-categories': screenContent = Screens.taskCategories(); break;
      case 'task-confirmation': screenContent = Screens.taskConfirmation(); break;
      case 'emergency': screenContent = Screens.emergency(); break;
      case 'emergency-confirmation': screenContent = Screens.emergencyConfirmation(); break;
      case 'volunteer-home': screenContent = Screens.volunteerHome(); break;
      case 'task-detail': screenContent = Screens.taskDetail(); break;
      case 'task-accepted': screenContent = Screens.taskAccepted(); break;
      case 'volunteer-summary': screenContent = Screens.volunteerSummary(); break;
      case 'senior-summary': screenContent = Screens.seniorSummary(); break;
      case 'impact-dashboard': screenContent = Screens.impactDashboard(); break;
      case 'mytasks': screenContent = Screens.myTasks(); break;
      case 'senior-profile': screenContent = Screens.seniorProfile(); break;
      case 'cancel-request': screenContent = Screens.cancelRequest(); break;
      default: return;
    }

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = screenContent;
    const newPage = tempDiv.firstElementChild;
    if (newPage) {
      newPage.classList.add('active');
      appEl.appendChild(newPage);
    }

    // Restart timer if needed
    if (screenName === 'task-confirmation') {
      this.startTimer();
    }
  },

  updateLanguage() {
    // Update all text nodes with data-i18n or just re-render
    // For simplicity, update the visible dynamic text
    const contBtn = document.querySelector('.lang-continue .md-btn');
    if (contBtn && !contBtn.disabled) {
      contBtn.textContent = __('lang.continue');
    }
  },

  handleSelectRole(target) {
    const role = target.dataset.role;
    this.state.role = role;
    localStorage.setItem('pomoc-role', role);

    if (role === 'senior') {
      this.navigate('senior-home', 'forward');
    } else if (role === 'volunteer') {
      this.navigate('volunteer-home', 'forward');
    }
  },

  handleSelectTask(target) {
    const task = target.dataset.task;
    if (this.state.selectedTask === task) {
      // Deselect
      this.state.selectedTask = null;
    } else {
      this.state.selectedTask = task;
      this.state.confirmState = 'initial';
      this.state.taskStarted = false;
    }

    // Update UI
    document.querySelectorAll('.task-card').forEach(c => {
      const isSelected = c.dataset.task === this.state.selectedTask;
      c.classList.toggle('selected', isSelected);
      const check = c.querySelector('.task-check');
      if (check) check.style.opacity = isSelected ? '1' : '0';
    });

    // Update confirm button
    const confirmBtn = document.querySelector('[data-action="confirm-task"]');
    if (confirmBtn) {
      const selected = this.state.selectedTask !== null;
      confirmBtn.disabled = !selected;
      confirmBtn.textContent = selected ? `${__('tasks.selected')} ✓` : __('tasks.confirm');
    }
  },

  handleConfirmTask() {
    if (!this.state.selectedTask) return;
    this.state.confirmState = 'initial';
    this.resetTimer();
    this.navigate('task-confirmation', 'forward');
  },

  handleCancelTask() {
    this.state.selectedTask = null;
    this.state.confirmState = 'initial';
    this.state.taskStarted = false;
    this.resetTimer();
    this.navigate('cancel-request', 'forward');
  },

  handleEmergency(target) {
    const type = target.dataset.type;
    this.state.emergencyType = type;
    this.navigate('emergency-confirmation', 'forward');
  },

  handleSeniorReady() {
    this.state.confirmState = 'waiting';
    this.reRenderCurrentScreen();
  },

  handleVolunteerArrived() {
    this.state.confirmState = 'arrived';
    this.resetTimer();
    this.navigate('senior-summary', 'forward');
  },

  handleMarkArrived() {
    this.state.volunteerArrived = true;
    this.reRenderCurrentScreen();
  },

  handleStartTask() {
    this.state.taskStarted = true;
    this.reRenderCurrentScreen();
  },

  handleAcceptTask(target) {
    const task = target.dataset.task;
    this.state.selectedTask = task;
    this.state.volunteerArrived = false;
    this.state.taskStarted = false;
    this.navigate('task-accepted', 'forward');
  },

  handleSetRating(target) {
    const rating = parseInt(target.dataset.rating);
    this.state.rating = rating;

    // Update stars
    document.querySelectorAll('.ss-star').forEach(s => {
      const starRating = parseInt(s.dataset.rating);
      s.classList.toggle('active', starRating <= rating);
    });

    // Enable submit button
    const submitBtn = document.querySelector('[data-action="submit-rating"]');
    if (submitBtn) {
      submitBtn.disabled = false;
    }
  },

  handleSetProblemSolved(target) {
    const value = target.dataset.value;
    this.state.problemSolved = value;

    document.querySelectorAll('.ss-problem-btn').forEach(b => {
      b.classList.toggle('selected', b.dataset.value === value);
    });
  },

  handleSubmitRating() {
    if (this.state.rating === 0) return;
    // In a real app, this would send data to server
    // For prototype, go back to home
    alert(i18n.currentLang === 'pl'
      ? 'Dziękujemy za ocenę! Twoja opinia pomaga nam ulepszać aplikację.'
      : 'Thank you for your rating! Your feedback helps us improve the app.');
    this.state.rating = 0;
    this.state.problemSolved = null;
    this.navigate('senior-home', 'forward');
  },

  handleBottomNav(target) {
    const screen = target.dataset.screen;
    if (screen === this.currentScreen) return;
    this.navigate(screen, 'forward');
  },

  handleSwitchTasksTab(target) {
    const tab = target.dataset.tab;
    this.state.activeTasksTab = tab;
    this.reRenderCurrentScreen();
  },

  handleSeniorProfile() {
    this.navigate('senior-profile', 'forward');
  }
};

// ============================================
// INITIALIZE ON DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  App.init();

  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {
      // Service worker registration failed - non-critical
    });
  }
});
