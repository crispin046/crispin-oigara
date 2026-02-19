// Site configuration
// Crispin Oigara - AI Automation & LLM Systems Specialist

export interface SiteConfig {
  language: string;
  title: string;
  description: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  title: "Crispin Oigara | AI Automation & LLM Systems Specialist",
  description: "I help NGOs and tech startups move from AI confusion to operational clarity through practical AI systems, automation, and governance frameworks.",
};

// Navigation configuration
export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  links: NavLink[];
  contactLabel: string;
  contactHref: string;
}

export const navigationConfig: NavigationConfig = {
  logo: "Crispin Oigara",
  links: [
    { label: "Solutions", href: "#solutions" },
    { label: "Services", href: "#services" },
    { label: "Insights", href: "#insights" },
    { label: "About", href: "#about" },
  ],
  contactLabel: "Book a Call",
  contactHref: "mailto:opencollaborativeoasis@gmail.com?subject=Strategy%20Call%20Request",
};

// Hero section configuration
export interface HeroConfig {
  metaLabel: string;
  headline: string;
  subheadline: string;
  primaryCTA: string;
  primaryCTAHref: string;
  secondaryCTA: string;
  secondaryCTAHref: string;
  microcopy: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  metaLabel: "AI Automation & LLM Systems Specialist",
  headline: "From AI confusion to operational clarity.",
  subheadline: "I help NGOs and tech startups design and implement practical AI systems—automations, LLM integrations, and governance frameworks that actually work.",
  primaryCTA: "View Solutions",
  primaryCTAHref: "#solutions",
  secondaryCTA: "Book a Strategy Call",
  secondaryCTAHref: "mailto:opencollaborativeoasis@gmail.com?subject=Strategy%20Call%20Request",
  microcopy: "Based in Kenya • Working globally",
  backgroundImage: "/images/hero-portrait.jpg",
};

// Problem section configuration
export interface ProblemItem {
  title: string;
  description: string;
}

export interface ProblemConfig {
  label: string;
  heading: string;
  intro: string;
  problems: ProblemItem[];
}

export const problemConfig: ProblemConfig = {
  label: "Problem",
  heading: "Where organizations get stuck with AI",
  intro: "Most teams don't fail because of bad models—they fail because the foundation, workflow, and governance aren't ready.",
  problems: [
    {
      title: "Poor data quality blocking AI adoption",
      description: "Inconsistent, incomplete, or siloed data prevents reliable AI outputs.",
    },
    {
      title: "Manual workflows draining operational capacity",
      description: "Teams spend hours on repetitive tasks that could be automated.",
    },
    {
      title: "AI literacy gaps at leadership level",
      description: "Decision-makers lack the framework to evaluate AI opportunities and risks.",
    },
    {
      title: "Difficulty moving AI from prototype to production",
      description: "Proof-of-concepts stall before delivering real business value.",
    },
    {
      title: "Lack of governance and explainability",
      description: "No clear audit trail or accountability for AI-driven decisions.",
    },
    {
      title: "Inefficient reporting systems",
      description: "Data exists but insights are slow to extract and communicate.",
    },
    {
      title: "Budget constraints limiting AI scalability",
      description: "Unclear ROI makes it hard to justify AI investments.",
    },
    {
      title: "Compliance and regulatory uncertainty",
      description: "Emerging AI regulations create legal and reputational risk.",
    },
  ],
};

// Solutions/Case Studies configuration
export interface CaseStudy {
  title: string;
  context: string;
  problem: string;
  approach: string;
  tech: string;
  impact: string;
  cta: string;
  ctaHref: string;
  image: string;
}

export interface SolutionsConfig {
  label: string;
  heading: string;
  subhead: string;
  caseStudies: CaseStudy[];
}

