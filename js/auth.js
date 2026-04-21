/**
 * ===== SISTEMA DE AUTENTICACIÓN Y GESTIÓN DE USUARIO =====
 * Módulo especializado en gestión de autenticación, perfiles de usuario y persistencia.
 * Todo se guarda en localStorage de forma robusta y escalable.
 */

// ===== AVATARES DISPONIBLES =====
const AVAILABLE_AVATARS = [
  { id: 1, emoji: '👨‍💼', name: 'Ejecutivo' },
  { id: 2, emoji: '👩‍💼', name: 'Profesional' },
  { id: 3, emoji: '🧑‍💻', name: 'Analista' },
  { id: 4, emoji: '👨‍🎓', name: 'Estudiante' },
  { id: 5, emoji: '👩‍🎓', name: 'Académica' },
  { id: 6, emoji: '🤵', name: 'Contador' },
  { id: 7, emoji: '💼', name: 'Empresario' },
  { id: 8, emoji: '📊', name: 'Analista Datos' },
  { id: 9, emoji: '🧮', name: 'Matemático' },
  { id: 10, emoji: '📈', name: 'Financiero' }
];

/**
 * ===== CLASE USUARIO =====
 * Estructura completa de datos de usuario con métodos de gestión
 */
class User {
  constructor(email, role, name = '', avatar = AVAILABLE_AVATARS[0]) {
    this.id = this._generateId();
    this.email = email;
    this.role = role; // estudiante, profesor, contribuyente
    this.name = name || email.split('@')[0];
    this.avatar = avatar;
    this.createdAt = new Date().toISOString();
    this.lastLogin = new Date().toISOString();
    
    // Progreso y resultados
    this.progress = {
      totalTests: 0,
      totalScore: 0,
      averageScore: 0,
      completedModules: [],
      lastActivity: new Date().toISOString()
    };
    
    // Resultados de tests
    this.tests = [];
    
    // Estadísticas por rol
    this.statistics = this._initializeStatistics(role);
  }

  _generateId() {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  _initializeStatistics(role) {
    const baseStats = {
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };

    switch(role) {
      case 'estudiante':
        return {
          ...baseStats,
          testsAttempted: 0,
          averageTestScore: 0,
          practicalExercisesCompleted: 0,
          currentLevel: 1,
          hoursSpent: 0
        };
      case 'profesor':
        return {
          ...baseStats,
          examsCreated: 0,
          presentationsCreated: 0,
          rating: 0,
          studentsAssigned: []
        };
      case 'contribuyente':
        return {
          ...baseStats,
          simulationsRun: 0,
          totalQuestionAsked: 0,
          taxDeclarationsFile: 0
        };
      default:
        return baseStats;
    }
  }

  updateLastLogin() {
    this.lastLogin = new Date().toISOString();
  }

  updateProfile(name, avatar) {
    if (name) this.name = name;
    if (avatar) this.avatar = avatar;
  }

  addTestResult(testData) {
    const result = {
      id: 'test_' + Date.now(),
      testName: testData.testName,
      score: testData.score,
      maxScore: testData.maxScore,
      percentage: (testData.score / testData.maxScore) * 100,
      completedAt: new Date().toISOString(),
      answers: testData.answers || []
    };

    this.tests.push(result);
    
    // Actualizar progreso
    this.progress.totalTests = this.tests.length;
    this.progress.totalScore += result.score;
    this.progress.averageScore = this.progress.totalScore / this.progress.totalTests;
    this.progress.lastActivity = new Date().toISOString();

    // Actualizar estadísticas del rol
    if (this.role === 'estudiante') {
      this.statistics.testsAttempted = this.tests.length;
      this.statistics.averageTestScore = this.progress.averageScore;
    }

    return result;
  }

  getTestHistory() {
    return this.tests.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
  }

  getRecentTests(limit = 5) {
    return this.getTestHistory().slice(0, limit);
  }

  addProgress(moduleName) {
    if (!this.progress.completedModules.includes(moduleName)) {
      this.progress.completedModules.push(moduleName);
      this.progress.lastActivity = new Date().toISOString();
    }
  }

  toJSON() {
    return {
      id: this.id,
      email: this.email,
      role: this.role,
      name: this.name,
      avatar: this.avatar,
      createdAt: this.createdAt,
      lastLogin: this.lastLogin,
      progress: this.progress,
      tests: this.tests,
      statistics: this.statistics
    };
  }

  static fromJSON(data) {
    const user = new User(data.email, data.role, data.name, data.avatar);
    user.id = data.id;
    user.createdAt = data.createdAt;
    user.lastLogin = data.lastLogin;
    user.progress = data.progress;
    user.tests = data.tests || [];
    user.statistics = data.statistics;
    return user;
  }
}

/**
 * ===== SISTEMA DE AUTENTICACIÓN =====
 * Gestiona login, logout, sesiones y persistencia
 */
class AuthSystem {
  constructor() {
    this.currentUser = null;
    this.storageKey = 'michieleplatform_auth';
    this.loadSession();
  }

