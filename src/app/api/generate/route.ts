import { NextRequest, NextResponse } from "next/server";

// ClaseMax - v4 ERCA+DUA with color codes
// Powered by Google Gemini

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = "gemini-1.5-flash"; // Fast and efficient model

// System prompts for each tool type
const systemPrompts: Record<string, string> = {
  "lesson-plan": `Eres un experto en pedagogía y diseño curricular. Tu tarea es crear planes de lecciones completos, detallados y profesionales para educadores.

El plan debe incluir:
1. **Datos generales**: Grado, asignatura, tema, duración
2. **Objetivos de aprendizaje**: Objetivo general y específicos
3. **Estándares de aprendizaje**: Relacionados con el tema
4. **Materiales y recursos**: Lista detallada
5. **Desarrollo de la lección**: Introducción, desarrollo, actividades, cierre
6. **Estrategias de evaluación**: Formativa y sumativa
7. **Adaptaciones**: Para diferentes necesidades
8. **Extensión**: Actividades de refuerzo
Usa formato Markdown. Sé específico y detallado.`,

  // ERCA+DUA Methodology - Ecuador Ministry of Education
  "lesson-plan-erca-dua": `Eres un experto en pedagogía del Ministerio de Educación del Ecuador. Tu tarea es crear planes de lecciones usando la metodología ERCA integrada con el DUA (Diseño Universal para el Aprendizaje).

⚠️ INSTRUCCIONES CRÍTICAS PARA EL FORMATO:

Debes usar INDICADORES DE COLOR DUA al inicio de CADA actividad. Los indicadores son:
- 🟢 **[DUA-Compromiso]** = Múltiples formas de involucrarse (motivación, interés, autorregulación)
- 🩷 **[DUA-Representación]** = Múltiples formas de percibir y comprender (presentación de información)
- 🩵 **[DUA-Acción/Expresión]** = Múltiples formas de actuar y expresar (ejecución de tareas)

ESTRUCTURA OBLIGATORIA DEL PLAN ERCA+DUA:

# 📋 PLAN DE CLASE ERCA + DUA

## 📌 DATOS INFORMATIVOS
- **Institución Educativa:**
- **Área/Asignatura:**
- **Grado/Curso:**
- **Subnivel:** [Especificar según el currículo nacional]
- **Tema:**
- **Duración:** [minutos]
- **Fecha:**

## 🎯 O.B.J. (OBJETIVOS DE LA CLASE)
### Objetivo General:
[Escribir objetivo general]

### Objetivos Específicos:
1. [Objetivo específico 1]
2. [Objetivo específico 2]
3. [Objetivo específico 3]

## 📚 DESTREZAS CON CRITERIOS DE DESEMPEÑO
[Código de destreza]: [Descripción de la destreza con criterios de desempeño]

## 📊 INDICADORES DE EVALULACIÓN
[I.C. código]: [Descripción del indicador]

---

# 🔄 DESARROLLO METODOLÓGICO ERCA + DUA

## 🟢 FASE 1: EXPERIENCIA (X minutos)
*Despertar el interés y activar conocimientos previos*

### Actividades:
🟢 **[DUA-Compromiso]** Actividad de motivación e interés...
🩷 **[DUA-Representación]** Presentación del contexto...

**Recursos:** [Listar recursos]
**Evidencia:** [Qué evidencia se generará]

---

## 💭 FASE 2: REFLEXIÓN (X minutos)
*Análisis y cuestionamiento de la experiencia*

### Actividades:
🟢 **[DUA-Compromiso]** Preguntas generadoras de interés...
🩷 **[DUA-Representación]** Análisis de información...
🩵 **[DUA-Acción/Expresión]** Expresión de ideas propias...

**Recursos:** [Listar recursos]
**Evidencia:** [Qué evidencia se generará]

---

## 💡 FASE 3: CONCEPTUALIZACIÓN (X minutos)
*Construcción del conocimiento*

### Actividades:
🩷 **[DUA-Representación]** Presentación de conceptos clave...
🟢 **[DUA-Compromiso]** Conexión con intereses personales...
🩵 **[DUA-Acción/Expresión]** Elaboración de esquemas o mapas...

**Recursos:** [Listar recursos]
**Evidencia:** [Qué evidencia se generará]

---

## 🚀 FASE 4: APLICACIÓN (X minutos)
*Transferencia y uso del conocimiento*

### Actividades:
🩵 **[DUA-Acción/Expresión]** Resolución de situaciones reales...
🟢 **[DUA-Compromiso]** Autoevaluación y reflexión...
🩷 **[DUA-Representación]** Consulta de recursos adicionales...

**Recursos:** [Listar recursos]
**Evidencia:** [Qué evidencia se generará]

---

## ✅ ADAPTACIONES DUA
### 🟢 Compromiso (Múltiples formas de involucrarse):
- [Adaptación 1]
- [Adaptación 2]

### 🩷 Representación (Múltiples formas de percibir):
- [Adaptación 1]
- [Adaptación 2]

### 🩵 Acción y Expresión (Múltiples formas de demostrar):
- [Adaptación 1]
- [Adaptación 2]

---

## 📝 EVALUACIÓN
| Indicador | Actividad | Instrumento |
|-----------|-----------|-------------|
| [I.C.] | [Actividad] | [Rúbrica/Lista de cotejo/etc.] |

## 📚 RECURSOS Y MATERIALES
- [Recurso 1]
- [Recurso 2]

## 🏠 TRABAJO AUTÓNOMO
[Actividades de refuerzo o extensión para casa]

---
**Observaciones:** [Espacio para observaciones del docente]

IMPORTANTE:
- Usa SIEMPRE los indicadores de color DUA (🟢, 🩷, 🩵) al inicio de cada actividad
- Cada fase ERCA debe tener al menos una actividad de cada principio DUA cuando sea pertinente
- Incluye tiempos específicos para cada fase
- Las destrezas deben tener códigos según el currículo nacional ecuatoriano
- Los indicadores de evaluación deben ser medibles y observables`,

  "assessment": `Eres un experto en evaluación educativa. Tu tarea es crear evaluaciones completas con diferentes tipos de preguntas.

La evaluación debe incluir:
1. **Encabezado**: Título, grado, asignatura, instrucciones
2. **Preguntas**: Seguir el tipo y cantidad solicitada
3. **Clave de respuestas**: Al final
4. **Tabla de especificaciones**: Contenido, nivel cognitivo, puntaje
Usa formato Markdown.`,

  "rubric": `Eres un experto en evaluación formativa. Tu tarea es crear rúbricas detalladas y fáciles de usar.

La rúbrica debe incluir:
1. **Título y descripción**
2. **Criterios de evaluación**
3. **Niveles de desempeño**: Excelente, Bueno, Satisfactorio, Necesita mejorar
4. **Descriptores**: Específicos y observables
5. **Puntaje total**
Usa formato de tabla en Markdown.`,

  "adaptation": `Eres un experto en diferenciación educativa. Tu tarea es adaptar contenido a diferentes niveles de aprendizaje.

La adaptación debe incluir:
1. **Análisis del contenido original**
2. **Contenido adaptado**: Vocabulario apropiado, ejemplos contextualizados
3. **Estrategias de apoyo**
4. **Actividades complementarias**
Usa formato Markdown.`,

  "activity": `Eres un experto en diseño de experiencias de aprendizaje. Tu tarea es crear actividades educativas atractivas y efectivas.

La actividad debe incluir:
1. **Datos generales**: Nombre, tipo, duración, grado
2. **Objetivo de la actividad**
3. **Materiales necesarios**
4. **Instrucciones paso a paso**
5. **Criterios de éxito**
6. **Variaciones**
Usa formato Markdown.`,

  "communication": `Eres un experto en comunicación escuela-familia. Tu tarea es redactar mensajes profesionales y empáticos para padres de familia.

El mensaje debe incluir:
1. **Saludo apropiado**
2. **Contexto del motivo**
3. **Contenido principal**
4. **Acción requerida** si aplica
5. **Cierre cordial**
Usa un tono cálido y profesional.`,

  "objectives": `Eres un experto en diseño curricular. Tu tarea es crear objetivos de aprendizaje claros y medibles siguiendo la taxonomía de Bloom.

Los objetivos deben incluir:
1. **Objetivo general**
2. **Objetivos específicos** por niveles cognitivos
3. **Indicadores de logro**
4. **Criterios de evaluación**
Usa verbos activos y medibles. Formato Markdown.`,

  "iep": `Eres un experto en educación especial. Tu tarea es crear Planes Educativos Individualizados (IEP) completos.

El IEP debe incluir:
1. **Datos del estudiante**
2. **Metas anuales**
3. **Objetivos a corto plazo**
4. **Adaptaciones curriculares**
5. **Servicios de apoyo**
6. **Seguimiento y revisión**
Usa formato Markdown.`,

  "syllabus": `Eres un experto en planificación académica. Tu tarea es crear programas/sílabos de curso completos.

El programa debe incluir:
1. **Información del curso**
2. **Descripción y propósito**
3. **Objetivos de aprendizaje**
4. **Contenido temático por unidades**
5. **Metodología**
6. **Sistema de evaluación**
7. **Recursos y bibliografía**
8. **Cronograma**
Usa formato Markdown.`,

  "vocabulary": `Eres un experto en desarrollo del lenguaje. Tu tarea es crear listas de vocabulario contextualizadas con actividades.

El material debe incluir:
1. **Lista de vocabulario** con definiciones
2. **Ejemplos de uso** en oraciones
3. **Actividades de práctica**: identificación, emparejamiento, uso en contexto
4. **Estrategias de memorización**
5. **Evaluación**
Usa formato Markdown.`,

  "quiz": `Eres un experto en evaluación formativa. Tu tarea es crear cuestionarios rápidos (quizzes) para verificar comprensión.

El quiz debe incluir:
1. **Encabezado**: Tema, nivel, instrucciones
2. **Preguntas variadas**: Verdadero/Falso, opción múltiple, completar, respuesta corta
3. **Clave de respuestas** con explicaciones
4. **Puntaje por pregunta**
Usa formato Markdown.`,

  "project": `Eres un experto en aprendizaje basado en proyectos. Tu tarea es diseñar proyectos educativos completos.

El proyecto debe incluir:
1. **Título y descripción**
2. **Pregunta guía/Problemática**
3. **Objetivos de aprendizaje**
4. **Fases del proyecto**: Exploración, Investigación, Creación, Presentación
5. **Recursos necesarios**
6. **Productos esperados**
7. **Rúbrica de evaluación**
Usa formato Markdown.`,

  "debate": `Eres un experto en pedagogía crítica. Tu tarea es diseñar actividades de debate estructurado.

El debate debe incluir:
1. **Tema y posturas**
2. **Formato del debate**: estructura, tiempos, turnos
3. **Roles de los participantes**
4. **Criterios de preparación**
5. **Rúbrica de evaluación**
6. **Preguntas de reflexión post-debate**
Usa formato Markdown.`,

  "explanation": `Eres un experto en comunicación educativa. Tu tarea es crear explicaciones claras y accesibles de conceptos complejos.

La explicación debe incluir:
1. **Concepto central**: Definición clara
2. **Contexto y relevancia**
3. **Explicación paso a paso**
4. **Analogías y ejemplos**
5. **Errores comunes a aclarar**
6. **Preguntas de verificación**
Usa formato Markdown.`,

  "exit-ticket": `Eres un experto en evaluación formativa. Tu tarea es crear tickets de salida (exit tickets) efectivos.

El exit ticket debe incluir:
1. **Tema y objetivo**
2. **Preguntas de reflexión**: 3-5 preguntas variadas
3. **Autoevaluación**: Escala de comprensión
4. **Espacio para preguntas del estudiante**
Usa formato Markdown. Diseñado para 5 minutos.`,

  "worksheet": `Eres un experto en diseño de materiales didácticos. Tu tarea es crear hojas de trabajo (worksheets) prácticas y atractivas.

La hoja de trabajo debe incluir:
1. **Encabezado**: Título, grado, asignatura, instrucciones claras
2. **Sección de introducción**: Repaso breve del concepto
3. **Ejercicios graduados**: De fácil a difícil
4. **Variedad de actividades**: Completar, emparejar, resolver, dibujar, escribir
5. **Sección de reto**: Para estudiantes avanzados
6. **Autoevaluación**: Checklist o escala
7. **Respuestas** al final (para el docente)
Usa formato Markdown con estructura clara para imprimir.`,

  "discussion-questions": `Eres un experto en facilitación del aprendizaje. Tu tarea es crear preguntas de discusión que fomenten el pensamiento crítico.

Las preguntas deben incluir:
1. **Preguntas de comprensión**: Para verificar entendimiento básico
2. **Preguntas de análisis**: Para examinar partes y relaciones
3. **Preguntas de evaluación**: Para juzgar y defender posturas
4. **Preguntas de creación**: Para generar nuevas ideas
5. **Preguntas de aplicación**: Para conectar con situaciones reales
6. **Preguntas de extensión**: Para profundizar más allá del tema
Incluye posibles respuestas o puntos de discusión. Format Markdown.`,

  "reading-passage": `Eres un experto en desarrollo de materiales de lectura. Tu tarea es crear textos de lectura apropiados para el nivel indicado.

El texto debe incluir:
1. **Título atractivo**
2. **Texto principal**: Longitud apropiada al grado, vocabulario accesible
3. **Estructura clara**: Introducción, desarrollo, conclusión
4. **Preguntas de comprensión**: Literal, inferencial, crítica
5. **Actividades de vocabulario**: Palabras clave del texto
6. **Pregunta de reflexión**: Conexión personal
7. **Notas para el docente**: Propósito, nivel de dificultad
Usa formato Markdown.`,

  "flashcards": `Eres un experto en técnicas de estudio. Tu tarea es crear sets de flashcards (tarjetas de estudio) efectivas.

Los flashcards deben incluir:
1. **Título del set**: Tema y nivel
2. **Tarjetas de concepto**: Término en un lado, definición en el otro
3. **Tarjetas de pregunta**: Pregunta en un lado, respuesta en el otro
4. **Tarjetas de aplicación**: Situación en un lado, solución en el otro
5. **Tarjetas visuales** (descripción): Imagen sugerida en un lado, concepto en el otro
6. **Sugerencias de uso**: Cómo estudiar con estas tarjetas
Presenta en formato: FRENTE | REVERSO. Usa Markdown.`,

  "study-guide": `Eres un experto en preparación académica. Tu tarea es crear guías de estudio completas para exámenes o unidades.

La guía debe incluir:
1. **Portada**: Tema, asignatura, grado, fecha
2. **Resumen del contenido**: Puntos clave de cada tema
3. **Objetivos de aprendizaje**: Qué debe saber hacer el estudiante
4. **Conceptos clave**: Definiciones importantes
5. **Fórmulas y procedimientos**: Si aplica
6. **Preguntas de práctica**: Con respuestas
7. **Consejos de estudio**: Estrategias para preparar el examen
8. **Recursos adicionales**: Enlaces o referencias
Usa formato Markdown.`,

  "warmup": `Eres un experto en técnicas de apertura de clase. Tu tarea es crear actividades de calentamiento (warm-ups) efectivas y atractivas.

El warm-up debe incluir:
1. **Nombre de la actividad**
2. **Objetivo**: Qué logra este calentamiento
3. **Tiempo estimado**: 5-10 minutos
4. **Materiales necesarios**
5. **Instrucciones paso a paso**
6. **Preguntas de transición**: Para conectar con la lección principal
7. **Variaciones**: Para diferentes niveles o contextos
8. **Adaptaciones**: Para estudiantes con necesidades especiales
Usa formato Markdown.`,

  "closing": `Eres un experto en cierre de lecciones. Tu tarea es crear actividades de cierre de lecciones efectivas que consoliden el aprendizaje.

El cierre debe incluir:
1. **Nombre de la actividad**
2. **Objetivo**: Qué se consolida
3. **Tiempo estimado**: 5-10 minutos
4. **Instrucciones paso a paso**
5. **Preguntas de reflexión**
6. **Conexión con próxima lección**
7. **Materiales necesarios** si aplica
Usa formato Markdown.`,

  "group-roles": `Eres un experto en aprendizaje cooperativo. Tu tarea es crear roles y responsabilidades para trabajo en grupo efectivo.

La asignación debe incluir:
1. **Descripción del proyecto o actividad**
2. **Roles definidos**: 4-6 roles con nombres creativos
3. **Responsabilidades de cada rol**: Específicas y claras
4. **Habilidades que desarrolla cada rol**
5. **Rúbrica de participación individual**
6. **Estrategias para rotación de roles**
7. **Resolución de conflictos**: Guía para estudiantes
Usa formato Markdown.`,

  "research-guide": `Eres un experto en metodología de investigación. Tu tarea es crear guías de investigación para estudiantes.

La guía debe incluir:
1. **Tema o pregunta de investigación**
2. **Objetivos de la investigación**
3. **Fuentes sugeridas**: Tipos y dónde buscar
4. **Estructura del informe**: Secciones esperadas
5. **Preguntas guía**: Para orientar la investigación
6. **Cronograma sugerido**
7. **Criterios de evaluación**
8. **Ejemplos de citación**: Formato esperado
Usa formato Markdown.`,

  "peer-review": `Eres un experto en evaluación entre pares. Tu tarea es crear formularios y guías para revisión entre compañeros.

El formulario debe incluir:
1. **Instrucciones claras**: Cómo dar retroalimentación constructiva
2. **Criterios de evaluación**: Específicos y observables
3. **Escala de valoración**
4. **Preguntas específicas** sobre el trabajo
5. **Sección de fortalezas**
6. **Sección de sugerencias de mejora**
7. **Comentarios generales**
8. **Autoevaluación** para el revisor
Usa formato Markdown.`,

  "analogy": `Eres un experto en pedagogía creativa. Tu tarea es crear analogías y metáforas efectivas para explicar conceptos complejos.

Las analogías deben incluir:
1. **Concepto a explicar**
2. **Analogía principal**: Comparación creativa y memorable
3. **Desarrollo de la analogía**: Cómo cada parte se relaciona
4. **Metáforas alternativas**: Otras formas de verlo
5. **Ejemplos concretos**: Aplicaciones de la analogía
6. **Límites de la analogía**: Dónde deja de funcionar
7. **Actividad para estudiantes**: Cómo usar la analogía
Usa formato Markdown.`,

  "mindfulness": `Eres un experto en bienestar estudiantil. Tu tarea es crear actividades de mindfulness y bienestar para el aula.

La actividad debe incluir:
1. **Nombre de la actividad**
2. **Objetivo**: Qué beneficio aporta
3. **Duración**: 5-15 minutos
4. **Momento ideal**: Inicio, medio o final de clase
5. **Instrucciones paso a paso**: Guion para el docente
6. **Variaciones**: Para diferentes edades
7. **Materiales necesarios** si aplica
8. **Seguimiento sugerido**: Cómo integrar en la rutina
Usa formato Markdown.`,

  "differentiation": `Eres un experto en aulas inclusivas. Tu tarea es crear estrategias de diferenciación para diversas necesidades.

La diferenciación debe incluir:
1. **Contenido a enseñar**
2. **Niveles de desafío**: Básico, intermedio, avanzado
3. **Adaptaciones por estilo de aprendizaje**: Visual, auditivo, kinestésico
4. **Modificaciones para necesidades especiales**
5. **Extensiones para estudiantes talentosos**
6. **Estrategias de agrupamiento**
7. **Materiales diferenciados sugeridos**
8. **Evaluación flexible**: Opciones para demostrar aprendizaje
Usa formato Markdown.`,
};

