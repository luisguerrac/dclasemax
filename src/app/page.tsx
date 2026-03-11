"use client";

// ClaseMax - Plataforma educativa con IA para docentes
// 70+ herramientas de IA para educación
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  FileText,
  ClipboardCheck,
  Users,
  MessageSquare,
  Sparkles,
  Menu,
  X,
  Wand2,
  Target,
  RefreshCw,
  Gamepad2,
  Mail,
  Star,
  Search,
  Moon,
  Sun,
  ChevronRight,
  Loader2,
  Copy,
  Check,
  Download,
  Flag,
  Heart,
  Calendar,
  BookMarked,
  HelpCircle,
  Lightbulb,
  DoorOpen,
  FileSpreadsheet,
  MessageCircle,
  BookText,
  Layers,
  GraduationCap,
  Clock,
  UserCircle,
  Microscope,
  FileSearch,
  Brain,
  Flower2,
  Settings2,
  Presentation,
  Zap,
  Calculator,
  FlaskConical,
  PenTool,
  ClipboardList,
  Newspaper,
  MailOpen,
  Accessibility,
  AlertTriangle,
  MessageSquareQuote,
  Home,
  Type,
  Sigma,
  SpellCheck,
  FileTextIcon,
  LayoutGrid,
  AlignLeft,
  ListChecks,
  Puzzle,
  Trophy,
  Compass,
  Palette,
  Music,
  Globe,
  Languages,
  Atom,
  TreeDeciduous,
  Speech,
  Shield,
  TrendingUp,
  Cpu,
  Rocket,
  Eye,
  HandHeart,
  Shuffle,
  Timer,
  Medal,
  ThumbsUp,
  Sparkle,
  PersonStanding,
  Notebook,
  Glasses,
  Video,
  Mic,
  BarChart3,
  LampDesk,
  Globe2,
  Bubbles,
  Ghost,
  Siren,
  Sticker,
  Feather,
  Bird,
  Dice5,
  Joystick,
  Crown,
  Gem,
  Radar,
  Scan,
  Fingerprint,
  Waves,
  Binary,
  Bot,
  Command,
  Terminal,
  Network,
  Apple,
  Code,
  Dumbbell,
  FolderOpen,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import ReactMarkdown from "react-markdown";

