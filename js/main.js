// ===== SISTEMA DE NAVEGACIÓN DASHBOARD =====
function showTool(toolName) {
  // Ocultar todas las herramientas con animación
  const allTools = document.querySelectorAll('.module-card, #tool-container');
  allTools.forEach(tool => {
    tool.style.animation = 'fadeOut 0.2s ease-out';
    setTimeout(() => {
      tool.style.display = 'none';
    }, 150);
  });
  
  // Ocultar dashboard menu con animación
  const dashboardMenu = document.querySelector('.dashboard-menu');
  if (dashboardMenu) {
    dashboardMenu.style.animation = 'fadeOut 0.2s ease-out';
    setTimeout(() => {
      dashboardMenu.style.display = 'none';
    }, 150);
  }
  
  // Mostrar herramienta seleccionada con animación
  setTimeout(() => {
    const selectedTool = document.getElementById(toolName + '-tool');
    if (selectedTool) {
      selectedTool.style.display = 'block';
      selectedTool.style.animation = 'fadeInUp 0.3s ease-out';
      selectedTool.scrollIntoView({ behavior: 'smooth', block: 'start' });
      
      // Marcar módulo como visitado
      if (typeof auth !== 'undefined' && auth.isAuthenticated()) {
        auth.completeModule(toolName);
      }
    }
  }, 150);
}