export const solutionsConfig: SolutionsConfig = {
  label: "Solutions",
  heading: "Systems I've built",
  subhead: "Strategy, architecture, and measurable outcomes.",
  caseStudies: [
    {
      title: "Career Navigator Platform",
      context: "Tech education nonprofit needed scalable career guidance.",
      problem: "Manual counseling couldn't support 10,000+ learners.",
      approach: "Designed an LLM-powered career advisor with structured prompt chains and evaluation guardrails.",
      tech: "Python, OpenAI API, Streamlit, prompt versioning.",
      impact: "Reduced guidance delivery time by ~60% while maintaining quality.",
      cta: "View project",
      ctaHref: "https://crisp-career-navigator-299171501058.us-west1.run.app",
      image: "/images/case-study-01.jpg",
    },
    {
      title: "Automated Reporting Pipeline",
      context: "NGO field teams spent 2+ days per monthly report.",
      problem: "Data scattered; reports inconsistent; compliance risk.",
      approach: "Built a no-code-to-hybrid pipeline: data validation → transformation → LLM summarization → review checkpoint.",
      tech: "n8n, Python, OpenAI, Google Sheets API.",
      impact: "Reporting time reduced to under 4 hours; error rate dropped significantly.",
      cta: "Read the blueprint",
      ctaHref: "#",
      image: "/images/case-study-02.jpg",
    },
    {
      title: "AI Readiness Audit",
      context: "Startup preparing for first LLM integration.",
      problem: "Unclear data readiness, governance gaps, no roadmap.",
      approach: "4-week audit: data quality, workflow mapping, risk review, roadmap.",
      tech: "Assessment frameworks + lightweight prototypes.",
      impact: "Clear 90-day implementation plan with risk mitigations.",
      cta: "Request an audit",
      ctaHref: "mailto:opencollaborativeoasis@gmail.com?subject=AI%20Readiness%20Audit%20Request",
      image: "/images/case-study-03.jpg",
    },
    {
      title: "Responsible AI Governance",
      context: "Organization deploying customer-facing AI features.",
      problem: "No explainability, no review process, regulatory exposure.",
      approach: "Designed governance layer: decision logging, human-in-the-loop, bias checks, documentation.",
      tech: "Policy templates + lightweight monitoring hooks.",
      impact: "Audit-ready documentation; stakeholder confidence improved.",
      cta: "Get the framework",
      ctaHref: "mailto:opencollaborativeoasis@gmail.com?subject=AI%20Governance%20Framework%20Request",
      image: "/images/case-study-04.jpg",
    },
  ],
};

// Services section configuration
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
  priceRange: string;
  cta: string;
  ctaHref: string;
}

export interface ServicesConfig {
  label: string;
  heading: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  label: "Services",
  heading: "How I work with teams",
  services: [
    {
      iconName: "Workflow",
      title: "AI Workflow Automation Setup",
      description: "End-to-end automation of your highest-friction workflows.",
      deliverables: [
        "Map your highest-friction workflows",
        "Design automations (no-code + code where needed)",
        "Integrate LLMs for classification, extraction, or routing",
        "Handover + documentation",
      ],
      timeline: "2–4 weeks",
      priceRange: "$2,500–$8,000",
      cta: "Start a workflow audit",
      ctaHref: "mailto:opencollaborativeoasis@gmail.com?subject=Workflow%20Automation%20Inquiry",
    },
    {
      iconName: "FileText",
      title: "LLM-Powered Reporting Systems",
      description: "Intelligent reporting that saves hours every week.",
      deliverables: [
        "Connect data sources and define report logic",
        "Build LLM summarization with guardrails",
        "Add review checkpoints for accuracy",
        "Deploy with monitoring",
      ],
      timeline: "3–6 weeks",
      priceRange: "$4,000–$12,000",
      cta: "Discuss your reporting needs",
      ctaHref: "mailto:opencollaborativeoasis@gmail.com?subject=Reporting%20System%20Inquiry",
    },
    {
      iconName: "ClipboardCheck",
      title: "AI Readiness Audit & Strategy Blueprint",
      description: "Know exactly where you stand and what to do next.",
      deliverables: [
        "Data quality assessment",
        "Workflow + use-case mapping",
        "Governance + risk review",
        "90-day roadmap with priorities",
      ],
      timeline: "3–4 weeks",
      priceRange: "$3,500–$7,500",
      cta: "Book an audit",
      ctaHref: "mailto:opencollaborativeoasis@gmail.com?subject=AI%20Readiness%20Audit%20Request",
    },
    {
      iconName: "Shield",
      title: "Responsible AI & Governance Framework",
      description: "Deploy AI with confidence and compliance.",
      deliverables: [
        "Policy templates tailored to your context",
        "Explainability + logging design",
        "Human-in-the-loop checkpoints",
        "Compliance documentation",
      ],
      timeline: "2–4 weeks",
      priceRange: "$3,000–$8,000",
      cta: "Get governance support",
      ctaHref: "mailto:opencollaborativeoasis@gmail.com?subject=AI%20Governance%20Inquiry",
    },
  ],
};

