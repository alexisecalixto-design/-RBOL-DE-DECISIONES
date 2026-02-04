# -RBOL-DE-DECISIONES

Asistente de Retención - Componente React

Este repositorio contiene un componente React llamado RetentionAssistant que guía a gerentes y encargados en decisiones sobre retención y manejo de renuncias/abandono de colaboradores.

Instalación y uso (ejemplo):

1. Asegúrate de tener un proyecto React (Vite, Create React App, Next.js, etc.).
2. Copia `src/components/RetentionAssistant.jsx` en tu proyecto.
3. Instala lucide-react si quieres los iconos (opcional):

   npm install lucide-react

4. Importa y usa el componente en tu aplicación:

```jsx
import RetentionAssistant from './components/RetentionAssistant';

function App() {
  return <RetentionAssistant />;
}

export default App;
```

Descripción

- El componente contiene el árbol de decisiones y una UI simple para navegar entre preguntas y ver consejos finales.
- El estado de si se mostró la introducción se guarda en sessionStorage para evitar mostrarla repetidamente.

Contribuciones

Si quieres mejorar el componente (agregar tests, estilos, internacionalización, o mejorar la estructura del árbol), abre un issue o PR.

---