/**
 * ===== MÓDULO DE DASHBOARD MEJORADO =====
 * Muestra datos dinámicos reales del usuario en su panel
 */

/**
 * Actualizar sección de "Mi Progreso" con datos reales
 */
function updateProgressDashboard() {
  if (!auth.isAuthenticated()) return;

  const user = auth.getCurrentUser();
  const stats = user.statistics;
  
  // Actualizar tarjetas de progreso
  const progressCards = document.querySelectorAll('.progress-grid .progress-card');
  
  if (progressCards.length >= 3) {
    // Actualizar puntaje total
    const scoreCard = progressCards[0];
    const avgScore = Math.round(user.progress.averageScore) || 0;
    scoreCard.querySelector('p strong').textContent = avgScore + '%';
    scoreCard.querySelector('p').nextElementSibling.textContent = `en ${user.progress.totalTests} evaluaciones`;
    
    // Actualizar nivel
    const levelCard = progressCards[1];
    let level = 'Principiante';
    if (avgScore >= 85) level = 'Avanzado';
    else if (avgScore >= 70) level = 'Intermedio';
    levelCard.querySelector('p strong').textContent = level;
    
    // Actualizar áreas de mejora
    const improvementCard = progressCards[2];
    let improvements = 'Conceptos básicos';
    if (avgScore >= 70) improvements = 'Impuestos, Auditoría';
    if (avgScore >= 85) improvements = 'Casos complejos';
    improvementCard.querySelector('p').textContent = improvements;
  }
  
  // Actualizar tests completados en tabla de resultados
  updateTestResultsTable(user);
}

/**
 * Mostrar tabla de resultados de tests
 */
function updateTestResultsTable(user) {
  const recentTests = user.getRecentTests(5);
  
  // Buscar o crear contenedor de tabla
  let tableContainer = document.getElementById('testResultsTable');
  if (!tableContainer) {
    // Crear el contenedor si no existe
    const progressTool = document.getElementById('progress-tool');
    if (progressTool) {
      tableContainer = document.createElement('div');
      tableContainer.id = 'testResultsTable';
      tableContainer.style.cssText = `
        margin-top: 2rem;
        padding: 2rem;
        background: var(--bg-subtle);
        border-radius: 12px;
        border-left: 4px solid var(--primary);
      `;
      
      const title = document.createElement('h3');
      title.textContent = '📋 Últimos Tests Realizados';
      title.style.marginTop = '0';
      
      tableContainer.appendChild(title);
      progressTool.appendChild(tableContainer);
    }
  }
  
  if (!tableContainer) return;
  
  // Crear tabla de resultados
  let tableHTML = `
    <table style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background: var(--primary-light); border-bottom: 2px solid var(--primary);">
          <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--primary);">Test</th>
          <th style="padding: 1rem; text-align: center; font-weight: 600; color: var(--primary);">Resultado</th>
          <th style="padding: 1rem; text-align: center; font-weight: 600; color: var(--primary);">Porcentaje</th>
          <th style="padding: 1rem; text-align: center; font-weight: 600; color: var(--primary);">Fecha</th>
        </tr>
      </thead>
      <tbody>
  `;
  
  if (recentTests.length === 0) {
    tableHTML += `
      <tr>
        <td colspan="4" style="padding: 2rem; text-align: center; color: var(--text-muted);">
          📝 Aún no has completado ningún test. ¡Comienza a practicar!
        </td>
      </tr>
    `;
  } else {
    recentTests.forEach(test => {
      const percentage = Math.round(test.percentage);
      let statusColor = '#ef4444';
      let statusIcon = '❌';
      
      if (percentage >= 80) {
        statusColor = '#10b981';
        statusIcon = '✅';
      } else if (percentage >= 60) {
        statusColor = '#f59e0b';
        statusIcon = '⚠️';
      }
      
      const date = new Date(test.completedAt).toLocaleDateString('es-ES');
      
      tableHTML += `
        <tr style="border-bottom: 1px solid var(--border);">
          <td style="padding: 1rem; color: var(--text);">${test.testName}</td>
          <td style="padding: 1rem; text-align: center; color: ${statusColor}; font-weight: 600;">
            ${statusIcon} ${test.score}/${test.maxScore}
          </td>
          <td style="padding: 1rem; text-align: center; color: var(--text); font-weight: 600;">
            ${percentage}%
          </td>
          <td style="padding: 1rem; text-align: center; color: var(--text-muted);">
            ${date}
          </td>
        </tr>
      `;
    });
  }
  
  tableHTML += `
      </tbody>
    </table>
  `;
  
  // Reemplazar contenido
  tableContainer.innerHTML = tableContainer.querySelector('h3').outerHTML + tableHTML;
}

/**
 * Actualizar barra de progreso en el header
 */