// Insights/Substack section configuration
export interface Article {
  title: string;
  summary: string;
  image: string;
  href: string;
}

export interface InsightsConfig {
  label: string;
  heading: string;
  subhead: string;
  articles: Article[];
  newsletterTitle: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  newsletterMicrocopy: string;
  substackUrl: string;
}

export const insightsConfig: InsightsConfig = {
  label: "Insights",
  heading: "Applied field notes on practical AI systems",
  subhead: "No hype. What works, what breaks, and how to fix it.",
  articles: [
    {
      title: "Moving from AI prototype to production: a checklist",
      summary: "The gaps that kill most LLM projects—and a 12-point readiness checklist.",
      image: "/images/article-01.jpg",
      href: "https://open.substack.com/pub/crispinoigara",
    },
    {
      title: "Building reporting systems that don't hallucinate",
      summary: "How to add guardrails, validation layers, and human checkpoints.",
      image: "/images/article-02.jpg",
      href: "https://open.substack.com/pub/crispinoigara",
    },
    {
      title: "AI governance for teams without compliance departments",
      summary: "Lightweight frameworks that keep you audit-ready without slowing shipping.",
      image: "/images/article-03.jpg",
      href: "https://open.substack.com/pub/crispinoigara",
    },
  ],
  newsletterTitle: "Get the next field note",
  newsletterPlaceholder: "Email address",
  newsletterButton: "Subscribe",
  newsletterMicrocopy: "No spam. Unsubscribe anytime.",
  substackUrl: "https://open.substack.com/pub/crispinoigara",
};

// Skills section configuration
export interface Skill {
  name: string;
  level: number;
}

export interface SkillsConfig {
  label: string;
  heading: string;
  subhead: string;
  skills: Skill[];
}

export const skillsConfig: SkillsConfig = {
  label: "Capabilities",
  heading: "Skills & expertise",
  subhead: "Hybrid strategist + implementer.",
  skills: [
    { name: "AI Workflow Automation", level: 95 },
    { name: "LLM Integration & Prompt Engineering", level: 92 },
    { name: "Data Foundations & Quality Systems", level: 88 },
    { name: "AI Readiness & Governance", level: 85 },
    { name: "Responsible & Explainable AI", level: 82 },
    { name: "Stakeholder Communication & Technical Writing", level: 90 },
  ],
};

// About section configuration
export interface AboutConfig {
  label: string;
  heading: string;
  bio: string;
  valueNarrative: string[];
  stats: { value: string; label: string }[];
  image: string;
  linkedinHref: string;
  ctaLabel: string;
  ctaHref: string;
}

