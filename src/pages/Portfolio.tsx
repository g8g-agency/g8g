import React, { useState } from "react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";

// Project Data
const projects = [
  // --- Website Development ---
  {
    id: 1,
    title: "Velos Motors – The Next Gen EV",
    category: "Website",
    tags: ["Automotive", "SustainableTech", "ProductLaunch"],
    description: "A cinematic web experience for the launch of the Model-V electric roadster.",
    tech: ["Webflow", "Three.js", "GSAP Animation"],
    results: [
      "15k pre-orders generated in first 48 hours",
      "60% increase in average session duration",
      "Winner of \"Best UI\" at Web Design Awards 2025"
    ],
    image: "/assets/velos-motors.png"
  },
  {
    id: 2,
    title: "Lumina Architects",
    category: "Website",
    tags: ["Architecture", "RealEstate", "Minimalism"],
    description: "Minimalist digital portfolio for an award-winning architecture firm.",
    tech: ["Next.js", "Sanity CMS", "Vercel"],
    results: [
      "40% increase in inquiry-to-meeting conversion",
      "Seamless high-res image loading via lazy-load",
      "Rebranded digital identity aligned with luxury clientele"
    ],
    image: "/assets/lumina-architects.png"
  },
  {
    id: 3,
    title: "GreenCore Energy",
    category: "Website",
    tags: ["B2B", "Energy", "CorporateSite"],
    description: "Corporate presence for a global solar infrastructure provider.",
    tech: ["WordPress", "React", "HubSpot"],
    results: [
      "2x lead generation for enterprise partnerships",
      "Clearer stakeholder communication via investor portal",
      "98/100 Google PageSpeed Performance score"
    ],
    image: "/assets/greencore-energy.png"
  },
  {
    id: 4,
    title: "Aura Resorts",
    category: "Website",
    tags: ["Travel", "Hospitality", "E-commerce"],
    description: "Immersive booking journey for a 5-star island getaway.",
    tech: ["Gatsby", "Shopify Headless", "Stripe"],
    results: [
      "+25% direct bookings (bypassing OTAs)",
      "Reduced booking flow friction by 3 steps",
      "Mobile-first design for travelers on the go"
    ],
    image: "/assets/aura-resorts.png"
  },
  {
    id: 5,
    title: "Vault Capital",
    category: "Website",
    tags: ["Finance", "VC", "Web3"],
    description: "Trust and transparency for the future of decentralized finance.",
    tech: ["React", "Framer Motion", "Contentful"],
    results: [
      "Established authority in the DeFi investment space",
      "Interactive portfolio map showcasing 50+ startups",
      "3x faster content updates for the marketing team"
    ],
    image: "/assets/vault-capital.png"
  },

  // --- Web Applications ---
  {
    id: 6,
    title: "Novus CRM",
    category: "Web App",
    tags: ["SaaS", "B2B", "AI"],
    description: "AI-driven pipeline management for remote sales teams.",
    tech: ["React", "Node.js", "PostgreSQL"],
    results: [
      "30% reduction in manual data entry for sales reps",
      "Real-time revenue forecasting with 95% accuracy",
      "Scaled to support 10,000 active daily users"
    ],
    image: "/assets/novus-crm.png"
  },
  {
    id: 7,
    title: "DocuFlow",
    category: "Web App",
    tags: ["LegalTech", "SaaS", "Automation"],
    description: "Smart contract generation and digital signature platform.",
    tech: ["Angular", "Python (Django)", "AWS S3"],
    results: [
      "Cut contract drafting time from 4 hours to 15 minutes",
      "Bank-grade security compliance (SOC2 Certified)",
      "Seamless integration with Salesforce and Slack"
    ],
    image: "/assets/docuflow.png"
  },
  {
    id: 8,
    title: "MediPortal",
    category: "Web App",
    tags: ["Healthcare", "Telemedicine", "Portal"],
    description: "HIPAA-compliant telehealth dashboard for modern clinics.",
    tech: ["Next.js", "Firebase", "WebRTC"],
    results: [
      "50% decrease in patient no-show rates",
      "Secure HD video consultations directly in browser",
      "Unified patient history view for faster diagnosis"
    ],
    image: "/assets/mediportal.png"
  },
  {
    id: 9,
    title: "StockWise",
    category: "Web App",
    tags: ["Retail", "Logistics", "BigData"],
    description: "Predictive supply chain management for retail chains.",
    tech: ["Vue.js", "GoLang", "Docker"],
    results: [
      "15% reduction in wasted stock/spoilage",
      "Automated reordering triggered by algorithms",
      "Saved clients an average of $200k annually"
    ],
    image: "/assets/stockwise.png"
  },
  {
    id: 10,
    title: "LearnLoop",
    category: "Web App",
    tags: ["EdTech", "HR", "CorporateTraining"],
    description: "Gamified employee training and onboarding platform.",
    tech: ["React", "GraphQL", "AWS Lambda"],
    results: [
      "+40% employee course completion rate",
      "Interactive quizzes and leaderboards boosted engagement",
      "Reduced onboarding time for new hires by 2 weeks"
    ],
    image: "/assets/learnloop.png"
  },

  // --- Mobile Applications ---
  {
    id: 11,
    title: "RunBeat",
    category: "Mobile App",
    tags: ["Fitness", "Music", "ConsumerApp"],
    description: "Adaptive running coaching that syncs with your music bpm.",
    tech: ["Swift (iOS)", "Kotlin (Android)", "Spotify API"],
    results: [
      "1M+ downloads in first year",
      "Featured as \"App of the Day\" on App Store",
      "High retention: 45% of users active after 3 months"
    ],
    image: "/assets/runbeat.png"
  },
  {
    id: 12,
    title: "SavePlate",
    category: "Mobile App",
    tags: ["SocialGood", "Sustainability", "Marketplace"],
    description: "Connecting restaurants with excess food to local neighbors.",
    tech: ["Flutter", "Google Maps API", "Stripe Connect"],
    results: [
      "Saved 50 tons of food waste in 6 months",
      "Hyper-local GPS tracking for 15-minute pickups",
      "Onboarded 500+ local bakeries and cafes"
    ],
    image: "/assets/saveplate.png"
  },
  {
    id: 13,
    title: "PocketStash",
    category: "Mobile App",
    tags: ["Fintech", "PersonalFinance", "Gamification"],
    description: "Finance made friendly with automated savings challenges.",
    tech: ["React Native", "Plaid API", "Node.js"],
    results: [
      "Helped users save a collective $5M",
      "Intuitive \"Swipe to Save\" interface",
      "4.9/5 Star rating across 20k reviews"
    ],
    image: "/assets/pocketstash.png"
  },
  {
    id: 14,
    title: "UrbanLens",
    category: "Mobile App",
    tags: ["Travel", "AR", "Tourism"],
    description: "Point your camera to discover history and hidden gems.",
    tech: ["Unity 3D", "ARKit", "ARCore"],
    results: [
      "Partnered with 3 major tourism boards",
      "Increased tourist foot traffic to monuments by 20%",
      "Interactive 3D overlays for 500+ landmarks"
    ],
    image: "/assets/urbanlens.png"
  },
  {
    id: 15,
    title: "PetPal",
    category: "Mobile App",
    tags: ["PetCare", "Telehealth", "Subscription"],
    description: "24/7 veterinary advice and pet health tracking.",
    tech: ["Flutter", "Firebase", "Twilio"],
    results: [
      "3 minute average response time for pet emergencies",
      "Integrated vaccination and appointment reminders",
      "Subscription model achieved $50k MRR in 4 months"
    ],
    image: "/assets/petpal.png"
  }
];