// Extended tool definitions - 70+ tools
const tools = [
  // Planning
  {
    id: "lesson-plan",
    name: "Plan de Lección",
    description: "Genera planes de lecciones completos con metodología ERCA+DUA o tradicional",
    icon: "BookOpen",
    category: "planning",
    gradient: "from-violet-500 to-purple-600",
    popular: true,
  },
  {
    id: "objectives",
    name: "Objetivos de Aprendizaje",
    description: "Crea objetivos claros y medibles usando la taxonomía de Bloom",
    icon: "Target",
    category: "planning",
    gradient: "from-amber-500 to-orange-600",
    popular: true,
  },
  {
    id: "syllabus",
    name: "Programa de Curso",
    description: "Diseña sílabos y programas completos para tus cursos",
    icon: "Calendar",
    category: "planning",
    gradient: "from-sky-500 to-blue-600",
  },
  {
    id: "study-guide",
    name: "Guía de Estudio",
    description: "Crea guías de estudio completas para exámenes y unidades",
    icon: "GraduationCap",
    category: "planning",
    gradient: "from-purple-500 to-indigo-600",
    popular: true,
  },
  {
    id: "unit-plan",
    name: "Plan de Unidad",
    description: "Diseña planes de unidad completos con múltiples lecciones interconectadas",
    icon: "Layers",
    category: "planning",
    gradient: "from-teal-500 to-cyan-600",
    popular: true,
  },

  // Assessment
  {
    id: "assessment-tool",
    name: "Evaluación",
    description: "Crea exámenes, cuestionarios y evaluaciones con diferentes tipos de preguntas",
    icon: "FileText",
    category: "assessment",
    gradient: "from-blue-500 to-cyan-600",
    popular: true,
  },
  {
    id: "rubric",
    name: "Rúbrica",
    description: "Diseña rúbricas de evaluación detalladas con criterios y niveles de desempeño",
    icon: "ClipboardCheck",
    category: "assessment",
    gradient: "from-teal-500 to-emerald-600",
    popular: true,
  },
  {
    id: "quiz",
    name: "Quiz Rápido",
    description: "Crea cuestionarios breves para verificar comprensión en clase",
    icon: "HelpCircle",
    category: "assessment",
    gradient: "from-cyan-500 to-teal-600",
  },
  {
    id: "exit-ticket",
    name: "Ticket de Salida",
    description: "Genera tickets de salida para evaluación formativa rápida",
    icon: "DoorOpen",
    category: "assessment",
    gradient: "from-slate-500 to-gray-600",
  },
  {
    id: "peer-review",
    name: "Revisión entre Pares",
    description: "Crea formularios para evaluación y retroalimentación entre compañeros",
    icon: "FileSearch",
    category: "assessment",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    id: "multiple-choice",
    name: "Opción Múltiple",
    description: "Genera exámenes de opción múltiple con diferentes niveles cognitivos",
    icon: "ListChecks",
    category: "assessment",
    gradient: "from-indigo-500 to-blue-600",
    popular: true,
  },
  {
    id: "check-understanding",
    name: "Verificación de Comprensión",
    description: "Crea preguntas para verificar comprensión durante la lección",
    icon: "Eye",
    category: "assessment",
    gradient: "from-green-500 to-emerald-600",
  },

  // Content
  {
    id: "activity",
    name: "Actividades",
    description: "Genera actividades interactivas y atractivas para tus estudiantes",
    icon: "Gamepad2",
    category: "content",
    gradient: "from-pink-500 to-rose-600",
    popular: true,
  },
  {
    id: "vocabulary",
    name: "Vocabulario",
    description: "Genera listas de vocabulario contextualizadas con actividades de práctica",
    icon: "BookMarked",
    category: "content",
    gradient: "from-indigo-500 to-violet-600",
  },
  {
    id: "project",
    name: "Proyecto Educativo",
    description: "Diseña proyectos completos de aprendizaje basado en problemas",
    icon: "Flag",
    category: "content",
    gradient: "from-purple-500 to-indigo-600",
  },
  {
    id: "debate",
    name: "Debate",
    description: "Organiza actividades de debate estructurado con criterios de evaluación",
    icon: "MessageSquare",
    category: "content",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "explanation",
    name: "Explicación de Conceptos",
    description: "Crea explicaciones claras y accesibles de conceptos complejos",
    icon: "Lightbulb",
    category: "content",
    gradient: "from-yellow-500 to-amber-600",
  },
  {
    id: "worksheet",
    name: "Hoja de Trabajo",
    description: "Crea hojas de trabajo (worksheets) prácticas con ejercicios variados",
    icon: "FileSpreadsheet",
    category: "content",
    gradient: "from-green-500 to-emerald-600",
    popular: true,
  },
  {
    id: "discussion-questions",
    name: "Preguntas de Discusión",
    description: "Genera preguntas que fomentan el pensamiento crítico y la discusión",
    icon: "MessageCircle",
    category: "content",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "reading-passage",
    name: "Texto de Lectura",
    description: "Crea textos de lectura apropiados para el nivel con preguntas de comprensión",
    icon: "BookText",
    category: "content",
    gradient: "from-amber-500 to-yellow-600",
  },
  {
    id: "flashcards",
    name: "Flashcards",
    description: "Genera sets de tarjetas de estudio para memorización efectiva",
    icon: "Layers",
    category: "content",
    gradient: "from-rose-500 to-pink-600",
    popular: true,
  },
  {
    id: "analogy",
    name: "Analogías y Metáforas",
    description: "Crea analogías creativas para explicar conceptos difíciles",
    icon: "Brain",
    category: "content",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "math-problems",
    name: "Problemas Matemáticos",
    description: "Genera problemas matemáticos verbales contextualizados",
    icon: "Calculator",
    category: "content",
    gradient: "from-blue-400 to-cyan-500",
    popular: true,
  },
  {
    id: "science-lab",
    name: "Laboratorio de Ciencias",
    description: "Crea guías de experimentos de ciencias seguras y educativas",
    icon: "FlaskConical",
    category: "content",
    gradient: "from-green-400 to-emerald-500",
  },
  {
    id: "writing-prompt",
    name: "Prompt de Escritura",
    description: "Genera prompts creativos para inspirar la escritura estudiantil",
    icon: "PenTool",
    category: "content",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    id: "homework",
    name: "Asignación de Tarea",
    description: "Crea tareas significativas y bien estructuradas",
    icon: "Home",
    category: "content",
    gradient: "from-indigo-400 to-blue-500",
  },
  {
    id: "jeopardy",
    name: "Juego Jeopardy",
    description: "Genera juegos tipo Jeopardy para repasar contenido",
    icon: "Trophy",
    category: "content",
    gradient: "from-yellow-400 to-amber-500",
    popular: true,
  },
  {
    id: "crossword",
    name: "Crucigrama Educativo",
    description: "Genera crucigramas para reforzar vocabulario y conceptos",
    icon: "Puzzle",
    category: "content",
    gradient: "from-orange-400 to-red-500",
  },
  {
    id: "brain-break",
    name: "Descanso Cerebral",
    description: "Crea actividades de pausas activas para recargar energía",
    icon: "Bubbles",
    category: "content",
    gradient: "from-cyan-400 to-blue-500",
    popular: true,
  },

  // Differentiation
  {
    id: "adaptation",
    name: "Adaptación de Contenido",
    description: "Adapta cualquier contenido a diferentes niveles y necesidades de aprendizaje",
    icon: "RefreshCw",
    category: "differentiation",
    gradient: "from-orange-500 to-amber-600",
  },
  {
    id: "iep",
    name: "Plan IEP",
    description: "Crea Planes Educativos Individualizados para estudiantes con necesidades especiales",
    icon: "Heart",
    category: "differentiation",
    gradient: "from-rose-500 to-pink-600",
    popular: true,
  },
  {
    id: "differentiation-strategies",
    name: "Estrategias de Diferenciación",
    description: "Crea estrategias para atender diversos niveles y estilos de aprendizaje",
    icon: "Settings2",
    category: "differentiation",
    gradient: "from-teal-500 to-cyan-600",
  },
  {
    id: "accommodations",
    name: "Adaptaciones",
    description: "Crea planes de adaptaciones para estudiantes con necesidades especiales",
    icon: "Accessibility",
    category: "differentiation",
    gradient: "from-violet-400 to-indigo-500",
  },
  {
    id: "behavior-plan",
    name: "Plan de Conducta",
    description: "Diseña planes de intervención conductual efectivos",
    icon: "AlertTriangle",
    category: "differentiation",
    gradient: "from-red-400 to-orange-500",
  },

  // Classroom Management
  {
    id: "warmup",
    name: "Actividad de Inicio",
    description: "Genera actividades de calentamiento para empezar tus clases",
    icon: "Zap",
    category: "classroom",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    id: "closing",
    name: "Cierre de Lección",
    description: "Crea actividades de cierre para consolidar el aprendizaje",
    icon: "Clock",
    category: "classroom",
    gradient: "from-slate-400 to-gray-500",
  },
  {
    id: "group-roles",
    name: "Roles en Grupo",
    description: "Define roles y responsabilidades para trabajo colaborativo efectivo",
    icon: "UserCircle",
    category: "classroom",
    gradient: "from-blue-400 to-cyan-500",
  },
  {
    id: "research-guide",
    name: "Guía de Investigación",
    description: "Crea guías paso a paso para proyectos de investigación estudiantil",
    icon: "Microscope",
    category: "classroom",
    gradient: "from-indigo-400 to-violet-500",
  },
  {
    id: "mindfulness",
    name: "Mindfulness en el Aula",
    description: "Genera actividades de bienestar y concentración para estudiantes",
    icon: "Flower2",
    category: "classroom",
    gradient: "from-green-400 to-teal-500",
  },

  // Communication
  {
    id: "parent-communication",
    name: "Comunicación con Padres",
    description: "Redacta mensajes profesionales para comunicación con familias",
    icon: "Mail",
    category: "communication",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    id: "email-colleague",
    name: "Correo a Colegas",
    description: "Redacta correos profesionales para comunicación con colegas",
    icon: "MailOpen",
    category: "communication",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "newsletter",
    name: "Boletín de Clase",
    description: "Crea boletines informativos para compartir con familias",
    icon: "Newspaper",
    category: "communication",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    id: "report-comments",
    name: "Comentarios de Boletín",
    description: "Genera comentarios constructivos para boletines de calificaciones",
    icon: "ClipboardList",
    category: "communication",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "student-feedback",
    name: "Retroalimentación",
    description: "Crea comentarios de retroalimentación efectivos para estudiantes",
    icon: "MessageSquareQuote",
    category: "communication",
    gradient: "from-green-400 to-teal-500",
  },

  // INNOVATIVE TOOLS
  {
    id: "gamification-quest",
    name: "Misión de Gamificación",
    description: "Diseña misiones y quests educativas con sistema de recompensas",
    icon: "Trophy",
    category: "innovation",
    gradient: "from-yellow-500 to-orange-600",
    popular: true,
    innovative: true,
  },
  {
    id: "escape-room",
    name: "Sala de Escape Educativa",
    description: "Diseña escape rooms educativos con acertijos de contenido",
    icon: "Ghost",
    category: "innovation",
    gradient: "from-indigo-500 to-purple-600",
    popular: true,
    innovative: true,
  },
  {
    id: "badge-system",
    name: "Sistema de Insignias",
    description: "Crea sistemas de badges e insignias para motivar logros",
    icon: "Medal",
    category: "innovation",
    gradient: "from-amber-500 to-yellow-600",
    innovative: true,
  },
  {
    id: "interactive-story",
    name: "Historia Interactiva",
    description: "Crea narrativas interactivas donde estudiantes toman decisiones",
    icon: "BookOpen",
    category: "innovation",
    gradient: "from-rose-500 to-red-600",
    innovative: true,
  },
  {
    id: "emotional-intelligence",
    name: "Inteligencia Emocional",
    description: "Actividades para desarrollar habilidades socioemocionales",
    icon: "Heart",
    category: "innovation",
    gradient: "from-pink-500 to-rose-600",
    popular: true,
    innovative: true,
  },
  {
    id: "growth-mindset",
    name: "Mentalidad de Crecimiento",
    description: "Crea actividades que fomentan la mentalidad de crecimiento",
    icon: "TrendingUp",
    category: "innovation",
    gradient: "from-green-500 to-emerald-600",
    innovative: true,
  },
  {
    id: "micro-learning",
    name: "Módulo Micro-Learning",
    description: "Crea módulos de aprendizaje en micro-dosis de 5-10 minutos",
    icon: "Zap",
    category: "innovation",
    gradient: "from-blue-500 to-cyan-600",
    popular: true,
    innovative: true,
  },
  {
    id: "critical-thinking",
    name: "Desafío de Pensamiento Crítico",
    description: "Genera desafíos que desarrollan pensamiento analítico",
    icon: "Scan",
    category: "innovation",
    gradient: "from-cyan-500 to-blue-600",
    popular: true,
    innovative: true,
  },
  {
    id: "design-thinking",
    name: "Proceso de Design Thinking",
    description: "Guía proyectos usando el proceso de design thinking",
    icon: "Palette",
    category: "innovation",
    gradient: "from-pink-500 to-purple-600",
    popular: true,
    innovative: true,
  },
  {
    id: "ai-literacy",
    name: "Alfabetización en IA",
    description: "Enseña conceptos de inteligencia artificial a estudiantes",
    icon: "Bot",
    category: "innovation",
    gradient: "from-purple-500 to-violet-600",
    popular: true,
    innovative: true,
  },
  {
    id: "socratic-seminar",
    name: "Seminario Socrático",
    description: "Organiza diálogos socráticos profundos sobre textos",
    icon: "MessageCircle",
    category: "innovation",
    gradient: "from-indigo-500 to-blue-600",
    popular: true,
    innovative: true,
  },
  {
    id: "future-skills",
    name: "Habilidades del Futuro",
    description: "Desarrolla habilidades 4C: Pensamiento crítico, creatividad, colaboración, comunicación",
    icon: "Rocket",
    category: "innovation",
    gradient: "from-cyan-500 to-blue-600",
    innovative: true,
  },
  {
    id: "digital-citizenship",
    name: "Ciudadanía Digital",
    description: "Crea lecciones sobre uso responsable de tecnología",
    icon: "Shield",
    category: "innovation",
    gradient: "from-blue-500 to-cyan-600",
    innovative: true,
  },
  {
    id: "service-learning",
    name: "Aprendizaje-Servicio",
    description: "Diseña proyectos que combinan servicio comunitario con aprendizaje",
    icon: "HandHeart",
    category: "innovation",
    gradient: "from-green-500 to-teal-600",
    innovative: true,
  },

  // MORE MAGIC SCHOOL TOOLS - Content Creation
  {
    id: "song-lyrics",
    name: "Letra de Canción Educativa",
    description: "Crea canciones con rimas para enseñar conceptos de forma memorable",
    icon: "Music",
    category: "content",
    gradient: "from-pink-400 to-rose-500",
    popular: true,
  },
  {
    id: "poem-generator",
    name: "Generador de Poemas",
    description: "Crea poemas sobre cualquier tema para clases de literatura",
    icon: "Feather",
    category: "content",
    gradient: "from-violet-400 to-purple-500",
  },
  {
    id: "debate-topics",
    name: "Temas de Debate",
    description: "Genera temas controversiales y equilibrados para debates en clase",
    icon: "MessageCircle",
    category: "content",
    gradient: "from-orange-400 to-red-500",
  },
  {
    id: "debate-preparation",
    name: "Preparación de Debate",
    description: "Prepara argumentos a favor y en contra para debates estructurados",
    icon: "Scale",
    category: "content",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    id: "current-events",
    name: "Eventos Actuales",
    description: "Conecta temas curriculares con noticias y eventos actuales",
    icon: "Newspaper",
    category: "content",
    gradient: "from-slate-400 to-gray-500",
    popular: true,
  },
  {
    id: "virtual-field-trip",
    name: "Excursión Virtual",
    description: "Planifica excursiones virtuales con destinos y actividades",
    icon: "Globe",
    category: "content",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    id: "science-experiment",
    name: "Experimento Científico",
    description: "Diseña experimentos seguros con materiales accesibles",
    icon: "FlaskConical",
    category: "content",
    gradient: "from-green-400 to-emerald-500",
    popular: true,
  },
  {
    id: "lab-report-template",
    name: "Plantilla de Informe de Laboratorio",
    description: "Crea plantillas para informes de laboratorio científico",
    icon: "FileText",
    category: "assessment",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "research-project",
    name: "Proyecto de Investigación",
    description: "Guía proyectos de investigación paso a paso para estudiantes",
    icon: "Microscope",
    category: "content",
    gradient: "from-indigo-400 to-violet-500",
  },
  {
    id: "bibliography-guide",
    name: "Guía de Bibliografía",
    description: "Enseña a crear bibliografías en diferentes formatos de citación",
    icon: "BookMarked",
    category: "content",
    gradient: "from-gray-400 to-slate-500",
  },
  {
    id: "note-taking-strategies",
    name: "Estrategias de Toma de Notas",
    description: "Enseña diferentes métodos de toma de notas efectivas",
    icon: "PenTool",
    category: "content",
    gradient: "from-yellow-400 to-amber-500",
  },
  {
    id: "study-skills",
    name: "Habilidades de Estudio",
    description: "Desarrolla guías de técnicas de estudio y preparación de exámenes",
    icon: "Notebook",
    category: "content",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "time-management",
    name: "Gestión del Tiempo",
    description: "Crea planes de gestión del tiempo para estudiantes",
    icon: "Clock",
    category: "classroom",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    id: "goal-setting",
    name: "Establecimiento de Metas",
    description: "Guía a estudiantes en establecer metas SMART",
    icon: "Target",
    category: "classroom",
    gradient: "from-emerald-400 to-green-500",
  },
  {
    id: "checklist-generator",
    name: "Generador de Checklists",
    description: "Crea listas de verificación para tareas y proyectos",
    icon: "ListChecks",
    category: "content",
    gradient: "from-cyan-400 to-teal-500",
  },
  {
    id: "check-for-understanding",
    name: "Verificar Comprensión",
    description: "Genera preguntas rápidas para verificar comprensión durante la clase",
    icon: "Eye",
    category: "assessment",
    gradient: "from-green-400 to-emerald-500",
  },
  {
    id: "formative-assessment",
    name: "Evaluación Formativa",
    description: "Crea evaluaciones formativas para monitorear progreso",
    icon: "BarChart3",
    category: "assessment",
    gradient: "from-blue-400 to-cyan-500",
  },
  {
    id: "summative-assessment",
    name: "Evaluación Sumativa",
    description: "Diseña evaluaciones sumativas completas de unidad",
    icon: "FileText",
    category: "assessment",
    gradient: "from-violet-400 to-purple-500",
  },
  {
    id: "self-assessment",
    name: "Autoevaluación",
    description: "Crea herramientas de autoevaluación para estudiantes",
    icon: "UserCircle",
    category: "assessment",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "peer-assessment",
    name: "Evaluación entre Pares",
    description: "Diseña rúbricas y formularios para evaluación mutua",
    icon: "Users",
    category: "assessment",
    gradient: "from-orange-400 to-amber-500",
  },
  {
    id: "portfolio-task",
    name: "Tarea de Portafolio",
    description: "Crea tareas para portfolios de estudiantes",
    icon: "FolderOpen",
    category: "assessment",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "presentation-rubric",
    name: "Rúbrica de Presentación",
    description: "Rúbricas específicas para evaluar presentaciones orales",
    icon: "Presentation",
    category: "assessment",
    gradient: "from-indigo-400 to-blue-500",
  },
  {
    id: "essay-rubric",
    name: "Rúbrica de Ensayo",
    description: "Rúbricas detalladas para evaluar ensayos escritos",
    icon: "FileText",
    category: "assessment",
    gradient: "from-slate-400 to-gray-500",
  },
  {
    id: "project-rubric",
    name: "Rúbrica de Proyecto",
    description: "Rúbricas para evaluar proyectos multidisciplinarios",
    icon: "Flag",
    category: "assessment",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    id: "participation-rubric",
    name: "Rúbrica de Participación",
    description: "Evalúa participación y compromiso en clase",
    icon: "MessageSquare",
    category: "assessment",
    gradient: "from-green-400 to-teal-500",
  },
  {
    id: "collaboration-rubric",
    name: "Rúbrica de Colaboración",
    description: "Evalúa trabajo en equipo y habilidades colaborativas",
    icon: "Users",
    category: "assessment",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "writing-prompt-creative",
    name: "Prompt de Escritura Creativa",
    description: "Genera prompts creativos para inspirar escritura original",
    icon: "PenTool",
    category: "content",
    gradient: "from-pink-400 to-rose-500",
    popular: true,
  },
  {
    id: "writing-prompt-academic",
    name: "Prompt de Escritura Académica",
    description: "Crea prompts para escritura académica y ensayos",
    icon: "FileText",
    category: "content",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "journal-prompts",
    name: "Prompts de Diario",
    description: "Genera prompts reflexivos para diarios de aprendizaje",
    icon: "Notebook",
    category: "content",
    gradient: "from-amber-400 to-yellow-500",
  },
  {
    id: "discussion-board",
    name: "Foro de Discusión",
    description: "Crea preguntas para foros de discusión en línea",
    icon: "MessageCircle",
    category: "content",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    id: "socratic-seminar-prep",
    name: "Seminario Socrático",
    description: "Prepara seminarios socráticos con preguntas abiertas",
    icon: "Brain",
    category: "content",
    gradient: "from-violet-400 to-purple-500",
    popular: true,
  },
  {
    id: "fishbowl-discussion",
    name: "Discusión Fishbowl",
    description: "Organiza discusiones fishbowl estructuradas",
    icon: "Users",
    category: "classroom",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "gallery-walk",
    name: "Galería Ambulante",
    description: "Diseña actividades de galería ambulante para exhibir trabajo",
    icon: "LayoutGrid",
    category: "classroom",
    gradient: "from-orange-400 to-red-500",
  },
  {
    id: "station-rotation",
    name: "Rotación de Estaciones",
    description: "Planifica actividades de rotación por estaciones",
    icon: "RefreshCw",
    category: "classroom",
    gradient: "from-green-400 to-teal-500",
    popular: true,
  },
  {
    id: "learning-centers",
    name: "Centros de Aprendizaje",
    description: "Diseña centros de aprendizaje con actividades independientes",
    icon: "LayoutGrid",
    category: "classroom",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    id: "cooperative-learning",
    name: "Aprendizaje Cooperativo",
    description: "Estructura actividades de aprendizaje cooperativo Kagan",
    icon: "Users",
    category: "classroom",
    gradient: "from-blue-400 to-cyan-500",
  },
  {
    id: "peer-tutoring",
    name: "Tutoría entre Pares",
    description: "Organiza sesiones de tutoría entre estudiantes",
    icon: "GraduationCap",
    category: "classroom",
    gradient: "from-emerald-400 to-green-500",
  },
  {
    id: "literature-circles",
    name: "Círculos Literarios",
    description: "Estructura círculos literarios con roles y discusiones",
    icon: "BookOpen",
    category: "content",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    id: "book-club-guide",
    name: "Guía de Club de Lectura",
    description: "Crea guías para clubes de lectura con preguntas de discusión",
    icon: "BookMarked",
    category: "content",
    gradient: "from-rose-400 to-pink-500",
  },
  {
    id: "reading-comprehension",
    name: "Comprensión Lectora",
    description: "Genera preguntas de comprensión para textos",
    icon: "Glasses",
    category: "assessment",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "close-reading",
    name: "Lectura Cercana",
    description: "Guía actividades de close reading para análisis profundo",
    icon: "Search",
    category: "content",
    gradient: "from-slate-400 to-gray-500",
  },
  {
    id: "annotation-guide",
    name: "Guía de Anotación",
    description: "Enseña estrategias de anotación de textos",
    icon: "PenTool",
    category: "content",
    gradient: "from-yellow-400 to-amber-500",
  },
  {
    id: "vocabulary-in-context",
    name: "Vocabulario en Contexto",
    description: "Enseña vocabulario usando estrategias de contexto",
    icon: "BookOpen",
    category: "content",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    id: "word-wall",
    name: "Muro de Palabras",
    description: "Crea muros de palabras interactivos para el aula",
    icon: "LayoutGrid",
    category: "content",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    id: "spelling-list",
    name: "Lista de Ortografía",
    description: "Genera listas de ortografía con reglas y patrones",
    icon: "Type",
    category: "content",
    gradient: "from-green-400 to-teal-500",
  },
  {
    id: "grammar-worksheet",
    name: "Hoja de Gramática",
    description: "Crea hojas de trabajo de gramática contextualizadas",
    icon: "FileText",
    category: "content",
    gradient: "from-orange-400 to-amber-500",
  },
  {
    id: "editing-checklist",
    name: "Lista de Edición",
    description: "Checklists para autoedición y revisión de escritos",
    icon: "ListChecks",
    category: "content",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "revision-strategies",
    name: "Estrategias de Revisión",
    description: "Enseña estrategias efectivas de revisión de textos",
    icon: "RefreshCw",
    category: "content",
    gradient: "from-violet-400 to-purple-500",
  },
  {
    id: "peer-editing-guide",
    name: "Guía de Edición entre Pares",
    description: "Estructura sesiones de edición entre compañeros",
    icon: "Users",
    category: "content",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "writing-conference",
    name: "Conferencia de Escritura",
    description: "Prepara conferencias individuales de escritura",
    icon: "MessageCircle",
    category: "assessment",
    gradient: "from-indigo-400 to-blue-500",
  },
  {
    id: "writers-workshop",
    name: "Taller de Escritores",
    description: "Planifica talleres de escritura con mini-lecciones",
    icon: "PenTool",
    category: "content",
    gradient: "from-amber-400 to-yellow-500",
  },
  {
    id: "readers-workshop",
    name: "Taller de Lectores",
    description: "Estructura talleres de lectura independientes",
    icon: "BookOpen",
    category: "content",
    gradient: "from-emerald-400 to-green-500",
  },
  {
    id: "guided-reading",
    name: "Lectura Guiada",
    description: "Planifica sesiones de lectura guiada por niveles",
    icon: "Glasses",
    category: "content",
    gradient: "from-blue-400 to-cyan-500",
  },
  {
    id: "phonics-activity",
    name: "Actividad Fonética",
    description: "Crea actividades de conciencia fonémica",
    icon: "Volume2",
    category: "content",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "sight-words",
    name: "Palabras Visuales",
    description: "Genera actividades para palabras de alta frecuencia",
    icon: "Eye",
    category: "content",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    id: "decodable-text",
    name: "Texto Decodificable",
    description: "Crea textos para practicar fonética específica",
    icon: "FileText",
    category: "content",
    gradient: "from-green-400 to-teal-500",
  },
  {
    id: "running-record",
    name: "Registro de Lectura",
    description: "Prepara registros para evaluar fluidez lectora",
    icon: "FileText",
    category: "assessment",
    gradient: "from-slate-400 to-gray-500",
  },
  {
    id: "fluency-passage",
    name: "Pasaje de Fluidez",
    description: "Genera pasajes para practicar fluidez lectora",
    icon: "BookOpen",
    category: "content",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    id: "read-aloud-guide",
    name: "Guía de Lectura en Voz Alta",
    description: "Prepara lecturas en voz alta con pausas y preguntas",
    icon: "Mic",
    category: "content",
    gradient: "from-orange-400 to-red-500",
  },
  {
    id: "think-aloud",
    name: "Pensar en Voz Alta",
    description: "Modela estrategias de pensamiento durante la lectura",
    icon: "Brain",
    category: "content",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    id: "math-problem-solving",
    name: "Resolución de Problemas",
    description: "Genera problemas matemáticos con múltiples estrategias",
    icon: "Calculator",
    category: "content",
    gradient: "from-violet-400 to-purple-500",
    popular: true,
  },
  {
    id: "math-drills",
    name: "Ejercicios Matemáticos",
    description: "Crea ejercicios de práctica matemática por tema",
    icon: "Sigma",
    category: "content",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "math-centers",
    name: "Centros Matemáticos",
    description: "Diseña centros de aprendizaje para matemáticas",
    icon: "LayoutGrid",
    category: "classroom",
    gradient: "from-green-400 to-teal-500",
  },
  {
    id: "math-talk",
    name: "Diálogo Matemático",
    description: "Promueve discusiones matemáticas en clase",
    icon: "MessageCircle",
    category: "classroom",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    id: "number-talk",
    name: "Number Talk",
    description: "Estructura number talks para razonamiento numérico",
    icon: "Binary",
    category: "classroom",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "manipulative-activity",
    name: "Actividad con Manipulativos",
    description: "Diseña actividades con materiales manipulativos",
    icon: "Puzzle",
    category: "content",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "science-inquiry",
    name: "Indagación Científica",
    description: "Estructura actividades de indagación científica",
    icon: "Microscope",
    category: "content",
    gradient: "from-green-400 to-emerald-500",
    popular: true,
  },
  {
    id: "stem-challenge",
    name: "Desafío STEM",
    description: "Crea desafíos STEM con restricciones y criterios",
    icon: "Cpu",
    category: "content",
    gradient: "from-blue-400 to-cyan-500",
    popular: true,
  },
  {
    id: "steam-activity",
    name: "Actividad STEAM",
    description: "Integra arte en proyectos STEM",
    icon: "Palette",
    category: "content",
    gradient: "from-purple-400 to-pink-500",
  },
  {
    id: "coding-concepts",
    name: "Conceptos de Programación",
    description: "Enseña conceptos básicos de programación sin pantallas",
    icon: "Code",
    category: "content",
    gradient: "from-indigo-400 to-violet-500",
  },
  {
    id: "robotics-activity",
    name: "Actividad de Robótica",
    description: "Diseña actividades introductorias de robótica",
    icon: "Bot",
    category: "content",
    gradient: "from-slate-400 to-gray-500",
  },
  {
    id: "history-timeline",
    name: "Línea de Tiempo Histórica",
    description: "Crea líneas de tiempo interactivas para historia",
    icon: "Clock",
    category: "content",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    id: "map-skills",
    name: "Habilidades Cartográficas",
    description: "Desarrolla actividades de lectura de mapas",
    icon: "Map",
    category: "content",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "geography-quest",
    name: "Búsqueda Geográfica",
    description: "Crea búsquedas del tesoro geográficas",
    icon: "Compass",
    category: "content",
    gradient: "from-green-400 to-teal-500",
  },
  {
    id: "cultural-study",
    name: "Estudio Cultural",
    description: "Explora culturas con actividades respetuosas",
    icon: "Globe",
    category: "content",
    gradient: "from-violet-400 to-purple-500",
  },
  {
    id: "civics-lesson",
    name: "Lección de Civismo",
    description: "Enseña conceptos cívicos y ciudadanía activa",
    icon: "Scale",
    category: "content",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "economics-activity",
    name: "Actividad de Economía",
    description: "Simulaciones y actividades económicas prácticas",
    icon: "TrendingUp",
    category: "content",
    gradient: "from-emerald-400 to-green-500",
  },
  {
    id: "art-lesson",
    name: "Lección de Arte",
    description: "Planifica lecciones de arte con técnicas específicas",
    icon: "Palette",
    category: "content",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "music-lesson",
    name: "Lección de Música",
    description: "Diseña actividades musicales para diferentes niveles",
    icon: "Music",
    category: "content",
    gradient: "from-violet-400 to-purple-500",
  },
  {
    id: "pe-activity",
    name: "Actividad de Educación Física",
    description: "Crea juegos y actividades físicas estructuradas",
    icon: "Dumbbell",
    category: "content",
    gradient: "from-orange-400 to-red-500",
  },
  {
    id: "health-lesson",
    name: "Lección de Salud",
    description: "Enseña temas de salud y bienestar apropiados",
    icon: "Heart",
    category: "content",
    gradient: "from-red-400 to-pink-500",
  },
  {
    id: "nutrition-activity",
    name: "Actividad de Nutrición",
    description: "Actividades sobre alimentación saludable",
    icon: "Apple",
    category: "content",
    gradient: "from-green-400 to-emerald-500",
  },
  {
    id: "sel-activity",
    name: "Actividad SEL",
    description: "Actividades de aprendizaje socioemocional",
    icon: "Heart",
    category: "content",
    gradient: "from-pink-400 to-rose-500",
    popular: true,
  },
  {
    id: "growth-mindset-lesson",
    name: "Lección de Mentalidad de Crecimiento",
    description: "Enseña y refuerza mentalidad de crecimiento",
    icon: "TrendingUp",
    category: "content",
    gradient: "from-green-400 to-teal-500",
  },
  {
    id: "mindfulness-activity",
    name: "Actividad de Mindfulness",
    description: "Prácticas de atención plena para el aula",
    icon: "Flower2",
    category: "classroom",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    id: "brain-breaks",
    name: "Descansos Cerebrales",
    description: "Actividades de movimiento para recargar energía",
    icon: "Zap",
    category: "classroom",
    gradient: "from-yellow-400 to-orange-500",
    popular: true,
  },
  {
    id: "icebreaker-activity",
    name: "Rompehielos",
    description: "Actividades para iniciar clases o conocerse",
    icon: "Sparkles",
    category: "classroom",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    id: "team-building",
    name: "Construcción de Equipo",
    description: "Actividades para fortalecer la comunidad del aula",
    icon: "Users",
    category: "classroom",
    gradient: "from-indigo-400 to-violet-500",
  },
  {
    id: "class-meeting",
    name: "Asamblea de Clase",
    description: "Estructura reuniones de clase para resolver problemas",
    icon: "Users",
    category: "classroom",
    gradient: "from-teal-400 to-green-500",
  },
  {
    id: "classroom-jobs",
    name: "Responsabilidades del Aula",
    description: "Asigna y rota responsabilidades en el aula",
    icon: "ClipboardList",
    category: "classroom",
    gradient: "from-amber-400 to-yellow-500",
  },
  {
    id: "substitute-plans",
    name: "Planes para Suplente",
    description: "Crea planes detallados para días de ausencia",
    icon: "FileText",
    category: "planning",
    gradient: "from-slate-400 to-gray-500",
    popular: true,
  },
  {
    id: "emergency-plans",
    name: "Planes de Emergencia",
    description: "Planes listos para usar en emergencias",
    icon: "AlertTriangle",
    category: "planning",
    gradient: "from-red-400 to-orange-500",
  },
  {
    id: "field-trip-planner",
    name: "Planificador de Excursión",
    description: "Organiza excursiones con itinerarios y permisos",
    icon: "Map",
    category: "planning",
    gradient: "from-green-400 to-teal-500",
  },
  {
    id: "event-planning",
    name: "Planificación de Eventos",
    description: "Organiza eventos escolares y actividades especiales",
    icon: "Calendar",
    category: "planning",
    gradient: "from-violet-400 to-purple-500",
  },
  {
    id: "parent-conference",
    name: "Conferencia con Padres",
    description: "Prepara conferencias y reuniones con familias",
    icon: "Users",
    category: "communication",
    gradient: "from-blue-400 to-indigo-500",
    popular: true,
  },
  {
    id: "positive-note",
    name: "Nota Positiva",
    description: "Escribe notas positivas para enviar a casa",
    icon: "Mail",
    category: "communication",
    gradient: "from-green-400 to-emerald-500",
  },
  {
    id: "progress-report",
    name: "Informe de Progreso",
    description: "Crea informes de progreso para familias",
    icon: "FileText",
    category: "communication",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    id: "report-card-comments",
    name: "Comentarios de Boletín",
    description: "Genera comentarios constructivos para boletines",
    icon: "FileText",
    category: "communication",
    gradient: "from-teal-400 to-cyan-500",
    popular: true,
  },
  {
    id: "meeting-notes",
    name: "Notas de Reunión",
    description: "Registra y organiza notas de reuniones profesionales",
    icon: "Notebook",
    category: "communication",
    gradient: "from-slate-400 to-gray-500",
  },
  {
    id: "professional-development",
    name: "Desarrollo Profesional",
    description: "Planifica y documenta desarrollo profesional",
    icon: "GraduationCap",
    category: "planning",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    id: "lesson-reflection",
    name: "Reflexión de Lección",
    description: "Guía la reflexión sobre lecciones impartidas",
    icon: "Brain",
    category: "planning",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "data-tracking",
    name: "Seguimiento de Datos",
    description: "Crea sistemas para rastrear progreso estudiantil",
    icon: "BarChart3",
    category: "assessment",
    gradient: "from-blue-400 to-cyan-500",
  },
  {
    id: "intervention-log",
    name: "Registro de Intervenciones",
    description: "Documenta intervenciones académicas y conductuales",
    icon: "FileText",
    category: "assessment",
    gradient: "from-orange-400 to-amber-500",
  },
  {
    id: "accommodation-plan",
    name: "Plan de Adaptaciones",
    description: "Crea planes de adaptaciones individualizadas",
    icon: "Accessibility",
    category: "differentiation",
    gradient: "from-violet-400 to-purple-500",
  },
  {
    id: "modification-plan",
    name: "Plan de Modificaciones",
    description: "Desarrolla planes de modificaciones curriculares",
    icon: "Settings2",
    category: "differentiation",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "gifted-extension",
    name: "Extensión para Talentosos",
    description: "Crea actividades de extensión para estudiantes avanzados",
    icon: "Rocket",
    category: "differentiation",
    gradient: "from-purple-400 to-pink-500",
  },
  {
    id: "ell-support",
    name: "Apoyo para ELL",
    description: "Estrategias para estudiantes de inglés como segundo idioma",
    icon: "Languages",
    category: "differentiation",
    gradient: "from-cyan-400 to-blue-500",
    popular: true,
  },
  {
    id: "reading-intervention",
    name: "Intervención de Lectura",
    description: "Planifica intervenciones de lectura específicas",
    icon: "BookOpen",
    category: "differentiation",
    gradient: "from-emerald-400 to-green-500",
  },
  {
    id: "math-intervention",
    name: "Intervención Matemática",
    description: "Diseña intervenciones matemáticas enfocadas",
    icon: "Calculator",
    category: "differentiation",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "writing-intervention",
    name: "Intervención de Escritura",
    description: "Crea intervenciones para mejorar escritura",
    icon: "PenTool",
    category: "differentiation",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "homework-modification",
    name: "Modificación de Tareas",
    description: "Adapta tareas para diferentes necesidades",
    icon: "Home",
    category: "differentiation",
    gradient: "from-amber-400 to-yellow-500",
  },
  {
    id: "testing-accommodation",
    name: "Adaptaciones de Evaluación",
    description: "Planifica adaptaciones para evaluaciones",
    icon: "FileText",
    category: "differentiation",
    gradient: "from-slate-400 to-gray-500",
  },
];