function hideTool(toolName) {
  // Ocultar herramienta actual con animación
  const tool = document.getElementById(toolName + '-tool');
  if (tool) {
    tool.style.animation = 'fadeOut 0.2s ease-out';
    setTimeout(() => {
      tool.style.display = 'none';
    }, 150);
  }
  
  // Mostrar dashboard menu con animación
  setTimeout(() => {
    const dashboardMenu = document.querySelector('.dashboard-menu');
    if (dashboardMenu) {
      dashboardMenu.style.display = 'block';
      dashboardMenu.style.animation = 'fadeInUp 0.3s ease-out';
    }
    
    // Scroll al inicio del dashboard
    const heroEl = document.querySelector('.page-hero');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 150);
}

// ===== GESTIÓN DEL CHAT FLOTANTE =====
function openChat() {
  const widget = document.getElementById('chatWidget');
  if (widget) {
    widget.style.display = 'flex';
    // Enfocar en el input automáticamente
    setTimeout(() => {
      const input = document.getElementById('assistantInput');
      if (input) input.focus();
    }, 100);
  }
}

function closeChat() {
  const widget = document.getElementById('chatWidget');
  if (widget) widget.style.display = 'none';
}

// ===== FUNCIONES DE MENSAJERÍA =====
function addAssistantMessage(text) {
  const chatBody = document.getElementById('chatBody');
  if (!chatBody) return;
  
  const message = document.createElement('div');
  message.className = 'assistant-message';
  message.textContent = text;
  message.style.animation = 'fadeInUp 0.3s ease-out';
  chatBody.appendChild(message);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function addUserMessage(text) {
  const chatBody = document.getElementById('chatBody');
  if (!chatBody) return;
  
  const message = document.createElement('div');
  message.className = 'user-message';
  message.textContent = text;
  message.style.animation = 'fadeInUp 0.3s ease-out';
  chatBody.appendChild(message);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// ===== ASISTENTE INTELIGENTE MEJORADO =====
function getAssistantAnswer(question) {
  const text = question.toLowerCase().trim();
  
  // Saludos
  if (text.includes('hola') || text.includes('ey') || text.includes('hi')) {
    return '¡Hola! 👋 Soy tu asistente especializado en contabilidad. Puedo ayudarte con conceptos, impuestos, ejercicios, procedimientos fiscales y más. ¿Qué necesitas?';
  }
  
  // IVA
  if (text.includes('iva')) {
    return '💰 IVA (Impuesto al Valor Agregado): Se aplica a ventas y compras de bienes/servicios. Tasa estándar en México: 16%. Es indirecto y debe retenerse/pagarse al SAT. El ISR (Impuesto sobre la Renta) es directo y grava tu ingreso neto.';
  }
  
  // Impuestos generales
  if (text.includes('impuesto')) {
    return '📊 Hay varios impuestos: IVA (al consumo), ISR (sobre renta), IEPS (productos especiales). Para reducir ISR, usa gastos deducibles válidos documentados. ¿Necesitas saber sobre alguno específico?';
  }
  
  // Balance General
  if (text.includes('balance') || text.includes('estado financiero')) {
    return '📋 Balance General muestra la posición financiera: Activos = Pasivos + Capital. Activos: bienes/derechos. Pasivos: deudas. Capital: patrimonio. Es el estado más importante para empresas.';
  }
  
  // Contabilidad básica
  if (text.includes('contabilidad') || text.includes('contable')) {
    return '📚 Contabilidad registra operaciones financieras. Conceptos clave: Activo (bienes), Pasivo (deudas), Capital (patrimonio), Ingresos, Gastos. La ecuación: A = P + C. ¿Qué tema específico?';
  }
  
  // Facturación
  if (text.includes('factura') || text.includes('factur')) {
    return '🧾 Para facturar: RFC válido y activo, CFDI genérico/específico según cliente, datos completos del receptor, descripción del producto/servicio. Todas las facturas deben ser comprobantes electrónicos (CFDI) expedidos por el SAT.';
  }
  
  // RFC
  if (text.includes('rfc')) {
    return '🔐 RFC (Registro Federal de Contribuyentes): 13 caracteres para personas morales, 18 para físicas. Necesario para facturar, declarar impuestos y operaciones bancarias. Obtenlo en cualquier SAT presencial o en línea.';
  }
  
  // Declaración de impuestos
  if (text.includes('declaración') || text.includes('declarar')) {
    return '📅 Declaración anual ISR: Se presenta de abril a mayo. Necesitas: RFC activo, estados de cuenta, comprobantes fiscales de gastos, nóminas. Puedes usar asesor para presentarla. Multa por retraso: 10% de impuesto.';
  }
  
  // Cuentas / Clasificación
  if (text.includes('cuenta') || text.includes('clasificar')) {
    return '💳 Clasificación básica de cuentas: Activo (Circulante: Caja, Bancos Clientes; Fijo: Inmuebles, Equipos). Pasivo (Circulante: Proveedores; Largo Plazo: Préstamos). Capital: Patrimonio+Utilidades.';
  }
  
  // Gastos deducibles
  if (text.includes('gasto') || text.includes('deducible') || text.includes('deducción')) {
    return '📉 Gastos deducibles válidos: Salarios, servicios profesionales, renta, servicios (agua, luz, teléfono), compras de materiales. Reduce tu base gravable. Necesarios: Comprobante fiscal válido y relación con actividad.';
  }
  
  // Reto / Ejercicio
  if (text.includes('reto') || text.includes('desafío') || text.includes('ejercicio')) {
    return '🎯 El reto diario en Estudiante: Clasifica cuentas correctamente en Activo/Pasivo/Capital en 3 minutos. Usa la sección "Evaluaciones Prácticas" para arrastrar y soltar las cuentas.';
  }
  
  // Simulador
  if (text.includes('simulador') || text.includes('calcular impuesto') || text.includes('simular')) {
    return '🧮 Simulador fiscal: Ingresa ingresos y gastos deducibles. Calcula automáticamente tu base gravable y el impuesto estimado. Herramienta educativa para entender cómo funciona el cálculo de ISR.';
  }
  
  // Ayuda general
  if (text.includes('ayuda') || text.includes('help') || text.includes('cómo')) {
    return '🆘 Puedo ayudarte con: Conceptos contables, cálculos de impuestos, procedimientos fiscales, clasificación de cuentas, dudas sobre facturación, declaraciones e impuestos. ¿Cuál es tu pregunta?';
  }
  
  // Progreso / Ranking
  if (text.includes('progreso') || text.includes('ranking') || text.includes('calificación')) {
    return '📈 Tu progreso se muestra en la sección "Mi Progreso" de Estudiante. Incluye: Puntaje total, nivel actual, áreas de mejora y ranking. ¡Sigue practicando para mejorar tu desempeño!';
  }
  
  // Recursos
  if (text.includes('recurso') || text.includes('descargar') || text.includes('material')) {
    return '📥 Encontrarás recursos en cada módulo: Resúmenes, mapas mentales, formatos descargables, diapositivas y ejercicios listos para usar. Todos están optimizados para aprendizaje.';
  }
  
  // Profesores
  if (text.includes('profesor') || text.includes('docente') || text.includes('enseñanza')) {
    return '👨‍🏫 Para profesores: Usa el Generador de Exámenes y Diapositivas para crear materiales en minutos. Accede a la Biblioteca de Recursos: diapositivas, ejercicios y casos reales. ¡Ahorra tiempo y estandariza calidad!';
  }
  
  // Contribuyentes
  if (text.includes('contribuyente') || text.includes('fiscal') || text.includes('sat')) {
    return '💼 Para contribuyentes: Consulta Guías paso a paso, usa el Simulador fiscal, revisa FAQ sobre obligaciones. Todo lo que necesitas: declaraciones, facturación, deducciones, plazos. ¿Qué duda específica tienes?';
  }
  
  // Respuesta por defecto
  return '🤔 Interesante pregunta. Te recomiendo explorar la sección correspondiente o especificar más tu duda. Puedo ayudarte con: contabilidad, impuestos, procedimientos, ejercicios o recursos. ¿Qué tema necesitas?';
}

// ===== DESCARGA DE ARCHIVOS =====
function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ===== EVALUACIONES TEÓRICAS =====
function evaluateQuiz() {
  const answers = {
    q1: 'balance',
    q2: 'bienes',
    q3: 'isr',
    q4: 'verificar',
    q5: 'resultados',
    q6: 'ingresos',
    q7: 'valor',
    q8: 'factura',
    q9: 'verificar',
    q10: 'patrimonio'
  };
  
  let score = 0;
  let answered = 0;
  const userAnswers = {};
  
  Object.keys(answers).forEach(key => {
    const selected = document.querySelector(`input[name="${key}"]:checked`);
    if (selected) {
      answered += 1;
      userAnswers[key] = selected.value;
      if (selected.value === answers[key]) score += 1;
    }
  });
  
  const result = document.getElementById('quizResult');
  if (!result) return;
  
  if (answered < 10) {
    result.innerHTML = '⚠️ <strong>Completa todas las preguntas antes de calificar.</strong>';
    result.style.borderLeftColor = '#f59e0b';
    return;
  }
  
  const percent = (score / 10) * 100;
  let feedback = '✅ Buen trabajo. Revisa los temas donde tu respuesta fue incorrecta.';
  let color = '#10b981';
  
  if (percent === 100) {
    feedback = '🎉 ¡Excelente! Obtuviste la calificación máxima (100%).';
    color = '#10b981';
  } else if (percent >= 80) {
    feedback = '👍 Muy bien. Refuerza los conceptos donde tuviste dudas.';
    color = '#10b981';
  } else if (percent >= 60) {
    feedback = '📚 Necesitas reforzar algunos conceptos básicos.';
    color = '#f59e0b';
  } else {
    feedback = '⚠️ Estudia más sobre contabilidad básica. Consulta la sección de recursos.';
    color = '#ef4444';
  }
  
  result.innerHTML = `
    <strong>Tu Resultado:</strong> ${score}/10 respuestas correctas (${percent.toFixed(0)}%)<br>
    <strong style="color: ${color};">${feedback}</strong>
  `;
  result.style.borderLeftColor = color;
  
  // Guardar resultado en el nuevo sistema de autenticación
  if (typeof auth !== 'undefined' && auth.isAuthenticated()) {
    const testResult = auth.saveTestResult({
      testName: 'Evaluación Teórica de Contabilidad',
      score: score,
      maxScore: 10,
      answers: userAnswers
    });
    
    // Actualizar UI del progreso si existe
    if (typeof loadUserData === 'function') {
      loadUserData();
    }
  }
  
  // Mantener compatibilidad con localStorage antiguo
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.role === 'estudiante') {
    const progress = JSON.parse(localStorage.getItem('studentProgress') || '{}');
    progress.quizScore = percent;
    progress.lastQuiz = new Date().toISOString();
    localStorage.setItem('studentProgress', JSON.stringify(progress));
  }
}

// ===== DRAG & DROP MEJORADO =====
function initDragDrop() {
  const items = document.querySelectorAll('.drag-item');
  const zones = document.querySelectorAll('.drop-zone');
  let draggedItem = null;
  
  items.forEach(item => {
    item.addEventListener('dragstart', event => {
      draggedItem = item;
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', item.id);
      item.style.opacity = '0.6';
    });
    
    item.addEventListener('dragend', () => {
      item.style.opacity = '1';
    });
  });
  
  zones.forEach(zone => {
    zone.addEventListener('dragover', event => {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      zone.style.background = 'rgba(5, 82, 204, 0.15)';
      zone.style.borderColor = 'var(--primary)';
    });
    
    zone.addEventListener('dragleave', () => {
      zone.style.background = 'rgba(5, 82, 204, 0.05)';
      zone.style.borderColor = 'var(--primary)';
    });
    
    zone.addEventListener('drop', event => {
      event.preventDefault();
      zone.style.background = 'rgba(5, 82, 204, 0.05)';
      
      const itemId = event.dataTransfer.getData('text/plain');
      const dragged = document.getElementById(itemId);
      
      if (dragged && zone) {
        // Si la zona ya tiene un item, devolverlo al panel
        const existingItem = zone.querySelector('.drag-item');
        if (existingItem && existingItem.id !== itemId) {
          const dragPanel = document.querySelector('.drag-panel');
          if (dragPanel) dragPanel.appendChild(existingItem);
        }
        
        // Agregar el nuevo item
        zone.textContent = '';
        zone.appendChild(dragged);
      }
    });
  });
  
  // Botón para validar
  const checkButton = document.getElementById('checkDrag');
  if (checkButton) {
    checkButton.addEventListener('click', () => {
      const result = document.getElementById('dragResult');
      if (!result) return;
      
      let correct = 0;
      zones.forEach(zone => {
        const expected = zone.dataset.answer;
        const item = zone.querySelector('.drag-item');
        if (item && item.id === expected) correct += 1;
      });
      
      const totalZones = zones.length;
      const percent = (correct / totalZones) * 100;
      
      if (correct === totalZones) {
        result.innerHTML = '✅ <strong>¡Perfecto! El balance general está clasificado correctamente.</strong><br>Activos y Pasivos/Capital bien organizados.';
        result.style.borderLeftColor = '#10b981';
      } else {
        result.innerHTML = `⚠️ <strong>Progreso:</strong> ${correct}/${totalZones} elementos correctamente clasificados (${percent.toFixed(0)}%).<br>Revisa la clasificación de cuentas: Activos vs Pasivos/Capital.`;
        result.style.borderLeftColor = '#f59e0b';
      }
    });
  }
}

// ===== CALCULADORA DE IMPUESTOS =====
function calculateIncomeTax(formId, resultId, baseId, expenseId, rateId) {
  const form = document.getElementById(formId);
  if (!form) return;
  
  form.addEventListener('submit', event => {
    event.preventDefault();
    
    const income = Number(document.getElementById(baseId).value);
    const expenses = Number(document.getElementById(expenseId).value);
    const rate = Number(document.getElementById(rateId).value) / 100;
    
    if (income < 0 || expenses < 0 || rate < 0) {
      const result = document.getElementById(resultId);
      if (result) {
        result.innerHTML = '⚠️ Los valores deben ser positivos.';
        result.style.borderLeftColor = '#ef4444';
      }
      return;
    }
    
    const taxable = Math.max(0, income - expenses);
    const tax = taxable * rate;
    const netIncome = taxable - tax;
    
    const result = document.getElementById(resultId);
    if (result) {
      result.innerHTML = `
        <strong>💰 Base Gravable:</strong> $${taxable.toFixed(2)} MXN<br>
        <strong>📊 Tasa Impuesto:</strong> ${(rate * 100).toFixed(1)}%<br>
        <strong>💵 Impuesto Estimado:</strong> $${tax.toFixed(2)} MXN<br>
        <strong style="color: var(--success);">✅ Ingreso Neto:</strong> $${netIncome.toFixed(2)} MXN
      `;
      result.style.borderLeftColor = '#10b981';
      
      // Guardar estadística
      const user = JSON.parse(localStorage.getItem('user'));
      if (user && user.role === 'contribuyente') {
        const stats = JSON.parse(localStorage.getItem('contributorStats') || '{}');
        stats.simulations = (stats.simulations || 0) + 1;
        localStorage.setItem('contributorStats', JSON.stringify(stats));
        // Actualizar display si existe
        const simEl = document.getElementById('simulationsCount');
        if (simEl) simEl.textContent = stats.simulations;
      }
    }
  });
}

// ===== DESCARGA DE RECURSOS =====
function initResourceDownload() {
  const buttons = document.querySelectorAll('[data-file]');
  buttons.forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const fileName = button.dataset.file;
      const content = `RECURSO DE ESTUDIO: ${fileName}
=====================================

Este documento contiene apuntes y ejercicios fundamentales para apoyo educativo en contabilidad y finanzas.

CONTENIDO INCLUIDO:
- Definiciones clave
- Ejemplos prácticos
- Fórmulas importantes
- Preguntas de autoevaluación
- Referencias académicas

RECOMENDACIONES:
1. Lee el contenido detenidamente
2. Revisa los ejemplos
3. Practica con los ejercicios
4. Relaciona con las lecciones teóricas

Descargado desde Plataforma Contaduría & Finanzas
=====================================`;
      downloadTextFile(fileName, content);
    });
  });
}

