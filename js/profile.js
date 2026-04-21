/**
 * ===== MÓDULO DE PERFIL DE USUARIO =====
 * Gestiona la visualización y edición del perfil del usuario
 */

/**
 * Abrir modal de edición de perfil
 */
function openProfileModal() {
  if (!auth.isAuthenticated()) {
    alert('Debes iniciar sesión primero.');
    return;
  }

  const user = auth.getCurrentUser();
  const modal = document.createElement('div');
  modal.id = 'profileModal';
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
    animation: fadeIn 0.3s ease-out;
  `;

  const content = document.createElement('div');
  content.style.cssText = `
    background: var(--bg);
    border-radius: 16px;
    padding: 2rem;
    max-width: 500px;
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: var(--shadow-xl);
    animation: slideUp 0.3s ease-out;
  `;

  content.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
      <h2 style="margin: 0; color: var(--primary);">👤 Mi Perfil</h2>
      <button id="closeProfileBtn" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-muted);">✕</button>
    </div>

    <!-- INFORMACIÓN ACTUAL DEL USUARIO -->
    <div style="background: var(--bg-subtle); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
      <div style="text-align: center;">
        <div id="currentAvatar" style="font-size: 4rem; margin-bottom: 1rem;">${user.avatar.emoji}</div>
        <p style="margin: 0.5rem 0; color: var(--text-secondary);">
          <strong style="color: var(--text);">${user.name}</strong>
        </p>
        <p style="margin: 0; color: var(--text-muted); font-size: 0.9rem;">
          ${user.email}
        </p>
        <p style="margin: 0.5rem 0 0 0; color: var(--text-muted); font-size: 0.85rem;">
          Miembro desde ${new Date(user.createdAt).toLocaleDateString('es-ES')}
        </p>
      </div>
    </div>

    <!-- FORMULARIO DE EDICIÓN -->
    <form id="profileForm">
      <div style="margin-bottom: 1.5rem;">
        <label style="font-weight: 600; color: var(--text); display: block; margin-bottom: 0.5rem;">
          Nombre de Perfil
        </label>
        <input 
          type="text" 
          id="profileName" 
          value="${user.name}" 
          placeholder="Tu nombre" 
          style="
            width: 100%;
            padding: 1rem;
            border: 2px solid var(--border);
            border-radius: 10px;
            font-size: 1rem;
            box-sizing: border-box;
            transition: all 0.3s ease;
          "
          onfocus="this.style.borderColor = 'var(--primary)'; this.style.boxShadow = '0 0 0 3px var(--primary-light)';"
          onblur="this.style.borderColor = 'var(--border)'; this.style.boxShadow = 'none';"
        />
        <small style="color: var(--text-muted); display: block; margin-top: 0.25rem;">
          Este nombre se mostrará en tu perfil
        </small>
      </div>

      <div style="margin-bottom: 2rem;">
        <label style="font-weight: 600; color: var(--text); display: block; margin-bottom: 1rem;">
          Elige tu Avatar
        </label>
        <div id="profileAvatarSelector" style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.75rem;">
          <!-- Se llenará dinámicamente -->
        </div>
        <input type="hidden" id="profileSelectedAvatar" value="${AVAILABLE_AVATARS.findIndex(a => a.id === user.avatar.id)}" />
      </div>

      <div style="display: flex; gap: 1rem;">
        <button type="submit" class="primary-button" style="flex: 1; padding: 1rem; border: none; border-radius: 10px; background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: white; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
          💾 Guardar Cambios
        </button>
        <button type="button" id="cancelProfileBtn" style="flex: 1; padding: 1rem; border: 2px solid var(--border); border-radius: 10px; background: var(--bg); color: var(--text); font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
          ❌ Cancelar
        </button>
      </div>
    </form>

    <!-- ESTADÍSTICAS DEL USUARIO -->
    <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--border);">
      <h3 style="color: var(--text); margin: 0 0 1rem 0;">📊 Tus Estadísticas</h3>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
        <div style="background: var(--primary-light); padding: 1rem; border-radius: 10px;">
          <strong style="color: var(--primary); display: block;">Tests Completados</strong>
          <p style="margin: 0.5rem 0 0 0; font-size: 1.5rem; color: var(--primary);">
            ${user.progress.totalTests}
          </p>
        </div>
        <div style="background: var(--accent-light); padding: 1rem; border-radius: 10px;">
          <strong style="color: var(--accent); display: block;">Promedio</strong>
          <p style="margin: 0.5rem 0 0 0; font-size: 1.5rem; color: var(--accent);">
            ${Math.round(user.progress.averageScore)}%
          </p>
        </div>
        <div style="background: var(--success-light); padding: 1rem; border-radius: 10px;">
          <strong style="color: var(--success); display: block;">Módulos</strong>
          <p style="margin: 0.5rem 0 0 0; font-size: 1.5rem; color: var(--success);">
            ${user.progress.completedModules.length}
          </p>
        </div>
        <div style="background: #f0f0ff; padding: 1rem; border-radius: 10px;">
          <strong style="color: #666; display: block;">Rol</strong>
          <p style="margin: 0.5rem 0 0 0; font-size: 1.5rem; color: #666; text-transform: capitalize;">
            ${user.role}
          </p>
        </div>
      </div>
    </div>
  `;

  modal.appendChild(content);
  document.body.appendChild(modal);

  // Llenar selector de avatares
  initializeProfileAvatarSelector(user);

  // Event listeners
  document.getElementById('closeProfileBtn').addEventListener('click', () => modal.remove());
  document.getElementById('cancelProfileBtn').addEventListener('click', () => modal.remove());
  document.getElementById('profileForm').addEventListener('submit', (e) => handleProfileUpdate(e, modal, user));

  // Cerrar al clickear fuera
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
}

