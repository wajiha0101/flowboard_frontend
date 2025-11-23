"use client"

import "../assets/style.css";

import { GrainOverlay } from "../components/grain-overlay"
import { MagneticButton } from "../components/magnetic-button"
import { CheckCircle, Users, Zap, BarChart3, ArrowRight, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"

import { useNavigate } from "react-router-dom";


export default function Home() {
    const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <main className="relative min-h-screen w-full bg-background">

      <GrainOverlay />

      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">


        <div className="mx-auto max-w-7xl px-6 py-4 md:px-12">
          <div className="flex items-center justify-between">
            <button
              onClick={() => scrollToSection("hero")}
              className="flex items-center gap-3 transition-transform hover:scale-105"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-sans text-xl font-bold text-foreground">FlowBoard</span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-12 md:flex">
              {[
                { label: "Features", id: "features" },
                { label: "Why Us", id: "why-us" },
                { label: "Pricing", id: "pricing" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="group relative font-sans text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </div>

<div className="hidden items-center gap-4 md:flex">
 <button
  onClick={() => navigate("/Signup")}
  className="font-sans text-sm font-medium text-foreground transition-colors hover:text-primary"
>
  Sign In
</button>
<MagneticButton
  variant="primary"
  className="px-6 py-2.5 text-sm rounded-full font-semibold shadow hover:shadow-md transition-all duration-300"
  onClick={() => navigate("/login")}
>
 Log in
</MagneticButton>

</div>


            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden" aria-label="Toggle menu">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="absolute left-0 right-0 top-full border-b border-border bg-background/95 backdrop-blur-md md:hidden">
              <div className="flex flex-col gap-4 px-6 py-4">
                {[
                  { label: "Features", id: "features" },
                  { label: "Why Us", id: "why-us" },
                  { label: "Pricing", id: "pricing" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left font-sans text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </button>
                ))}
                <MagneticButton variant="primary" size="sm" className="w-full">
                  Get Started
                </MagneticButton>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
     <section
  id="hero"
  className="relative min-h-screen w-full overflow-hidden pt-20"
>
  {/* Persistent vertical pink gradient behind hero + navbar */}
  <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#ec4899] via-[#f9a8d4] to-transparent pointer-events-none" />

  {/* Top-right glow accent */}
  <div className="absolute top-0 right-0 h-[28rem] w-[28rem] bg-gradient-to-l from-[#f9a8d4]/40 to-transparent blur-3xl z-[1]" />

  {/* Hero content (above gradient) */}
  <div className="relative z-[2] mx-auto max-w-7xl px-6 py-20 md:px-12 lg:py-32">
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
      <div className="flex flex-col justify-center">
        <div className="mb-6 inline-block w-fit rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 backdrop-blur-sm">
          <p className="font-mono text-xs font-semibold text-white">✨ Transform Your Workflow</p>
        </div>

        <h1 className="mb-6 font-sans text-5xl font-bold leading-tight text-foreground md:text-6xl lg:text-7xl">
          <span className="text-pretty">
            Seamless Team
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Collaboration
            </span>
          </span>
        </h1>

        <p className="mb-8 max-w-2xl font-sans text-lg leading-relaxed text-foreground/70 md:text-xl">
          FlowBoard streamlines task management and team collaboration with intuitive design,
          powerful workflows, and real-time updates—everything your team needs to succeed.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <MagneticButton size="lg" variant="primary">
            Start Free Trial
          </MagneticButton>
          <button className="group flex items-center gap-2 font-sans text-sm font-semibold text-black transition-colors hover:text-primary">
            Watch Demo
            <ArrowRight className="h-4 w-4 text-black transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <div>
            <p className="font-sans text-3xl font-bold text-foreground">10K+</p>
            <p className="font-sans text-sm text-foreground/60">Teams Collaborating</p>
          </div>
          <div>
            <p className="font-sans text-3xl font-bold text-foreground">500+</p>
            <p className="font-sans text-sm text-foreground/60">Tasks Completed Daily</p>
          </div>
        </div>
      </div>

      {/* Right-side illustration */}
      <div className="relative hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent blur-2xl" />
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-secondary/20 p-6 shadow-xl">
          <div className="space-y-4">
            <div className="h-3 w-20 rounded bg-primary/30" />
<div className="grid grid-cols-3 gap-2">
  {[
    { title: "Design UI Mockups", status: "To-Do", color: "bg-yellow-200/70" },
    { title: "Fix Login Issue", status: "In Progress", color: "bg-blue-200/70" },
    { title: "Prepare Sprint Tasks", status: "Done", color: "bg-green-200/70" },
    { title: "Update Dashboard Layout", status: "To-Do", color: "bg-yellow-200/70" },
    { title: "Review Pull Requests", status: "In Progress", color: "bg-blue-200/70" },
    { title: "Optimize Database Queries", status: "Done", color: "bg-green-200/70" },
    { title: "Create New Project Board", status: "To-Do", color: "bg-yellow-200/70" },
    { title: "Implement Notification System", status: "In Progress", color: "bg-blue-200/70" },
    { title: "Finalize API Endpoints", status: "Done", color: "bg-green-200/70" },
  ].map((task, i) => (
    <div key={i} className="h-24">
      <div className="h-full w-full p-3 rounded-lg border border-black/10 bg-white/40 backdrop-blur-md shadow-sm flex flex-col">

        {/* Title */}
        <p className="text-[11px] font-semibold text-black/80 leading-tight min-h-[34px]">
          {task.title}
        </p>

        {/* Status + Avatar */}
        <div className="mt-auto flex items-center justify-between">
          <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium text-black/70 ${task.color}`}>
            {task.status}
          </span>

          <div className="h-5 w-5 rounded-full bg-black/20" />
        </div>

      </div>
    </div>
  ))}
</div>

          </div>
        </div>
      </div>
    </div>
  </div>
</section>



      {/* Features Section */}
      <section id="features" className="relative w-full border-t border-border bg-background py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-sans text-4xl font-bold text-foreground md:text-5xl">
              <span className="text-pretty text-black">Powerful Features for Modern Teams</span>
            </h2>
            <p className="mx-auto max-w-2xl font-sans text-lg text-foreground/70">
              Everything you need to manage tasks, collaborate, and deliver projects on time.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-black">
            {[
              {
                icon: CheckCircle,
                title: "Task Management",
                description: "Create, assign, and track tasks with ease",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description: "Real-time updates and seamless communication",
              },
              {
                icon: BarChart3,
                title: "Analytics & Insights",
                description: "Track progress with detailed visualizations",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Optimized performance for your workflow",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="mb-4 inline-block rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-sans text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="font-sans text-sm text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="relative w-full bg-gradient-to-br from-secondary/30 to-background py-20 md:py-32">
        <div className="absolute left-0 top-1/2 h-96 w-96 bg-gradient-to-r from-primary/10 to-transparent blur-3xl" />

        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            <div className="relative hidden lg:block">
              <div className="sticky top-32 space-y-6">
                {[
                  { title: "Easy to Use", value: "Setup in minutes" },
                  { title: "Secure", value: "Enterprise-grade security" },
                  { title: "Scalable", value: "Grow without limits" },
                ].map((item, index) => (
                  <div key={index} className="rounded-lg border border-border bg-card p-4 backdrop-blur-sm">
                    <p className="font-sans text-sm font-semibold text-black">{item.title}</p>

                    <p className="font-sans text-sm text-foreground/70">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="mb-6 font-sans text-4xl font-bold leading-tight text-foreground md:text-5xl">
                <span className="text-pretty text-black">Why Choose FlowBoard?</span>
              </h2>

              <div className="space-y-6">
                {[
                  {
                    title: "Role-Based Access",
                    description:
                      "Managers and employees have tailored interfaces and permissions for their specific needs.",
                  },
                  {
                    title: "Real-Time Collaboration",
                    description: "Instant updates keep everyone in sync without page refreshes or delays.",
                  },
                  {
                    title: "Advanced Analytics",
                    description: "Visualize task completion statistics and team productivity with detailed charts.",
                  },
                  {
                    title: "Dark & Light Themes",
                    description: "Comfortable viewing in any environment with our professional theme system.",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-sans font-semibold text-foreground">{item.title}</h3>
                      <p className="font-sans text-sm text-foreground/70">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <MagneticButton variant="primary" size="lg" className="mt-8 w-fit">
                Explore Features
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative w-full border-t border-border bg-background py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-sans text-4xl font-bold text-foreground md:text-5xl">
              <span className="text-pretty text-black">Simple, Transparent Pricing</span>
            </h2>
            <p className="mx-auto max-w-2xl font-sans text-lg text-foreground/70">
              Choose the plan that works best for your team.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 text-black">
            {[
              {
                name: "Starter",
                price: "Free",
                description: "Perfect for small teams",
                features: ["Up to 10 tasks", "5 team members", "Basic analytics", "Email support"],
              },
              {
                name: "Professional",
                price: "$29",
                period: "/month",
                description: "For growing teams",
                features: [
                  "Unlimited tasks",
                  "Unlimited members",
                  "Advanced analytics",
                  "Priority support",
                  "Dark mode",
                ],
                highlighted: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                description: "For large organizations",
                features: [
                  "Everything in Professional",
                  "Advanced security",
                  "Custom integrations",
                  "Dedicated support",
                ],
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-xl border transition-all duration-300 ${
                  plan.highlighted
                    ? "border-primary bg-gradient-to-br from-primary/10 to-accent/5 shadow-lg shadow-primary/20"
                    : "border-border bg-card hover:border-primary/30"
                } p-8`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-1">
                    <span className="font-mono text-xs font-semibold text-white">Most Popular</span>
                  </div>
                )}

                <h3 className="mb-2 font-sans text-2xl font-bold text-foreground">{plan.name}</h3>
                <p className="mb-6 font-sans text-sm text-foreground/70">{plan.description}</p>

                <div className="mb-6">
                  <p className="font-sans text-4xl font-bold text-foreground">{plan.price}</p>
                  {plan.period && <p className="font-sans text-sm text-foreground/60">{plan.period}</p>}
                </div>

                <MagneticButton variant={plan.highlighted ? "primary" : "secondary"} size="sm" className="mb-8 w-full">
                  Get Started
                </MagneticButton>

                <div className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="font-sans text-sm text-foreground/80">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative w-full border-t border-border bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 py-20 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-12">
          <h2 className="mb-6 font-sans text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-pretty text-black" >Ready to Transform Your Team's Productivity?</span>
          </h2>
          <p className="mb-8 font-sans text-lg text-foreground/70">
            Join thousands of teams already using FlowBoard to streamline their workflows and deliver amazing results.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-4">
            <MagneticButton size="lg" variant="primary">
              Start Free Trial
            </MagneticButton>
            <button className="rounded-lg border-2 border-black px-6 py-3 font-sans font-semibold text-black transition-all hover:bg-primary/10 hover:text-primary">
  Schedule Demo
</button>

          </div>
        </div>
      </section>

      {/* Footer */}
 <footer
  style={{
    borderTop: "1px solid #fbcfe8", // soft border
    background: "#fff5f7", // light pink background
    color: "#111111",
    padding: "3.5rem 0", // thinner footer (was 6rem)
    marginTop: "0",
    fontFamily: "Inter, system-ui, sans-serif",
    textAlign: "center",
  }}
>
  <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 3rem" }}>
    {/* Logo + tagline */}
    <div style={{ marginBottom: "2.5rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "0.8rem",
          marginBottom: "1.25rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "3rem",
            height: "3rem",
            borderRadius: "0.75rem",
            background: "linear-gradient(to bottom right, #ec4899, #f472b6)",
          }}
        >
          <Zap className="h-6 w-6 text-white" />
        </div>
        <span
          style={{
            fontWeight: 800,
            fontSize: "1.7rem",
            color: "#111111",
          }}
        >
          FlowBoard
        </span>
      </div>
      <p
        style={{
          fontSize: "2rem",
          color: "#333333",
          maxWidth: "460px",
          margin: "0 auto",
          lineHeight: "1.7",
        }}
      >
        Streamline collaboration and boost productivity with FlowBoard.
      </p>
    </div>

    {/* Footer sections */}
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "5rem",
        marginBottom: "2.5rem",
      }}
    >
      {[
        {
          title: "Product",
          links: ["Features", "Pricing", "Security", "Roadmap"],
        },
        {
          title: "Company",
          links: ["About", "Blog", "Careers", "Contact"],
        },
        {
          title: "Resources",
          links: ["Documentation", "API Docs", "Help Center", "Community"],
        },
      ].map((section, index) => (
        <div key={index}>
          <h3
            style={{
              fontWeight: 700,
              fontSize: "1.25rem", // larger section headings
              marginBottom: "1.2rem",
              color: "#111111",
              textTransform: "uppercase",
            }}
          >
            {section.title}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            {section.links.map((link, idx) => (
              <a
                key={idx}
                href="#"
                style={{
                  fontSize: "1rem", // bigger links
                  color: "#444444",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#ec4899")}
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "#444444")
                }
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Divider + copyright */}
    <div
      style={{
        borderTop: "1px solid #fbcfe8",
        marginTop: "2rem",
        paddingTop: "1.5rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontSize: "1rem",
          color: "#333333",
        }}
      >
        © 2025 FlowBoard. All rights reserved.
      </p>
    </div>
  </div>
</footer>


    </main>
  )
}