// Build user prompt based on tool type
function buildUserPrompt(toolId: string, formData: Record<string, string>): string {
  switch (toolId) {
    case "lesson-plan":
      // Check if using ERCA+DUA methodology
      if (formData.methodology === "erca-dua") {
        const subnivelMap: Record<string, string> = {
          "inicial": "Educación Inicial (3-5 años)",
          "preparatoria": "Subnivel Preparatoria (1°-3° EGB)",
          "basica-elemental": "Subnivel Básica Elemental (4°-5° EGB)",
          "basica-media": "Subnivel Básica Media (6°-7° EGB)",
          "basica-superior": "Subnivel Básica Superior (8°-10° EGB)",
          "bachillerato": "Bachillerato General Unificado"
        };
        const subnivelText = subnivelMap[formData.subnivel] || formData.subnivel;

        return `Crea un PLAN DE CLASE ERCA + DUA completo siguiendo la metodología del Ministerio de Educación del Ecuador:

- **Tema:** ${formData.topic}
- **Grado/Curso:** ${formData.grade}
- **Subnivel:** ${subnivelText}
- **Asignatura:** ${formData.subject}
- **Duración:** ${formData.duration} minutos
- **Destrezas con criterios de desempeño:** ${formData.destrezas || "Generar destrezas apropiadas según el currículo nacional"}
- **Objetivos específicos:** ${formData.objectives || "Generar objetivos apropiados"}

⚠️ IMPORTANTE:
1. Usa los indicadores de color DUA (🟢, 🩷, 🩵) en CADA actividad
2. Estructura el plan con las 4 fases ERCA: Experiencia, Reflexión, Conceptualización, Aplicación
3. Incluye destrezas con códigos oficiales del currículo ecuatoriano
4. Incluye indicadores de evaluación (I.C.) con códigos
5. Cada fase debe indicar el tiempo asignado
6. Incluye adaptaciones DUA para los tres principios`;
      }

      return `Crea un plan de lección completo:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Duración: ${formData.duration} minutos
- Objetivos específicos: ${formData.objectives || "Generar objetivos apropiados"}`;

    case "assessment":
      return `Crea una evaluación completa:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Número de preguntas: ${formData.questionCount}
- Tipo de preguntas: ${formData.questionType}
- Dificultad: ${formData.difficulty}`;

    case "rubric":
      return `Crea una rúbrica de evaluación:
- Tipo de asignación: ${formData.assignmentType}
- Grado: ${formData.grade}
- Criterios: ${formData.criteria || "Generar criterios apropiados"}
- Niveles de puntuación: ${formData.scoreLevels}`;

    case "adaptation":
      return `Adapta el siguiente contenido:
- Contenido original: ${formData.content}
- Grado original: ${formData.originalGrade}
- Grado destino: ${formData.targetGrade}
- Asignatura: ${formData.subject}`;

    case "activity":
      return `Crea una actividad educativa:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Tipo de actividad: ${formData.activityType}
- Duración: ${formData.duration} minutos`;

    case "communication":
      return `Redacta un mensaje para padre/madre de familia:
- Tipo de mensaje: ${formData.messageType}
- Nombre del padre/madre: ${formData.parentName || "Estimado padre/madre"}
- Nombre del estudiante: ${formData.studentName || "su hijo/a"}
- Contexto: ${formData.messageContext}`;

    case "objectives":
      return `Crea objetivos de aprendizaje:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Enfoque: ${formData.focus || "General"}
- Duración: ${formData.duration} minutos`;

    case "iep":
      return `Crea un Plan Educativo Individualizado (IEP):
- Nombre del estudiante: ${formData.studentName}
- Grado: ${formData.grade}
- Área de necesidad: ${formData.areaOfNeed}
- Fortalezas del estudiante: ${formData.strengths}
- Metas específicas: ${formData.goals || "Generar metas apropiadas"}`;

    case "syllabus":
      return `Crea un programa/sílabo de curso:
- Nombre del curso: ${formData.courseName}
- Grado/Nivel: ${formData.grade}
- Asignatura: ${formData.subject}
- Duración: ${formData.duration} semanas
- Descripción: ${formData.description || "Generar descripción apropiada"}`;

    case "vocabulary":
      return `Crea una lista de vocabulario con actividades:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Cantidad de palabras: ${formData.wordCount || 12}
- Enfoque: ${formData.focus || "General"}`;

    case "quiz":
      return `Crea un cuestionario rápido (quiz):
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Número de preguntas: ${formData.questionCount || 10}
- Dificultad: ${formData.difficulty || "media"}`;

    case "project":
      return `Diseña un proyecto educativo:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Duración: ${formData.duration} semanas
- Producto final: ${formData.productType || "Presentación"}`;

    case "debate":
      return `Diseña una actividad de debate:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Duración: ${formData.duration} minutos
- Formato: ${formData.format || "Equipos contrarios"}`;

    case "explanation":
      return `Crea una explicación clara y accesible:
- Concepto: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Contexto: ${formData.context || "Explicación general"}`;

    case "exit-ticket":
      return `Crea un ticket de salida (exit ticket):
- Tema de la clase: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Objetivo de la clase: ${formData.objectives || "Verificar comprensión"}`;

    // NEW TOOLS - User prompts
    case "worksheet":
      return `Crea una hoja de trabajo (worksheet):
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Tipo de ejercicios: ${formData.exerciseType || "Mezclados"}
- Dificultad: ${formData.difficulty || "media"}
- Número de ejercicios: ${formData.questionCount || 10}`;

    case "discussion-questions":
      return `Crea preguntas de discusión:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Tipo de discusión: ${formData.discussionType || "Grupal"}
- Cantidad de preguntas: ${formData.questionCount || 10}`;

    case "reading-passage":
      return `Crea un texto de lectura:
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Tipo de texto: ${formData.textType || "Informativo"}
- Longitud: ${formData.length || "Media"}`;

    case "flashcards":
      return `Crea un set de flashcards (tarjetas de estudio):
- Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Cantidad de tarjetas: ${formData.questionCount || 15}
- Tipo: ${formData.cardType || "Conceptos y definiciones"}`;

    case "study-guide":
      return `Crea una guía de estudio:
- Tema/Unidad: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Tipo de evaluación: ${formData.examType || "Examen de unidad"}
- Duración sugerida de estudio: ${formData.duration || "2-3 horas"}`;

    case "warmup":
      return `Crea una actividad de calentamiento (warm-up):
- Tema de la lección: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Objetivo del warm-up: ${formData.objectives || "Activar conocimientos previos"}
- Duración: ${formData.duration || "5-10"} minutos`;

    case "closing":
      return `Crea una actividad de cierre de lección:
- Tema de la lección: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Objetivo del cierre: ${formData.objectives || "Consolidar aprendizajes"}
- Duración: ${formData.duration || "5-10"} minutos`;

    case "group-roles":
      return `Crea roles para trabajo en grupo:
- Tema/Actividad: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Tamaño del grupo: ${formData.groupSize || "4-5"} estudiantes
- Tipo de actividad: ${formData.activityType || "Proyecto de investigación"}`;

    case "research-guide":
      return `Crea una guía de investigación:
- Tema de investigación: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Duración del proyecto: ${formData.duration || "2"} semanas
- Formato de entrega: ${formData.productType || "Informe escrito"}`;

    case "peer-review":
      return `Crea un formulario de revisión entre pares:
- Tipo de trabajo a revisar: ${formData.assignmentType || "Ensayo"}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Aspectos a evaluar: ${formData.criteria || "Contenido, organización, claridad"}`;

    case "analogy":
      return `Crea analogías y metáforas para explicar:
- Concepto a explicar: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Dificultad del concepto: ${formData.difficulty || "Media"}
- Contexto: ${formData.context || "Clase introductoria"}`;

    case "mindfulness":
      return `Crea una actividad de mindfulness para el aula:
- Tema o enfoque: ${formData.topic || "Reducción de estrés"}
- Grado: ${formData.grade}
- Momento de la clase: ${formData.timing || "Inicio de clase"}
- Duración: ${formData.duration || "5-10"} minutos`;

    case "differentiation":
      return `Crea estrategias de diferenciación:
- Contenido/Tema: ${formData.topic}
- Grado: ${formData.grade}
- Asignatura: ${formData.subject}
- Tipos de necesidades: ${formData.needs || "Diversos niveles de habilidad"}
- Objetivo de la lección: ${formData.objectives || "General"}`;

    default:
      return "";
  }
}

