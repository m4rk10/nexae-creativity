import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Code2,
  Facebook,
  FileText,
  Globe2,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Music2,
  Palette,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

const heroVideo = new URL(
  "../assets/hero-optimized.mp4",
  import.meta.url,
).href;

const processVideo = new URL("../assets/process-optimized.mp4", import.meta.url).href;

const logoFull = new URL("../assets/logo-full-silver.png", import.meta.url).href;
const logoMark = new URL("../assets/logo-mark.png", import.meta.url).href;

type ServiceTitle = "Web Development" | "SEO" | "AI Influencers" | "Design";
type NavItem = { label: string; href: string; service?: ServiceTitle };

const navItems: readonly NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "AI Studio", href: "#ai-studio", service: "AI Influencers" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

const serviceVisuals: Record<ServiceTitle, string> = {
  "Web Development": new URL("../assets/service-web-development-optimized.jpg", import.meta.url).href,
  SEO: new URL("../assets/service-seo-optimized.jpg", import.meta.url).href,
  "AI Influencers": new URL("../assets/service-ai-influencers-optimized.jpg", import.meta.url).href,
  Design: new URL("../assets/service-design-optimized.jpg", import.meta.url).href,
};
const logos = [
  "Solo Essenze",
  "Nada Thai Massage",
  "Taverna del Moro",
  "Quokka Robotic Ice Cream",
] as const;

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Nexa-Creativity/61588717310183/",
    icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nexa.creativity",
    icon: Instagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@nexacreativity",
    icon: Music2,
  },
] as const;

const businessFacts = [
  { label: "UAE entity", value: "Nexa Marketing Operations Management" },
  { label: "Trade license", value: "CN-6477989" },
  { label: "Base", value: "Abu Dhabi - Al Raha Beach" },
  { label: "Operating areas", value: "Abu Dhabi, Dubai and Udon Thani, Thailand" },
] as const;

type BillingCycle = "monthly" | "annual";

const annualDiscount = 0.2;

const premiumEase = [0.23, 1, 0.32, 1] as const;

const heroContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const heroItem: Variants = {
  hidden: { y: 14, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: premiumEase },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardReveal: Variants = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: premiumEase },
  },
};

const processTextContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const services = [
  {
    icon: Code2,
    iconClass: "text-brand-accent",
    title: "Web Development",
    eyebrow: "Build systems",
    metric: "95+",
    metricLabel: "Lighthouse target",
    body: "Next-gen websites and e-commerce built on Next.js, WordPress, Shopify. Performance > 95 Lighthouse, GA4 and Tag Manager wired from day one.",
  },
  {
    icon: Search,
    iconClass: "text-brand-blue",
    title: "SEO",
    eyebrow: "Search growth",
    metric: "EN/AR",
    metricLabel: "Keyword systems",
    body: "Technical audits, Arabic + English keyword strategy, local schema for the UAE, and content engines that compound month over month.",
  },
  {
    icon: Sparkles,
    iconClass: "text-brand-accent-2",
    title: "AI Influencers",
    eyebrow: "AI Studio",
    metric: "3x",
    metricLabel: "Persona scale",
    body: "Hyper-realistic AI talent for your brand: photoshoots, ad creatives, and broadcast-grade vertical video - without castings, contracts or studios.",
  },
  {
    icon: Palette,
    iconClass: "text-brand-accent",
    title: "Design",
    eyebrow: "Brand systems",
    metric: "1-2d",
    metricLabel: "Creative turnaround",
    body: "Brand identity, motion, packaging, and social-first creative systems built to scale across every channel.",
  },
] satisfies PillarCardProps[];