// ===== GENERADOR DE EXÁMENES MEJORADO =====
function initExamGenerator() {
  const form = document.getElementById('examGeneratorForm');
  if (!form) return;
  
  form.addEventListener('submit', event => {
    event.preventDefault();
    
    const title = document.getElementById('examTitle').value.trim() || 'Examen de Contabilidad';
    const typeSelect = document.getElementById('questionType');
    const type = typeSelect.value;
    const typeLabel = typeSelect.options[typeSelect.selectedIndex].text;
    const description = document.getElementById('examDescription').value.trim() || 'Evaluación general';
    
    // Generar preguntas automáticas según el tipo
    const questions = generateExamQuestions(type, description);
    
    const result = document.getElementById('examResult');
    if (result) {
      let questionsHTML = questions.map((q, i) => `
        <div style="margin: 1.5rem 0; padding: 1rem; background: var(--bg-subtle); border-radius: 12px; border-left: 4px solid var(--primary);">
          <p><strong>Pregunta ${i + 1}: ${q}</strong></p>
          ${type === 'multiple' ? `
            <input type="text" placeholder="Opción A" style="width: 100%; margin: 0.5rem 0; padding: 0.5rem; border: 1px solid var(--border); border-radius: 8px;">
            <input type="text" placeholder="Opción B" style="width: 100%; margin: 0.5rem 0; padding: 0.5rem; border: 1px solid var(--border); border-radius: 8px;">
            <input type="text" placeholder="Opción C" style="width: 100%; margin: 0.5rem 0; padding: 0.5rem; border: 1px solid var(--border); border-radius: 8px;">
          ` : `<textarea placeholder="Espacio para respuesta" style="width: 100%; margin: 0.5rem 0; padding: 0.5rem; border: 1px solid var(--border); border-radius: 8px; min-height: 80px;"></textarea>`}
        </div>
      `).join('');
      
      result.innerHTML = `
        <div style="margin-top: 1.5rem; padding: 2rem; background: var(--primary-light); border-radius: 14px; border: 1px solid var(--primary);">
          <h3 style="color: var(--primary); margin-top: 0;">✅ ${title}</h3>
          <p><strong>Tipo:</strong> ${typeLabel}</p>
          <p><strong>Tema:</strong> ${description}</p>
          <p style="color: var(--text-muted);">Total de preguntas: ${questions.length}</p>
          
          <div style="margin-top: 1.5rem;">
            <h4 style="margin-bottom: 1rem;">📋 Vista Previa del Examen:</h4>
            ${questionsHTML}
          </div>
          
          <p style="margin-top: 1.5rem; color: var(--text-secondary); font-size: 0.9rem;">
            ✓ Examen generado correctamente. Puedes imprimir o compartir con tus estudiantes.
          </p>
        </div>
      `;
      result.style.borderLeftColor = '#10b981';
      
      // Guardar estadística
      const user = JSON.parse(localStorage.getItem('user'));
      if (user && user.role === 'profesor') {
        const stats = JSON.parse(localStorage.getItem('professorStats') || '{}');
        stats.exams = (stats.exams || 0) + 1;
        localStorage.setItem('professorStats', JSON.stringify(stats));
        // Actualizar display si existe
        const examsEl = document.getElementById('examsCreated');
        if (examsEl) examsEl.textContent = stats.exams;
      }
    }
  });
}