export const aboutConfig: AboutConfig = {
  label: "About",
  heading: "Crispin Oigara",
  bio: "I'm an AI systems specialist focused on practical implementation for NGOs and tech startups. I combine data engineering, LLM integration, and governance design to move teams from confusion to clarity—fast.",
  valueNarrative: [
    "I solve operational problems, not theoretical ones.",
    "I build systems you can maintain without a research lab.",
    "I translate complexity into decisions leadership can act on.",
  ],
  stats: [
    { value: "15+", label: "Organizations supported" },
    { value: "30+", label: "Workflows automated" },
    { value: "5+", label: "Speaking engagements" },
  ],
  image: "/images/about-portrait.jpg",
  linkedinHref: "https://www.linkedin.com/in/crispin-oigara-524a87358",
  ctaLabel: "Book a strategy call",
  ctaHref: "mailto:opencollaborativeoasis@gmail.com?subject=Strategy%20Call%20Request",
};

// Final CTA section configuration
export interface CTAConfig {
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  email: string;
}

export const ctaConfig: CTAConfig = {
  heading: "Ready to move from confusion to clarity?",
  description: "Book a 30-minute strategy call. We'll map your highest-impact AI opportunity—and whether I'm the right fit.",
  buttonText: "Book a Strategy Call",
  buttonHref: "mailto:opencollaborativeoasis@gmail.com?subject=Strategy%20Call%20Request",
  email: "opencollaborativeoasis@gmail.com",
};

// Footer configuration
export interface FooterLinkColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterConfig {
  logo: string;
  description: string;
  columns: FooterLinkColumn[];
  socialLinks: SocialLink[];
  contactEmail: string;
  contactPhone: string;
  location: string;
  copyright: string;
}

export const footerConfig: FooterConfig = {
  logo: "Crispin Oigara",
  description: "Building practical AI systems — and writing about how they actually work.",
  columns: [
    {
      title: "Navigation",
      links: [
        { label: "Solutions", href: "#solutions" },
        { label: "Services", href: "#services" },
        { label: "Insights", href: "#insights" },
        { label: "About", href: "#about" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Substack", href: "https://open.substack.com/pub/crispinoigara" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/crispin-oigara-524a87358" },
        { label: "YouTube", href: "https://youtube.com/@crispinoigara" },
        { label: "Twitter/X", href: "https://x.com/OigaraCrispin" },
      ],
    },
  ],
  socialLinks: [
    { iconName: "Linkedin", href: "https://www.linkedin.com/in/crispin-oigara-524a87358", label: "LinkedIn" },
    { iconName: "Twitter", href: "https://x.com/OigaraCrispin", label: "Twitter" },
    { iconName: "Youtube", href: "https://youtube.com/@crispinoigara", label: "YouTube" },
    { iconName: "Facebook", href: "https://www.facebook.com/profile.php?id=61565271960038", label: "Facebook" },
  ],
  contactEmail: "opencollaborativeoasis@gmail.com",
  contactPhone: "+254 746 365 442",
  location: "Nairobi, Kenya • Working globally",
  copyright: "© 2026 Crispin Oigara. All rights reserved.",
};

// Legacy configs for template compatibility
export interface PortfolioConfig {
  label: string;
  heading: string;
  description: string;
  projects: { title: string; category: string; year: string; image: string; featured?: boolean }[];
  cta: { label: string; heading: string; linkText: string; linkHref: string };
  viewAllLabel: string;
}

export const portfolioConfig: PortfolioConfig = {
  label: "",
  heading: "",
  description: "",
  projects: [],
  cta: { label: "", heading: "", linkText: "", linkHref: "" },
  viewAllLabel: "",
};

export interface TestimonialsConfig {
  label: string;
  heading: string;
  testimonials: { quote: string; author: string; role: string; company: string; image: string; rating: number }[];
}

export const testimonialsConfig: TestimonialsConfig = {
  label: "",
  heading: "",
  testimonials: [],
};

export interface AboutImage {
  src: string;
  alt: string;
}

export interface AboutStat {
  value: string;
  label: string;
}

// Legacy hero config for template compatibility
export interface LegacyHeroConfig {
  name: string;
  roles: string[];
  backgroundImage: string;
}

export const legacyHeroConfig: LegacyHeroConfig = {
  name: "Crispin Oigara",
  roles: ["AI Systems", "Automation"],
  backgroundImage: "/images/hero-portrait.jpg",
};
