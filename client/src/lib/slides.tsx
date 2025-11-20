import { 
  Terminal, 
  Bot, 
  Code2, 
  Cpu, 
  Zap, 
  AlertTriangle, 
  GraduationCap, 
  LayoutTemplate, 
  Server, 
  GitBranch,
  Play,
  MessageCircle,
  User
} from "lucide-react";

export const slides = [
  {
    id: "intro",
    type: "cover",
    title: "Жмяк – и в продакшн",
    subtitle: "Вайбкодим долго, осторожно, качественно",
    icon: Zap
  },
  {
    id: "about",
    type: "profile",
    title: "Обо мне",
    data: {
      role: "Product Manager",
      experience: "10+ лет опыта",
      background: "Технический бэкграунд + Экономическое образование",
      companies: ["Ex-Тензор", "VK"],
      project: {
        name: "@jobmeister_bot",
        desc: "Развиваю telegram-бота для поиска работы и AI-отзывов на вакансии",
        link: "https://jobmeister.ru"
      }
    },
    icon: User
  },
  {
    id: "history",
    type: "timeline",
    title: "История проекта",
    items: [
      { 
        phase: "Excel + Скрипты", 
        desc: "Excel: воронка поиска вакансий, откликов. Скрипты: поиск, поднятие резюме" 
      },
      { 
        phase: "Web-сайт", 
        desc: "Поиск вакансий, поднятие резюме, отклики на вакансии" 
      },
      { 
        phase: "Telegram-бот", 
        desc: "Поиск, поднятие резюме, отклики на вакансии" 
      }
    ],
    icon: GitBranch
  },
  {
    id: "tools",
    type: "grid",
    title: "Опробованные инструменты",
    items: [
      "PyCharm",
      "Google AI Studio",
      "ChatGPT",
      "Cursor",
      "Lovable",
      "VSCode + Plugins",
      "VSCode + Copilot"
    ],
    icon: Cpu
  },
  {
    id: "cursor-features",
    type: "list",
    title: "Cursor – наше всё",
    items: [
      "Сам пишет код в IDE, не нужно копировать",
      "Хорошо владеет большим контекстом",
      "Хорошо анализирует кодовую базу"
    ],
    icon: Terminal
  },
  {
    id: "stories",
    type: "cards",
    title: "«И так сойдёт»: истории из жизни",
    items: [
      "2 таблицы, означающие одно и то же",
      "3 поля в таблице, предназначенные для одного и того же",
      "Любой функционал может быть переписан 3 раза по-разному",
      "Все вызовы обернуты в «Try», ошибок не найдешь",
      "Пишет функционал «с нуля» вместо библиотек",
      "1 из 10 пунктов плана готов = «всё готово»",
      "Рефакторинг 70% проекта -> ничего не работает"
    ],
    icon: AlertTriangle
  },
  {
    id: "junior",
    type: "quote",
    title: "Cursor – это твой разработчик-джун",
    items: [
      "Пиши ТЗ вместе с ним",
      "Обсуждай техническую реализацию",
      "Проверяй за ним"
    ],
    icon: GraduationCap
  },
  {
    id: "learning",
    type: "checklist",
    title: "Учимся вместе с Cursor",
    items: [
      "Правила",
      "Архитектура",
      "Документация",
      "Планирование",
      "Малые итерации",
      "Тестирование",
      "УЧИТЬ МАТЧАСТЬ",
      "Использовать сильные модели (Claude Opus, GPT 5)"
    ],
    icon: Code2
  },
  {
    id: "infra",
    type: "diagram",
    title: "Стенд для разработки бота",
    diagramType: "simple-arch",
    icon: Server
  },
  {
    id: "deploy",
    type: "diagram",
    title: "Развертывание (CI/CD)",
    diagramType: "cicd",
    icon: GitBranch
  },
  {
    id: "live",
    type: "big-text",
    title: "Live coding",
    icon: Play
  },
  {
    id: "contact",
    type: "contact",
    title: "Вопросы?",
    links: [
      { label: "Мой проект", value: "@jobmeister_bot" },
      { label: "Я", value: "@lexxar" },
      { label: "Правила", value: "github.com/bubinez/cursor_rules" }
    ],
    icon: MessageCircle
  }
];