// Generar preguntas automáticas realistas
function generateExamQuestions(type, topic) {
  const topicLower = topic.toLowerCase();
  
  const allQuestions = {
    'balance': [
      '¿Cuál es la ecuación fundamental del balance general?',
      'Define qué son los activos corrientes.',
      'Explica la diferencia entre pasivo corriente y pasivo no corriente.',
      'Si una empresa tiene activos por $500,000 y pasivos por $200,000, ¿cuál es su capital?',
      '¿Cuál es el propósito principal de un balance general?'
    ],
    'impuestos': [
      '¿Cuál es la tasa estándar de IVA en México?',
      'Explica la diferencia entre ISR e IVA.',
      '¿Cuáles son ejemplos de gastos deducibles?',
      '¿En qué período debe presentarse la declaración anual de ISR?',
      '¿Qué es la base gravable y cómo se calcula?'
    ],
    'diagnostica': [
      '¿Qué es la contabilidad?',
      '¿Cuáles son los tres elementos del balance general?',
      '¿Qué es una factura?',
      '¿Para qué sirve la auditoría?',
      '¿Cuál es la importancia de mantener registros contables?'
    ]
  };
  
  // Seleccionar preguntas según el tema
  let questions = [];
  
  if (topicLower.includes('balance') || topicLower.includes('estado')) {
    questions = allQuestions.balance;
  } else if (topicLower.includes('impuesto') || topicLower.includes('isr') || topicLower.includes('iva')) {
    questions = allQuestions.impuestos;
  } else {
    questions = allQuestions.diagnostica;
  }
  
  // Retornar aleatorio (primeras 4-5)
  return questions.slice(0, 4 + Math.floor(Math.random() * 2));
}

