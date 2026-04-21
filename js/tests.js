/**
 * ===== MÓDULO DE TESTS INTERACTIVOS MEJORADO =====
 * Sistema completo de evaluaciones con 10+ preguntas,
 * feedback inmediato y almacenamiento de resultados
 */

/**
 * Base de datos de preguntas por tema
 */
const TEST_QUESTIONS = {
  general: [
    {
      id: 1,
      question: '¿Cuál es la ecuación fundamental del balance general?',
      options: [
        { text: 'Activos = Pasivos + Capital', correct: true },
        { text: 'Ingresos - Gastos = Utilidad', correct: false },
        { text: 'Capital = Ingresos / Pasivos', correct: false },
        { text: 'Activos = Pasivos - Capital', correct: false }
      ],
      explanation: 'La ecuación fundamental de la contabilidad es Activos = Pasivos + Capital. Esto representa que lo que la empresa posee (activos) es igual a lo que debe (pasivos) más lo que es de los propietarios (capital).'
    },
    {
      id: 2,
      question: '¿Qué son los activos?',
      options: [
        { text: 'Las obligaciones de la empresa', correct: false },
        { text: 'Los bienes y derechos de la empresa', correct: true },
        { text: 'Los gastos operativos', correct: false },
        { text: 'El patrimonio de los dueños', correct: false }
      ],
      explanation: 'Los activos son todos los bienes y derechos que posee una empresa, incluyendo caja, bancos, inventarios, maquinaria, propiedades, etc.'
    },
    {
      id: 3,
      question: '¿Cuál es el estado financiero que muestra la posición patrimonial?',
      options: [
        { text: 'Estado de resultados', correct: false },
        { text: 'Balance general', correct: true },
        { text: 'Estado de flujo de efectivo', correct: false },
        { text: 'Estado de cambios en capital', correct: false }
      ],
      explanation: 'El balance general (también llamado estado de posición financiera) muestra los activos, pasivos y capital de una empresa en un momento específico.'
    },
    {
      id: 4,
      question: '¿Qué es un pasivo?',
      options: [
        { text: 'Los bienes que posee la empresa', correct: false },
        { text: 'Las obligaciones o deudas de la empresa', correct: true },
        { text: 'El capital de los accionistas', correct: false },
        { text: 'Los ingresos por ventas', correct: false }
      ],
      explanation: 'Los pasivos representan todas las obligaciones y deudas que tiene la empresa hacia terceros, como proveedores, empleados, bancos, etc.'
    },
    {
      id: 5,
      question: '¿Cuál es la diferencia entre pasivo corriente y pasivo a largo plazo?',
      options: [
        { text: 'El pasivo corriente vence dentro de 12 meses o menos; el de largo plazo después de 12 meses', correct: true },
        { text: 'No hay diferencia', correct: false },
        { text: 'El pasivo corriente es mayor siempre', correct: false },
        { text: 'Depende del tipo de empresa', correct: false }
      ],
      explanation: 'Los pasivos se clasifican por plazo: Corrientes son aquellos que vencen dentro de un año, y a largo plazo son aquellos que vencen después de un año.'
    },
    {
      id: 6,
      question: '¿Qué es el capital contable?',
      options: [
        { text: 'Las deudas de la empresa', correct: false },
        { text: 'El patrimonio de los propietarios', correct: true },
        { text: 'Los gastos operativos', correct: false },
        { text: 'El dinero en bancos', correct: false }
      ],
      explanation: 'El capital contable es la inversión de los propietarios en la empresa, más las utilidades acumuladas, menos las pérdidas. Representa el patrimonio neto de la empresa.'
    },
    {
      id: 7,
      question: '¿Qué es el estado de resultados?',
      options: [
        { text: 'Muestra la posición financiera en un momento', correct: false },
        { text: 'Muestra utilidades o pérdidas en un período', correct: true },
        { text: 'Muestra los movimientos de efectivo', correct: false },
        { text: 'Muestra los cambios en capital', correct: false }
      ],
      explanation: 'El estado de resultados (también llamado estado de ingresos y gastos) muestra el resultado neto (utilidad o pérdida) de una empresa durante un período específico.'
    },
    {
      id: 8,
      question: '¿Cuál es la fórmula del estado de resultados?',
      options: [
        { text: 'Ingresos - Gastos = Utilidad/Pérdida', correct: true },
        { text: 'Activos = Pasivos + Capital', correct: false },
        { text: 'Capital / Activos = Ratio', correct: false },
        { text: 'Ingresos / Gastos = Margen', correct: false }
      ],
      explanation: 'La fórmula básica del estado de resultados es: Ingresos (o Ventas) menos Gastos es igual a la Utilidad o Pérdida del período.'
    },
    {
      id: 9,
      question: '¿Qué es un RFC?',
      options: [
        { text: 'Registro Federal de Contribuyentes', correct: true },
        { text: 'Código de Fomento Fiscal', correct: false },
        { text: 'Requisito Financiero Constitucional', correct: false },
        { text: 'Reglamento Fiscal de Comercio', correct: false }
      ],
      explanation: 'El RFC (Registro Federal de Contribuyentes) es la clave identificadora que otorga el SAT a todas las personas físicas y morales para efectos fiscales. Es requisito para facturar y hacer operaciones bancarias.'
    },
    {
      id: 10,
      question: '¿Cuál es la tasa estándar de IVA en México?',
      options: [
        { text: '8%', correct: false },
        { text: '12%', correct: false },
        { text: '16%', correct: true },
        { text: '20%', correct: false }
      ],
      explanation: 'La tasa estándar de IVA (Impuesto al Valor Agregado) en México es del 16%. Hay tasas reducidas en algunas regiones fronterizas y productos específicos.'
    }
  ],
  impuestos: [
    {
      id: 101,
      question: '¿Cuál es la diferencia entre ISR e IVA?',
      options: [
        { text: 'ISR es sobre renta, IVA es sobre consumo', correct: true },
        { text: 'Ambos son lo mismo', correct: false },
        { text: 'ISR es sobre consumo, IVA es sobre renta', correct: false },
        { text: 'No hay diferencia fiscal', correct: false }
      ],
      explanation: 'ISR (Impuesto Sobre la Renta) es un impuesto directo sobre los ingresos, mientras que IVA (Impuesto al Valor Agregado) es un impuesto indirecto sobre el consumo.'
    },
    {
      id: 102,
      question: '¿Qué son gastos deducibles?',
      options: [
        { text: 'Gastos que no pueden disminuir la base gravable', correct: false },
        { text: 'Gastos autorizados que reducen la base gravable del ISR', correct: true },
        { text: 'Solo los gastos de operación', correct: false },
        { text: 'Todos los gastos de la empresa', correct: false }
      ],
      explanation: 'Los gastos deducibles son aquellos gastos realizados en la generación de ingresos que están autorizados por la ley (SAT) para disminuir la base sobre la cual se calcula el impuesto.'
    },
    {
      id: 103,
      question: '¿Cuál es el período de declaración anual de ISR?',
      options: [
        { text: 'Enero - Febrero', correct: false },
        { text: 'Abril - Mayo', correct: true },
        { text: 'Octubre - Noviembre', correct: false },
        { text: 'Enero - Marzo', correct: false }
      ],
      explanation: 'La declaración anual de ISR en México se presenta del 1 al 30 de abril del año siguiente al período fiscal reportado.'
    },
    {
      id: 104,
      question: '¿Qué es la base gravable?',
      options: [
        { text: 'El total de ingresos', correct: false },
        { text: 'Ingresos menos gastos deducibles', correct: true },
        { text: 'Solo los gastos', correct: false },
        { text: 'El IVA cobrado', correct: false }
      ],
      explanation: 'La base gravable es el resultado de restar los gastos deducibles de los ingresos totales. Este monto es sobre el cual se aplica la tasa de impuesto.'
    },
    {
      id: 105,
      question: '¿Qué ejemplos hay de gastos deducibles? (Selecciona la más completa)',
      options: [
        { text: 'Solo sueldos', correct: false },
        { text: 'Sueldos, renta, servicios, compras de materiales', correct: true },
        { text: 'Todos los gastos personales', correct: false },
        { text: 'Ninguno', correct: false }
      ],
      explanation: 'Ejemplos de gastos deducibles: Salarios a empleados, renta de oficina, servicios (luz, agua, teléfono), compras de materiales, servicios profesionales, entre otros.'
    }
  ]
};