/**
 * Llenar el selector de avatares en el modal
 */
function initializeProfileAvatarSelector(user) {
  const selector = document.getElementById('profileAvatarSelector');
  const hiddenInput = document.getElementById('profileSelectedAvatar');
  const currentAvatarDiv = document.getElementById('currentAvatar');
  
  const currentIndex = parseInt(hiddenInput.value);

  AVAILABLE_AVATARS.forEach((avatar, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.title = avatar.name;
    button.style.cssText = `
      padding: 1rem;
      background: var(--bg-subtle);
      border: 2px solid var(--border);
      border-radius: 10px;
      cursor: pointer;
      font-size: 2rem;
      transition: all 0.3s ease;
    `;
    button.textContent = avatar.emoji;

    // Pre-seleccionar el actual
    if (index === currentIndex) {
      button.style.borderColor = 'var(--primary)';
      button.style.backgroundColor = 'var(--primary-light)';
    }

    button.addEventListener('click', (e) => {
      e.preventDefault();
      // Remover selección anterior
      document.querySelectorAll('#profileAvatarSelector button').forEach(btn => {
        btn.style.borderColor = 'var(--border)';
        btn.style.backgroundColor = 'var(--bg-subtle)';
      });

      // Aplicar selección nueva
      button.style.borderColor = 'var(--primary)';
      button.style.backgroundColor = 'var(--primary-light)';
      hiddenInput.value = index;
      currentAvatarDiv.textContent = avatar.emoji;
    });

    selector.appendChild(button);
  });
}

/**
 * Manejar actualización de perfil
 */
function handleProfileUpdate(e, modal, user) {
  e.preventDefault();

  const newName = document.getElementById('profileName').value.trim();
  const avatarIndex = parseInt(document.getElementById('profileSelectedAvatar').value);
  const newAvatar = AVAILABLE_AVATARS[avatarIndex];

  if (!newName) {
    alert('El nombre no puede estar vacío.');
    return;
  }

  // Actualizar en auth
  auth.updateProfile(newName, newAvatar);

  // Mostrar notificación
  showProfileNotification('✅ Perfil actualizado exitosamente', 'success');

  // Actualizar UI
  loadUserData();

  // Cerrar modal después de un delay
  setTimeout(() => {
    modal.remove();
  }, 500);
}

/**
 * Mostrar notificación en el perfil
 */
function showProfileNotification(message, type = 'info') {
  let notificationEl = document.getElementById('profileNotification');
  if (!notificationEl) {
    notificationEl = document.createElement('div');
    notificationEl.id = 'profileNotification';
    notificationEl.style.cssText = `
      position: fixed;
      bottom: 2rem;
      left: 2rem;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      font-weight: 600;
      max-width: 300px;
      animation: slideIn 0.3s ease-out;
      z-index: 1000;
    `;
    document.body.appendChild(notificationEl);
  }

  notificationEl.textContent = message;
  notificationEl.style.background = type === 'error' ? '#fee' : type === 'success' ? '#efe' : '#eef';
  notificationEl.style.color = type === 'error' ? '#c33' : type === 'success' ? '#3c3' : '#33c';
  notificationEl.style.borderLeft = '4px solid ' + (type === 'error' ? '#c33' : type === 'success' ? '#3c3' : '#33c');
  notificationEl.style.display = 'block';

  setTimeout(() => {
    notificationEl.style.display = 'none';
  }, 3000);
}

/**
 * Crear botón de perfil en el header
 */
function createProfileButton() {
  // Buscar si ya existe
  if (document.getElementById('profileBtn')) return;

  const user = auth.getCurrentUser();
  const topbar = document.querySelector('header.topbar');
  if (!topbar) return;

  // Crear contenedor para el botón de perfil
  const profileContainer = document.createElement('div');
  profileContainer.style.cssText = `
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-left: auto;
  `;

  const profileBtn = document.createElement('button');
  profileBtn.id = 'profileBtn';
  profileBtn.style.cssText = `
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.5rem;
    transition: transform 0.3s ease;
    padding: 0.5rem;
  `;
  profileBtn.textContent = user.avatar.emoji;
  profileBtn.title = 'Abrir perfil';
  profileBtn.addEventListener('click', openProfileModal);
  profileBtn.addEventListener('mouseover', () => {
    profileBtn.style.transform = 'scale(1.2)';
  });
  profileBtn.addEventListener('mouseout', () => {
    profileBtn.style.transform = 'scale(1)';
  });

  const nameDisplay = document.createElement('span');
  nameDisplay.style.cssText = `
    color: var(--text);
    font-weight: 600;
    max-width: 150px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `;
  nameDisplay.textContent = user.name;

  profileContainer.appendChild(profileBtn);
  profileContainer.appendChild(nameDisplay);

  // Agregar al final del nav o al topbar
  const nav = topbar.querySelector('nav');
  if (nav) {
    nav.parentElement.insertBefore(profileContainer, nav.nextSibling);
  } else {
    topbar.appendChild(profileContainer);
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  if (auth.isAuthenticated()) {
    createProfileButton();
  }
});