// ===== GENERADOR DE DIAPOSITIVAS MEJORADO =====
function initSlideGenerator() {
  const form = document.getElementById('slideGeneratorForm');
  if (!form) return;
  
  form.addEventListener('submit', event => {
    event.preventDefault();
    
    const topic = document.getElementById('slideTopic').value.trim() || 'Contabilidad General';
    const count = Number(document.getElementById('slideCount').value) || 5;
    
    // Generar contenido automático para las diapositivas
    const slides = generateSlideContent(topic, Math.min(count, 12));
    
    const result = document.getElementById('slideResult');
    if (result) {
      let slidesHTML = slides.map((slide, i) => `
        <div style="margin: 1.5rem 0; padding: 1.5rem; background: linear-gradient(135deg, var(--primary-light), var(--accent-light)); border-radius: 12px; border-left: 4px solid var(--primary);">
          <h4 style="color: var(--primary); margin-top: 0; margin-bottom: 0.8rem;">📊 Diapositiva ${i + 1}: ${slide.title}</h4>
          <ul style="margin: 0; padding-left: 1.5rem; color: var(--text-secondary);">
            ${slide.points.map(p => `<li>${p}</li>`).join('')}
          </ul>
        </div>
      `).join('');
      
      result.innerHTML = `
        <div style="margin-top: 1.5rem; padding: 2rem; background: var(--success-light); border-radius: 14px; border: 1px solid var(--success);">
          <h3 style="color: var(--success); margin-top: 0;">✅ Presentación Creada</h3>
          <p><strong>Tema:</strong> ${topic}</p>
          <p><strong>Total de diapositivas:</strong> ${slides.length}</p>
          <p><strong>Duración estimada:</strong> ${Math.ceil(slides.length * 2.5)} minutos</p>
          
          <div style="margin-top: 1.5rem;">
            <h4 style="margin-bottom: 1rem;">📑 Estructura de la Presentación:</h4>
            ${slidesHTML}
          </div>
          
          <p style="margin-top: 1.5rem; color: var(--text-secondary); font-size: 0.9rem;">
            ✓ Presentación generada exitosamente. Personaliza los puntos según necesites.
          </p>
        </div>
      `;
      result.style.borderLeftColor = '#0f766e';
      
      // Guardar estadística
      const user = JSON.parse(localStorage.getItem('user'));
      if (user && user.role === 'profesor') {
        const stats = JSON.parse(localStorage.getItem('professorStats') || '{}');
        stats.slides = (stats.slides || 0) + 1;
        localStorage.setItem('professorStats', JSON.stringify(stats));
        // Actualizar display si existe
        const slidesEl = document.getElementById('slidesCreated');
        if (slidesEl) slidesEl.textContent = stats.slides;
      }
    }
  });
}