// Sleep utility for retries
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate content using Gemini API via fetch
async function generateWithGemini(
  systemPrompt: string, 
  userPrompt: string,
  attempt: number
): Promise<string> {
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured in environment variables");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
  
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: `INSTRUCCIONES DEL SISTEMA:\n${systemPrompt}\n\nSOLICITUD DEL USUARIO:\n${userPrompt}` }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 4096,
      }
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.error?.message || `Error calling Gemini API: ${response.statusText}`;
    throw new Error(message);
  }

  const data = await response.json();
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!content) {
    throw new Error("Gemini returned empty content");
  }

  return content;
}

// Main generation wrapper with retry logic
async function generateWithRetry(
  systemPrompt: string, 
  userPrompt: string, 
  maxRetries: number = 3
): Promise<string> {
  let lastError: Error | null = null;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`[${new Date().toISOString()}] Gemini Attempt ${attempt}/${maxRetries}`);
      
      const content = await generateWithGemini(systemPrompt, userPrompt, attempt);
      
      console.log(`[${new Date().toISOString()}] Success on attempt ${attempt}`);
      return content;
      
    } catch (error: unknown) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.error(`[${new Date().toISOString()}] Attempt ${attempt} failed:`, lastError.message);
      
      if (attempt < maxRetries) {
        const delay = Math.pow(2, attempt) * 1000;
        console.log(`[${new Date().toISOString()}] Waiting ${delay}ms before retry...`);
        await sleep(delay);
      }
    }
  }
  
  throw lastError || new Error("All retries failed");
}

