import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle } from 'lucide-react';

const RetentionAssistant = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [path, setPath] = useState([]);
  const [showIntro, setShowIntro] = useState(() => {
    const hasSeenIntro = sessionStorage.getItem('hasSeenRetentionIntro');
    return !hasSeenIntro;
  });

  const handleStartApp = () => {
    sessionStorage.setItem('hasSeenRetentionIntro', 'true');
    setShowIntro(false);
  };

  const decisionTree = {
    0: {
      question: "¿El colaborador ya presentó su carta de renuncia formal?",
      options: [
        { text: "Sí, ya la entregó", next: 1, value: "formal" },
        { text: "No, solo lo mencionó verbalmente", next: 30, value: "verbal" },
        { text: "Abandono de trabajo - No se ha presentado", next: 40, value: "abandono" }
      ]
    },
    1: {
      question: "¿Es un colaborador de alto desempeño?",
      options: [
        { text: "Sí, excelente desempeño", next: 2, value: "alto" },
        { text: "Desempeño promedio", next: 2, value: "promedio" },
        { text: "Bajo desempeño", next: 12, value: "bajo" }
      ],
      advice: "⚠️ IMPORTANTE: El nivel de desempeño determina el esfuerzo de retención. Con bajo desempeño, no vale la pena invertir recursos en retener."
    },
    2: {
      question: "¿Cuál es el motivo principal que mencionó?",
      options: [
        { text: "Salario o beneficios", next: 7, value: "salario" },
        { text: "Ambiente laboral o problemas con compañeros", next: 8, value: "ambiente" },
        { text: "Horarios o balance vida-trabajo", next: 9, value: "horarios" },
        { text: "Otra oportunidad laboral", next: 10, value: "otra_oferta" }
      ]
    },
    /* (el resto del árbol de decisiones se mantiene igual) */
  };

  // Maneja la selección de una opción y avanza al siguiente nodo
  const handleSelect = (option) => {
    setAnswers(prev => ({ ...prev, [currentStep]: option.value }));
    setPath(prev => ([...prev, { step: currentStep, option }]));
    setCurrentStep(option.next);
  };

  // Retroceder un paso
  const handleBack = () => {
    if (path.length === 0) return;
    const newPath = [...path];
    const last = newPath.pop();
    setPath(newPath);
    setCurrentStep(last.step);
  };

  // Reiniciar la sesión del asistente
  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setPath([]);
    setShowIntro(true);
    sessionStorage.removeItem('hasSeenRetentionIntro');
  };

  const node = decisionTree[currentStep];

  return (
    <div style={{ fontFamily: 'Inter, system-ui, Arial', maxWidth: 800, margin: '0 auto', padding: 16 }}>
      {showIntro ? (
        <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 20, background: '#fff' }}>
          <h2>Asistente de Retención</h2>
          <p>Esta herramienta te guía paso a paso para manejar renuncias y situaciones de retención de colaboradores.</p>
          <button onClick={handleStartApp} style={{ padding: '8px 12px', cursor: 'pointer' }}>Comenzar</button>
        </div>
      ) : (
        <div>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3>Asistente de Retención</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={handleReset} title="Reiniciar" style={{ cursor: 'pointer' }}><RotateCcw size={16} /></button>
            </div>
          </header>

          {node ? (
            <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 16, background: '#fff' }}>
              {node.question && <h4>{node.question}</h4>}

              {node.options && (
                <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
                  {node.options.map((opt, idx) => (
                    <button key={idx} onClick={() => handleSelect(opt)} style={{ textAlign: 'left', padding: '8px 12px', cursor: 'pointer' }}>
                      {opt.text}
                    </button>
                  ))}
                </div>
              )}

              {node.advice && (
                <div style={{ marginTop: 12, padding: 12, background: '#f8fafc', borderRadius: 6 }}>
                  <strong>Consejo:</strong>
                  <div style={{ whiteSpace: 'pre-wrap', marginTop: 6 }}>{node.advice}</div>
                </div>
              )}

              <footer style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
                <button onClick={handleBack} disabled={path.length === 0} style={{ cursor: path.length === 0 ? 'not-allowed' : 'pointer' }}>
                  <ArrowLeft size={14} /> Atrás
                </button>
                <div>
                  <span style={{ color: '#6b7280', fontSize: 12 }}>Paso: {currentStep}</span>
                </div>
              </footer>
            </div>
          ) : (
            <div style={{ padding: 16, border: '1px dashed #e5e7eb', borderRadius: 8 }}>
              <CheckCircle size={20} />
              <p>Fin del flujo o nodo no encontrado.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RetentionAssistant;