// Generar contenido de diapositivas realista
function generateSlideContent(topic, slideCount) {
  const topicLower = topic.toLowerCase();
  
  let baseSlides = [
    {
      title: 'Introducción',
      points: [`Tema: ${topic}`, 'Objetivos de aprendizaje', 'Duración y evaluación']
    }
  ];
  
  if (topicLower.includes('balance') || topicLower.includes('estados')) {
    baseSlides.push(
      { title: 'Concepto de Balance General', points: ['Definición y propósito', 'Ecuación fundamental: A = P + C', 'Importancia en la gestión financiera'] },
      { title: 'Componentes: Activos', points: ['Activos corrientes (corto plazo)', 'Activos fijos (largo plazo)', 'Ejemplos: caja, bancos, inventarios, propiedades'] },
      { title: 'Componentes: Pasivos', points: ['Pasivos corrientes', 'Pasivos a largo plazo', 'Ejemplos: proveedores, préstamos, impuestos por pagar'] },
      { title: 'Componentes: Capital', points: ['Capital invertido', 'Utilidades acumuladas', 'Cálculo y cambios en el patrimonio'] },
      { title: 'Lectura e Interpretación', points: ['Liquidez y solvencia', 'Ratios financieros básicos', 'Análisis de tendencias'] }
    );
  } else if (topicLower.includes('impuesto') || topicLower.includes('isr')) {
    baseSlides.push(
      { title: 'Sistema de Impuestos en México', points: ['Tipos: IVA, ISR, IEPS', 'Recaudación y distribución', 'Importancia fiscal'] },
      { title: 'ISR - Impuesto sobre la Renta', points: ['Definición y aplicación', 'Base gravable = Ingresos - Gastos', 'Tasas y plazos de declaración'] },
      { title: 'Gastos Deducibles', points: ['Qué se puede deducir', 'Documentación necesaria', 'Límites y restricciones'] },
      { title: 'IVA - Impuesto al Valor Agregado', points: ['Tasa estándar: 16%', 'Retención y acreditamiento', 'Obligaciones mensuales'] },
      { title: 'Obligaciones del Contribuyente', points: ['RFC y registro en SAT', 'Expedición de CFDI', 'Declaraciones anuales y mensuales'] }
    );
  } else {
    baseSlides.push(
      { title: 'Conceptos Fundamentales', points: ['Qué es la contabilidad', 'Objetivo y importancia', 'Usuarios de la información contable'] },
      { title: 'Ecuación Contable', points: ['Activos = Pasivos + Capital', 'Principios de doble entrada', 'Aplicación en transacciones'] },
      { title: 'Estados Financieros Principales', points: ['Balance General', 'Estado de Resultados', 'Estado de Flujo de Efectivo'] },
      { title: 'Registros y Pólizas', points: ['Asientos contables', 'Diarios y mayores', 'Control interno'] },
      { title: 'Prácticas de Contabilidad', points: ['Cierre de ejercicio', 'Auditoría interna', 'Reportes financieros'] }
    );
  }
  
  baseSlides.push({
    title: 'Conclusiones y Q&A',
    points: ['Puntos clave aprendidos', 'Aplicación práctica', 'Preguntas de los participantes']
  });
  
  return baseSlides.slice(0, slideCount);
}


