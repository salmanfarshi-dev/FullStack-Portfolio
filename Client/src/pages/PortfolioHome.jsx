import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Server,
  Sparkles,
  Terminal,
  ExternalLink,
  Layers,
  BriefcaseBusiness,
  GraduationCap,
  Send,
  MapPin,
  Download,
} from "lucide-react";

import Footer from "../components/Footer";
import { FiGithub, FiLinkedin } from "react-icons/fi";

const API_URL = import.meta.env.VITE_API_URL || "";

/* =========================================
   STATIC PROJECTS
   These remain visible even without a deployed backend.
========================================= */

const staticProjects = [
  {
    id: "hishabio-static",
    slug: "hishabio",
    name: "Hishabio - Shared Expense Management",
    category: "Full Stack",
    description:
      "A full-stack shared expense management platform that helps families, friends, and roommates manage group expenses, split bills, track balances, and record settlements with ease.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cloudinary",
      "Recharts",
    ],
    github: "https://github.com/salmanfarshi-dev/Hishabio",
    live: "https://myhishabio.vercel.app",
    thumbnail: "/hishabio.png",
    featured: true,
    isStatic: true,
  },
  {
    id: "studentdesk-static",
    slug: "studentdesk",
    name: "StudentDesk - Student Productivity Dashboard",
    category: "Frontend",
    description:
      "A local-first student productivity dashboard for managing subjects, class routines, attendance, GPA, exams, tasks, assignments, notes, study goals, and academic progress.",
    technologies: [
      "React 19",
      "JavaScript",
      "Vite",
      "React Router",
      "IndexedDB",
      "Recharts",
      "Lucide React",
      "PWA",
    ],
    github: "https://github.com/salmanfarshi-dev/StudentDesk",
    live: "https://student-desk-rust.vercel.app",
    thumbnail: "/studentdask.png",
    featured: true,
    isStatic: true,
  },
  {
    id: "yumora-static",
    slug: "yumora",
    name: "Yumora - Food Ecommerce Platform",
    category: "Frontend",
    description:
      "A modern food e-commerce experience with a responsive interface and product-focused shopping flow.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    github: "https://github.com/salmanfarshi-dev/Yumora",
    live: "https://yumora-project.vercel.app/",
    thumbnail: "/Ymora.png",
    featured: true,
    isStatic: true,
  },

  {
    id: "kaps-lock-technologies-static",
    slug: "kaps-lock-technologies",
    name: "KapsLock Technologies",
    category: "Landing Page",
    description:
      "A modern multi-page website for an IT solutions company, built with React and Tailwind CSS. It showcases company services, projects, team members, achievements, testimonials, and contact information through a responsive interface. Includes interactive sliders, smooth animations, and Firebase-powered contact form integration.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "HeroUI",
      "Framer Motion",
      "Swiper",
      "Firebase",
    ],
    github: "https://github.com/salmanfarshi-dev/Kaps-Lock-Technologies",
    live: "https://kaps-lock-technologies-kappa.vercel.app/",
    thumbnail: "/landing (1).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "blooming-oasis-static",
    slug: "blooming-oasis",
    name: "Blooming Oasis",
    category: "Landing Page",
    description:
      "A nature-inspired multi-page plant shop website built with HTML, CSS, and JavaScript. It features a responsive storefront, plant product details, an interactive plant recommendation quiz, curated plant collections, and a simulated plant chat interface. Designed with a clean botanical aesthetic and a responsive layout for a smooth browsing experience.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/salmanfarshi-dev/Blooming-Oasis",
    live: "https://blooming-oasis-livid.vercel.app/",
    thumbnail: "/landing (2).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "wizia-static",
    slug: "wizia",
    name: "Wizia",
    category: "Landing Page",
    description:
      "A modern AI-powered sales development platform landing page built with React and Tailwind CSS. It features a responsive navigation system, AI SDR service presentation, trusted partner logos, feature highlights, email strategy sections, performance statistics, testimonial sliders, and engaging call-to-action sections. Designed with a clean dark teal interface and vibrant cyan accents.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "HeroUI",
      "Swiper",
      "React Icons",
    ],
    github: "https://github.com/salmanfarshi-dev/wizia",
    live: "https://wizia-chi.vercel.app/",
    thumbnail: "/landing (3).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "finance-static",
    slug: "finance",
    name: "Finance",
    category: "Landing Page",
    description:
      "A modern crypto finance landing page built with React and Tailwind CSS. The website presents a Cardano-powered debit card concept, featuring crypto payment solutions, virtual and physical card showcases, business services, customer testimonials, and an interactive FAQ section. Designed with a dark interface, purple gradients, and a responsive layout.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "HeroUI",
      "Motion",
      "React Icons",
      "Vite",
    ],
    github: "https://github.com/salmanfarshi-dev/Finance",
    live: "https://finance-iota-green.vercel.app/",
    thumbnail: "/landing (4).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "degic-static",
    slug: "degic",
    name: "Degic",
    category: "Landing Page",
    description:
      "A modern creative presentation and design landing page built with React and Tailwind CSS. It features a responsive navigation system, illustration-based hero section, service category cards, interactive content slider, brand logo carousel, feature showcases, video presentation, blog cards, and a call-to-action section. Designed with a clean layout, vibrant purple accents, and responsive components.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "Swiper",
      "React Icons",
      "Vite",
    ],
    github: "https://github.com/salmanfarshi-dev/Degic",
    live: "https://salmanfarshi-dev.github.io/Degic/",
    thumbnail: "/landing (5).png",
    featured: false,
    isStatic: true,
  },
  {
    id: "counter-static",
    slug: "counter",
    name: "Animated Counter",
    category: "Mini Projects",
    description:
      "A lightweight animated counter project built with HTML, CSS, and JavaScript. It features three dynamic counters displaying 100K, 500+, and 50% with different counting speeds, colorful CSS animations, and a responsive circular layout.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/salmanfarshi-dev/counter",
    live: "https://salmanfarshi-dev.github.io/counter/",
    thumbnail: "/counter.png",
    featured: false,
    isStatic: true,
  },

  {
    id: "matching-game-static",
    slug: "matching-game",
    name: "Number Matching Game",
    category: "Mini Projects",
    description:
      "An interactive two-player Number Matching Game built with HTML, CSS, and JavaScript. The first player selects a secret number between 1 and 10, while the second player gets three chances to guess it correctly. Features input validation, win and lose messages, and a restart option with a responsive gradient UI.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Font Awesome"],
    github: "https://github.com/salmanfarshi-dev/Matching-Game",
    live: "https://salmanfarshi-dev.github.io/Matching-Game/",
    thumbnail: "/game.png",
    featured: false,
    isStatic: true,
  },

  {
    id: "todo-list-static",
    slug: "todo-list",
    name: "Todo List App",
    category: "Mini Projects",
    description:
      "A simple and interactive Todo List App built with HTML, CSS, JavaScript, and Bootstrap. Users can create posts with their name and caption, edit existing posts, and delete them. Includes basic input validation and a responsive interface.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Font Awesome"],
    github: "https://github.com/salmanfarshi-dev/Todo-list",
    live: "https://salmanfarshi-dev.github.io/Todo-list/",
    thumbnail: "/todo-list.png",
    featured: false,
    isStatic: true,
  },
  {
    id: "agency-static",
    slug: "agency",
    name: "Agenc",
    category: "Landing Page",
    description:
      "A modern digital creative agency website built with React and Tailwind CSS. It showcases creative services including web design, web development, video editing, motion graphics, 3D animation, and digital marketing. Features a hero section, success statistics, service cards, portfolio showcase, agency benefits, client testimonials, a free quote form UI, and a responsive footer.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Icons",
      "Vite",
    ],
    github: "https://github.com/salmanfarshi-dev/Agency",
    live: "https://salmanfarshi-dev.github.io/Agency/",
    thumbnail: "/landing (6).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "nexcent-static",
    slug: "nexcent",
    name: "Nexcent",
    category: "Landing Page",
    description:
      "A clean and modern responsive business landing page built with HTML, CSS, and Bootstrap 5. Designed for a membership management platform, it features a hero section, client logo showcase, community membership cards, business statistics, customer testimonials, blog highlights, call-to-action sections, and a multi-column footer. Includes responsive layouts for mobile, tablet, and desktop screens.",
    technologies: [
      "HTML5",
      "CSS3",
      "Bootstrap 5",
      "JavaScript",
      "Font Awesome",
    ],
    github: "https://github.com/salmanfarshi-dev/Nexcent",
    live: "https://salmanfarshi-dev.github.io/Nexcent/",
    thumbnail: "/landing (7).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "innovate-static",
    slug: "innovate",
    name: "Innovate",
    category: "Landing Page",
    description:
      "A modern digital agency and business website built with HTML, CSS, Bootstrap 5, and JavaScript. It features a responsive navigation system, hero banner, business success statistics, service showcase, why choose us section, strategy and impact highlights, pricing plans, client testimonials, blog cards, and a multi-column footer. Designed with a professional layout, purple and green accents, and responsive styling.",
    technologies: [
      "HTML5",
      "CSS3",
      "Bootstrap 5",
      "JavaScript",
      "Font Awesome",
    ],
    github: "https://github.com/salmanfarshi-dev/Innovate",
    live: "https://salmanfarshi-dev.github.io/Innovate/",
    thumbnail: "/landing (8).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "finsweet-static",
    slug: "finsweet",
    name: "Finsweet",
    category: "Landing Page",
    description:
      "A modern creative web design agency landing page built with HTML, CSS, and Bootstrap 5. It features a responsive navigation system, startup-focused hero section, work process showcase, interactive project portfolio with hover effects, service benefits, client testimonials, FAQ accordion, inquiry form UI, blog section, and contact information. Designed with a clean professional layout and responsive styling for all screen sizes.",
    technologies: [
      "HTML5",
      "CSS3",
      "Bootstrap 5",
      "JavaScript",
      "Font Awesome",
      "Google Fonts",
    ],
    github: "https://github.com/salmanfarshi-dev/Finsweet",
    live: "https://salmanfarshi-dev.github.io/Finsweet/",
    thumbnail: "/landing (9).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "calculator-static",
    slug: "calculator",
    name: "Calculator",
    category: "Mini Projects",
    description:
      "A simple and responsive calculator built with HTML, CSS, and JavaScript. It supports basic arithmetic operations, parentheses, decimal values, and percentage calculations.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/salmanfarshi-dev/calculator",
    live: "https://salmanfarshi-dev.github.io/calculator/",
    thumbnail: "/calculator.png",
    featured: false,
    isStatic: true,
  },
  {
    id: "rgb-color-picker-static",
    slug: "rgb-color-picker",
    name: "RGB Color Picker",
    category: "Mini Projects",
    description:
      "An interactive RGB Color Picker that lets users explore and customize colors using red, green, and blue values with a live color preview.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/salmanfarshi-dev/RGB-Color-Picker",
    live: "https://salmanfarshi-dev.github.io/RGB-Color-Picker/",
    thumbnail: "/color-picker.png",
    featured: false,
    isStatic: true,
  },
  {
    id: "word-count-static",
    slug: "word-count",
    name: "Word Counter",
    category: "Mini Projects",
    description:
      "A lightweight and responsive Word Counter built with HTML, CSS, JavaScript, and Bootstrap. It counts words instantly as users type or edit text in the input area.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    github: "https://github.com/salmanfarshi-dev/word-count",
    live: "https://salmanfarshi-dev.github.io/word-count/",
    thumbnail: "/word-count.png",
    featured: false,
    isStatic: true,
  },
  {
    id: "countdown-static",
    slug: "countdown",
    name: "Countdown Timer",
    category: "Mini Projects",
    description:
      "A stylish New Year 2027 countdown timer built with HTML, CSS, and JavaScript. It displays real-time days, hours, minutes, and seconds with smooth flip and glowing animations in a responsive dark-themed interface.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/salmanfarshi-dev/countdown",
    live: "https://salmanfarshi-dev.github.io/countdown/",
    thumbnail: "/countdown.png",
    featured: false,
    isStatic: true,
  },

  {
    id: "counter-static",
    slug: "counter",
    name: "Animated Counter",
    category: "Mini Projects",
    description:
      "A lightweight animated counter project built with HTML, CSS, and JavaScript. It features three dynamic counters displaying 100K, 500+, and 50% with different counting speeds, colorful CSS animations, and a responsive circular layout.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/salmanfarshi-dev/counter",
    live: "https://salmanfarshi-dev.github.io/counter/",
    thumbnail: "/counter.png",
    featured: false,
    isStatic: true,
  },
  {
    id: "creatives-static",
    slug: "creatives",
    name: "Creatives",
    category: "Landing Page",
    description:
      "A modern career development and skills platform landing page built with HTML, CSS, and Bootstrap 5. It helps present a platform focused on connecting talent with career opportunities through skill discovery, commercial awareness, employability development, networking, and personalized CV guidance. Features partner logos, career statistics, service highlights, customer testimonials, and a responsive layout.",
    technologies: [
      "HTML5",
      "CSS3",
      "Bootstrap 5",
      "JavaScript",
      "Font Awesome",
      "Google Fonts",
    ],
    github: "https://github.com/salmanfarshi-dev/Creatives",
    live: "https://salmanfarshi-dev.github.io/Creatives/",
    thumbnail: "/landing (10).png",
    featured: false,
    isStatic: true,
  },

  {
    id: "petroil-static",
    slug: "petroil",
    name: "Petroil",
    category: "Landing Page",
    description:
      "A professional oil and gas industry corporate landing page built with HTML, CSS, and JavaScript. It features a company introduction, industrial image gallery, oil and gas service showcases, company overview, partner logos, blog highlights, location map, contact call-to-action, and a detailed footer. Includes image hover effects, interactive navigation styling, and responsive layouts for mobile and desktop screens.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Font Awesome",
      "Google Fonts",
    ],
    github: "https://github.com/salmanfarshi-dev/Petroil",
    live: "https://salmanfarshi-dev.github.io/Petroil/",
    thumbnail: "/landing (11).png",
    featured: false,
    isStatic: true,
  },
  {
    id: "matching-game-static",
    slug: "matching-game",
    name: "Number Matching Game",
    category: "Mini Projects",
    description:
      "An interactive two-player Number Matching Game built with HTML, CSS, and JavaScript. The first player selects a secret number between 1 and 10, while the second player gets three chances to guess it correctly. Features input validation, win and lose messages, and a restart option with a responsive gradient UI.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Font Awesome"],
    github: "https://github.com/salmanfarshi-dev/Matching-Game",
    live: "https://salmanfarshi-dev.github.io/Matching-Game/",
    thumbnail: "/game.png",
    featured: false,
    isStatic: true,
  },

  {
    id: "todo-list-static",
    slug: "todo-list",
    name: "Todo List App",
    category: "Mini Projects",
    description:
      "A simple and interactive Todo List App built with HTML, CSS, JavaScript, and Bootstrap. Users can create posts with their name and caption, edit existing posts, and delete them. Includes basic input validation and a responsive interface.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Font Awesome"],
    github: "https://github.com/salmanfarshi-dev/Todo-list",
    live: "https://salmanfarshi-dev.github.io/Todo-list/",
    thumbnail: "/todo-list.png",
    featured: false,
    isStatic: true,
  },

  {
    id: "balance-checker-static",
    slug: "balance-checker",
    name: "Balance Checker",
    category: "Mini Projects",
    description:
      "A simple and interactive Personal Expense Tracker built with React and Tailwind CSS. Users can add income and expense transactions, track their current balance, and view total income and expenses with real-time calculations. Features a clean and responsive interface with color-coded transaction entries.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    github: "https://github.com/salmanfarshi-dev/balance-checker",
    live: "https://balance-checker-ten.vercel.app",
    thumbnail: "/balance-checker.png",
    featured: false,
    isStatic: true,
  },
];