  /**
   * Registrar nuevo usuario o login existente
   */
  login(email, role, name = '') {
    const storedUser = this._getStoredUser(email, role);

    if (storedUser) {
      // Usuario existente
      this.currentUser = User.fromJSON(storedUser);
      this.currentUser.updateLastLogin();
    } else {
      // Nuevo usuario
      this.currentUser = new User(email, role, name);
    }

    this.saveSession();
    return this.currentUser;
  }

  /**
   * Cerrar sesión
   */
  logout() {
    this.currentUser = null;
    localStorage.removeItem(this.storageKey);
    sessionStorage.removeItem('current_session');
  }

  /**
   * Guardar sesión actual
   */
  saveSession() {
    if (this.currentUser) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.currentUser.toJSON()));
      sessionStorage.setItem('current_session', this.currentUser.id);
    }
  }

  /**
   * Cargar sesión guardada
   */
  loadSession() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        this.currentUser = User.fromJSON(data);
      } catch (e) {
        console.error('Error loading session:', e);
        this.logout();
      }
    }
  }

  /**
   * Verificar si hay usuario autenticado
   */
  isAuthenticated() {
    return this.currentUser !== null;
  }

  /**
   * Obtener usuario actual
   */
  getCurrentUser() {
    return this.currentUser;
  }

  /**
   * Actualizar perfil de usuario
   */
  updateProfile(name, avatar) {
    if (this.currentUser) {
      this.currentUser.updateProfile(name, avatar);
      this.saveSession();
      return true;
    }
    return false;
  }

  /**
   * Guardar resultado de test
   */
  saveTestResult(testData) {
    if (this.currentUser) {
      const result = this.currentUser.addTestResult(testData);
      this.saveSession();
      return result;
    }
    return null;
  }

  /**
   * Obtener historial de tests del usuario
   */
  getTestHistory() {
    if (this.currentUser) {
      return this.currentUser.getTestHistory();
    }
    return [];
  }

  /**
   * Marcar módulo como completado
   */
  completeModule(moduleName) {
    if (this.currentUser) {
      this.currentUser.addProgress(moduleName);
      this.saveSession();
    }
  }

  /**
   * Obtener usuario almacenado por email y rol
   */
  _getStoredUser(email, role) {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        if (data.email === email && data.role === role) {
          return data;
        }
      } catch (e) {
        console.error('Error retrieving user:', e);
      }
    }
    return null;
  }

  /**
   * Obtener estadísticas del usuario
   */
  getUserStats() {
    if (this.currentUser) {
      return {
        email: this.currentUser.email,
        name: this.currentUser.name,
        role: this.currentUser.role,
        testsCompleted: this.currentUser.progress.totalTests,
        averageScore: this.currentUser.progress.averageScore,
        modulesCompleted: this.currentUser.progress.completedModules.length,
        lastActivity: this.currentUser.progress.lastActivity,
        memberSince: new Date(this.currentUser.createdAt).toLocaleDateString('es-ES')
      };
    }
    return null;
  }
}

// ===== INSTANCIA GLOBAL =====
const auth = new AuthSystem();

/**
 * Función auxiliar para verificar autenticación en páginas protegidas
 */
function checkAuthentication(requiredRole = null) {
  if (!auth.isAuthenticated()) {
    window.location.href = '../login.html';
    return false;
  }

  const user = auth.getCurrentUser();
  if (requiredRole && user.role !== requiredRole) {
    alert('Acceso denegado. Este módulo es solo para ' + requiredRole + 's.');
    window.location.href = '../index.html';
    return false;
  }

  return true;
}

/**
 * Función para cargar datos del usuario en la página
 */
function loadUserData() {
  if (!auth.isAuthenticated()) return;

  const user = auth.getCurrentUser();
  
  // Mostrar email en el perfil
  const emailElements = document.querySelectorAll('#userEmail');
  emailElements.forEach(el => {
    el.textContent = user.name + ' (' + user.email + ')';
  });

  // Mostrar avatar si existe elemento
  const avatarElements = document.querySelectorAll('.user-avatar');
  avatarElements.forEach(el => {
    el.textContent = user.avatar.emoji;
    el.title = user.avatar.name;
  });

  // Mostrar progreso si existe elemento
  const progressBarEl = document.getElementById('progressFill');
  const progressPercentEl = document.getElementById('progressPercent');
  if (progressBarEl && progressPercentEl) {
    const percentage = Math.min(user.progress.averageScore || 0, 100);
    progressBarEl.style.width = percentage + '%';
    progressPercentEl.textContent = Math.round(percentage) + '%';
  }

  // Mostrar perfil de usuario
  const userProfileEl = document.getElementById('userProfile');
  if (userProfileEl) {
    userProfileEl.style.display = 'block';
  }
}

/**
 * Función para manejar logout
 */
function handleLogout() {
  if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
    auth.logout();
    window.location.href = '../login.html';
  }
}

// Asegurar que el logout se ejecute cuando se hace clic en el botón
document.addEventListener('DOMContentLoaded', function() {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }
});
