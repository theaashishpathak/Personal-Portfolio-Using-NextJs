import { ServiceItem } from "@/types/portfolio";

export const servicesData: ServiceItem[] = [
  {
    id: "wordpress-dev",
    title: "WordPress Development",
    description: "Custom themes, plugins, Elementor customization, and full website development tailored to your exact business needs.",
    iconName: "wordpress",
    tags: ["Custom Themes", "Plugins", "Elementor", "PHP"],
    highlights: [
      "Custom theme development from Figma/XD",
      "Gutenberg block development",
      "ACF / Custom Post Types integration",
      "Bug fixing and security hardening"
    ]
  },
  {
    id: "woocommerce-dev",
    title: "WooCommerce Development",
    description: "Fully functional eCommerce stores with custom features, frictionless checkout, payment integration, and inventory synchronization.",
    iconName: "shopping-cart",
    tags: ["Store Setup", "Custom Features", "APIs", "Payment Gateways"],
    highlights: [
      "Payment gateway integrations (Stripe, PayPal, Razorpay)",
      "Custom product builders and pricing calculators",
      "Cart and checkout optimization",
      "Order management and email notifications"
    ]
  },
  {
    id: "custom-web-dev",
    title: "Custom Web Development",
    description: "Modern full-stack web applications using React, Next.js, Laravel, and TypeScript. Built for maximum speed, security, and scalability.",
    iconName: "code-2",
    tags: ["React", "Next.js", "Laravel", "TypeScript"],
    highlights: [
      "High-speed SSR and Static Site Generation (SSG)",
      "RESTful and GraphQL API integration",
      "Responsive, mobile-first design implementation",
      "Clean, modular, maintainable code architecture"
    ]
  },
  {
    id: "plugin-development",
    title: "Plugin Development",
    description: "Custom WordPress plugins to extend functionality, automate complex internal workflows, and solve unique operational problems.",
    iconName: "puzzle",
    tags: ["Custom Plugins", "API Integration", "WordPress Hooks"],
    highlights: [
      "Zero-bloat modular architecture",
      "Admin dashboard setting pages",
      "External REST API consumption and webhooks",
      "Database schema extensions with MySQL"
    ]
  },
  {
    id: "performance-seo",
    title: "Performance & SEO",
    description: "Speed optimization, technical SEO audit, Core Web Vitals remediation, and modern caching architectures for top search rankings.",
    iconName: "zap",
    tags: ["Page Speed", "SEO", "Optimization", "Core Web Vitals"],
    highlights: [
      "90+ Google PageSpeed and GTmetrix scores",
      "Image WebP compression and lazy-loading",
      "CSS/JS minification and critical rendering path",
      "Structured data / Schema.org implementation"
    ]
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    description: "Ongoing proactive maintenance, core and plugin updates, automated backups, 24/7 security monitoring, and priority issue resolution.",
    iconName: "shield-check",
    tags: ["Updates", "Security", "Support", "Backups"],
    highlights: [
      "Scheduled staging-environment tested updates",
      "Daily off-site cloud backups",
      "Malware scanning and firewall setup",
      "Continuous uptime monitoring"
    ]
  }
];

export const processSteps = [
  {
    step: "01",
    title: "Understand",
    description: "We discuss your goals, requirements, audience, and timeline to formulate a clear project brief."
  },
  {
    step: "02",
    title: "Plan",
    description: "I create an architecture roadmap, choose the ideal tech stack, and define technical milestones."
  },
  {
    step: "03",
    title: "Develop",
    description: "Clean, scalable, and well-documented development with periodic staging demos and code reviews."
  },
  {
    step: "04",
    title: "Test & Optimize",
    description: "Rigorous cross-device testing for performance, SEO, responsiveness, and enterprise security."
  },
  {
    step: "05",
    title: "Deliver & Support",
    description: "Smooth production launch, comprehensive handover documentation, and ongoing post-launch support."
  }
];
