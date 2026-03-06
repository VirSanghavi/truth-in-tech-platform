import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Play } from "lucide-react";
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

// Reusable animated section component
const RevealSection = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref}
      className={cn("reveal-hidden", isVisible && "reveal-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function EventsPage() {
  const ungaImages = [ungaImage, ungaGroup, ungaPerson, ungaPanel];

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
              {/* Horizontal Banner visible fully */}
              <img src={lpColorBanner} alt="Learning Planet Festival Banner" className="w-full h-full object-contain bg-[#1a1a2e]" />
            </div>
          </RevealSection>

          {/* UNGA 80 */}
          <RevealSection delay={200} className="grid md:grid-cols-2 gap-12 items-center border border-white/10 bg-black/40 rounded-3xl p-8 hover:border-primary/50 transition-colors duration-500 relative overflow-hidden backdrop-blur-sm">
            <ParticleBackground className="absolute inset-0 pointer-events-none opacity-40 z-0" />

            <div className="order-2 md:order-1 relative z-10">
              <div className="text-primary font-mono text-sm tracking-widest uppercase mb-4">New York, USA • Sep 2025</div>
              <h2 className="text-3xl font-bold text-white mb-4">UNGA80 Assembly Week and Conferences</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                A historic intervention at the United Nations General Assembly. TruthInTech will present our <span className="text-primary">TRANSPARENT Framework</span> to global policymakers, advocating for binding digital rights treaties.
              </p>
              <Button variant="outline" className="rounded-full border-white/20 text-white" disabled>
                Event Completed
              </Button>
            </div>

            <div className="order-1 md:order-2 grid grid-cols-2 gap-3 relative z-10">
              {ungaImages.map((img, index) => (
                <Dialog key={index}>
                  <DialogTrigger asChild>
                    <div className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group border border-white/10 bg-black/50">
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors z-10" />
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