function updateProgressBar() {
  if (!auth.isAuthenticated()) return;

  const user = auth.getCurrentUser();
  const percentage = Math.min(Math.max(Math.round(user.progress.averageScore || 0), 0), 100);
  
  const progressFill = document.getElementById('progressFill');
  const progressPercent = document.getElementById('progressPercent');
  
  if (progressFill) {
    progressFill.style.width = percentage + '%';
  }
  
  if (progressPercent) {
    progressPercent.textContent = percentage + '%';
  }
}

/**
 * Crear resumen de usuario en el dashboard
 */
function createUserSummary() {
  if (!auth.isAuthenticated()) return;

  const user = auth.getCurrentUser();
  
  // Buscar sección hero
  const heroSection = document.querySelector('.page-hero');
  if (!heroSection) return;
  
  // Crear resumen debajo del hero
  const summary = document.createElement('section');
  summary.style.cssText = `
    background: linear-gradient(135deg, var(--primary-light), var(--accent-light));
    padding: 2rem;
    border-radius: 12px;
    margin-top: 2rem;
    margin-bottom: 2rem;
  `;
  
  summary.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
      <div style="background: white; padding: 1.5rem; border-radius: 12px; border-left: 4px solid var(--primary);">
        <p style="margin: 0; font-size: 0.85rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase;">Bienvenido</p>
        <p style="margin: 0.5rem 0 0 0; font-size: 1.3rem; color: var(--primary); font-weight: 700;">
          ${user.avatar.emoji} ${user.name}
        </p>
      </div>
      
      <div style="background: white; padding: 1.5rem; border-radius: 12px; border-left: 4px solid var(--success);">
        <p style="margin: 0; font-size: 0.85rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase;">Tests Completados</p>
        <p style="margin: 0.5rem 0 0 0; font-size: 1.3rem; color: var(--success); font-weight: 700;">
          ${user.progress.totalTests}
        </p>
      </div>
      
      <div style="background: white; padding: 1.5rem; border-radius: 12px; border-left: 4px solid var(--accent);">
        <p style="margin: 0; font-size: 0.85rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase;">Promedio</p>
        <p style="margin: 0.5rem 0 0 0; font-size: 1.3rem; color: var(--accent); font-weight: 700;">
          ${Math.round(user.progress.averageScore)}%
        </p>
      </div>
      
      <div style="background: white; padding: 1.5rem; border-radius: 12px; border-left: 4px solid #f59e0b;">
        <p style="margin: 0; font-size: 0.85rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase;">Módulos Completados</p>
        <p style="margin: 0.5rem 0 0 0; font-size: 1.3rem; color: #f59e0b; font-weight: 700;">
          ${user.progress.completedModules.length}
        </p>
      </div>
    </div>
  `;
  
  // Insertar después del hero
  heroSection.parentElement.insertBefore(summary, heroSection.nextSibling);
}

/**
 * Marcar módulo como completado
 */
function completeCurrentModule() {
  if (!auth.isAuthenticated()) return;
  
  const currentTool = document.querySelector('[style*="display: block"]');
  if (currentTool && currentTool.id) {
    const moduleName = currentTool.id.replace('-tool', '');
    auth.completeModule(moduleName);
    updateProgressBar();
    updateProgressDashboard();
  }
}

/**
 * Mostrar notificación de logro
 */
function showAchievement(title, description) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    color: white;
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    max-width: 300px;
    animation: slideInRight 0.3s ease-out;
    z-index: 1000;
  `;
  
  notification.innerHTML = `
    <div style="font-weight: 700; margin-bottom: 0.5rem;">🏆 ${title}</div>
    <div style="font-size: 0.9rem; opacity: 0.9;">${description}</div>
  `;
  
  document.body.appendChild(notification);
  
  // Auto-remove después de 4 segundos
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

/**
 * Validar y reaccionar a hitos de progreso
 */
function checkMilestones() {
  if (!auth.isAuthenticated()) return;

  const user = auth.getCurrentUser();
  const stats = user.progress;
  
  // Verificar hitos
  if (stats.totalTests === 1) {
    showAchievement('¡Primer Test!', 'Completaste tu primer test. ¡Excelente comienzo!');
  }
  
  if (stats.totalTests === 5) {
    showAchievement('Practicante', 'Completaste 5 tests. ¡Vas muy bien!');
  }
  
  if (stats.totalTests === 10) {
    showAchievement('Experto en Formación', 'Completaste 10 tests. Demuestras dedicación.');
  }
  
  if (stats.averageScore >= 80 && stats.totalTests > 0) {
    showAchievement('Dominio', 'Tu promedio está en 80% o más. ¡Felicidades!');
  }
  
  if (stats.completedModules.length >= 3) {
    showAchievement('Explorador', 'Completaste 3 o más módulos. Continúa explorando.');
  }
}

/**
 * Inicializar dashboard al cargar página
 */
document.addEventListener('DOMContentLoaded', function() {
  if (typeof auth !== 'undefined' && auth.isAuthenticated()) {
    setTimeout(() => {
      createUserSummary();
      updateProgressBar();
      updateProgressDashboard();
      checkMilestones();
    }, 100);
  }
});
