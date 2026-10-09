import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Play, ChevronDown, Users, Award, Globe, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ParticleBackground } from "@/components/ui/ParticleBackground";

import ungaImage from "@/assets/unga-summit.jpg";
import lpColorBanner from "@/assets/lp-color.png";
import geoImage from "@/assets/geo-envirocast.png";
import ungaGroup from "@/assets/unga-group.png";
import ungaPerson from "@/assets/unga-person.png";
import ungaPanel from "@/assets/unga-panel.jpg";
import kietInauguration from "@/assets/kiet-inauguration.png";
import kietVeritas from "@/assets/kiet-veritas.png";
import kietVirtual from "@/assets/kiet-virtual.png";
import kietAudience from "@/assets/kiet-audience.png";

import unStiGroup from "@/assets/un_sti_group.png";
import unStiPortrait from "@/assets/un_sti_portrait.png";
import unStiHall from "@/assets/un_sti_hall.jpg";
import unStiBannerPose from "@/assets/un_sti_banner_pose.png";
import unStiMeeting from "@/assets/un_sti_meeting.png";
import pm4theworldLogo from "@/assets/pm4theworld-logo.png";
import ethicaiBanner from "@/assets/ethicai-banner.png";

// Reusable animated section component
const RevealSection = ({ children, className, delay = 0, direction = "up" }: { children: React.ReactNode, className?: string, delay?: number, direction?: "up" | "left" | "right" }) => {
  const { ref, isVisible } = useScrollReveal(0.1);
  const hiddenClass = direction === "left" ? "reveal-hidden-left" : direction === "right" ? "reveal-hidden-right" : "reveal-hidden";
  const visibleClass = direction === "left" ? "reveal-visible-left" : direction === "right" ? "reveal-visible-right" : "reveal-visible";
  
  return (
    <div
      ref={ref}
      className={cn(hiddenClass, isVisible && visibleClass, className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const ungaConferences = [
  {
    title: "UN SDSN / Columbia",
    subtitle: "Education for Peace & Planet",
    takeaways: [
      "Education is increasingly positioned as a foundation for global stability and cooperation",
      "Systems thinking and emotional well-being are becoming central to future learning models",
      "Youth are being recognized as contributors to policy and educational design, not just participants",
      "Cross-sector collaboration is essential for scaling sustainable and peace-focused initiatives"
    ]
  },
  {
    title: "Columbia x WHO",
    subtitle: "Global Mental Health",
    takeaways: [
      "Mental health is closely linked with broader public health challenges, especially for young populations",
      "Early intervention and preventative frameworks are gaining global attention",
      "Effective solutions require coordination between healthcare systems, education, and policy"
    ]
  },
  {
    title: "Deloitte Climate Week",
    subtitle: "Corporate Sustainability & Tech",
    takeaways: [
      "Climate progress is increasingly tied to financial systems and investment strategies",
      "Technology plays a key role in scaling sustainability, but requires oversight",
      "Collaboration across industries is necessary to turn innovation into measurable outcomes"
    ]
  },
  {
    title: "Foreign Policy",
    subtitle: "Future of AI & Tech",
    takeaways: [
      "Global AI development is becoming more fragmented due to geopolitical competition",
      "Lack of shared standards risks limiting cooperation and widening global disparities",
      "AI governance is increasingly tied to economic security and international stability"
    ]
  },
  {
    title: "Cornell Climate Week",
    subtitle: "Interdisciplinary Climate Action",
    takeaways: [
      "Climate challenges are being addressed through interdisciplinary approaches across sectors",
      "\u201COne Health\u201D frameworks connect environmental and human well-being",
      "Research is increasingly being translated into practical, scalable solutions"
    ]
  },
  {
    title: "UNESCO",
    subtitle: "Learning Planet",
    takeaways: [
      "Education models are shifting toward adaptability and lifelong learning",
      "Youth-led innovation is becoming central to global education reform",
      "Digital tools are being redesigned to improve access and inclusivity"
    ]
  }
];

const unStiConferences = [
  {
    title: "AI Governance & Institutional Trust",
    subtitle: "Public Trust, Transparency & Digital Accountability",
    takeaways: [
      "Discussions on AI governance repeatedly emphasized that public trust, transparency, and accountability are becoming just as important as innovation itself.",
      "The founder learned how countries such as Singapore and Finland are building trusted digital governance systems through strong institutional accountability and citizen-centered implementation.",
      "The founder learned that successful technology governance depends heavily on accessibility, interoperability, and clear communication with the public."
    ]
  },
  {
    title: "Global Capacity & Climate Resilience",
    subtitle: "Emerging Economies, Sustainability & Water Security",
    takeaways: [
      "Multiple UN agencies highlighted the growing need for AI capacity-building, digital literacy, and infrastructure development across emerging economies.",
      "Sessions on sustainability demonstrated how AI, clean energy, water security, and resilient infrastructure are becoming increasingly interconnected globally.",
      "Water security panels reinforced how science and innovation are becoming critical tools for climate resilience, agriculture, and sustainable development planning."
    ]
  },
  {
    title: "Inclusive Policy & Multilateral Cooperation",
    subtitle: "Cross-Sector Collaboration, Civic Action & Youth Leadership",
    takeaways: [
      "International discussions emphasized the importance of collaboration between governments, researchers, civil society organizations, and youth leaders in shaping future governance systems.",
      "A recurring theme throughout the forum was that innovation must remain practical, inclusive, and focused on solving real societal challenges.",
      "The founder learned that youth participation is increasingly viewed as essential in discussions surrounding AI governance and sustainable development."
    ]
  }
];

const ConferenceCard: React.FC<{ title: string, subtitle: string, takeaways: string[], delay: number, index: number }> = ({ title, subtitle, takeaways, delay, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const direction = index % 2 === 0 ? "left" : "right";
  return (
    <RevealSection delay={delay} direction={direction} className="w-full">
      <div className="border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm rounded-2xl overflow-hidden hover:border-blue-500/30 transition-colors duration-300">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none group"
        >
          <div>
            <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <div className={cn("p-2 rounded-full bg-white/5 transition-transform duration-300", isOpen && "rotate-180 bg-blue-500/20")}>
            <ChevronDown className={cn("w-5 h-5 transition-colors", isOpen ? "text-blue-400" : "text-muted-foreground group-hover:text-white")} />
          </div>
        </button>
        <div 
          className={cn(
            "grid transition-all duration-500 ease-in-out",
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="px-6 pb-6 pt-2 border-t border-white/5 mt-2">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Key Takeaways</p>
              <ul className="space-y-3">
                {takeaways.map((item, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

const kietImages = [kietInauguration, kietVeritas, kietVirtual, kietAudience];

const kietHighlights = [
  { icon: Users, text: "Engaged with 2,000+ university students across multiple disciplines" },
  { icon: Award, text: "Delivered mentorship and technical workshops focused on responsible technology development" },
  { icon: Lightbulb, text: "Supported participants in evaluating real-world implications of their projects beyond functionality" },
  { icon: Globe, text: "Marked one of TruthInTech’s first institutional partnerships in India, expanding global outreach" },
];

const StiConferenceCard: React.FC<{ title: string, subtitle: string, takeaways: string[], delay: number, index: number }> = ({ title, subtitle, takeaways, delay, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const direction = index % 2 === 0 ? "left" : "right";
  return (
    <RevealSection delay={delay} direction={direction} className="w-full">
      <div className="border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-colors duration-300">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none group"
        >
          <div>
            <h3 className="font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <div className={cn("p-2 rounded-full bg-white/5 transition-transform duration-300", isOpen && "rotate-180 bg-cyan-500/20")}>
            <ChevronDown className={cn("w-5 h-5 transition-colors", isOpen ? "text-cyan-400" : "text-muted-foreground group-hover:text-white")} />
          </div>
        </button>
        <div 
          className={cn(
            "grid transition-all duration-500 ease-in-out",
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="px-6 pb-6 pt-2 border-t border-white/5 mt-2">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-4">Key Takeaways</p>
              <ul className="space-y-3">
                {takeaways.map((item, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/50 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

export default function EventsPage() {
  const ungaImages = [ungaImage, ungaGroup, ungaPerson, ungaPanel];
  const unStiImages = [unStiGroup, unStiPortrait, unStiHall, unStiBannerPose, unStiMeeting];

  return (
    <Layout>
      <section className="py-32 section-container">
        <RevealSection className="mb-16">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
          <h1 className="text-6xl font-bold tracking-tighter text-white mb-6">Upcoming <span className="text-gradient">Forums</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl bg-gradient-to-r from-white/10 to-transparent p-4 border-l-2 border-primary">
            We are prioritizing high-impact international interventions. Below is our confirmed schedule for 2025-2026.
          </p>
        </RevealSection>

        <div className="space-y-12">
          {/* EthicaAI Caribbean Fellowship */}
          <RevealSection className="grid md:grid-cols-2 gap-12 items-center border border-white/10 bg-white/5 rounded-3xl p-8 hover:border-primary/50 transition-colors duration-500">
            <div className="order-2 md:order-1">
              <div className="text-primary font-mono text-sm tracking-widest uppercase mb-4">Jamaica • September 2026</div>
              <h2 className="text-3xl font-bold text-white mb-4">EthicaAI Caribbean Fellowship — AI x High School</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Featured guest speaker and mentorship session with the EthicaAI Caribbean Fellowship, centering on youth participation in AI governance. TruthInTech worked directly with fellows to guide their proposals—advancing AI literacy and education among children in Jamaica, leveraging AI tools to support local farmers, and ensuring grassroots policy presented to legislators and decision-makers is clear, practical, and community-centered.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="rounded-full bg-white text-black hover:bg-gray-200" asChild>
                  <a
                    href="https://drive.google.com/file/d/1FqFKphFzYtAYef9hQztbMKqJkFMMMcYQ/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Watch Recording <Play className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white" asChild>
                  <a
                    href="https://drive.google.com/file/d/1FqFKphFzYtAYef9hQztbMKqJkFMMMcYQ/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Drive <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="order-1 md:order-2 aspect-[16/9] bg-black rounded-xl overflow-hidden relative border border-white/10 flex items-center justify-center group shadow-2xl">
              <img
                src={ethicaiBanner}
                alt="Truth In Tech x EthicAI Caribbean: AI High School x Boardroom"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <a
                href="https://drive.google.com/file/d/1FqFKphFzYtAYef9hQztbMKqJkFMMMcYQ/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-label="Watch Recording"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg transition-transform transform group-hover:scale-110">
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </div>
              </a>
            </div>
          </RevealSection>

          {/* PM4TheWorld International Webinar */}
          <RevealSection className="grid md:grid-cols-2 gap-12 items-center border border-white/10 bg-white/5 rounded-3xl p-8 hover:border-primary/50 transition-colors duration-500">
            <div className="order-2 md:order-1">
              <div className="text-primary font-mono text-sm tracking-widest uppercase mb-4">Europe • July 2026</div>
              <h2 className="text-3xl font-bold text-white mb-4">PM4TheWorld International Webinar</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Active collaboration in our first international partnership with prominent business and project management leaders throughout Europe, in alliance with PM4TheWorld. This landmark webinar focused on the imperative of youth leadership in AI, strategies for engineering transparent and accountable systems, and the shared responsibility of building technology that global societies can trust.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="rounded-full bg-white text-black hover:bg-gray-200" asChild>
                  <a href="https://www.pm4the.world/post/youth-ai-and-the-responsibility-to-build-technology-we-can-trust?utm_source=linkedin&utm_medium=blog.post-promoter&utm_campaign=837cd39f-d653-4675-891a-cbd8d5c0b5c5" target="_blank" rel="noopener noreferrer">
                    Read Article <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white" asChild>
                  <a href="https://www.pm4the.world/previousevents?utm_source=linkedin&utm_medium=blog.post-promoter&utm_campaign=837cd39f-d653-4675-891a-cbd8d5c0b5c5" target="_blank" rel="noopener noreferrer">
                    Watch Recording <Play className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="order-1 md:order-2 aspect-[16/9] bg-black rounded-xl overflow-hidden relative border border-white/10 flex items-center justify-center p-4">
              <img src={pm4theworldLogo} alt="PM4TheWorld Logo" className="w-full h-full object-contain bg-white rounded-lg p-2" />
            </div>
          </RevealSection>

          {/* UN STI Forum 2026 */}
          <RevealSection delay={100} className="border border-white/10 bg-black/40 rounded-3xl p-8 lg:p-12 transition-colors duration-500 relative overflow-hidden backdrop-blur-sm">
            <ParticleBackground className="absolute inset-0 pointer-events-none opacity-40 z-0" />

            <div className="relative z-10 grid lg:grid-cols-5 gap-12 items-start">
              <div className="lg:col-span-2 lg:sticky lg:top-24">
                <div className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-4">New York, USA • May 2026</div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">UN STI Forum 2026</h2>
                
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  Active participation in the United Nations Science, Technology & Innovation (STI) Forum. We engaged in high-level multilateral discussions surrounding AI governance, digital infrastructure, e-governance, water security, sustainability, international cooperation, and advancing the SDGs.
                </p>
                
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {unStiImages.map((img, index) => (
                    <Dialog key={index}>
                      <DialogTrigger asChild>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer group border border-white/10 bg-black/50 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                          <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition-colors z-10" />
                          <img
                            src={img}
                            alt={`UN STI Forum Gallery ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl w-full p-1 bg-black/90 border-white/20 backdrop-blur-xl">
                        <img
                          src={img}
                          alt={`UN STI Forum Full ${index + 1}`}
                          className="w-full h-auto max-h-[85vh] object-contain rounded-sm"
                        />
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3 space-y-6">
                <div className="border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md rounded-3xl p-6 lg:p-8 relative overflow-hidden">
                  <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-cyan-500/5 blur-3xl" />
                  <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-blue-500/5 blur-3xl" />
                  
                  <h3 className="text-2xl font-bold text-white mb-4">Science, Technology & Innovation Showcase</h3>
                  <p className="text-muted-foreground text-base leading-relaxed mb-6">
                    Our participation in the United Nations Science, Technology & Innovation (STI) Forum represents a critical milestone in TruthInTech’s mission to foster responsible technology governance. By contributing to global dialogues at the UN, we aim to bridge the gap between youth leadership, academic research, and policy framework implementation, ensuring public trust, transparency, and accountability are central to emerging tech.
                  </p>
                  
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">Key Takeaways</h4>
                    {unStiConferences.map((conf, idx) => (
                      <StiConferenceCard
                        key={idx}
                        index={idx}
                        title={conf.title}
                        subtitle={conf.subtitle}
                        takeaways={conf.takeaways}
                        delay={200 + idx * 100}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Off-Grid Hackathon — KIET */}
          <RevealSection className="border border-white/10 bg-gradient-to-br from-emerald-500/5 via-black/40 to-transparent rounded-3xl p-8 lg:p-12 transition-colors duration-500 relative overflow-hidden backdrop-blur-sm hover:border-emerald-500/30">
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-start gap-10">
                {/* Left: Info */}
                <div className="lg:w-1/2">
                  <div className="text-emerald-400 font-mono text-sm tracking-widest uppercase mb-4">India • April 2026</div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Off-Grid Hackathon — KIET Deemed To Be University</h2>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    TruthInTech participated in the Off-Grid Hackathon hosted by KIET Deemed To Be University, engaging with a large cohort of university students across technical and interdisciplinary tracks. The event focused on innovation, problem-solving, and the development of scalable solutions in real-world contexts.
                  </p>

                  {/* Impact Section */}
                  <div className="mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 mb-5 flex items-center gap-2">
                      <span className="w-8 h-px bg-emerald-400/50" />
                      Key Impact
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {kietHighlights.map((item, idx) => (
                        <div key={idx} className="flex flex-col gap-2 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-emerald-500/20 transition-colors">
                          <div className="p-1.5 rounded-md bg-emerald-500/10 w-fit">
                            <item.icon className="w-4 h-4 text-emerald-400" />
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Images */}
                <div className="lg:w-1/2">
                  <div className="grid grid-cols-2 gap-4">
                    {kietImages.map((img, index) => (
                      <Dialog key={index}>
                        <DialogTrigger asChild>
                          <div className="relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer group border border-white/10 bg-black/50">
                            <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/20 transition-colors z-10" />
                            <img
                              src={img}
                              alt={`Off-Grid Hackathon ${index + 1}`}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                        </DialogTrigger>
                        <DialogContent className="max-w-5xl w-full p-1 bg-black/90 border-white/20 backdrop-blur-xl">
                          <img
                            src={img}
                            alt={`Off-Grid Hackathon Full ${index + 1}`}
                            className="w-full h-auto max-h-[85vh] object-contain rounded-sm"
                          />
                        </DialogContent>
                      </Dialog>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Learning Planet - Use Color Banner */}
          <RevealSection className="grid md:grid-cols-2 gap-12 items-center border border-white/10 bg-white/5 rounded-3xl p-8 hover:border-primary/50 transition-colors duration-500">
            <div className="order-2 md:order-1">
              <div className="text-primary font-mono text-sm tracking-widest uppercase mb-4">Paris, France • Jan 2026</div>
              <h2 className="text-3xl font-bold text-white mb-4">UNESCO Learning Planet</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                "Tracking the Times: Trust, Technology, and Transparency in Tech." <br />
                We are leading a critical workshop on how youth can audit AI systems for bias and truthfulness in an era of misinformation.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="rounded-full bg-white text-black hover:bg-gray-200" asChild>
                  <a href="https://www.learning-planet.org/event/truthintech-presents-tracking-the-times-trust-technology-and-transparency-in-tech/" target="_blank" rel="noopener noreferrer">
                    Event Details <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white" asChild>
                  <a href="https://drive.google.com/file/d/1tQAIGxJ6KrVE7EoQLaVZ43Bfo6ccaj9_/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                    Watch Recording <Play className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="order-1 md:order-2 aspect-[16/9] bg-black rounded-xl overflow-hidden relative border border-white/10">
              <img src={lpColorBanner} alt="Learning Planet Festival Banner" className="w-full h-full object-contain bg-[#1a1a2e]" />
            </div>
          </RevealSection>

          {/* UNGA 80 */}
          <RevealSection delay={200} className="border border-white/10 bg-black/40 rounded-3xl p-8 lg:p-12 transition-colors duration-500 relative overflow-hidden backdrop-blur-sm">
            <ParticleBackground className="absolute inset-0 pointer-events-none opacity-40 z-0" />

            <div className="relative z-10 grid lg:grid-cols-5 gap-12 items-start">
              <div className="lg:col-span-2 lg:sticky lg:top-24">
                <div className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-4">New York, USA • Sep 2025</div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">UNGA80 Assembly Week & Conferences</h2>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  A historic intervention at the United Nations General Assembly. TruthInTech participated in key dialogues bridging youth advocacy, AI governance, and global sustainability.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {ungaImages.slice(0, 4).map((img, index) => (
                    <Dialog key={index}>
                      <DialogTrigger asChild>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer group border border-white/10 bg-black/50">
                          <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 transition-colors z-10" />
                          <img
                            src={img}
                            alt={`UNGA 80 Gallery ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl w-full p-1 bg-black/90 border-white/20 backdrop-blur-xl">
                        <img
                          src={img}
                          alt={`UNGA 80 Full ${index + 1}`}
                          className="w-full h-auto max-h-[85vh] object-contain rounded-sm"
                        />
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3 space-y-4">
                <h3 className="text-xl font-bold text-white mb-6">Key Interventions & Takeaways</h3>
                {ungaConferences.map((conf, idx) => (
                  <ConferenceCard
                    key={idx}
                    index={idx}
                    title={conf.title}
                    subtitle={conf.subtitle}
                    takeaways={conf.takeaways}
                    delay={300 + idx * 100}
                  />
                ))}
              </div>
            </div>
          </RevealSection>

          {/* Geo EnviroCast */}
          <RevealSection delay={400} className="grid md:grid-cols-2 gap-12 items-center border border-white/10 bg-white/5 rounded-3xl p-8 hover:border-primary/50 transition-colors duration-500">
            <div className="order-2 md:order-1">
              <div className="text-primary font-mono text-sm tracking-widest uppercase mb-4">Digital Platform Launch</div>
              <h2 className="text-3xl font-bold text-white mb-4">EnviroCast GEO Conference</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Collaborating on data visualization for environmental governance. A case study in how transparent data can drive policy action.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="rounded-full bg-white text-black hover:bg-gray-200" asChild>
                  <a href="https://geo.envirocast.org/" target="_blank" rel="noopener noreferrer">
                    Visit Platform <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white" asChild>
                  <a href="https://www.youtube.com/watch?v=zr6opJdX8Wk&t=507s" target="_blank" rel="noopener noreferrer">
                    Watch Talk <Play className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="order-1 md:order-2 aspect-video bg-black rounded-xl overflow-hidden relative border border-white/10 flex items-center justify-center">
              <img src={geoImage} alt="Geo EnviroCast" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500" />
            </div>
          </RevealSection>
        </div>
      </section>
    </Layout>
  );
}