const Portfolio = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter(project => {
    if (filter === "All") return true;
    return project.category === filter;
  });

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans text-foreground">
      <Navigation />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12 lg:px-20 max-w-[1920px] mx-auto w-full">
        {/* Header */}
        <div className="mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl md:text-8xl font-medium tracking-tighter text-black mb-12"
          >
            Explore our projects
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-wrap items-center gap-6"
          >
            {["All", "Web App", "Mobile App", "Website"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`text-sm md:text-base font-semibold tracking-widest uppercase transition-all duration-300 ${filter === item
                  ? "bg-foreground text-background px-6 py-3 rounded-none"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {item === "All" ? "All Projects" : item}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Project Grid */}
        <div className="space-y-32">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Image Side */}
                  <div className={`relative overflow-hidden rounded-xl bg-muted/10 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] w-full relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={`space-y-8 ${index % 2 === 1 ? "lg:order-1 lg:pr-12" : "lg:pl-12"}`}>
                    <div>
                      <div className="flex flex-wrap gap-2 text-xs md:text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">
                        {project.tags.map(tag => (
                          <span key={tag}>#{tag}</span>
                        ))}
                      </div>
                      <h2 className="text-3xl md:text-5xl font-medium mb-4 leading-tight">
                        {project.title}
                      </h2>
                      <p className="text-lg md:text-xl text-muted-foreground/90 font-light">
                        {project.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border/40 pt-8">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Tech Stack</h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
                          {project.tech.map(t => <span key={t}>{t}</span>)}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Results</h3>
                        <ul className="space-y-1">
                          {project.results.map((r, i) => (
                            <li key={i} className="text-sm text-foreground/80 leading-relaxed">• {r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button
                        className="bg-primary hover:bg-primary/90 text-white rounded-none px-8 py-6 text-sm font-bold tracking-widest uppercase group/btn"
                      >
                        Explore Case Study
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <div className="mt-40 text-center border-t border-border pt-20">
          <h2 className="text-4xl md:text-6xl font-medium mb-8">Have a project in mind?</h2>
          <Button variant="outline" size="lg" className="text-lg px-10 py-8 rounded-full border-2 hover:bg-foreground hover:text-background transition-colors">
            Start a Conversation
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;