"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  ScanSearch,
  Bell,
  FileText,
  LayoutDashboard,
  ArrowRight,
  Check,
  AlertTriangle,
  X,
  Loader2,
  Star,
  Zap,
  Globe,
  Lock,
  Menu,
  XIcon,
} from "lucide-react";

/* ─── Shield Icon Component ─── */
function ShieldLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 2L4 8v8c0 7.18 5.12 13.9 12 15.5 6.88-1.6 12-8.32 12-15.5V8L16 2z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M16 6L7 10.5v6c0 5.39 3.84 10.42 9 11.63 5.16-1.21 9-6.24 9-11.63v-6L16 6z"
        fill="currentColor"
        className="text-primary-foreground"
      />
      <path
        d="M14.5 18.09l-3.04-3.04 1.06-1.06 1.98 1.98 5.04-5.04 1.06 1.06-6.1 6.1z"
        fill="currentColor"
        className="text-primary"
      />
    </svg>
  );
}

/* ─── Waitlist Form ─── */
function WaitlistForm({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    setErrorMsg("");
    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: compact ? "pricing" : "hero" }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setEmail("");
        toast({
          title: "You're on the list! 🛡️",
          description: "We'll notify you when ShieldList launches.",
        });
      } else {
        setErrorMsg(data.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className={`flex items-center gap-2 text-primary font-medium ${className}`}>
        <ShieldCheck className="h-5 w-5" />
        <span>You're in! We'll be in touch soon.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex gap-2 ${className}`}>
      <Input
        type="email"
        placeholder="you@shop.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (status === "error") {
            setStatus("idle");
            setErrorMsg("");
          }
        }}
        className={`bg-white/80 backdrop-blur border-border/60 focus:border-primary ${
          compact ? "h-10 text-sm" : "h-12 text-base"
        } ${status === "error" ? "border-destructive" : ""}`}
        disabled={status === "loading"}
        aria-label="Email address"
      />
      <Button
        type="submit"
        disabled={status === "loading"}
        className={`gradient-cta text-white border-0 hover:opacity-90 transition-opacity ${
          compact ? "h-10 px-4 text-sm" : "h-12 px-6"
        }`}
      >
        {status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : compact ? (
          "Join"
        ) : (
          "Get Early Access"
        )}
      </Button>
    </form>
  );
}

/* ─── Stat Counter ─── */
function StatCounter({
  value,
  label,
  sublabel,
}: {
  value: string;
  label: string;
  sublabel?: string;
}) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-foreground">
        {value}
      </div>
      <div className="text-sm md:text-base font-medium text-foreground/80 mt-1">
        {label}
      </div>
      {sublabel && (
        <div className="text-xs text-muted-foreground mt-0.5">{sublabel}</div>
      )}
    </div>
  );
}

/* ─── Feature Card ─── */
function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <Card className="border-border/40 bg-white/60 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-0.5 h-full">
      <CardContent className="p-6">
        <div className="h-11 w-11 rounded-lg bg-shield-muted flex items-center justify-center mb-4">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

/* ─── Pricing Card ─── */
function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted = false,
  cta = "Join Waitlist",
}: {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta?: string;
}) {
  return (
    <Card
      className={`relative overflow-hidden flex flex-col h-full ${
        highlighted
          ? "border-primary shadow-xl shadow-primary/10 scale-[1.02]"
          : "border-border/40 bg-white/60 backdrop-blur-sm"
      }`}
    >
      {highlighted && (
        <div className="absolute top-0 left-0 right-0 h-1 gradient-cta" />
      )}
      <CardContent className="p-6 md:p-8 flex flex-col flex-1">
        {highlighted && (
          <Badge className="w-fit mb-4 bg-shield text-shield-foreground border-0 text-xs font-semibold">
            MOST POPULAR
          </Badge>
        )}
        <h3 className="text-xl font-bold text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
        <div className="mt-4 mb-6">
          <span className="text-4xl font-bold text-foreground">{price}</span>
          {period && (
            <span className="text-muted-foreground text-sm ml-1">{period}</span>
          )}
        </div>
        <ul className="space-y-3 flex-1">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm">
              <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <span className="text-foreground/80">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <WaitlistForm
            compact
            className="flex-col sm:flex-row w-full"
          />
          <p className="text-xs text-muted-foreground mt-2 text-center">
            {highlighted ? "Early adopters lock in this price forever" : "Free while in beta"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

/* ─── Navbar ─── */
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldLogo className="h-7 w-7" />
          <span className="font-bold text-lg text-foreground tracking-tight">
            ShieldList
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#pricing" className="hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#faq" className="hover:text-foreground transition-colors">
            FAQ
          </a>
        </div>
        <div className="hidden md:block">
          <a href="#waitlist">
            <Button
              size="sm"
              className="gradient-cta text-white border-0 hover:opacity-90 transition-opacity"
            >
              Get Early Access
            </Button>
          </a>
        </div>
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <XIcon className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#features"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Features
            </a>
            <a
              href="#pricing"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              FAQ
            </a>
            <a href="#waitlist" onClick={() => setMobileOpen(false)}>
              <Button
                size="sm"
                className="w-full gradient-cta text-white border-0 hover:opacity-90 transition-opacity"
              >
                Get Early Access
              </Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ─── HERO ─── */}
        <section className="gradient-hero pt-28 pb-20 md:pt-36 md:pb-28 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Badge
              variant="secondary"
              className="mb-6 text-xs font-medium px-3 py-1.5 border border-border/60"
            >
              <Zap className="h-3 w-3 mr-1.5 text-primary" />
              Coming Soon — Join the Waitlist
            </Badge>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
              Never Lose a&nbsp;
              <span className="text-gradient">Listing</span> Again
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              ShieldList scans your Etsy &amp; Shopify listings against the latest
              policies, flags risks before they become suspensions, and helps you
              sleep at night.
            </p>

            <div id="waitlist" className="max-w-md mx-auto mb-6">
              <WaitlistForm className="flex-col sm:flex-row w-full" />
              <p className="text-xs text-muted-foreground mt-3">
                Free while in beta. No credit card required.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" /> No credit card
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" /> Etsy + Shopify
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" /> SOC 2 compliant
              </span>
            </div>
          </div>
        </section>

        {/* ─── PAIN STATS ─── */}
        <section className="py-16 md:py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
              The problem is real
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <StatCounter
                value="6.4M"
                label="Listings Removed"
                sublabel="By Etsy in recent enforcement waves"
              />
              <StatCounter
                value="1.6M"
                label="IP Violations Blocked"
                sublabel="Sellers caught in the crossfire"
              />
              <StatCounter
                value="5.6M"
                label="Active Sellers"
                sublabel="Living in fear of the next update"
              />
            </div>
          </div>
        </section>

        {/* ─── PROBLEM / AGITATION ─── */}
        <section className="py-16 md:py-20 px-4 sm:px-6 bg-shield-muted/30">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-4">
                  One policy change can&nbsp;
                  <span className="text-destructive">wipe out your income</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Etsy removed 6.4 million listings in their last crackdown. Sellers
                  wake up to suspended shops with no explanation. Appeals take weeks.
                  Revenue stops immediately.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The worst part? Most violations are preventable. A wrong tag, a
                  prohibited keyword, a missing disclosure — tiny mistakes that
                  cost thousands in lost sales.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  "Your shop gets suspended with zero warning",
                  "Appeals take 2-4 weeks with no guarantee",
                  "You have no idea which listing caused it",
                  "Policy changes drop unannounced",
                  "Competitors report your listings out of spite",
                ].map((pain) => (
                  <div
                    key={pain}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white border border-border/40"
                  >
                    <X className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground/80">{pain}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── FEATURES ─── */}
        <section id="features" className="py-16 md:py-24 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <Badge variant="secondary" className="mb-4 text-xs font-medium">
                <Star className="h-3 w-3 mr-1.5 text-primary" />
                Core Features
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Your compliance co-pilot
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
                Four powerful features working together to keep your shop safe and
                your listings live.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <FeatureCard
                icon={ScanSearch}
                title="Listing Compliance Scanner"
                description="Connect your shop and scan every listing against the latest Etsy and Shopify policies. Get a green/yellow/red compliance score for each listing, with specific fix suggestions."
              />
              <FeatureCard
                icon={Bell}
                title="Policy Change Alerts"
                description="Etsy and Shopify update their policies constantly. ShieldList monitors every change and alerts you instantly when a new rule affects your active listings — before enforcement starts."
              />
              <FeatureCard
                icon={FileText}
                title="Smart Appeal Generator"
                description="If a listing gets flagged, ShieldList generates a personalized appeal letter based on the specific violation reason, your product type, and successful appeal patterns from similar cases."
              />
              <FeatureCard
                icon={LayoutDashboard}
                title="Risk Dashboard"
                description="A single view of your shop's health. See your overall compliance score, track resolved issues, and get prioritized action items. Know exactly what to fix first."
              />
            </div>
          </div>
        </section>

        {/* ─── HOW IT WORKS ─── */}
        <section className="py-16 md:py-20 px-4 sm:px-6 bg-shield-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">
              How it works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Connect Your Shop",
                  desc: "Link your Etsy or Shopify store in 30 seconds. We only read listing data — never touch your orders or payments.",
                },
                {
                  step: "2",
                  title: "Get Your Score",
                  desc: "ShieldList scans every listing and gives you a compliance score. Green means safe, red means fix it now.",
                },
                {
                  step: "3",
                  title: "Fix & Relax",
                  desc: "Follow our specific recommendations to fix issues. Then enable monitoring to catch future problems automatically.",
                },
              ].map(({ step, title, desc }) => (
                <div key={step} className="text-center">
                  <div className="h-12 w-12 rounded-full gradient-cta text-white flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                    {step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── PRICING ─── */}
        <section id="pricing" className="py-16 md:py-24 px-4 sm:px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <Badge variant="secondary" className="mb-4 text-xs font-medium">
                <ShieldCheck className="h-3 w-3 mr-1.5 text-primary" />
                Simple Pricing
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Start free. Scale when ready.
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                ShieldList is free during beta. When we launch, plans start at
                just $9/mo.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <PricingCard
                name="Starter"
                price="Free"
                period=""
                description="For sellers just getting started."
                features={[
                  "1 shop connected",
                  "5 listing scans / month",
                  "Basic policy alerts",
                  "Compliance score dashboard",
                ]}
              />
              <PricingCard
                name="Pro"
                price="$12"
                period="/mo"
                description="For serious sellers who can't afford downtime."
                highlighted
                features={[
                  "3 shops connected",
                  "Unlimited listing scans",
                  "Real-time policy alerts",
                  "Smart appeal letter generator",
                  "Priority support",
                  "Export reports (PDF)",
                ]}
              />
              <PricingCard
                name="Agency"
                price="$49"
                period="/mo"
                description="For managers with multiple client shops."
                features={[
                  "Unlimited shops",
                  "Unlimited everything",
                  "API access",
                  "White-label reports",
                  "Dedicated Slack support",
                  "Custom compliance rules",
                ]}
              />
            </div>
          </div>
        </section>

        {/* ─── SOCIAL PROOF / TRUST ─── */}
        <section className="py-16 md:py-20 px-4 sm:px-6 bg-shield-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8">
              Built for sellers who take their business seriously
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  icon: ShieldAlert,
                  title: "Prevention First",
                  desc: "Catch violations before Etsy does. Most sellers discover problems too late — ShieldList finds them early.",
                },
                {
                  icon: Zap,
                  title: "Save Hours Weekly",
                  desc: "Stop manually reviewing policy documents. ShieldList automates what takes sellers 3-5 hours per week.",
                },
                {
                  icon: Star,
                  title: "Protect Your Revenue",
                  desc: "A single suspension can cost $500-$5,000+ in lost sales. ShieldList pays for itself on day one.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="text-left p-4">
                  <Icon className="h-6 w-6 text-primary mb-3" />
                  <h3 className="font-semibold mb-1">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section id="faq" className="py-16 md:py-24 px-4 sm:px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Everything you need to know before launch.
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {[
                {
                  q: "Which marketplaces does ShieldList support?",
                  a: "We're launching with Etsy support first (the biggest pain point), with Shopify following shortly after. Our roadmap includes Amazon Handmade, TikTok Shop, and more.",
                },
                {
                  q: "Is my shop data safe?",
                  a: "Absolutely. We use read-only API access — ShieldList can see your listing data but cannot modify, delete, or access your orders, payments, or personal customer information. All data is encrypted at rest and in transit.",
                },
                {
                  q: "How is this different from eRank or other Etsy tools?",
                  a: "eRank focuses on SEO and keywords. ShieldList focuses exclusively on compliance and suspension prevention. We scan your actual listing content against Etsy's current policies — something no other tool does. Think of it as: eRank helps you get found, ShieldList keeps you from getting removed.",
                },
                {
                  q: "What happens when Etsy changes its policies?",
                  a: "ShieldList monitors policy updates continuously. When a change is detected, we immediately rescan your listings and notify you if any are affected. You'll know before enforcement starts.",
                },
                {
                  q: "Can ShieldList guarantee I won't get suspended?",
                  a: "No tool can guarantee that — Etsy makes final enforcement decisions. But ShieldList dramatically reduces your risk by catching the most common violation types (prohibited items, IP issues, misleading tags, missing disclosures) before they trigger action.",
                },
                {
                  q: "Is it really free during beta?",
                  a: "Yes. 100% free with full Pro features while we're in beta. When we launch, you'll get 30 days notice and a special early-adopter discount. No surprise charges, ever.",
                },
              ].map(({ q, a }, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-sm font-medium hover:no-underline">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ─── FINAL CTA ─── */}
        <section className="py-16 md:py-24 px-4 sm:px-6 gradient-cta text-white">
          <div className="max-w-2xl mx-auto text-center">
            <ShieldLogo className="h-12 w-12 mx-auto mb-6 text-white/90" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Stop worrying. Start selling.
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
              Join the waitlist and be among the first sellers to use ShieldList
              when we launch.
            </p>
            <div className="max-w-md mx-auto">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const input = form.querySelector("input") as HTMLInputElement;
                  if (!input || !input.value) return;
                  try {
                    await fetch("/api/waitlist", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        email: input.value,
                        source: "cta",
                      }),
                    });
                    input.value = "";
                  } catch {
                    // silent
                  }
                }}
                className="flex gap-2"
              >
                <Input
                  type="email"
                  placeholder="you@shop.com"
                  className="h-12 bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-white/60"
                  aria-label="Email address"
                />
                <Button
                  type="submit"
                  className="bg-white text-primary border-0 hover:bg-white/90 font-semibold px-6"
                >
                  Join Waitlist
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="bg-foreground text-white/70 py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <ShieldLogo className="h-6 w-6 text-white/60" />
              <span className="font-semibold text-white/90">ShieldList</span>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#features" className="hover:text-white transition-colors">
                Features
              </a>
              <a href="#pricing" className="hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </div>
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} ShieldList. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}