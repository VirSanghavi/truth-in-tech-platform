import { Link } from "react-router-dom";
import { Calendar, MapPin, ArrowRight, Video, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { cn } from "@/lib/utils";

const upcomingEvents = [
  {
    id: 1,
    title: "AI Governance Summit 2026",
    date: "March 15-17, 2026",
    location: "Geneva, Switzerland",
    type: "In-Person",
    description: "A three-day convening of policymakers, technologists, and civil society leaders to advance the TRANSPARENT Framework."
  },
  {
    id: 2,
    title: "Virtual Youth Dialogue on AI Ethics",
    date: "February 28, 2026",
    location: "Online",
    type: "Virtual",
    description: "An interactive session bringing together young leaders from around the world to discuss AI's impact on their communities."
  },
  {
    id: 3,
    title: "Regional Workshop: Asia-Pacific",
    date: "April 5-6, 2026",
    location: "Singapore",
    type: "Hybrid",
    description: "Exploring regional perspectives on AI governance with a focus on the Asia-Pacific context."
  }
];

const pastEvents = [
  {
    id: 4,
    title: "UNESCO Learning Planet 2026",
    date: "January 2026",
    location: "Paris, France",
    type: "In-Person",
    description: "Presentation of the TRANSPARENT Framework to the global education community at UNESCO headquarters."
  },
  {
    id: 5,
    title: "UNGA80 Side Event",
    date: "September 2025",
    location: "New York, USA",
    type: "In-Person",
    description: "High-level dialogue on AI governance and democratic accountability during the 80th UN General Assembly."
  },
  {
    id: 6,
    title: "Global Youth AI Forum",
    date: "June 2025",
    location: "Virtual",
    type: "Virtual",
    description: "Over 500 young people from 40+ countries convened to discuss youth perspectives on AI governance."
  },
  {
    id: 7,
    title: "European Policy Roundtable",
    date: "April 2025",
    location: "Brussels, Belgium",
    type: "In-Person",
    description: "Expert discussion on aligning the TRANSPARENT Framework with EU AI Act implementation."
  }
];

function EventCard({ event, isPast = false }: { event: typeof upcomingEvents[0]; isPast?: boolean }) {
  return (
    <div className={cn(
      "group border-t border-border py-12 transition-all duration-500 hover:bg-secondary/20",
      isPast && "opacity-75 hover:opacity-100"
    )}>
      <div className="flex flex-col md:flex-row gap-8 md:items-start justify-between">
        <div className="w-full md:w-1/4">
          <div className="flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-accent mb-2">
            <Calendar className="h-4 w-4" />
            <span>{event.date.split(',')[0]}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="w-full md:w-2/4">
          <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors tracking-tight">
            {event.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {event.description}
          </p>
        </div>

        <div className="w-full md:w-1/4 flex flex-col items-start md:items-end gap-3">
          <span className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border",
            event.type === 'Virtual'
              ? 'bg-blue-50 text-blue-700 border-blue-100'
              : event.type === 'Hybrid'
                ? 'bg-purple-50 text-purple-700 border-purple-100'
                : 'bg-green-50 text-green-700 border-green-100'
          )}>
            {event.type === 'Virtual' ? <Video className="h-3 w-3" /> : <Users className="h-3 w-3" />}
            {event.type}
          </span>

          {!isPast && (
            <Button variant="link" className="p-0 h-auto text-primary font-semibold group-hover:translate-x-1 transition-transform">
              Register <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          {isPast && (
            <Button variant="link" className="p-0 h-auto text-muted-foreground group-hover:text-primary transition-colors">
              View Recap
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-background section-padding pb-0">
        <div className="section-container">
          <div className="max-w-4xl">
            <p className="text-accent font-bold tracking-widest uppercase text-xs mb-6">
              Events & Media
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tight text-primary">
              Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Dialogue</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light border-l-2 border-accent pl-8 ml-2">
              We convene diverse stakeholders—from policymakers to youth activists—to shape the
              future of AI governance through rigorous debate and collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="flex items-end justify-between mb-16 border-b border-primary/10 pb-4">
            <h2 className="text-3xl font-bold text-primary tracking-tight">Upcoming Schedule</h2>
            <p className="text-sm text-muted-foreground hidden md:block">
              {upcomingEvents.length} events scheduled
            </p>
          </div>

          <div className="flex flex-col">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Media/Newsletter Interstitial */}
      <section className="bg-primary text-primary-foreground py-24 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff), linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff)', backgroundSize: '60px 60px', backgroundPosition: '0 0, 30px 30px' }}
        />

        <div className="section-container relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Stay Connected</h2>
              <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
                Our quarterly intelligence briefing delivers key insights on AI policy trends and
                governance developments directly to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  placeholder="Work email address"
                  className="flex-1 px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <Button variant="default" className="bg-white text-primary hover:bg-white/90">
                  Subscribe
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-6 rounded-lg border border-white/10 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-2">Press Inquiries</h3>
                <p className="text-sm text-white/60 mb-4">For media comments and interview requests.</p>
                <Link to="#" className="text-accent hover:text-white transition-colors text-sm font-semibold">Contact Press Team &rarr;</Link>
              </div>
              <div className="bg-white/5 p-6 rounded-lg border border-white/10 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-2">Speaking</h3>
                <p className="text-sm text-white/60 mb-4">Request a speaker from our leadership team.</p>
                <Link to="#" className="text-accent hover:text-white transition-colors text-sm font-semibold">Request Speaker &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events Archive */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-primary tracking-tight mb-4">Past Convenings</h2>
            <p className="text-muted-foreground max-w-2xl">
              An archive of our previous summits, workshops, and dialogues.
            </p>
          </div>

          <div className="flex flex-col">
            {pastEvents.map((event) => (
              <EventCard key={event.id} event={event} isPast />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" className="rounded-full">
              View Full Archive
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