/**
 * Crear y mostrar un test interactivo
 */
function createInteractiveTest(topic = 'general', containerId = 'quizForm') {
  const questions = TEST_QUESTIONS[topic] || TEST_QUESTIONS.general;
  const container = document.getElementById(containerId);
  
  if (!container) return;
  
  // Mezclar las preguntas
  const shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
  
  // Crear HTML del test
  let testHTML = '';
  
  shuffledQuestions.forEach((q, index) => {
    testHTML += `
      <div class="question-card" data-question-id="${q.id}" style="margin: 1.5rem 0; padding: 1.5rem; background: var(--bg-subtle); border-radius: 12px; border-left: 4px solid var(--primary);">
        <p style="margin-top: 0;"><strong>${index + 1}. ${q.question}</strong></p>
        <div style="display: flex; flex-direction: column; gap: 0.8rem; margin: 1rem 0;">
          ${q.options.map((opt, optIndex) => `
            <label style="display: flex; align-items: center; cursor: pointer; padding: 0.8rem; background: white; border-radius: 8px; border: 2px solid var(--border); transition: all 0.3s ease;" 
              onmouseover="this.style.borderColor = 'var(--primary)'; this.style.boxShadow = '0 0 0 2px var(--primary-light)';"
              onmouseout="this.style.borderColor = 'var(--border)'; this.style.boxShadow = 'none';">
              <input type="radio" name="q${q.id}" value="${optIndex}" style="margin-right: 0.8rem;" />
              <span>${opt.text}</span>
            </label>
          `).join('')}
        </div>
        <div class="answer-explanation" data-question-id="${q.id}" style="display: none; margin-top: 1rem; padding: 1rem; background: var(--primary-light); border-radius: 8px; border-left: 4px solid var(--primary);">
          <strong>💡 Explicación:</strong>
          <p style="margin: 0.5rem 0 0 0; color: var(--text-secondary);">${q.explanation}</p>
        </div>
      </div>
    `;
  });
  
  testHTML += `
    <div style="display: flex; gap: 1rem; margin-top: 2rem;">
      <button type="button" class="primary-button" onclick="submitTest('${topic}', ${JSON.stringify(shuffledQuestions).replace(/"/g, '&quot;')})">✅ Enviar Respuestas</button>
      <button type="button" class="secondary-button" onclick="hideTool('quiz')">← Volver al Panel</button>
    </div>
  `;
  
  container.innerHTML = testHTML;
}