// ===== RETO DIARIO =====
function initDailyChallenge() {
  const button = document.getElementById('dailyChallenge');
  if (!button) return;
  
  button.addEventListener('click', () => {
    const challenges = [
      '🎯 Desafío 1: Clasifica 4 cuentas correctamente en Activo/Pasivo/Capital en menos de 3 minutos.',
      '🎯 Desafío 2: Resuelve 4 preguntas teóricas sobre estados financieros con 100% de precisión.',
      '🎯 Desafío 3: Calcula impuestos sobre diferentes montos usando el simulador. Aprende la fórmula.',
      '🎯 Desafío 4: Identifica qué concepto contable falta en una ecuación contable.'
    ];
    
    const daily = challenges[Math.floor(Math.random() * challenges.length)];
    alert(daily + '\n\n¡Complétalo y suma puntos a tu progreso!');
  });
}

// ===== INICIALIZACIÓN PRINCIPAL =====
function initPage() {
  // Gestión de chat
  const chatLinks = document.querySelectorAll('.chat-link');
  chatLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      openChat();
    });
  });
  
  const closeButton = document.getElementById('closeChat');
  if (closeButton) {
    closeButton.addEventListener('click', event => {
      event.preventDefault();
      closeChat();
    });
  }
  
  // Asistente
  const assistantForm = document.getElementById('assistantForm');
  if (assistantForm) {
    assistantForm.addEventListener('submit', event => {
      event.preventDefault();
      const input = document.getElementById('assistantInput');
      if (!input || !input.value.trim()) return;
      
      const text = input.value.trim();
      addUserMessage(text);
      
      // Simulación de escritura
      setTimeout(() => {
        addAssistantMessage(getAssistantAnswer(text));
      }, 300 + Math.random() * 200);
      
      input.value = '';
    });
  }
  
  // Quiz
  const quizForm = document.getElementById('quizForm');
  if (quizForm) {
    quizForm.addEventListener('submit', event => {
      event.preventDefault();
      evaluateQuiz();
    });
  }
  
  // Drag & drop
  initDragDrop();
  
  // Calculadoras
  calculateIncomeTax('simulatorForm', 'simulationResult', 'income', 'expenses', 'taxRate');
  calculateIncomeTax('contribuyenteSimulatorForm', 'contribuyenteSimulationResult', 'contributorIncome', 'contributorExpenses', 'contributorTaxRate');
  
  // Recursos
  initResourceDownload();
  
  // Generadores
  initExamGenerator();
  initSlideGenerator();
  
  // Desafíos
  initDailyChallenge();
}

// Inicialización cuando el DOM esté listo
window.addEventListener('DOMContentLoaded', initPage);
