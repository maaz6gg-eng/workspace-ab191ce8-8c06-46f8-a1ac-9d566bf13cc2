'use client'

import { useState, useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { useTheme } from "next-themes"
import {
  Mic, FileText, Users, Zap, ArrowRight, CheckCircle2,
  Play, Star, Shield, Clock, MessageSquare, BarChart3,
  Sparkles, Bot, Send, Menu, X, Moon, Sun, ChevronRight,
  Headphones, Globe, Timer, ListChecks, UserCheck,
  Mail, Calendar, Video, Phone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/* ───────── Animated Section Wrapper ───────── */
function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ───────── Navbar ───────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Using useInsertionEffect pattern for mount detection to avoid cascading renders
  const hasMounted = useRef(false)
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true
      requestAnimationFrame(() => setMounted(true))
    }
  }, [])
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handler)
    return () => window.removeEventListener("scroll", handler)
  }, [])

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Meet<span className="text-emerald-500">Flow</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          )}
          <Button variant="ghost" size="sm">Sign In</Button>
          <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-5">
            Get Started Free
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border"
        >
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Separator />
            <Button variant="ghost" size="sm" className="justify-start">Sign In</Button>
            <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full">
              Get Started Free
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}

/* ───────── Hero Section ───────── */
function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-40 -right-40 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              AI-Powered Meeting Intelligence
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] max-w-5xl"
          >
            Never Miss a{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent">
                Meeting Action
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 8.5C50 3 100 3 150 6.5C200 10 250 10 298 4.5" stroke="url(#underline-gradient)" strokeWidth="3" strokeLinecap="round" />
                <defs>
                  <linearGradient id="underline-gradient" x1="0" y1="0" x2="300" y2="0">
                    <stop stopColor="#34d399" />
                    <stop offset="1" stopColor="#14b8a6" />
                  </linearGradient>
                </defs>
              </svg>
            </span>{" "}
            Again
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            MeetFlow AI auto-transcribes your meetings, extracts action items, assigns owners, and sends smart follow-ups — so you can focus on the conversation, not the notes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-8 h-12 text-base font-semibold shadow-lg shadow-emerald-500/25">
              Start Free Trial
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base font-medium group">
              <Play className="w-4 h-4 mr-2 group-hover:text-emerald-500 transition-colors" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 flex flex-col items-center gap-3"
          >
            <div className="flex -space-x-2">
              {[
                "bg-gradient-to-br from-rose-400 to-rose-500",
                "bg-gradient-to-br from-sky-400 to-sky-500",
                "bg-gradient-to-br from-amber-400 to-amber-500",
                "bg-gradient-to-br from-violet-400 to-violet-500",
                "bg-gradient-to-br from-emerald-400 to-emerald-500",
              ].map((bg, i) => (
                <div key={i} className={`w-9 h-9 rounded-full ${bg} border-2 border-background flex items-center justify-center text-white text-xs font-bold`}>
                  {["S", "M", "A", "J", "K"][i]}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span>Trusted by <strong className="text-foreground">12,000+</strong> teams worldwide</span>
            </div>
          </motion.div>

          {/* Hero Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 w-full max-w-5xl"
          >
            <div className="relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm shadow-2xl overflow-hidden">
              {/* Top Bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 rounded-md bg-muted text-xs text-muted-foreground font-mono">
                    meetflow.ai/dashboard
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {/* Transcript Panel */}
                <div className="md:col-span-2 space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-sm font-semibold text-emerald-500">LIVE TRANSCRIPTION</span>
                    <Badge variant="secondary" className="ml-auto text-xs">00:34:12</Badge>
                  </div>
                  {[
                    { name: "Sarah", color: "text-sky-400", time: "12:03", text: "I think we should prioritize the mobile redesign for Q3. The user feedback has been really clear about navigation issues." },
                    { name: "Mike", color: "text-amber-400", time: "12:15", text: "Agreed. I'll take ownership of the wireframes and have them ready by Friday." },
                    { name: "Sarah", color: "text-sky-400", time: "12:22", text: "Perfect. Let's also loop in design team for the review session next Wednesday." },
                  ].map((msg, i) => (
                    <div key={i} className="flex gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <div className="flex flex-col items-center gap-1">
                        <span className={`text-xs font-bold ${msg.color}`}>{msg.name}</span>
                        <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                      </div>
                      <p className="text-sm text-foreground/90 leading-relaxed">{msg.text}</p>
                    </div>
                  ))}
                </div>

                {/* Action Items Panel */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <ListChecks className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm font-semibold">ACTION ITEMS</span>
                  </div>
                  {[
                    { text: "Create mobile wireframes", owner: "Mike", due: "Fri", done: false },
                    { text: "Schedule design review", owner: "Sarah", due: "Wed", done: false },
                    { text: "Share user feedback report", owner: "Alex", due: "Thu", done: true },
                  ].map((item, i) => (
                    <div key={i} className={`flex items-start gap-2.5 p-3 rounded-lg border ${item.done ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-card border-border'}`}>
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${item.done ? 'text-emerald-500' : 'text-muted-foreground/30'}`} />
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${item.done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>{item.text}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{item.owner}</span>
                          <span className="text-[10px] text-muted-foreground">Due: {item.due}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ───────── Integrations Bar ───────── */
function IntegrationsBar() {
  const integrations = [
    { name: "Zoom", icon: Video },
    { name: "Teams", icon: MessageSquare },
    { name: "Google Meet", icon: Video },
    { name: "Slack", icon: MessageSquare },
    { name: "Notion", icon: FileText },
    { name: "Jira", icon: ListChecks },
    { name: "Calendar", icon: Calendar },
  ]
  return (
    <AnimatedSection className="py-12 border-y border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">Seamlessly integrates with your favorite tools</p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {integrations.map((int) => (
            <div key={int.name} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
              <int.icon className="w-5 h-5 group-hover:text-emerald-500 transition-colors" />
              <span className="text-sm font-medium">{int.name}</span>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ───────── Features Section ───────── */
function FeaturesSection() {
  const features = [
    {
      icon: Mic,
      title: "Real-Time Transcription",
      description: "AI-powered transcription captures every word as it's spoken, with speaker identification and 99.2% accuracy across 40+ languages.",
      color: "from-emerald-400 to-emerald-600",
    },
    {
      icon: ListChecks,
      title: "Smart Action Items",
      description: "Automatically detects commitments, decisions, and tasks from conversation context — no more manual note-taking or missed follow-ups.",
      color: "from-teal-400 to-teal-600",
    },
    {
      icon: UserCheck,
      title: "Owner Assignment",
      description: "Intelligently assigns action items to the right team member based on conversational cues, with automatic reminders and deadline tracking.",
      color: "from-sky-400 to-sky-600",
    },
    {
      icon: Send,
      title: "Auto Follow-Ups",
      description: "Sends beautifully formatted meeting summaries and action item digests to all participants within minutes of the meeting ending.",
      color: "from-violet-400 to-violet-600",
    },
    {
      icon: BarChart3,
      title: "Meeting Analytics",
      description: "Track meeting efficiency, speaking time distribution, action item completion rates, and identify patterns that drain productivity.",
      color: "from-amber-400 to-amber-600",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 Type II certified with end-to-end encryption, custom data retention policies, and SSO/SAML integration for team management.",
      color: "from-rose-400 to-rose-600",
    },
  ]

  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-medium border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            FEATURES
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Run Better Meetings
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From transcription to follow-up, MeetFlow AI handles the entire meeting lifecycle so your team stays aligned and productive.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.title} delay={i * 0.1}>
              <Card className="h-full border-border/50 hover:border-emerald-500/30 transition-all duration-300 group bg-card/50 backdrop-blur-sm hover:shadow-lg hover:shadow-emerald-500/5">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── How It Works ───────── */
function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      icon: Calendar,
      title: "Connect Your Calendar",
      description: "Link MeetFlow AI to your Google Calendar, Outlook, or Zoom account. It automatically detects upcoming meetings and joins them on your behalf — no manual setup required.",
    },
    {
      step: "02",
      icon: Bot,
      title: "AI Joins & Transcribes",
      description: "Our AI bot joins your meeting silently, transcribing everything in real-time with speaker diarization. It understands context, jargon, and even accented speech with 99.2% accuracy.",
    },
    {
      step: "03",
      icon: Sparkles,
      title: "Get Smart Summaries",
      description: "Within minutes of the meeting ending, receive an AI-generated summary with key decisions, extracted action items, assigned owners, and deadlines — all delivered to your inbox and connected tools.",
    },
  ]

  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-muted/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-medium border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            HOW IT WORKS
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Three Steps to{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Meeting Mastery
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Set up once, benefit forever. MeetFlow AI runs on autopilot so you never have to take meeting notes again.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <AnimatedSection key={step.step} delay={i * 0.15}>
              <div className="relative text-center">
                {/* Connector Line (hidden on mobile) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px border-t-2 border-dashed border-emerald-500/30" />
                )}
                <div className="relative z-10">
                  <div className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                    <step.icon className="w-14 h-14 text-emerald-500" />
                  </div>
                  <span className="text-5xl font-black text-emerald-500/10 absolute top-2 left-1/2 -translate-x-1/2 select-none">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Pricing Section ───────── */
function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "",
      description: "Perfect for individuals who want to try AI meeting notes",
      features: [
        "5 meetings per month",
        "Real-time transcription",
        "Basic action items",
        "Email summaries",
        "7-day history",
      ],
      cta: "Start Free",
      popular: false,
    },
    {
      name: "Pro",
      price: "$19",
      period: "/mo per user",
      description: "For professionals and small teams who live in meetings",
      features: [
        "Unlimited meetings",
        "Advanced AI summaries",
        "Smart owner assignment",
        "Slack & Notion integration",
        "Custom vocabulary",
        "90-day history",
        "Meeting analytics",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For organizations with advanced security and compliance needs",
      features: [
        "Everything in Pro",
        "SSO / SAML",
        "Custom data retention",
        "Dedicated support",
        "API access",
        "Unlimited history",
        "Admin dashboard",
        "SOC 2 compliance",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-medium border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            PRICING
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Simple, Transparent{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Start free and scale as your team grows. No hidden fees, no surprises.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 0.1}>
              <Card className={`h-full relative flex flex-col ${
                plan.popular
                  ? "border-emerald-500/50 shadow-lg shadow-emerald-500/10 bg-card"
                  : "border-border/50 bg-card/50 backdrop-blur-sm"
              }`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-emerald-500 text-white hover:bg-emerald-600 px-3 py-0.5">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  <CardDescription className="text-sm">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-sm text-muted-foreground ml-1">{plan.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className={`w-full rounded-full ${
                      plan.popular
                        ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25"
                        : ""
                    }`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Stats Section ───────── */
function StatsSection() {
  const stats = [
    { value: "12,000+", label: "Teams Active", icon: Users },
    { value: "2.4M", label: "Meetings Processed", icon: Video },
    { value: "99.2%", label: "Transcription Accuracy", icon: Target },
    { value: "3.2hrs", label: "Saved Per Week", icon: Clock },
  ]

  return (
    <AnimatedSection className="py-20 bg-muted/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-6 h-6 text-emerald-500 mx-auto mb-3" />
              <div className="text-3xl sm:text-4xl font-bold tracking-tight">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

function Target(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}

/* ───────── Testimonials ───────── */
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Jessica Chen",
      role: "VP of Engineering, Stackline",
      quote: "MeetFlow AI has completely transformed how we run standups and sprint reviews. Action items actually get done now because nothing falls through the cracks.",
      avatar: "JC",
      color: "from-sky-400 to-sky-600",
      rating: 5,
    },
    {
      name: "Marcus Johnson",
      role: "Product Lead, Finova",
      quote: "We went from spending 30 minutes after every meeting writing follow-ups to zero. The AI summaries are eerily accurate — it even catches things I missed.",
      avatar: "MJ",
      color: "from-amber-400 to-amber-600",
      rating: 5,
    },
    {
      name: "Priya Patel",
      role: "CEO, GrowthHive",
      quote: "As a founder in back-to-back investor meetings, MeetFlow is a lifesaver. I can focus on the conversation knowing every detail and action item is captured.",
      avatar: "PP",
      color: "from-emerald-400 to-emerald-600",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-medium border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            TESTIMONIALS
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Loved by{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Teams Everywhere
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            See why thousands of teams trust MeetFlow AI to make every meeting count.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1}>
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:border-emerald-500/20 transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold`}>
                      {t.avatar}
                    </div>
                    <div>
                      <CardTitle className="text-sm font-semibold">{t.name}</CardTitle>
                      <CardDescription className="text-xs">{t.role}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── FAQ Section ───────── */
function FAQSection() {
  const faqs = [
    {
      q: "How accurate is the transcription?",
      a: "Our AI achieves 99.2% accuracy across 40+ languages, even with accented speech and industry jargon. You can also add custom vocabulary for technical terms specific to your team.",
    },
    {
      q: "Does MeetFlow AI work with Zoom, Teams, and Google Meet?",
      a: "Yes! MeetFlow AI integrates natively with Zoom, Microsoft Teams, Google Meet, and Webex. It also works with any platform via our browser extension that captures system audio.",
    },
    {
      q: "Is my meeting data secure?",
      a: "Absolutely. We are SOC 2 Type II certified with end-to-end encryption for all data in transit and at rest. Enterprise plans include custom data retention policies and regional data residency options.",
    },
    {
      q: "Can I customize the follow-up emails?",
      a: "Yes, you can customize templates, choose which sections to include (summary, action items, decisions, etc.), and configure delivery timing. Teams can set up shared templates for consistency.",
    },
    {
      q: "What happens if the AI misses an action item?",
      a: "You can easily edit the AI-generated summary and add missed items manually. The AI learns from your corrections over time, continuously improving its detection accuracy for your team's communication style.",
    },
  ]

  return (
    <section className="py-24 sm:py-32 bg-muted/30 border-y border-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-medium border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            FAQ
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
        </AnimatedSection>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <AnimatedSection key={i} delay={i * 0.05}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── CTA Section ───────── */
function CTASection() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl" />
      </div>

      <AnimatedSection className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
          Ready to{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Transform Your Meetings?
          </span>
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Join 12,000+ teams who&apos;ve already made their meetings more productive. Start free — no credit card required.
        </p>

        {/* Email Signup */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your work email"
            className="h-12 rounded-full px-5 bg-card border-border/50"
          />
          <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-8 h-12 font-semibold shadow-lg shadow-emerald-500/25 whitespace-nowrap">
            Get Started
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Free forever for 5 meetings/month. No credit card required.
        </p>
      </AnimatedSection>
    </section>
  )
}

/* ───────── Footer ───────── */
function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <Mic className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                Meet<span className="text-emerald-500">Flow</span>
              </span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The AI meeting copilot that keeps your team aligned and productive.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Product</h4>
            <ul className="space-y-2.5">
              {["Features", "Pricing", "Integrations", "Changelog", "API"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5">
              {["About", "Blog", "Careers", "Press", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {["Privacy", "Terms", "Security", "GDPR", "DPA"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} MeetFlow AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <a key={social} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ───────── Main Page ───────── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <IntegrationsBar />
        <FeaturesSection />
        <HowItWorksSection />
        <StatsSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