/**
 * Enviar test y calificar
 */
function submitTest(topic, questions) {
  const userAnswers = {};
  let correctCount = 0;
  const totalQuestions = questions.length;
  
  // Recopilar respuestas
  questions.forEach(q => {
    const selected = document.querySelector(`input[name="q${q.id}"]:checked`);
    
    if (!selected) {
      alert('Por favor contesta todas las preguntas.');
      return;
    }
    
    const selectedOptionIndex = parseInt(selected.value);
    const isCorrect = q.options[selectedOptionIndex].correct;
    
    userAnswers[q.id] = {
      selected: selectedOptionIndex,
      correct: isCorrect,
      question: q.question
    };
    
    if (isCorrect) {
      correctCount++;
    }
    
    // Mostrar explicación
    const explanationDiv = document.querySelector(`.answer-explanation[data-question-id="${q.id}"]`);
    if (explanationDiv) {
      explanationDiv.style.display = 'block';
      if (isCorrect) {
        explanationDiv.style.background = 'var(--success-light)';
        explanationDiv.style.borderLeftColor = 'var(--success)';
        explanationDiv.querySelector('strong').textContent = '✅ Correcto:';
      } else {
        explanationDiv.style.background = '#fee';
        explanationDiv.style.borderLeftColor = '#c33';
        explanationDiv.querySelector('strong').textContent = '❌ Respuesta incorrecta:';
      }
    }
    
    // Cambiar color del input según respuesta
    const labels = document.querySelectorAll(`[data-question-id="${q.id}"] label`);
    labels.forEach((label, index) => {
      if (index === selectedOptionIndex) {
        if (isCorrect) {
          label.style.background = 'var(--success-light)';
          label.style.borderColor = 'var(--success)';
        } else {
          label.style.background = '#fee';
          label.style.borderColor = '#c33';
        }
      }
    });
  });
  
  // Calcular porcentaje
  const percentage = (correctCount / totalQuestions) * 100;
  
  // Mostrar resultado
  const resultBox = document.createElement('div');
  resultBox.style.cssText = `
    margin-top: 2rem;
    padding: 2rem;
    border-radius: 12px;
    border-left: 4px solid var(--primary);
    background: var(--primary-light);
  `;
  
  let resultMessage = '📚 Necesitas reforzar estos conceptos. Continúa practicando.';
  let resultColor = '#f59e0b';
  let resultIcon = '⚠️';
  
  if (percentage === 100) {
    resultMessage = '🎉 ¡Excelente! Dominaste perfectamente este tema.';
    resultColor = '#10b981';
    resultIcon = '✅';
  } else if (percentage >= 80) {
    resultMessage = '👍 Muy bien. Solo refuerza algunos conceptos.';
    resultColor = '#10b981';
    resultIcon = '✅';
  } else if (percentage >= 60) {
    resultMessage = '📚 Progreso visible. Repasa los temas con más atención.';
    resultColor = '#f59e0b';
    resultIcon = '⚠️';
  } else {
    resultMessage = '❌ Necesitas estudiar más. Revisa la teoría y reinténtalo.';
    resultColor = '#ef4444';
    resultIcon = '❌';
  }
  
  resultBox.innerHTML = `
    <h3 style="margin-top: 0; color: ${resultColor};">${resultIcon} Tu Resultado</h3>
    <p style="font-size: 1.8rem; color: ${resultColor}; font-weight: 700; margin: 0.5rem 0;">
      ${correctCount}/${totalQuestions} respuestas correctas (${percentage.toFixed(0)}%)
    </p>
    <p style="color: var(--text-secondary); margin: 1rem 0 0 0;">
      ${resultMessage}
    </p>
  `;
  
  // Insertar resultado al inicio del container
  const quizForm = document.getElementById('quizForm');
  if (quizForm) {
    quizForm.parentElement.insertBefore(resultBox, quizForm);
    quizForm.style.display = 'none';
  }
  
  // Guardar resultado en el sistema de autenticación
  if (typeof auth !== 'undefined' && auth.isAuthenticated()) {
    auth.saveTestResult({
      testName: `Test de ${topic.charAt(0).toUpperCase() + topic.slice(1)}`,
      score: correctCount,
      maxScore: totalQuestions,
      answers: userAnswers
    });
    
    // Actualizar dashboard
    if (typeof updateProgressDashboard === 'function') {
      updateProgressDashboard();
    }
    
    // Checkear hitos
    if (typeof checkMilestones === 'function') {
      checkMilestones();
    }
  }
  
  // Desabilitar inputs
  document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.disabled = true;
  });
}

/**
 * Inicializar tests cuando la página carga
 */
document.addEventListener('DOMContentLoaded', function() {
  // Crear test inicial si el contenedor existe
  const quizForm = document.getElementById('quizForm');
  if (quizForm) {
    createInteractiveTest('general', 'quizForm');
  }
});