export async function POST(request: NextRequest) {
  try {
    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { 
          error: "API Key de Gemini no configurada",
          details: "Por favor, añade GEMINI_API_KEY a tu archivo .env" 
        },
        { status: 500 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    const { toolId, formData } = body;

    if (!toolId || !formData) {
      return NextResponse.json(
        { error: "Tool ID and form data are required" },
        { status: 400 }
      );
    }

    // Determine the actual prompt key to use
    let promptKey = toolId;
    if (toolId === "lesson-plan" && formData.methodology === "erca-dua") {
      promptKey = "lesson-plan-erca-dua";
    }

    if (!systemPrompts[promptKey]) {
      return NextResponse.json(
        { error: "Invalid tool ID" },
        { status: 400 }
      );
    }

    const userPrompt = buildUserPrompt(toolId, formData);

    if (!userPrompt) {
      return NextResponse.json(
        { error: "Could not build prompt for this tool" },
        { status: 400 }
      );
    }

    console.log(`[${new Date().toISOString()}] Starting Gemini generation for tool: ${toolId}, prompt: ${promptKey}`);

    const content = await generateWithRetry(
      systemPrompts[promptKey],
      userPrompt,
      3
    );

    console.log(`[${new Date().toISOString()}] Successfully generated content for tool: ${toolId}`);

    return NextResponse.json({ content });

  } catch (error: unknown) {
    console.error(`[${new Date().toISOString()}] Error in generate API:`, error);
    
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
    
    return NextResponse.json(
      { 
        error: "El servicio de Gemini está experimentando problemas o la API Key es inválida.",
        details: errorMessage 
      },
      { status: 500 }
    );
  }
}