const pricingPlans: PricingCardProps[] = [
  {
    tier: "Starter",
    number: "01",
    name: "Spark",
    basePrice: 2899,
    tagline: "For new brands launching their first serious digital presence.",
    cta: "Start with Spark",
    features: [
      { text: "5-page conversion-ready website (WordPress or Next.js)" },
      { text: "On-page SEO + monthly keyword report" },
      { text: "Google Business Profile setup + local schema (UAE)" },
      { text: "IG content: posts, stories and carousel assets" },
      { text: "4 social-ready design assets / month" },
      { text: "Monthly performance review call" },
      { text: "Email + WhatsApp support, 24h response" },
    ],
  },
  {
    tier: "Growth",
    number: "02",
    name: "Surge",
    basePrice: 5899,
    tagline: "For brands ready to scale with AI talent, paid ads and content velocity.",
    cta: "Start with Surge",
    featured: true,
    features: [
      { text: "Everything in Spark, plus:", emphasis: true },
      { text: "Custom website with CMS, multilingual (EN/AR)" },
      { text: "Advanced SEO: technical audit + 4 long-form articles / month" },
      {
        text: "AI Influencer studio: 1 dedicated AI persona, 8 hyper-realistic ad images + 2 professional vertical videos / month",
        emphasis: true,
      },
      { text: "Meta + TikTok ad creative production (6 variants / month)" },
      { text: "Social Media management: content calendar, captions and monthly optimisation" },
      { text: "10 design assets / month + 1 motion piece" },
      { text: "Bi-weekly strategy calls + Slack channel" },
    ],
  },
  {
    tier: "Elite",
    number: "03",
    name: "Summit",
    basePrice: 11899,
    tagline: "For ambitious brands competing for the GCC top spot.",
    cta: "Apply for Summit",
    summit: true,
    features: [
      { text: "Everything in Surge, plus:", emphasis: true },
      { text: "E-commerce / web app development (custom Next.js, headless commerce, booking platforms)" },
      { text: "Enterprise SEO: competitor intelligence + 8 articles + backlink outreach" },
      {
        text: "AI Influencer at scale: up to 3 personas, 20 ad images + 10 broadcast-grade videos / month",
        emphasis: true,
      },
      { text: "Full paid media management (Meta, Google, TikTok, Snap) up to AED 50k ad spend" },
      { text: "IG with full content creation and optimization: posts, stories, reels and carousels" },
      { text: "Unlimited design requests (1-2 day turnaround)" },
      { text: "Dedicated account manager + weekly strategy" },
      { text: "Priority 24/7 support, monthly executive report" },
    ],
  },
];

const budgetOptions = [
  "Up to AED 3,000",
  "AED 3-8,000",
  "AED 8-15,000",
  "AED 15,000+",
] as const;