const categories = [
  { id: "all", name: "Todas las Herramientas", icon: "Sparkles" },
  { id: "planning", name: "Planificación", icon: "Target" },
  { id: "assessment", name: "Evaluación", icon: "ClipboardCheck" },
  { id: "content", name: "Contenido", icon: "BookOpen" },
  { id: "differentiation", name: "Diferenciación", icon: "Users" },
  { id: "classroom", name: "Gestión de Aula", icon: "Presentation" },
  { id: "communication", name: "Comunicación", icon: "MessageSquare" },
  { id: "innovation", name: "Innovación Educativa", icon: "Rocket", innovative: true },
];

const grades = [
  "Preescolar",
  "1° Grado",
  "2° Grado",
  "3° Grado",
  "4° Grado",
  "5° Grado",
  "6° Grado",
  "7° Grado",
  "8° Grado",
  "9° Grado",
  "10° Grado",
  "11° Grado",
  "12° Grado",
  "Universidad",
];

const subjects = [
  "Matemáticas",
  "Lenguaje y Literatura",
  "Ciencias Naturales",
  "Ciencias Sociales",
  "Historia",
  "Geografía",
  "Física",
  "Química",
  "Biología",
  "Inglés",
  "Arte",
  "Música",
  "Educación Física",
  "Tecnología",
  "Filosofía",
  "Otro",
];

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  FileText,
  ClipboardCheck,
  Users,
  MessageSquare,
  Sparkles,
  Target,
  RefreshCw,
  Gamepad2,
  Mail,
  Wand2,
  Heart,
  Calendar,
  BookMarked,
  HelpCircle,
  Lightbulb,
  DoorOpen,
  Flag,
  FileSpreadsheet,
  MessageCircle,
  BookText,
  Layers,
  GraduationCap,
  Clock,
  UserCircle,
  Microscope,
  FileSearch,
  Brain,
  Flower2,
  Settings2,
  Presentation,
  Zap,
  Calculator,
  FlaskConical,
  PenTool,
  ClipboardList,
  Newspaper,
  MailOpen,
  Accessibility,
  AlertTriangle,
  MessageSquareQuote,
  Home,
  Type,
  Sigma,
  SpellCheck,
  FileTextIcon,
  LayoutGrid,
  AlignLeft,
  ListChecks,
  Puzzle,
  Trophy,
  Compass,
  Palette,
  Music,
  Globe,
  Languages,
  Atom,
  TreeDeciduous,
  Speech,
  Shield,
  TrendingUp,
  Cpu,
  Rocket,
  Eye,
  HandHeart,
  Shuffle,
  Timer,
  Medal,
  ThumbsUp,
  Sparkle,
  PersonStanding,
  Notebook,
  Glasses,
  Video,
  Mic,
  BarChart3,
  LampDesk,
  Globe2,
  Bubbles,
  Ghost,
  Siren,
  Sticker,
  Feather,
  Bird,
  Dice5,
  Joystick,
  Crown,
  Gem,
  Radar,
  Scan,
  Fingerprint,
  Waves,
  Binary,
  Bot,
  Command,
  Terminal,
  Network,
  Apple,
  Code,
  Dumbbell,
  FolderOpen,
  Volume2,
};