const navLinks = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
  { label: "Tech Stack", target: "tech-stack" },
  { label: "Projects", target: "projects" },
  { label: "Journey", target: "journey" },
  { label: "Contact", target: "contact" },
];

const skills = [
  {
    title: "Frontend Development",
    icon: Code2,
    color: "from-cyan-400 to-blue-500",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Redux",
      "React Router",
      "Framer Motion",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "from-violet-400 to-purple-500",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Middleware",
    ],
  },
  {
    title: "Database & Tools",
    icon: Database,
    color: "from-blue-400 to-cyan-500",
    items: ["MongoDB", "Mongoose", "Git", "GitHub", "VS Code", "Postman"],
  },
];

const journey = [
  {
    year: "Learning",
    title: "Started with Web Development",
    description:
      "Built a strong foundation in HTML, CSS, JavaScript and responsive web design.",
    icon: GraduationCap,
  },
  {
    year: "Frontend",
    title: "React.js Development",
    description:
      "Started building interactive interfaces and real-world frontend applications using React.",
    icon: Code2,
  },
  {
    year: "Expanding",
    title: "Exploring Full Stack Development",
    description:
      "Expanding my development skills with Node.js, Express.js, MongoDB and REST API development.",
    icon: Terminal,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const PortfolioHome = () => {
  const navigate = useNavigate();
  const [visibleProjectCount, setVisibleProjectCount] = useState(4);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resume, setResume] = useState(null);

  // Hishabio is available immediately from frontend code.
  const [projects, setProjects] = useState(staticProjects);
  const [projectsLoading, setProjectsLoading] = useState(true);

  const [activeFilter, setActiveFilter] = useState("All");

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [contactStatus, setContactStatus] = useState({
    type: "",
    text: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  /* =========================================
     FETCH PUBLIC RESUME
  ========================================= */

  useEffect(() => {
    let active = true;

    const fetchResume = async () => {
      if (!API_URL) return;
      try {
        const response = await fetch(`${API_URL}/resume`);
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(data.message || "Unable to load resume.");
        }

        if (active && data.resume?.isVisible && data.resume?.fileUrl) {
          setResume(data.resume);
        }
      } catch (error) {
        console.error("Public resume could not be loaded:", error.message);
      }
    };

    fetchResume();

    return () => {
      active = false;
    };
  }, []);

  /* =========================================
     TRACK RESUME DOWNLOAD
  ========================================= */

  const handleResumeDownload = () => {
    fetch(`${API_URL}/resume/download`, {
      method: "POST",
    }).catch((error) =>
      console.error("Resume download tracking failed:", error.message),
    );
  };

  useEffect(() => {
    setProjects(
      staticProjects.map((project, index) => ({
        ...project,
        number: String(index + 1).padStart(2, "0"),
      })),
    );
    setProjectsLoading(false);
  }, []);

  /* =========================================
     SAME-PAGE SMOOTH SCROLL
  ========================================= */

  const scrollToSection = (sectionId) => {
    // Close mobile menu first
    setMenuOpen(false);

    // Wait for mobile menu closing animation
    const delay = menuOpen ? 280 : 0;

    window.setTimeout(() => {
      const section = document.getElementById(sectionId);

      if (!section) {
        console.warn(`Section not found: ${sectionId}`);
        return;
      }

      // Account for the fixed navbar height
      const navbarOffset = 88;

      const sectionPosition =
        section.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: sectionPosition - navbarOffset,
        behavior: "smooth",
      });
    }, delay);
  };

  /* =========================================
     CONTACT FORM
  ========================================= */

  const handleContactChange = (event) => {
    const { name, value } = event.target;

    setContactForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();

    setContactStatus({ type: "", text: "" });

    const { name, email, subject, message } = contactForm;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setContactStatus({
        type: "error",
        text: "Please fill in all fields.",
      });
      return;
    }

    if (!API_URL) {
      const mailto = `mailto:sfarshi222@gmail.com?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(`Name: ${name.trim()}\\nEmail: ${email.trim()}\\n\\n${message.trim()}`)}`;
      window.location.href = mailto;
      setContactStatus({
        type: "success",
        text: "Your email app is opening so you can send your message.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Unable to send your message. Please try again.",
        );
      }

      setContactStatus({
        type: "success",
        text: result.message || "Your message has been sent successfully!",
      });

      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setContactStatus({
        type: "error",
        text: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================================
     PROJECT FILTERS
  ========================================= */

  const filters = [
    "All",
    "Full Stack",
    "Frontend",
    "Landing Page",
    "Mini Projects",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const openProjectDetails = (slug) => {
    if (!slug) return;

    navigate(`/projects/${slug}`);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#080d16] text-white selection:bg-cyan-400 selection:text-[#080d16]">
      {/* Background Effects */}

      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute -right-40 top-[35%] h-96 w-96 rounded-full bg-violet-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-blue-500/5 blur-[140px]" />
      </div>

      {/* Navbar */}

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-[#080d16]/90 shadow-lg shadow-black/10 backdrop-blur-xl">
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:h-[76px] sm:px-8 lg:px-10">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="group flex shrink-0 items-center"
            aria-label="Go to home"
          >
            <img
              src="/name-logo.png"
              alt="Salman Farshi"
              className="h-14 w-auto max-w-[180px] object-contain transition-all duration-300 group-hover:scale-[1.04] sm:h-18 sm:max-w-[210px] lg:h-23 lg:max-w-[300px]"
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className="relative py-2 text-sm font-medium text-slate-400 transition-colors duration-300 hover:text-cyan-400 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center gap-2 rounded-full border border-cyan-400/40 px-5 py-2.5 text-sm font-semibold text-cyan-400 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#080d16] hover:shadow-lg hover:shadow-cyan-400/20"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen((previous) => !previous)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-400 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden border-t border-white/[0.06] bg-[#080d16]/[0.98] backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.target}
                    type="button"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    onClick={() => scrollToSection(link.target)}
                    className="border-b border-white/[0.06] py-3.5 text-left text-sm font-medium text-slate-300 transition-colors duration-300 hover:pl-2 hover:text-cyan-400"
                  >
                    {link.label}
                  </motion.button>
                ))}

                <button
                  onClick={() => scrollToSection("contact")}
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3.5 text-sm font-semibold text-[#080d16] transition-all duration-300 hover:bg-cyan-300"
                >
                  Let's Talk
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}

        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden px-5 py-28 sm:px-8 lg:px-10"
        >
          {/* Background Glow */}
          <div className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.08] blur-[140px]" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-500/[0.10] blur-[150px]" />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
            {/* LEFT: INTRODUCTION */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="relative z-20 text-center lg:text-left"
            >
              {/* Availability */}
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-400/[0.06] px-4 py-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                </span>
                <span className="text-sm font-medium text-slate-200">
                  Hello, I'm
                </span>
              </div>

              {/* Name */}
              <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[76px]">
                Salman{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Farshi
                </span>
              </h1>

              {/* Role */}
              <h2 className="mt-5 text-2xl font-semibold text-slate-100 sm:text-3xl">
                Full Stack <span className="text-cyan-400">Developer</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg lg:leading-9">
                I build modern, responsive and user-focused web experiences. I
                enjoy turning ideas into functional applications and
                continuously expanding my skills across frontend and backend
                development.
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="group flex items-center gap-3 rounded-full bg-cyan-400 px-7 py-4 font-bold text-[#06111b] shadow-lg shadow-cyan-400/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-cyan-400/40"
                >
                  View My Work
                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <a
                  href="/Salman-resume.pdf"
                  download="Salman-Farshi-Resume.pdf"
                  className="flex items-center gap-3 rounded-full border border-cyan-400/60 px-7 py-4 font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:text-[#06111b]"
                >
                  <Download size={18} />
                  Download CV
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-9 flex items-center justify-center gap-4 lg:justify-start">
                <a
                  href="https://github.com/salmanfarshi-dev"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/80 text-slate-300 transition duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                >
                  <FiGithub size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/salmanfarshi-dev/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/80 text-slate-300 transition duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                >
                  <FiLinkedin size={20} />
                </a>

                <a
                  href="mailto:sfarshi222@gmail.com"
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/80 text-slate-300 transition duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                >
                  <Mail size={19} />
                </a>
              </div>

              {/* Background Typography */}
              <div className="pointer-events-none absolute -bottom-28 -left-4 -z-10 hidden select-none lg:block">
                <span className="text-[100px] font-black uppercase tracking-tight text-transparent opacity-[0.055] [ -webkit-text-stroke:1px_#67e8f9 ]">
                  DEVELOPER
                </span>
              </div>
            </motion.div>

            {/* RIGHT: IMAGE COMPOSITION */}
            <motion.div
              initial={{ opacity: 0, x: 45, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative mx-auto w-full max-w-[680px]"
            >
              <div className="relative mx-auto aspect-[1.08/1] w-full">
                {/* Large Cyan Background Glow */}
                <div className="absolute left-[19%] top-[19%] h-[65%] w-[65%] rounded-full bg-cyan-400/90 blur-[1px]" />

                <div className="absolute left-[14%] top-[14%] h-[75%] w-[75%] rounded-full bg-cyan-400/30 blur-[65px]" />

                <div className="absolute left-[24%] top-[22%] h-[58%] w-[58%] rounded-full border border-cyan-300/20" />

                {/* Geometric Background Lines */}
                <div className="absolute left-[9%] top-[27%] h-[47%] w-[82%] rotate-[-12deg] border border-cyan-400/20" />

                <div className="absolute right-[13%] top-[17%] h-[55%] w-[1px] bg-gradient-to-b from-cyan-400/70 via-cyan-400/10 to-transparent" />

                <div className="absolute right-[5%] top-[33%] h-[1px] w-[70%] rotate-[-12deg] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                {/* Decorative Star */}
                <div className="absolute right-[18%] top-[20%] z-20">
                  <span className="absolute h-5 w-5 animate-ping rounded-full bg-cyan-400/20" />
                  <span className="relative block h-5 w-5 text-2xl leading-4 text-cyan-300">
                    ✦
                  </span>
                </div>

                {/* Image Glow Shadow */}
                <div className="absolute bottom-[5%] left-[22%] h-[20%] w-[58%] rounded-full bg-cyan-400/30 blur-[55px]" />

                {/* Your Image - Animated Entrance */}
                <motion.div
                  initial={{ opacity: 0, y: 100, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 1.2,
                    delay: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 z-10 flex items-end justify-center"
                >
                  <img
                    src="/salman-farshi.png"
                    alt="Salman Farshi"
                    className="h-[96%] w-full object-contain object-bottom drop-shadow-[0_15px_35px_rgba(0,0,0,0.5)]"
                  />
                </motion.div>

                {/* Signature */}
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}

        <section
          id="about"
          className="scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
                Get to know me
              </p>

              <h2 className="text-4xl font-bold sm:text-5xl">
                About <span className="text-cyan-400">Me.</span>
              </h2>
            </motion.div>

            <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-6"
              >
                <p className="text-lg leading-9 text-slate-300">
                  I'm a passionate web developer who enjoys creating modern
                  digital experiences. My journey started with frontend
                  development, where I discovered my interest in building
                  beautiful and interactive interfaces.
                </p>

                <p className="leading-8 text-slate-400">
                  I primarily work with React.js and modern frontend
                  technologies. Alongside frontend development, I'm expanding my
                  knowledge of backend technologies, including Node.js,
                  Express.js and MongoDB, to build complete web applications.
                </p>

                <p className="leading-8 text-slate-400">
                  My goal is to keep learning, improve my problem-solving skills
                  and build practical projects that solve real-world problems.
                </p>

                <div className="flex flex-wrap gap-3 pt-3">
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-[#080d16] transition hover:bg-cyan-300"
                  >
                    View Projects
                    <ArrowRight size={17} />
                  </button>

                  <a
                    href="mailto:sfarshi222@gmail.com"
                    className="flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    Get in Touch
                    <Mail size={17} />
                  </a>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {[
                  {
                    icon: Code2,
                    title: "Frontend Focus",
                    description: "Building responsive user interfaces",
                  },
                  {
                    icon: Server,
                    title: "Backend Learning",
                    description: "Developing server-side applications",
                  },
                  {
                    icon: Layers,
                    title: "Clean Structure",
                    description: "Writing organized and maintainable code",
                  },
                  {
                    icon: Sparkles,
                    title: "Continuous Growth",
                    description: "Learning and improving every day",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                      <item.icon size={23} />
                    </div>

                    <h3 className="font-bold">{item.title}</h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}

        <section
          id="tech-stack"
          className="scroll-mt-20 border-t border-white/[0.06] bg-white/[0.015] px-5 py-24 sm:px-8 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
                My Technical Skills
              </p>

              <h2 className="text-4xl font-bold sm:text-5xl">
                Tech <span className="text-cyan-400">Stack.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
                Technologies and tools I use while building web applications and
                improving my development skills.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-white/[0.08] bg-[#0d1522] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30"
                >
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${skill.color} text-[#080d16]`}
                  >
                    <skill.icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold">{skill.title}</h3>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/[0.07] bg-white/[0.035] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}

        <section
          id="projects"
          className="scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
                  Selected Work
                </p>

                <h2 className="text-4xl font-bold sm:text-5xl">
                  Featured <span className="text-cyan-400">Projects.</span>
                </h2>

                <p className="mt-5 max-w-xl leading-7 text-slate-400">
                  A selection of projects that reflect my learning, creativity
                  and development journey.
                </p>
              </div>

              <a
                href="https://github.com/salmanfarshi-dev?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
              >
                Explore GitHub
                <ArrowUpRight size={17} />
              </a>
            </div>

            {/* Project Filters */}

            <div className="mt-10 flex flex-wrap gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => {
                    setActiveFilter(filter);
                    setVisibleProjectCount(4);
                  }}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                    activeFilter === filter
                      ? "border-cyan-400 bg-cyan-400 text-[#080d16]"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/40 hover:text-cyan-300"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Projects Loading */}

            {projectsLoading && (
              <div className="mt-10 py-12 text-center">
                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />

                <p className="mt-4 text-sm text-slate-400">
                  Loading projects...
                </p>
              </div>
            )}

            {/* Project Cards */}

            {/* Project Cards */}

            {!projectsLoading && (
              <>
                <motion.div layout className="mt-9 grid gap-6 lg:grid-cols-2">
                  <AnimatePresence mode="popLayout">
                    {filteredProjects
                      .slice(0, visibleProjectCount)
                      .map((project) => {
                        const projectCategory = (
                          project.category || ""
                        ).toLowerCase();

                        const isMiniProject =
                          projectCategory.includes("mini") ||
                          (project.name || "")
                            .toLowerCase()
                            .includes("calculator") ||
                          (project.slug || "")
                            .toLowerCase()
                            .includes("calculator");

                        const isLandingPage =
                          projectCategory.includes("landing");

                        const isSimpleProject = isMiniProject || isLandingPage;

                        return (
                          <motion.article
                            layout
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 15 }}
                            transition={{ duration: 0.3 }}
                            onClick={() => {
                              if (!isSimpleProject) {
                                openProjectDetails(project.slug);
                              }
                            }}
                            onKeyDown={(event) => {
                              if (
                                !isSimpleProject &&
                                event.target === event.currentTarget &&
                                (event.key === "Enter" || event.key === " ")
                              ) {
                                event.preventDefault();
                                openProjectDetails(project.slug);
                              }
                            }}
                            role={isSimpleProject ? undefined : "link"}
                            tabIndex={isSimpleProject ? undefined : 0}
                            aria-label={
                              isLandingPage
                                ? `${project.name} landing page`
                                : isMiniProject
                                  ? `${project.name} mini project`
                                  : `View ${project.name} project details`
                            }
                            className={`group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1522] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 ${
                              isSimpleProject
                                ? ""
                                : "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                            }`}
                          >
                            {/* Project Thumbnail */}

                            <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-400/10 via-blue-500/10 to-violet-500/10">
                              {project.thumbnail ? (
                                <img
                                  src={project.thumbnail}
                                  alt={`${project.name} preview`}
                                  loading="lazy"
                                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                              ) : (
                                <>
                                  <div className="absolute inset-0 opacity-20">
                                    <div className="absolute left-1/4 top-0 h-40 w-40 rounded-full border border-cyan-300/40" />
                                    <div className="absolute bottom-0 right-1/4 h-40 w-40 rounded-full border border-violet-300/40" />
                                  </div>

                                  <span className="relative text-6xl font-black tracking-tighter text-white/10 transition duration-500 group-hover:scale-110">
                                    {project.name}
                                  </span>
                                </>
                              )}

                              {/* Category Badge */}

                              <span className="absolute left-6 top-6 rounded-full border border-cyan-400/20 bg-[#080d16]/80 px-3 py-1.5 text-xs font-semibold text-cyan-300 backdrop-blur">
                                {isLandingPage
                                  ? "Landing Page"
                                  : isMiniProject
                                    ? "Mini Project"
                                    : project.category}
                              </span>

                              <span className="absolute right-6 top-6 font-mono text-sm text-white/60">
                                /{project.number}
                              </span>

                              {!isSimpleProject && (
                                <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#080d16]/70 text-cyan-300 opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                                  <ArrowUpRight size={20} />
                                </div>
                              )}
                            </div>

                            {/* Project Information */}

                            <div className="p-7">
                              <div className="flex items-center justify-between gap-4">
                                <h3 className="text-2xl font-bold transition group-hover:text-cyan-300">
                                  {project.name}
                                </h3>

                                <BriefcaseBusiness
                                  size={21}
                                  className="shrink-0 text-cyan-400"
                                />
                              </div>

                              <p className="mt-4 min-h-20 text-sm leading-7 text-slate-400">
                                {project.description}
                              </p>

                              {/* Technologies */}

                              <div className="mt-5 flex flex-wrap gap-2">
                                {project.technologies?.map((technology) => (
                                  <span
                                    key={technology}
                                    className="rounded-md bg-white/[0.05] px-3 py-1.5 text-xs text-slate-300"
                                  >
                                    {technology}
                                  </span>
                                ))}
                              </div>

                              {/* Project Links */}

                              {(project.github || project.live) && (
                                <div className="mt-7 flex flex-wrap gap-3 border-t border-white/[0.07] pt-5">
                                  {project.github && (
                                    <a
                                      href={project.github}
                                      target="_blank"
                                      rel="noreferrer"
                                      onClick={(event) =>
                                        event.stopPropagation()
                                      }
                                      className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                                    >
                                      <FiGithub size={16} />
                                      GitHub
                                      <ExternalLink size={14} />
                                    </a>
                                  )}

                                  {project.live && (
                                    <a
                                      href={project.live}
                                      target="_blank"
                                      rel="noreferrer"
                                      onClick={(event) =>
                                        event.stopPropagation()
                                      }
                                      className="flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-bold text-[#080d16] transition hover:bg-cyan-300"
                                    >
                                      Live Demo
                                      <ArrowUpRight size={16} />
                                    </a>
                                  )}
                                </div>
                              )}

                              {/* Project Details */}

                              {!isSimpleProject && (
                                <button
                                  type="button"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    openProjectDetails(project.slug);
                                  }}
                                  className="mt-5 flex w-full items-center justify-between border-t border-white/[0.07] pt-5 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
                                >
                                  View Project Details
                                  <ArrowUpRight size={18} />
                                </button>
                              )}
                            </div>
                          </motion.article>
                        );
                      })}
                  </AnimatePresence>
                </motion.div>

                {/* Show More / Show Less */}

                {filteredProjects.length > 4 && (
                  <div className="mt-12 flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        if (visibleProjectCount >= filteredProjects.length) {
                          setVisibleProjectCount(4);
                        } else {
                          setVisibleProjectCount((prev) =>
                            Math.min(prev + 2, filteredProjects.length),
                          );
                        }
                      }}
                      className="group inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-400/[0.06] px-8 py-3.5 text-sm font-bold text-cyan-400 transition duration-300 hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#080d16]"
                    >
                      {visibleProjectCount >= filteredProjects.length
                        ? "Show Less"
                        : "Show More"}

                      <ArrowUpRight
                        size={17}
                        className={`transition-transform ${
                          visibleProjectCount >= filteredProjects.length
                            ? "rotate-[-90deg]"
                            : "group-hover:translate-x-1 group-hover:-translate-y-1"
                        }`}
                      />
                    </button>
                  </div>
                )}

                {/* Empty Projects */}

                {filteredProjects.length === 0 && (
                  <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.025] py-16 text-center">
                    <Layers size={35} className="mx-auto text-slate-500" />

                    <p className="mt-4 text-slate-400">
                      No projects available in this category yet.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Journey Section */}

        <section
          id="journey"
          className="scroll-mt-20 border-t border-white/[0.06] bg-white/[0.015] px-5 py-24 sm:px-8 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
                My Development Journey
              </p>

              <h2 className="text-4xl font-bold sm:text-5xl">
                Learning & <span className="text-cyan-400">Growing.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
                Every step is an opportunity to learn something new, improve my
                skills and become a better developer.
              </p>
            </div>

            <div className="relative mx-auto mt-16 max-w-3xl">
              <div className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 sm:left-8" />

              <div className="space-y-8">
                {journey.map((item, index) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 }}
                    className="relative flex gap-6"
                  >
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#101927] text-cyan-400 sm:h-16 sm:w-16">
                      <item.icon size={24} />
                    </div>

                    <div className="flex-1 rounded-2xl border border-white/[0.08] bg-[#0d1522] p-6 transition hover:border-cyan-400/30 sm:p-7">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                        {item.year}
                      </span>

                      <h3 className="mt-3 text-xl font-bold">{item.title}</h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}

        <section
          id="contact"
          className="scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div className="pt-4">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
                  Get In Touch
                </p>

                <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
                  Let’s build something{" "}
                  <span className="text-cyan-400">great.</span>
                </h2>

                <p className="mt-6 max-w-lg leading-8 text-slate-400">
                  Have a project idea, collaboration opportunity, or just want
                  to say hello? Send me a message. I’ll get back to you as soon
                  as possible.
                </p>

                <div className="mt-9 space-y-4 text-sm text-slate-300">
                  <a
                    href="mailto:sfarshi222@gmail.com"
                    className="flex items-center gap-3 transition hover:text-cyan-400"
                  >
                    <Mail size={18} className="text-cyan-400" />
                    salmanfarshidevel@gmail.com
                  </a>

                  <span className="flex items-center gap-3">
                    <MapPin size={18} className="text-cyan-400" />
                    Bangladesh
                  </span>
                </div>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="rounded-[2rem] border border-white/10 bg-[#101927]/90 p-6 shadow-2xl shadow-cyan-950/20 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-300">
                    Your Name
                    <input
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactChange}
                      required
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Enter your name"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1b] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60"
                    />
                  </label>

                  <label className="block text-sm font-medium text-slate-300">
                    Email Address
                    <input
                      name="email"
                      type="email"
                      value={contactForm.email}
                      onChange={handleContactChange}
                      required
                      maxLength={150}
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1b] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60"
                    />
                  </label>
                </div>

                <label className="mt-5 block text-sm font-medium text-slate-300">
                  Subject
                  <input
                    name="subject"
                    value={contactForm.subject}
                    onChange={handleContactChange}
                    required
                    maxLength={200}
                    placeholder="What is this about?"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1b] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60"
                  />
                </label>

                <label className="mt-5 block text-sm font-medium text-slate-300">
                  Message
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    required
                    maxLength={3000}
                    rows={6}
                    placeholder="Write your message here..."
                    className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#080f1b] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60"
                  />
                </label>

                {contactStatus.text && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
                      contactStatus.type === "success"
                        ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                        : "border-red-400/20 bg-red-400/10 text-red-300"
                    }`}
                  >
                    {contactStatus.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-400 px-7 py-4 font-bold text-[#080d16] transition hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Sending Message..." : "Send Message"}
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}

      <Footer onNavigate={scrollToSection} />
    </div>
  );
};

export default PortfolioHome;