export default function App() {
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const heroHasPlayedRef = useRef(false);
  const heroEndedRef = useRef(false);
  const [activeService, setActiveService] = useState<ServiceTitle>("Web Development");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const heroVideoElement = heroVideoRef.current;

      if (!heroVideoElement) return;

      if (window.scrollY > 100) {
        heroHasPlayedRef.current = true;
      }

      if (window.scrollY < 50 && heroHasPlayedRef.current && heroEndedRef.current) {
        heroEndedRef.current = false;
        heroVideoElement.currentTime = 0;
        heroVideoElement.play().catch(() => undefined);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHeroVideoEnded = () => {
    const heroVideoElement = heroVideoRef.current;

    if (!heroVideoElement || !Number.isFinite(heroVideoElement.duration)) return;

    heroEndedRef.current = true;
    heroVideoElement.pause();
    heroVideoElement.currentTime = Math.max(heroVideoElement.duration - 0.01, 0);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="group relative h-screen min-h-[100dvh] w-full overflow-hidden bg-black">
        <video
          ref={heroVideoRef}
          id="heroVideo"
          className="hero-bg absolute inset-0 z-0 h-full w-full origin-bottom translate-y-[7%] scale-[1.12] bg-black object-cover object-center transition duration-700 ease-out group-hover:brightness-[0.78] sm:translate-y-[9%] lg:translate-y-[12%]"
          autoPlay
          muted
          playsInline
          onEnded={handleHeroVideoEnded}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="hero-overlay pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(0,0,0,0.74)_0%,rgba(0,0,0,0.52)_30%,rgba(0,0,0,0.36)_52%,rgba(0,0,0,0.72)_78%,rgba(0,0,0,0.92)_100%)] opacity-90 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_37%,rgba(0,0,0,0.14)_0%,rgba(0,0,0,0.58)_56%,rgba(0,0,0,0.9)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[36%] z-[2] h-[527px] w-[984px] -translate-x-1/2 -translate-y-1/2 bg-gray-950 opacity-70 blur-[82px]"
        />

        <header className="absolute inset-x-0 top-0 z-20 px-5 py-5 md:px-8">
          <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <a href="#" className="inline-flex items-center" aria-label="Nexa Creativity home">
              <img src={logoFull} alt="Nexa Creativity" className="h-16 w-auto object-contain md:h-20" />
            </a>

            <div className="hidden items-center gap-1 rounded-full bg-[#0C0C0C] px-2 py-1.5 md:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.label}
                  href={item.href}
                  onClick={
                    item.service
                      ? () => {
                          if (item.service) setActiveService(item.service);
                        }
                      : undefined
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href="#contact"
                className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition duration-200 ease-out hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 active:scale-[0.98]"
              >
                Book a discovery call
              </a>
            </div>

            <div className="md:hidden">
              <HamburgerButton open={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)} />
            </div>
          </nav>
          <MobileMenu
            open={mobileMenuOpen}
            links={navItems}
            onNavigate={(item) => {
              if (item?.service) setActiveService(item.service);
              setMobileMenuOpen(false);
            }}
          />
        </header>

        <div className="relative z-10 flex h-full items-start justify-center px-6 pt-[clamp(150px,16vh,260px)] text-center">
          <motion.div
            variants={heroContainer}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="show"
            className="mx-auto flex max-w-5xl flex-col items-center"
          >
            <motion.p
              variants={heroItem}
              className="font-mono text-xs uppercase tracking-[0.3em] text-white/50"
            >
              Abu Dhabi - Agency
            </motion.p>
            <motion.h1
              variants={heroItem}
              className="mt-6 font-display text-5xl font-medium leading-[0.92] tracking-tighter text-white md:text-7xl xl:text-[8.5rem]"
            >
              <span className="block">Brands that</span>
              <span className="block">
                command <ShinyText text="attention" />.
              </span>
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mx-auto mt-6 max-w-md font-mono text-sm leading-relaxed text-white/60 md:text-base"
            >
              a UAE creative studio building websites, search rankings, AI talent and identities that scale.
            </motion.p>
            <motion.div variants={heroItem} className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
              <a
                href="#pricing"
                className="group inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition duration-200 ease-out hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 active:scale-[0.98]"
              >
                See our packages
                <ArrowRight className="ms-2 h-4 w-4 transition duration-200 ease-out group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
              <a
                href="#work"
                className="group inline-flex items-center justify-center text-sm text-white/70 transition duration-200 ease-out hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <Play className="me-2 h-3.5 w-3.5 fill-white/70 transition group-hover:fill-white" />
                Watch the showreel
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="work" className="bg-black">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:gap-12">
          <div className="shrink-0 text-sm leading-snug text-white/50">
            <p>Trusted by ambitious brands</p>
            <p>across the GCC, Southeast Asia and Europe</p>
          </div>
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="animate-marquee flex w-max items-center gap-16">
              {[0, 1].map((group) => (
                <div key={group} className="flex items-center gap-16 pe-16">
                  {logos.map((name) => (
                    <MarqueeLogo key={`${group}-${name}`} name={name} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative bg-black px-6 py-24">
        <span id="ai-studio" className="absolute -top-24" aria-hidden="true" />
        <div className="mx-auto max-w-3xl text-center">
          <div className="services-liquid-glass mx-auto mb-6 inline-flex items-center gap-2 rounded-lg px-3 py-2">
            <span className="rounded-md bg-white px-2 py-0.5 text-sm font-medium text-black">New</span>
            <span className="text-sm font-medium text-white/65">Four growth systems, one Nexa console</span>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">What we do</p>
          <h2 className="mt-5 font-display text-4xl tracking-tighter text-white md:text-6xl">
            Four pillars. One operating system for growth.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60">
            Strategy, build, launch and optimisation under one roof, tuned for brands that need regional
            credibility and global polish.
          </p>
        </div>

        <ServiceTabs
          services={services}
          activeService={activeService}
          onChange={setActiveService}
          shouldReduceMotion={shouldReduceMotion}
        />
      </section>

      <section id="pricing" className="relative bg-black px-6 py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[46%] h-80 w-80 -translate-x-1/2 rounded-full bg-brand-accent/10 blur-[140px]"
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">Monthly partnerships</p>
          <h2 className="mt-5 font-display text-4xl tracking-tighter text-white md:text-6xl">
            Pick the engine. We drive.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60">
            Transparent monthly retainers in AED. No setup hidden fees. 3-month minimum, cancel any time
            after.
          </p>
          <div
            className="mx-auto mt-8 inline-flex rounded-full bg-white p-1 text-sm font-medium text-black"
            aria-label="Billing period"
          >
            <button
              type="button"
              aria-pressed={billingCycle === "monthly"}
              onClick={() => setBillingCycle("monthly")}
              className={`rounded-full px-4 py-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40 ${
                billingCycle === "monthly" ? "bg-black text-white" : "text-black/60 hover:text-black"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billingCycle === "annual"}
              onClick={() => setBillingCycle("annual")}
              className={`rounded-full px-4 py-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 ${
                billingCycle === "annual" ? "bg-black text-white" : "text-black/60 hover:text-black"
              }`}
            >
              Annual (save 20%)
            </button>
          </div>
        </div>

        <div className="relative mx-auto mt-16 grid max-w-6xl grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} billingCycle={billingCycle} index={index} />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-4xl text-center font-mono text-xs leading-relaxed text-white/40">
          Need something bespoke? We also build custom retainers from AED 20,000/month. - Prices excl. 5%
          VAT. Invoiced from our Abu Dhabi entity (Trade License CN-6477989), unless otherwise agreed in
          writing.
        </p>
      </section>

      <section id="about" className="relative bg-black px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="services-liquid-glass overflow-hidden rounded-[2rem] p-6 md:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-32 -top-40 h-[34rem] w-[58rem] rounded-full bg-brand-accent/8 blur-[130px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-18rem] top-[-12rem] h-[28rem] w-[38rem] rounded-full bg-brand-blue/6 blur-[150px]"
            />
            <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-black">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  About Nexa Creativity
                </div>
                <h2 className="mt-7 font-display text-4xl font-medium tracking-tighter text-white md:text-6xl">
                  Built between the UAE and Thailand.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/62">
                  Nexa Creativity was born in 2026 with operations starting in parallel in the UAE and
                  Thailand. We work across Abu Dhabi and Dubai, supported by our Thailand presence in Udon
                  Thani, helping brands launch sharper websites, search systems, AI talent and design
                  material for growth.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {businessFacts.map((fact) => (
                    <div key={fact.label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                      <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/35">{fact.label}</p>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-white">{fact.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    {
                      icon: Building2,
                      title: "Clear entity",
                      body: "UAE trade-license details are visible for client checks and invoicing.",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Privacy-ready",
                      body: "Contact forms collect only business enquiry data with consent.",
                    },
                    {
                      icon: FileText,
                      title: ".ae prepared",
                      body: "Footer disclosures, policies and direct contact channels are in place.",
                    },
                  ].map(({ icon: Icon, title, body }) => (
                    <div key={title} className="rounded-2xl border border-white/10 bg-black/35 p-5">
                      <Icon className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                      <p className="mt-4 text-sm font-semibold text-white">{title}</p>
                      <p className="mt-2 text-xs leading-relaxed text-white/45">{body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-black px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-white/[0.08] bg-[#050505] shadow-2xl shadow-black/40 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[640px] overflow-hidden lg:m-2 lg:min-h-0 lg:rounded-[1.5rem]">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={processVideo}
              autoPlay
              muted
              loop
              playsInline
            />
            <motion.div
              variants={processTextContainer}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
              className="absolute start-6 end-6 top-10 z-10 max-w-sm space-y-7 drop-shadow-[0_8px_28px_rgba(0,0,0,0.75)] sm:top-14 lg:start-12 lg:end-12 lg:top-20 xl:top-24"
            >
              <motion.div variants={heroItem} className="flex items-center gap-3">
                <img src={logoMark} alt="" className="h-7 w-7 object-contain" aria-hidden="true" />
                <span className="text-xl font-semibold tracking-tight">Nexa Creativity</span>
              </motion.div>
              <motion.div variants={heroItem}>
                <h2 className="font-display text-4xl font-medium tracking-tight">How we work</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Four phases. Six weeks to launch. Then we compound.
                </p>
              </motion.div>
              <motion.div variants={heroItem} className="space-y-2">
                <StepItem number="01" text="Discovery & strategy" active />
                <StepItem number="02" text="Brand, web, AI persona build" />
                <StepItem number="03" text="Launch & paid acceleration" />
                <StepItem number="04" text="Monthly optimisation" />
              </motion.div>
              <motion.div variants={heroItem} className="pt-2">
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-white/45">
                  Our details
                </p>
                <div className="mt-3 grid gap-2">
                  <a
                    href="https://wa.me/971502804328"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl bg-black/45 p-4 text-white backdrop-blur-md transition duration-200 ease-out hover:bg-black/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/45"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-accent transition group-hover:bg-brand-accent group-hover:text-black">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">+971 50 280 4328</span>
                      <span className="mt-0.5 block text-xs text-white/50">Call or WhatsApp</span>
                    </span>
                  </a>
                  <a
                    href="mailto:info@nexacreativity.ae"
                    className="group flex items-center gap-3 rounded-2xl bg-black/45 p-4 text-white backdrop-blur-md transition duration-200 ease-out hover:bg-black/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/45"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-accent transition group-hover:bg-brand-accent group-hover:text-black">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">info@nexacreativity.ae</span>
                      <span className="mt-0.5 block text-xs text-white/50">Briefs and client support</span>
                    </span>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="flex flex-col justify-center px-6 py-14 sm:px-8 lg:px-12 xl:px-16">
            <div className="max-w-md">
              <h2 className="font-display text-3xl font-medium tracking-tight text-white md:text-4xl">
                Tell us about your brand
              </h2>
              <p className="mt-3 text-sm text-white/40">30-second form. We reply within one business day.</p>
            </div>

            <form
              className="mt-8 max-w-md space-y-5"
              action="https://formsubmit.co/info@nexacreativity.ae"
              method="POST"
            >
              <input type="hidden" name="_subject" value="New brief from Nexa Creativity website" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value="https://nexacreativity.ae/#contact" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputGroup
                  label="First name"
                  name="first_name"
                  placeholder="First name"
                  type="text"
                  autoComplete="given-name"
                  required
                />
                <InputGroup
                  label="Last name"
                  name="last_name"
                  placeholder="Last name"
                  type="text"
                  autoComplete="family-name"
                  required
                />
              </div>
              <InputGroup
                label="Company"
                name="company"
                placeholder="Company name"
                type="text"
                autoComplete="organization"
              />
              <InputGroup
                label="Business email"
                name="email"
                placeholder="name@company.com"
                type="email"
                autoComplete="email"
                required
              />
              <InputGroup
                label="Phone / WhatsApp"
                name="phone"
                placeholder="+971 50 280 4328"
                type="tel"
                autoComplete="tel"
              />

              <div className="space-y-2">
                <label htmlFor="monthly-budget" className="text-sm font-medium text-white">
                  Monthly budget
                </label>
                <div className="relative">
                  <select
                    id="monthly-budget"
                    name="monthly_budget"
                    className="h-11 w-full appearance-none rounded-xl border-none bg-brand-gray px-4 pe-11 text-sm text-white outline-none transition placeholder:text-white/20 focus:ring-2 focus:ring-white/20"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select budget
                    </option>
                    {budgetOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <InputGroup
                label="Tell us what you need"
                name="message"
                placeholder="Website, SEO, AI influencer studio, brand identity..."
                textarea
                rows={4}
                required
              />

              <label className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-white/50">
                <input
                  type="checkbox"
                  name="privacy_consent"
                  value="Accepted"
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-brand-accent"
                />
                <span>
                  I consent to Nexa Creativity using this information to respond to my enquiry. I understand
                  this form collects business contact data and agree to the website privacy notice.
                </span>
              </label>

              <button
                type="submit"
                className="mt-4 h-14 w-full rounded-xl bg-white font-semibold text-black transition duration-200 ease-out hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 active:scale-[0.98]"
              >
                Send brief
              </button>

              <a
                href="mailto:info@nexacreativity.ae?subject=Client%20portal%20access"
                className="inline-flex text-sm text-white/40 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                Already a client? Email our team
              </a>
            </form>
          </div>
        </div>
      </section>

      <section id="privacy" className="bg-black px-6 pb-20">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-white">Privacy notice</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              We collect the business contact details submitted through this website only to respond to
              enquiries, prepare proposals and manage client communication, including through the form email
              processor used to deliver enquiries. Requests about personal data can be sent to
              info@nexacreativity.ae.
            </p>
          </div>

          <div id="terms" className="rounded-3xl border border-white/10 bg-white/[0.025] p-6">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-white">Terms note</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Prices are in AED, exclude 5% VAT, and are subject to written proposal, scope confirmation and
              UAE entity invoicing unless otherwise agreed in writing. No client work starts until commercial
              terms are agreed in writing.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-black px-6 py-14">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr_1.2fr]">
          <div>
            <a href="#" className="inline-flex items-center" aria-label="Nexa Creativity home">
              <img src={logoFull} alt="Nexa Creativity" className="h-24 w-auto object-contain md:h-28" />
            </a>
            <p className="mt-4 font-mono text-xs text-white/40">Crafted in Abu Dhabi - Thailand.</p>
          </div>

          <nav aria-label="Footer navigation" className="grid gap-3 text-sm text-white/55">
            {[
              { label: "Services", href: "#services" },
              { label: "Work", href: "#work" },
              { label: "Pricing", href: "#pricing" },
              { label: "About", href: "#about" },
              { label: "Privacy", href: "#privacy" },
              { label: "Terms", href: "#terms" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="grid gap-6 font-mono text-xs leading-relaxed text-white/40 lg:justify-self-end lg:text-end">
            <address className="not-italic">
              Abu Dhabi - Al Raha Beach
              <br />
              Nexa Marketing Operations Management
              <br />
              Trade License CN-6477989 - VAT registered
            </address>
            <div className="not-italic">
              <a href="tel:+971502804328" className="transition hover:text-white">
                +971 50 280 4328
              </a>
              <br />
              <a href="mailto:info@nexacreativity.ae" className="transition hover:text-white">
                info@nexacreativity.ae
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-6 border-t border-white/[0.08] pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 Nexa Creativity. All rights reserved.</p>
          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/40"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}

type ShinyTextProps = {
  text: string;
  accent?: string;
};

function ShinyText({ text, accent = "#22D3EE" }: ShinyTextProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.span
      className="shiny-text inline-block bg-clip-text text-transparent"
      style={{
        backgroundImage: `linear-gradient(100deg, ${accent} 0%, #ffffff 48%, #8B5CF6 100%)`,
        backgroundSize: "200% 100%",
        backgroundPosition: shouldReduceMotion ? "50% 50%" : "0% 50%",
      }}
      animate={shouldReduceMotion ? undefined : { backgroundPosition: ["0% 50%", "200% 50%"] }}
      transition={shouldReduceMotion ? undefined : { duration: 3, repeat: Infinity, ease: "linear" }}
    >
      {text}
    </motion.span>
  );
}

type NavLinkProps = {
  href: string;
  children: string;
  onClick?: () => void;
};

function NavLink({ href, children, onClick }: NavLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="rounded-full px-4 py-1.5 text-sm text-white/80 transition duration-200 ease-out hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
    >
      {children}
    </a>
  );
}

type HamburgerButtonProps = {
  open: boolean;
  onClick: () => void;
};

function HamburgerButton({ open, onClick }: HamburgerButtonProps) {
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={onClick}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0C0C0C] text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
    >
      <motion.span
        key={open ? "close" : "menu"}
        initial={{ rotate: -20, opacity: 0, scale: 0.9 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </motion.span>
    </button>
  );
}

type MobileMenuProps = {
  open: boolean;
  links: typeof navItems;
  onNavigate: (item?: (typeof navItems)[number]) => void;
};

function MobileMenu({ open, links, onNavigate }: MobileMenuProps) {
  return (
    <motion.div
      initial={false}
      animate={{ maxHeight: open ? 520 : 0, opacity: open ? 1 : 0 }}
      transition={{ duration: 0.5, ease: premiumEase }}
      className="mx-auto mt-4 max-w-7xl overflow-hidden rounded-[2rem] bg-[#0C0C0C]/95 shadow-2xl shadow-black/40 backdrop-blur-xl md:hidden"
      aria-hidden={!open}
    >
      <motion.div
        variants={{
          closed: {},
          open: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
        }}
        initial={false}
        animate={open ? "open" : "closed"}
        className="flex flex-col gap-1 p-3"
      >
        {links.map((item) => (
          <motion.div
            key={item.label}
            variants={{
              closed: { y: -8, opacity: 0 },
              open: { y: 0, opacity: 1, transition: { duration: 0.28, ease: premiumEase } },
            }}
          >
            <NavLink href={item.href} onClick={() => onNavigate(item)}>
              {item.label}
            </NavLink>
          </motion.div>
        ))}
        <motion.a
          href="#contact"
          onClick={() => onNavigate()}
          variants={{
            closed: { y: -8, opacity: 0 },
            open: { y: 0, opacity: 1, transition: { duration: 0.28, ease: premiumEase } },
          }}
          className="mt-2 flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 active:scale-[0.98]"
        >
          Book a discovery call
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

type MarqueeLogoProps = {
  name: string;
};

function MarqueeLogo({ name }: MarqueeLogoProps) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="flex shrink-0 items-center">
      <span className="liquid-glass flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold text-white">
        {initials}
      </span>
      <span className="ms-3 whitespace-nowrap text-base font-medium text-white/90">{name}</span>
    </div>
  );
}

type PillarCardProps = {
  icon: LucideIcon;
  iconClass?: string;
  title: ServiceTitle;
  eyebrow: string;
  metric: string;
  metricLabel: string;
  body: string;
};

type ServiceTabsProps = {
  services: readonly PillarCardProps[];
  activeService: ServiceTitle;
  onChange: (title: ServiceTitle) => void;
  shouldReduceMotion: boolean | null;
};

function ServiceTabs({ services, activeService, onChange, shouldReduceMotion }: ServiceTabsProps) {
  const active = services.find((service) => service.title === activeService) ?? services[0];
  const ActiveIcon = active.icon;
  const activeBullets = getServiceBullets(active.title);
  const activeDetails = getServiceDetails(active.title);
  const activeVisual = serviceVisuals[active.title];

  return (
    <div className="mx-auto mt-14 max-w-7xl">
      <div className="services-liquid-glass mx-auto grid max-w-5xl grid-cols-2 gap-2 rounded-2xl p-2 lg:grid-cols-4">
        {services.map((service) => {
          const Icon = service.icon;
          const activeTab = service.title === active.title;

          return (
            <button
              key={service.title}
              type="button"
              onClick={() => onChange(service.title)}
              className={`group flex min-h-[86px] items-center gap-3 rounded-xl px-3 py-3 text-left transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/45 sm:px-4 ${
                activeTab ? "bg-white text-black" : "text-white/62 hover:bg-white/[0.06] hover:text-white"
              }`}
              aria-pressed={activeTab}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition ${
                  activeTab
                    ? "bg-black text-white"
                    : "bg-white/[0.06] text-white/60 group-hover:text-brand-accent"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{service.title}</span>
                <span className={`mt-0.5 block text-xs ${activeTab ? "text-black/55" : "text-white/38"}`}>
                  {service.eyebrow}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={active.title}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: premiumEase }}
        className="services-liquid-glass relative mt-8 overflow-hidden rounded-[2rem] p-5 md:p-8 lg:p-10"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.18),transparent_58%)]"
        />
        <div className="relative grid gap-7 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                <ActiveIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-white/45">{active.eyebrow}</p>
            </div>
            <h3 className="mt-7 font-display text-4xl font-medium tracking-tighter text-white md:text-6xl">
              {active.title}
            </h3>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/62">{active.body}</p>
            <div className="mt-8 grid gap-3">
              {activeBullets.map((bullet) => (
                <div key={bullet} className="flex items-center gap-3 text-sm text-white/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
                  {bullet}
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/45 p-3 shadow-2xl shadow-black/35 md:p-4">
            <div className="relative overflow-hidden rounded-[1.35rem] border border-white/10 bg-black/60">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_14%,rgba(34,211,238,0.18),transparent_42%)]" />
              <motion.img
                key={activeVisual}
                src={activeVisual}
                alt={`${active.title} visual`}
                className="relative z-[1] aspect-[16/10] h-auto w-full object-contain p-2 md:p-3"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: premiumEase }}
              />
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-[0.75fr_1.25fr]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/35">{active.metricLabel}</p>
                <p className="mt-4 font-display text-5xl font-medium tracking-tighter text-white md:text-6xl">
                  {active.metric}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/48">{activeDetails.summary}</p>
              </div>

              <div className="grid gap-3">
                {activeDetails.cards.map((card) => (
                  <div key={card.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-white">{card.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-white/45">{card.body}</p>
                      </div>
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-accent" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function getServiceBullets(title: ServiceTitle) {
  const bullets: Record<ServiceTitle, string[]> = {
    "Web Development": [
      "Conversion-ready frontends",
      "CMS and commerce architecture",
      "GA4, pixels and Tag Manager",
    ],
    SEO: ["Technical SEO audits", "Local UAE schema", "Content engines and reporting"],
    "AI Influencers": [
      "Dedicated AI personas",
      "Ad images and vertical videos",
      "Meta, TikTok and Snap-ready creative",
    ],
    Design: ["Identity and motion kits", "Social-first design systems", "Packaging and campaign creative"],
  };

  return bullets[title];
}

function getServiceDetails(title: ServiceTitle) {
  const details: Record<
    ServiceTitle,
    {
      summary: string;
      cards: Array<{ title: string; body: string }>;
    }
  > = {
    "Web Development": {
      summary: "Interfaces, CMS flows and tracking shipped as one clean product system.",
      cards: [
        {
          title: "Performance build",
          body: "Lean components, fast pages and responsive layouts prepared for real campaigns.",
        },
        {
          title: "Launch stack",
          body: "CMS, forms, analytics, pixels and deployment checks connected before handoff.",
        },
      ],
    },
    SEO: {
      summary: "Technical clarity, keyword intent and local signals built into a monthly engine.",
      cards: [
        {
          title: "Keyword architecture",
          body: "Arabic and English clusters mapped to services, locations and commercial intent.",
        },
        {
          title: "Compounding content",
          body: "Reports, fixes and article production designed to grow search visibility over time.",
        },
      ],
    },
    "AI Influencers": {
      summary: "AI talent, product scenes and vertical creative produced without studio overhead.",
      cards: [
        {
          title: "Persona system",
          body: "Consistent AI faces, outfits, poses and visual worlds for repeatable brand use.",
        },
        {
          title: "Ad-ready output",
          body: "Product posts, story frames, reels and testable variants for paid social.",
        },
      ],
    },
    Design: {
      summary: "Brand assets, icon kits and content templates shaped into a usable creative library.",
      cards: [
        {
          title: "Identity kit",
          body: "Logo rules, type, color, icons and presentation materials built for daily use.",
        },
        {
          title: "Campaign material",
          body: "Social layouts, packaging directions and motion frames with consistent art direction.",
        },
      ],
    },
  };

  return details[title];
}

function PillarCard({ icon: Icon, iconClass = "text-brand-accent", title, body }: PillarCardProps) {
  return (
    <motion.article
      variants={cardReveal}
      className="group flex h-72 flex-col justify-between rounded-2xl border border-white/[0.05] bg-brand-gray p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
    >
      <Icon className={`h-7 w-7 ${iconClass}`} aria-hidden="true" />
      <div>
        <h3 className="text-xl font-medium tracking-tight text-white">{title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-white/60">{body}</p>
      </div>
    </motion.article>
  );
}

type PricingFeature = {
  text: string;
  emphasis?: boolean;
};

function formatAED(value: number) {
  return `AED ${Math.round(value).toLocaleString("en-US")}`;
}

type PricingCardProps = {
  tier: string;
  number: string;
  name: string;
  basePrice: number;
  tagline: string;
  features: PricingFeature[];
  cta: string;
  featured?: boolean;
  summit?: boolean;
  billingCycle?: BillingCycle;
  index?: number;
};

function PricingCard({
  tier,
  number,
  name,
  basePrice,
  tagline,
  features,
  cta,
  featured = false,
  summit = false,
  billingCycle = "monthly",
  index = 0,
}: PricingCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const discountedMonthly = basePrice * (1 - annualDiscount);
  const displayPrice = formatAED(billingCycle === "annual" ? discountedMonthly : basePrice);
  const annualTotal = formatAED(discountedMonthly * 12);
  const cardClass = featured
    ? "bg-white text-black border border-white shadow-2xl shadow-brand-accent/10 lg:-translate-y-4 lg:scale-[1.03]"
    : summit
      ? "border border-transparent bg-[linear-gradient(#0B0B0D,#0B0B0D)_padding-box,linear-gradient(135deg,#22D3EE,#2563EB_46%,#8B5CF6)_border-box] text-white shadow-2xl shadow-brand-accent/10"
      : "bg-brand-gray text-white border border-white/[0.08]";
  const circleClass = featured
    ? "bg-black text-white"
    : summit
      ? "bg-[linear-gradient(135deg,#22D3EE,#2563EB,#8B5CF6)] text-white"
      : "bg-white/10 text-white/50";
  const tagClass = featured ? "text-black/50" : "text-white/40";
  const mutedClass = featured ? "text-black/60" : "text-white/60";
  const monthlyClass = featured ? "text-black/40" : "text-white/40";
  const featureClass = featured ? "text-black/70" : "text-white/70";
  const iconClass = featured ? "text-brand-accent" : "text-brand-accent";
  const buttonClass = featured
    ? "bg-black text-white hover:bg-brand-gray"
    : summit
      ? "relative overflow-hidden border border-white/15 text-white hover:bg-white/5 before:absolute before:right-0 before:top-0 before:h-4 before:w-4 before:rounded-bl-xl before:bg-brand-accent before:content-['']"
      : "border border-white/15 text-white hover:bg-white/5";

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: shouldReduceMotion ? 0 : index * 0.12, duration: 0.6, ease: premiumEase }}
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-8 transition-all duration-500 ${cardClass}`}
    >
      {featured ? (
        <div className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-[linear-gradient(100deg,#22D3EE_0%,#2563EB_46%,#8B5CF6_100%)] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
          Most popular
        </div>
      ) : null}
      {summit ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-brand-accent-2/25 blur-[86px]"
          />
          <div className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-md">
            Elite access
          </div>
        </>
      ) : null}

      <div className="flex items-center justify-between pt-2">
        <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm ${circleClass}`}>
          {number}
        </span>
        <span className={`text-xs uppercase tracking-widest ${tagClass}`}>{tier}</span>
      </div>

      <h3 className="mt-8 font-display text-3xl font-medium tracking-tight">{name}</h3>
      <div className="mt-6">
        <span className="text-5xl font-medium tracking-tighter">{displayPrice}</span>
        <span className={`ms-2 text-sm ${monthlyClass}`}>/month</span>
      </div>
      <p className={`mt-2 min-h-4 text-xs ${monthlyClass}`}>
        {billingCycle === "annual"
          ? `${annualTotal} billed annually, excl. 5% VAT`
          : "Billed monthly, excl. 5% VAT"}
      </p>
      <p className={`mt-5 text-sm leading-relaxed ${mutedClass}`}>{tagline}</p>

      <ul className={`my-8 space-y-3 text-sm ${featureClass}`}>
        {features.map((feature) => (
          <li key={feature.text} className="flex gap-3">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
            <span className={feature.emphasis ? "font-semibold" : undefined}>{feature.text}</span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`mt-auto inline-flex h-12 w-full items-center justify-center rounded-xl text-sm font-medium transition duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 active:scale-[0.98] ${buttonClass}`}
      >
        {cta}
        {featured ? <ArrowRight className="ms-2 h-4 w-4" aria-hidden="true" /> : null}
      </a>
    </motion.article>
  );
}

type StepItemProps = {
  number: string;
  text: string;
  active?: boolean;
};

function StepItem({ number, text, active = false }: StepItemProps) {
  return (
    <div
      className={`flex items-center gap-4 rounded-2xl p-4 text-sm transition ${
        active ? "border border-white bg-white text-black" : "border-none bg-brand-gray text-white"
      }`}
    >
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs ${
          active ? "bg-black text-white" : "bg-white/10 text-white/40"
        }`}
      >
        {number}
      </span>
      <span className="font-medium">{text}</span>
    </div>
  );
}

type InputGroupProps = {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
  rows?: number;
  autoComplete?: string;
  required?: boolean;
};

function InputGroup({
  label,
  name,
  placeholder,
  type = "text",
  textarea = false,
  rows = 4,
  autoComplete,
  required = false,
}: InputGroupProps) {
  const id = useId();
  const sharedClass =
    "w-full rounded-xl border-none bg-brand-gray px-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:ring-2 focus:ring-white/20";

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-white">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          placeholder={placeholder}
          required={required}
          className={`${sharedClass} min-h-32 resize-none py-3`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          className={`${sharedClass} h-11`}
        />
      )}
    </div>
  );
}