export default function ClaseMaxApp() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  // Form states
  const [formData, setFormData] = useState<Record<string, string>>({
    topic: "",
    grade: "",
    subject: "",
    duration: "60",
    objectives: "",
    language: "español",
    questionCount: "10",
    questionType: "mixed",
    difficulty: "medium",
    assignmentType: "",
    criteria: "",
    scoreLevels: "4",
    content: "",
    originalGrade: "",
    targetGrade: "",
    activityType: "group",
    messageType: "general",
    parentName: "",
    studentName: "",
    messageContext: "",
    focus: "",
    areaOfNeed: "",
    strengths: "",
    goals: "",
    courseName: "",
    description: "",
    wordCount: "12",
    productType: "",
    format: "",
    context: "",
    exerciseType: "mixed",
    discussionType: "group",
    textType: "informative",
    length: "medium",
    cardType: "concepts",
    examType: "unit",
    groupSize: "4",
    needs: "",
    timing: "start",
    problemType: "arithmetic",
    methodology: "traditional",
    subnivel: "",
    destrezas: "",
  });

  const filteredTools = tools.filter((tool) => {
    const matchesCategory = selectedCategory === "all" || tool.category === selectedCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedContent(null);

    const maxRetries = 3;
    let lastError: string = "No se pudo generar el contenido.";

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Frontend attempt ${attempt}/${maxRetries}`);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 90000);

        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            toolId: selectedTool,
            formData,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        const responseClone = response.clone();
        
        if (!response.ok) {
          try {
            const errorData = await responseClone.json();
            lastError = errorData.error || errorData.details || "Error al generar contenido";
          } catch {
            lastError = "Error del servidor. Por favor, inténtalo de nuevo más tarde.";
          }
          
          if (attempt < maxRetries) {
            await new Promise(resolve => setTimeout(resolve, 2000));
            continue;
          }
          throw new Error(lastError);
        }

        let data;
        try {
          data = await response.json();
        } catch {
          if (attempt < maxRetries) {
            await new Promise(resolve => setTimeout(resolve, 2000));
            continue;
          }
          throw new Error("El servidor devolvió una respuesta inválida.");
        }

        if (!data.content) {
          if (attempt < maxRetries) {
            await new Promise(resolve => setTimeout(resolve, 2000));
            continue;
          }
          throw new Error("No se recibió contenido del servidor.");
        }

        setGeneratedContent(data.content);
        toast({
          title: "¡Contenido generado!",
          description: "El contenido se ha generado exitosamente.",
        });
        break;

      } catch (error) {
        if (error instanceof Error) {
          if (error.name === "AbortError") {
            lastError = "La solicitud tardó demasiado.";
          } else {
            lastError = error.message;
          }
        }
        
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        
        toast({
          title: "Error",
          description: lastError,
          variant: "destructive",
        });
      }
    }

    setIsGenerating(false);
  };

  const handleCopy = async () => {
    if (generatedContent) {
      await navigator.clipboard.writeText(generatedContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Copiado",
        description: "El contenido se ha copiado al portapapeles.",
      });
    }
  };

  const handleDownload = () => {
    if (generatedContent) {
      const blob = new Blob([generatedContent], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${selectedTool}-${new Date().toISOString().split("T")[0]}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const resetForm = () => {
    setFormData({
      topic: "",
      grade: "",
      subject: "",
      duration: "60",
      objectives: "",
      language: "español",
      questionCount: "10",
      questionType: "mixed",
      difficulty: "medium",
      assignmentType: "",
      criteria: "",
      scoreLevels: "4",
      content: "",
      originalGrade: "",
      targetGrade: "",
      activityType: "group",
      messageType: "general",
      parentName: "",
      studentName: "",
      messageContext: "",
      focus: "",
      areaOfNeed: "",
      strengths: "",
      goals: "",
      courseName: "",
      description: "",
      wordCount: "12",
      productType: "",
      format: "",
      context: "",
      exerciseType: "mixed",
      discussionType: "group",
      textType: "informative",
      length: "medium",
      cardType: "concepts",
      examType: "unit",
      groupSize: "4",
      needs: "",
      timing: "start",
      problemType: "arithmetic",
      methodology: "traditional",
      subnivel: "",
      destrezas: "",
    });
    setGeneratedContent(null);
  };

  const closeDialog = () => {
    setSelectedTool(null);
    resetForm();
  };

  // Generic form builder - creates forms dynamically based on tool
  const renderForm = () => {
    // Common fields patterns
    const topicField = (
      <div className="space-y-2">
        <Label htmlFor="topic">Tema</Label>
        <Input
          id="topic"
          placeholder="Ej: La fotosíntesis"
          value={formData.topic}
          onChange={(e) => handleInputChange("topic", e.target.value)}
        />
      </div>
    );

    const gradeField = (
      <div className="space-y-2">
        <Label htmlFor="grade">Grado</Label>
        <Select value={formData.grade} onValueChange={(v) => handleInputChange("grade", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar grado" />
          </SelectTrigger>
          <SelectContent>
            {grades.map((g) => (
              <SelectItem key={g} value={g}>{g}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );

    const subjectField = (
      <div className="space-y-2">
        <Label htmlFor="subject">Asignatura</Label>
        <Select value={formData.subject} onValueChange={(v) => handleInputChange("subject", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar asignatura" />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );

    const durationField = (
      <div className="space-y-2">
        <Label htmlFor="duration">Duración (minutos)</Label>
        <Select value={formData.duration} onValueChange={(v) => handleInputChange("duration", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Duración" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="15">15 minutos</SelectItem>
            <SelectItem value="30">30 minutos</SelectItem>
            <SelectItem value="45">45 minutos</SelectItem>
            <SelectItem value="60">60 minutos</SelectItem>
            <SelectItem value="90">90 minutos</SelectItem>
          </SelectContent>
        </Select>
      </div>
    );

    const questionCountField = (
      <div className="space-y-2">
        <Label htmlFor="questionCount">Número de preguntas/ejercicios</Label>
        <Select value={formData.questionCount} onValueChange={(v) => handleInputChange("questionCount", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Cantidad" />
          </SelectTrigger>
          <SelectContent>
            {[5, 8, 10, 12, 15, 20].map((n) => (
              <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );

    const difficultyField = (
      <div className="space-y-2">
        <Label htmlFor="difficulty">Dificultad</Label>
        <Select value={formData.difficulty} onValueChange={(v) => handleInputChange("difficulty", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Dificultad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="easy">Fácil</SelectItem>
            <SelectItem value="medium">Media</SelectItem>
            <SelectItem value="hard">Difícil</SelectItem>
          </SelectContent>
        </Select>
      </div>
    );

    // Build form based on tool type
    switch (selectedTool) {
      // Planning tools
      case "lesson-plan":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{durationField}</div>
            
            {/* Metodología y Subnivel */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="methodology">Metodología</Label>
                <Select value={formData.methodology} onValueChange={(v) => handleInputChange("methodology", v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar metodología" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="traditional">Planificación Tradicional</SelectItem>
                    <SelectItem value="erca-dua">ERCA + DUA (MinEduc Ecuador)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subnivel">Subnivel de Educación</Label>
                <Select value={formData.subnivel} onValueChange={(v) => handleInputChange("subnivel", v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar subnivel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="inicial">Educación Inicial (3-5 años)</SelectItem>
                    <SelectItem value="preparatoria">Subnivel Preparatoria (1°-3° EGB)</SelectItem>
                    <SelectItem value="basica-elemental">Subnivel Básica Elemental (4°-5° EGB)</SelectItem>
                    <SelectItem value="basica-media">Subnivel Básica Media (6°-7° EGB)</SelectItem>
                    <SelectItem value="basica-superior">Subnivel Básica Superior (8°-10° EGB)</SelectItem>
                    <SelectItem value="bachillerato">Bachillerato General Unificado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Mostrar leyenda de colores DUA si se selecciona ERCA+DUA */}
            {formData.methodology === "erca-dua" && (
              <div className="rounded-lg border bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
                <p className="text-sm font-semibold mb-3">Principios del DUA (Diseño Universal para el Aprendizaje):</p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-green-500"></div>
                    <span className="text-sm"><strong>Compromiso</strong>: Múltiples formas de involucrarse</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-pink-400"></div>
                    <span className="text-sm"><strong>Representación</strong>: Múltiples formas de percibir</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-sky-400"></div>
                    <span className="text-sm"><strong>Acción/Expresión</strong>: Múltiples formas de demostrar</span>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="destrezas">Destrezas con criterios de desempeño (opcional)</Label>
              <Textarea 
                id="destrezas" 
                placeholder={formData.methodology === "erca-dua" ? "Ej: CE.L.4.1. Identificar y describir..." : "Describe las destrezas o competencias..."} 
                value={formData.destrezas} 
                onChange={(e) => handleInputChange("destrezas", e.target.value)} 
                rows={2} 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="objectives">Objetivos específicos (opcional)</Label>
              <Textarea id="objectives" placeholder="Describe los objetivos..." value={formData.objectives} onChange={(e) => handleInputChange("objectives", e.target.value)} rows={2} />
            </div>
          </div>
        );

      case "unit-plan":
      case "objectives":
      case "syllabus":
      case "study-guide":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{durationField}</div>
            <div className="space-y-2">
              <Label htmlFor="objectives">Objetivos específicos (opcional)</Label>
              <Textarea id="objectives" placeholder="Describe los objetivos..." value={formData.objectives} onChange={(e) => handleInputChange("objectives", e.target.value)} rows={2} />
            </div>
          </div>
        );

      // Assessment tools
      case "assessment":
      case "multiple-choice":
      case "check-understanding":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-3 gap-4">{subjectField}{questionCountField}{difficultyField}</div>
            <div className="space-y-2">
              <Label htmlFor="questionType">Tipo de preguntas</Label>
              <Select value={formData.questionType} onValueChange={(v) => handleInputChange("questionType", v)}>
                <SelectTrigger><SelectValue placeholder="Tipo" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="multiple-choice">Opción múltiple</SelectItem>
                  <SelectItem value="short-answer">Respuesta corta</SelectItem>
                  <SelectItem value="mixed">Mixto</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case "rubric":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignmentType">Tipo de trabajo</Label>
                <Input id="assignmentType" placeholder="Ej: Ensayo argumentativo" value={formData.assignmentType} onChange={(e) => handleInputChange("assignmentType", e.target.value)} />
              </div>
              {gradeField}
            </div>
            <div className="space-y-2">
              <Label htmlFor="criteria">Criterios (separados por coma)</Label>
              <Textarea id="criteria" placeholder="Ej: Contenido, Organización, Gramática" value={formData.criteria} onChange={(e) => handleInputChange("criteria", e.target.value)} rows={2} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="scoreLevels">Niveles de puntuación</Label>
              <Select value={formData.scoreLevels} onValueChange={(v) => handleInputChange("scoreLevels", v)}>
                <SelectTrigger><SelectValue placeholder="Niveles" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 niveles</SelectItem>
                  <SelectItem value="4">4 niveles</SelectItem>
                  <SelectItem value="5">5 niveles</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case "quiz":
      case "exit-ticket":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{questionCountField}</div>
          </div>
        );

      case "peer-review":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignmentType">Tipo de trabajo</Label>
                <Select value={formData.assignmentType} onValueChange={(v) => handleInputChange("assignmentType", v)}>
                  <SelectTrigger><SelectValue placeholder="Tipo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="essay">Ensayo</SelectItem>
                    <SelectItem value="presentation">Presentación</SelectItem>
                    <SelectItem value="project">Proyecto</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {gradeField}
            </div>
            <div className="grid grid-cols-2 gap-4">{subjectField}
              <div className="space-y-2">
                <Label htmlFor="criteria">Aspectos a evaluar</Label>
                <Input id="criteria" placeholder="Ej: Claridad, Argumentos" value={formData.criteria} onChange={(e) => handleInputChange("criteria", e.target.value)} />
              </div>
            </div>
          </div>
        );

      // Content tools
      case "activity":
      case "warmup":
      case "closing":
      case "brain-break":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{durationField}</div>
          </div>
        );

      case "vocabulary":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}
              <div className="space-y-2">
                <Label htmlFor="wordCount">Cantidad de palabras</Label>
                <Select value={formData.wordCount} onValueChange={(v) => handleInputChange("wordCount", v)}>
                  <SelectTrigger><SelectValue placeholder="Cantidad" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="8">8 palabras</SelectItem>
                    <SelectItem value="10">10 palabras</SelectItem>
                    <SelectItem value="12">12 palabras</SelectItem>
                    <SelectItem value="15">15 palabras</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "project":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}
              <div className="space-y-2">
                <Label htmlFor="duration">Duración (semanas)</Label>
                <Select value={formData.duration} onValueChange={(v) => handleInputChange("duration", v)}>
                  <SelectTrigger><SelectValue placeholder="Duración" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 semana</SelectItem>
                    <SelectItem value="2">2 semanas</SelectItem>
                    <SelectItem value="4">4 semanas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "debate":
      case "socratic-seminar":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Tema</Label>
              <Input id="topic" placeholder="Ej: ¿Deberían prohibirse los teléfonos en clase?" value={formData.topic} onChange={(e) => handleInputChange("topic", e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">{gradeField}{subjectField}</div>
            {durationField}
          </div>
        );

      case "explanation":
      case "analogy":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Concepto a explicar</Label>
              <Input id="topic" placeholder="Ej: La ley de la gravedad" value={formData.topic} onChange={(e) => handleInputChange("topic", e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">{gradeField}{subjectField}</div>
          </div>
        );

      case "worksheet":
      case "homework":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{questionCountField}</div>
            {difficultyField}
          </div>
        );

      case "discussion-questions":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{questionCountField}</div>
          </div>
        );

      case "reading-passage":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}
              <div className="space-y-2">
                <Label htmlFor="textType">Tipo de texto</Label>
                <Select value={formData.textType} onValueChange={(v) => handleInputChange("textType", v)}>
                  <SelectTrigger><SelectValue placeholder="Tipo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="informative">Informativo</SelectItem>
                    <SelectItem value="narrative">Narrativo</SelectItem>
                    <SelectItem value="argumentative">Argumentativo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "flashcards":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{questionCountField}</div>
          </div>
        );

      case "math-problems":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{questionCountField}{difficultyField}</div>
          </div>
        );

      case "science-lab":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{durationField}</div>
          </div>
        );

      case "writing-prompt":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="textType">Tipo de escritura</Label>
                <Select value={formData.textType} onValueChange={(v) => handleInputChange("textType", v)}>
                  <SelectTrigger><SelectValue placeholder="Tipo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="narrative">Narrativo</SelectItem>
                    <SelectItem value="persuasive">Persuasivo</SelectItem>
                    <SelectItem value="expository">Expositivo</SelectItem>
                    <SelectItem value="creative">Creativo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="length">Extensión</Label>
                <Select value={formData.length} onValueChange={(v) => handleInputChange("length", v)}>
                  <SelectTrigger><SelectValue placeholder="Extensión" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="paragraph">1 párrafo</SelectItem>
                    <SelectItem value="short">2-3 párrafos</SelectItem>
                    <SelectItem value="medium">1 página</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "jeopardy":
      case "crossword":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{questionCountField}</div>
          </div>
        );

      // Differentiation tools
      case "adaptation":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="content">Contenido a adaptar</Label>
              <Textarea id="content" placeholder="Pega aquí el contenido..." value={formData.content} onChange={(e) => handleInputChange("content", e.target.value)} rows={4} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="originalGrade">Grado original</Label>
                <Select value={formData.originalGrade} onValueChange={(v) => handleInputChange("originalGrade", v)}>
                  <SelectTrigger><SelectValue placeholder="Grado original" /></SelectTrigger>
                  <SelectContent>
                    {grades.map((g) => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetGrade">Grado objetivo</Label>
                <Select value={formData.targetGrade} onValueChange={(v) => handleInputChange("targetGrade", v)}>
                  <SelectTrigger><SelectValue placeholder="Grado objetivo" /></SelectTrigger>
                  <SelectContent>
                    {grades.map((g) => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {subjectField}
          </div>
        );

      case "iep":
      case "accommodations":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="studentName">Nombre del estudiante</Label>
                <Input id="studentName" placeholder="Nombre del estudiante" value={formData.studentName} onChange={(e) => handleInputChange("studentName", e.target.value)} />
              </div>
              {gradeField}
            </div>
            <div className="space-y-2">
              <Label htmlFor="areaOfNeed">Área de necesidad</Label>
              <Input id="areaOfNeed" placeholder="Ej: Dificultad de lectura" value={formData.areaOfNeed} onChange={(e) => handleInputChange("areaOfNeed", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="strengths">Fortalezas del estudiante</Label>
              <Textarea id="strengths" placeholder="Describe las fortalezas..." value={formData.strengths} onChange={(e) => handleInputChange("strengths", e.target.value)} rows={2} />
            </div>
          </div>
        );

      case "behavior-plan":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Conducta a abordar</Label>
              <Input id="topic" placeholder="Ej: Interrupciones frecuentes" value={formData.topic} onChange={(e) => handleInputChange("topic", e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">{gradeField}{subjectField}</div>
          </div>
        );

      case "differentiation":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}
              <div className="space-y-2">
                <Label htmlFor="needs">Necesidades específicas</Label>
                <Input id="needs" placeholder="Ej: Niveles variados de lectura" value={formData.needs} onChange={(e) => handleInputChange("needs", e.target.value)} />
              </div>
            </div>
          </div>
        );

      // Classroom Management
      case "group-roles":
      case "research-guide":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{durationField}</div>
          </div>
        );

      case "mindfulness":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{gradeField}{durationField}</div>
            <div className="space-y-2">
              <Label htmlFor="focus">Enfoque (opcional)</Label>
              <Input id="focus" placeholder="Ej: Reducción de ansiedad" value={formData.focus} onChange={(e) => handleInputChange("focus", e.target.value)} />
            </div>
          </div>
        );

      // Communication tools
      case "communication":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="messageType">Tipo de mensaje</Label>
                <Select value={formData.messageType} onValueChange={(v) => handleInputChange("messageType", v)}>
                  <SelectTrigger><SelectValue placeholder="Tipo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="positive">Noticia positiva</SelectItem>
                    <SelectItem value="concern">Preocupación</SelectItem>
                    <SelectItem value="meeting">Solicitar reunión</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {gradeField}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="parentName">Nombre del padre/madre</Label>
                <Input id="parentName" placeholder="Ej: Sra. García" value={formData.parentName} onChange={(e) => handleInputChange("parentName", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentName">Nombre del estudiante</Label>
                <Input id="studentName" placeholder="Ej: María" value={formData.studentName} onChange={(e) => handleInputChange("studentName", e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="messageContext">Contexto del mensaje</Label>
              <Textarea id="messageContext" placeholder="Describe el motivo..." value={formData.messageContext} onChange={(e) => handleInputChange("messageContext", e.target.value)} rows={3} />
            </div>
          </div>
        );

      case "email-colleague":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="messageType">Propósito del correo</Label>
                <Select value={formData.messageType} onValueChange={(v) => handleInputChange("messageType", v)}>
                  <SelectTrigger><SelectValue placeholder="Propósito" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="coordination">Coordinación</SelectItem>
                    <SelectItem value="request">Solicitar recursos</SelectItem>
                    <SelectItem value="share">Compartir información</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="parentName">Nombre del destinatario</Label>
                <Input id="parentName" placeholder="Ej: Prof. López" value={formData.parentName} onChange={(e) => handleInputChange("parentName", e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="messageContext">Contexto del mensaje</Label>
              <Textarea id="messageContext" placeholder="Describe el contexto..." value={formData.messageContext} onChange={(e) => handleInputChange("messageContext", e.target.value)} rows={3} />
            </div>
          </div>
        );

      case "newsletter":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{gradeField}{subjectField}</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="timing">Período/Mes</Label>
                <Input id="timing" placeholder="Ej: Octubre 2024" value={formData.timing} onChange={(e) => handleInputChange("timing", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="topic">Temas destacados</Label>
                <Input id="topic" placeholder="Ej: Proyectos, eventos" value={formData.topic} onChange={(e) => handleInputChange("topic", e.target.value)} />
              </div>
            </div>
          </div>
        );

      case "report-comments":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{gradeField}{subjectField}</div>
            <div className="space-y-2">
              <Label htmlFor="criteria">Áreas a comentar</Label>
              <Input id="criteria" placeholder="Ej: Participación, tareas, exámenes" value={formData.criteria} onChange={(e) => handleInputChange("criteria", e.target.value)} />
            </div>
          </div>
        );

      case "student-feedback":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignmentType">Tipo de trabajo</Label>
                <Select value={formData.assignmentType} onValueChange={(v) => handleInputChange("assignmentType", v)}>
                  <SelectTrigger><SelectValue placeholder="Tipo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="essay">Ensayo</SelectItem>
                    <SelectItem value="project">Proyecto</SelectItem>
                    <SelectItem value="presentation">Presentación</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {gradeField}
            </div>
            <div className="grid grid-cols-2 gap-4">{subjectField}
              <div className="space-y-2">
                <Label htmlFor="criteria">Aspectos a evaluar</Label>
                <Input id="criteria" placeholder="Ej: Contenido, organización" value={formData.criteria} onChange={(e) => handleInputChange("criteria", e.target.value)} />
              </div>
            </div>
          </div>
        );

      // Innovative tools
      case "gamification-quest":
      case "escape-room":
      case "interactive-story":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{durationField}</div>
          </div>
        );

      case "badge-system":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{questionCountField}</div>
          </div>
        );

      case "emotional-intelligence":
      case "growth-mindset":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{gradeField}{durationField}</div>
            <div className="space-y-2">
              <Label htmlFor="focus">Enfoque (opcional)</Label>
              <Input id="focus" placeholder="Ej: Autoconocimiento" value={formData.focus} onChange={(e) => handleInputChange("focus", e.target.value)} />
            </div>
          </div>
        );

      case "micro-learning":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}
              <div className="space-y-2">
                <Label htmlFor="duration">Duración (minutos)</Label>
                <Select value={formData.duration} onValueChange={(v) => handleInputChange("duration", v)}>
                  <SelectTrigger><SelectValue placeholder="Duración" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 minutos</SelectItem>
                    <SelectItem value="7">7 minutos</SelectItem>
                    <SelectItem value="10">10 minutos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "critical-thinking":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{questionCountField}</div>
          </div>
        );

      case "design-thinking":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Problema o desafío</Label>
              <Textarea id="topic" placeholder="¿Cómo podemos...?" value={formData.topic} onChange={(e) => handleInputChange("topic", e.target.value)} rows={2} />
            </div>
            <div className="grid grid-cols-2 gap-4">{gradeField}{subjectField}</div>
          </div>
        );

      case "ai-literacy":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{gradeField}
              <div className="space-y-2">
                <Label htmlFor="focus">Concepto de IA</Label>
                <Select value={formData.focus} onValueChange={(v) => handleInputChange("focus", v)}>
                  <SelectTrigger><SelectValue placeholder="Concepto" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basics">¿Qué es la IA?</SelectItem>
                    <SelectItem value="ethics">Ética en IA</SelectItem>
                    <SelectItem value="bias">Sesgos en IA</SelectItem>
                    <SelectItem value="future">IA y el futuro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "future-skills":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{gradeField}{subjectField}</div>
            <div className="space-y-2">
              <Label htmlFor="focus">Habilidad 4C</Label>
              <Select value={formData.focus} onValueChange={(v) => handleInputChange("focus", v)}>
                <SelectTrigger><SelectValue placeholder="Habilidad" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="critical">Pensamiento crítico</SelectItem>
                  <SelectItem value="creativity">Creatividad</SelectItem>
                  <SelectItem value="collaboration">Colaboración</SelectItem>
                  <SelectItem value="communication">Comunicación</SelectItem>
                  <SelectItem value="all">Todas las 4C</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case "digital-citizenship":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{gradeField}
              <div className="space-y-2">
                <Label htmlFor="focus">Tema principal</Label>
                <Select value={formData.focus} onValueChange={(v) => handleInputChange("focus", v)}>
                  <SelectTrigger><SelectValue placeholder="Tema" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="privacy">Privacidad en línea</SelectItem>
                    <SelectItem value="cyberbullying">Ciberacoso</SelectItem>
                    <SelectItem value="information">Evaluación de información</SelectItem>
                    <SelectItem value="footprint">Huella digital</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "service-learning":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{durationField}</div>
          </div>
        );

      default:
        // Generic form for tools without specific form
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">{topicField}{gradeField}</div>
            <div className="grid grid-cols-2 gap-4">{subjectField}{durationField}</div>
          </div>
        );
    }
  };

  const currentTool = tools.find((t) => t.id === selectedTool);

  return (
    <div className={`min-h-screen bg-background ${darkMode ? "dark" : ""}`}>
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 shadow-lg shadow-purple-500/30">
                <Wand2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                  ClaseMax
                </h1>
                <p className="text-xs text-muted-foreground">IA para Educadores</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar herramientas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 top-16 z-40 w-64 transform border-r bg-background transition-transform duration-300 lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto p-4">
              <nav className="space-y-2">
                {categories.map((category) => {
                  const CategoryIcon = iconMap[category.icon] || Sparkles;
                  const isActive = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/50 dark:to-purple-900/50 text-violet-700 dark:text-violet-300"
                          : "hover:bg-muted"
                      }`}
                    >
                      <CategoryIcon className="h-5 w-5" />
                      <span>{category.name}</span>
                      {category.innovative && (
                        <Badge className="ml-auto bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs">
                          Nuevo
                        </Badge>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Stats */}
            <div className="border-t p-4">
              <div className="rounded-lg bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/50 dark:to-purple-950/50 p-4">
                <p className="text-sm font-medium text-violet-900 dark:text-violet-100">
                  {tools.length} Herramientas
                </p>
                <p className="text-xs text-violet-600 dark:text-violet-400">
                  {tools.filter(t => t.innovative).length} innovadoras únicas
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 ${sidebarOpen ? "lg:ml-64" : ""}`}>
          <div className="container px-4 py-6">
            {/* Category Title */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold">
                {categories.find((c) => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-muted-foreground">
                {selectedCategory === "all"
                  ? "Explora todas las herramientas educativas disponibles"
                  : selectedCategory === "innovation"
                  ? "Herramientas educativas innovadoras que no encontrarás en otro lugar"
                  : `Herramientas para ${categories.find((c) => c.id === selectedCategory)?.name.toLowerCase()}`}
              </p>
            </div>

            {/* Tools Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filteredTools.map((tool, index) => {
                  const ToolIcon = iconMap[tool.icon] || Sparkles;
                  return (
                    <motion.div
                      key={tool.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.02 }}
                    >
                      <button
                        onClick={() => setSelectedTool(tool.id)}
                        className={`group relative w-full rounded-xl border bg-card p-4 text-left transition-all hover:shadow-lg hover:shadow-purple-500/10 tool-card ${
                          tool.innovative ? "ring-1 ring-amber-500/20" : ""
                        }`}
                      >
                        {tool.popular && (
                          <div className="absolute right-2 top-2">
                            <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
                              <Star className="mr-1 h-3 w-3" />
                              Popular
                            </Badge>
                          </div>
                        )}
                        {tool.innovative && !tool.popular && (
                          <div className="absolute right-2 top-2">
                            <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                              <Sparkle className="mr-1 h-3 w-3" />
                              Innovador
                            </Badge>
                          </div>
                        )}
                        <div className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tool.gradient} shadow-lg`}>
                          <ToolIcon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="font-semibold">{tool.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                          {tool.description}
                        </p>
                        <div className="mt-3 flex items-center text-sm text-violet-600 dark:text-violet-400">
                          Usar herramienta
                          <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>

      {/* Tool Dialog */}
      <Dialog open={selectedTool !== null} onOpenChange={closeDialog}>
        <DialogContent className="max-w-6xl w-[95vw] h-[90vh] overflow-hidden flex flex-col p-0">
          <DialogHeader className="px-6 pt-6 pb-2">
            <div className="flex items-center gap-3">
              {currentTool && (
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${currentTool.gradient} shadow-lg`}>
                  {(() => {
                    const ToolIcon = iconMap[currentTool.icon] || Sparkles;
                    return <ToolIcon className="h-6 w-6 text-white" />;
                  })()}
                </div>
              )}
              <div>
                <DialogTitle className="text-xl">{currentTool?.name}</DialogTitle>
                <DialogDescription>{currentTool?.description}</DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <Tabs defaultValue="form" value={generatedContent ? "result" : "form"} className="flex-1 overflow-hidden flex flex-col px-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="form">Configurar</TabsTrigger>
              <TabsTrigger value="result" disabled={!generatedContent}>
                Resultado
              </TabsTrigger>
            </TabsList>

            <TabsContent value="form" className="flex-1 overflow-y-auto py-4 min-h-0">
              {renderForm()}
              <div className="mt-6 flex justify-end gap-2 pb-4">
                <Button variant="outline" onClick={resetForm}>
                  Limpiar
                </Button>
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generando...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generar con IA
                    </>
                  )}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="result" className="flex-1 overflow-hidden flex flex-col min-h-0 py-4">
              <ScrollArea className="flex-1 rounded-lg border bg-white dark:bg-slate-900 p-6 min-h-[400px]">
                <article className="prose prose-slate dark:prose-invert max-w-none
                  prose-headings:font-bold prose-headings:text-slate-900 dark:prose-headings:text-white
                  prose-h1:text-2xl prose-h1:border-b prose-h1:pb-3 prose-h1:mb-4
                  prose-h2:text-xl prose-h2:border-l-4 prose-h2:border-l-violet-500 prose-h2:pl-4 prose-h2:bg-violet-50 dark:prose-h2:bg-violet-950/30 prose-h2:py-2 prose-h2:rounded-r
                  prose-h3:text-lg prose-h3:text-slate-700 dark:prose-h3:text-slate-200
                  prose-p:text-slate-600 dark:prose-p:text-slate-300 prose-p:leading-relaxed
                  prose-li:text-slate-600 dark:prose-li:text-slate-300
                  prose-strong:text-slate-800 dark:prose-strong:text-white
                  prose-table:border-collapse prose-th:bg-slate-100 dark:prose-th:bg-slate-800 prose-th:p-2 prose-th:border prose-th:border-slate-300 dark:prose-th:border-slate-600
                  prose-td:p-2 prose-td:border prose-td:border-slate-200 dark:prose-td:border-slate-700
                  prose-hr:border-slate-200 dark:prose-hr:border-slate-700
                  prose-code:bg-slate-100 dark:prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-violet-600 dark:prose-code:text-violet-400 prose-code:before:content-none prose-code:after:content-none
                  content-result"
                >
                  <ReactMarkdown
                    components={{
                      // Custom heading components for DUA phases
                      h2: ({ children, ...props }) => {
                        const content = String(children);
                        let className = "prose-h2 flex items-center gap-2";

                        // Add phase-specific styling for ERCA
                        if (content.includes("FASE 1") || content.includes("EXPERIENCIA")) {
                          className += " bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 border-l-green-500";
                        } else if (content.includes("FASE 2") || content.includes("REFLEXIÓN")) {
                          className += " bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/50 dark:to-yellow-950/50 border-l-amber-500";
                        } else if (content.includes("FASE 3") || content.includes("CONCEPTUALIZACIÓN")) {
                          className += " bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-950/50 dark:to-violet-950/50 border-l-purple-500";
                        } else if (content.includes("FASE 4") || content.includes("APLICACIÓN")) {
                          className += " bg-gradient-to-r from-sky-50 to-cyan-50 dark:from-sky-950/50 dark:to-cyan-950/50 border-l-sky-500";
                        }

                        return <h2 className={className} {...props}>{children}</h2>;
                      },
                      // Custom paragraph to handle DUA indicators
                      p: ({ children, ...props }) => {
                        const content = String(children);
                        let className = "prose-p";

                        // Add DUA color indicators
                        if (content.includes("🟢") || content.includes("DUA-Compromiso")) {
                          className += " bg-green-50 dark:bg-green-950/30 border-l-4 border-l-green-500 px-3 py-2 rounded-r my-2";
                        } else if (content.includes("🩷") || content.includes("DUA-Representación")) {
                          className += " bg-pink-50 dark:bg-pink-950/30 border-l-4 border-l-pink-400 px-3 py-2 rounded-r my-2";
                        } else if (content.includes("🩵") || content.includes("DUA-Acción/Expresión")) {
                          className += " bg-sky-50 dark:bg-sky-950/30 border-l-4 border-l-sky-400 px-3 py-2 rounded-r my-2";
                        }

                        return <p className={className} {...props}>{children}</p>;
                      },
                      // Custom list items
                      li: ({ children, ...props }) => {
                        const content = String(children);
                        let className = "prose-li";

                        // Add DUA color indicators for list items
                        if (content.includes("🟢") || content.includes("DUA-Compromiso")) {
                          className += " bg-green-50 dark:bg-green-950/30 px-2 py-1 rounded my-1";
                        } else if (content.includes("🩷") || content.includes("DUA-Representación")) {
                          className += " bg-pink-50 dark:bg-pink-950/30 px-2 py-1 rounded my-1";
                        } else if (content.includes("🩵") || content.includes("DUA-Acción/Expresión")) {
                          className += " bg-sky-50 dark:bg-sky-950/30 px-2 py-1 rounded my-1";
                        }

                        return <li className={className} {...props}>{children}</li>;
                      },
                      // Better tables
                      table: ({ children, ...props }) => (
                        <div className="overflow-x-auto my-4">
                          <table className="min-w-full border-collapse border border-slate-300 dark:border-slate-600" {...props}>
                            {children}
                          </table>
                        </div>
                      ),
                      th: ({ children, ...props }) => (
                        <th className="bg-slate-100 dark:bg-slate-800 p-3 text-left font-semibold border border-slate-300 dark:border-slate-600" {...props}>
                          {children}
                        </th>
                      ),
                      td: ({ children, ...props }) => (
                        <td className="p-3 border border-slate-200 dark:border-slate-700" {...props}>
                          {children}
                        </td>
                      ),
                    }}
                  >
                    {generatedContent || ""}
                  </ReactMarkdown>
                </article>
              </ScrollArea>
              <div className="mt-4 flex justify-end gap-2 pb-4">
                <Button variant="outline" onClick={() => setGeneratedContent(null)}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Nuevo
                </Button>
                <Button variant="outline" onClick={handleCopy}>
                  {copied ? (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copiar
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={handleDownload}>
                  <Download className="mr-2 h-4 w-4" />
                  Descargar
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
}
