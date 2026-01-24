import { Link } from "react-router-dom";
import { Calendar, MapPin, ArrowRight, Video, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";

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
    <div className={`card-elevated p-6 md:p-8 ${isPast ? 'opacity-80' : ''}`}>
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
          event.type === 'Virtual' 
            ? 'bg-blue-100 text-blue-800' 
            : event.type === 'Hybrid'
            ? 'bg-purple-100 text-purple-800'
            : 'bg-green-100 text-green-800'
        }`}>
          {event.type === 'Virtual' ? <Video className="h-3 w-3" /> : <Users className="h-3 w-3" />}
          {event.type}
        </span>
        {isPast && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-secondary text-muted-foreground">
            Completed
          </span>
        )}
      </div>
      
      <h3 className="font-display text-xl font-semibold mb-3">{event.title}</h3>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{event.location}</span>
        </div>
      </div>
      
      <p className="text-muted-foreground mb-6">{event.description}</p>
      
      {!isPast && (
        <Button variant="navyOutline" size="sm">
          Learn More <ArrowRight className="ml-2 h-3 w-3" />
        </Button>
      )}
    </div>
  );
}

export default function EventsPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground section-padding">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="text-gold font-medium tracking-wide uppercase text-sm mb-4">
              Events & Media
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Convening for Change
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              From international summits to virtual dialogues, TruthInTech brings together 
              diverse stakeholders to advance ethical AI governance through meaningful 
              conversation and collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground max-w-2xl">
              Join us at our upcoming convenings to engage with the global AI governance community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-cream py-16">
        <div className="section-container">
          <div className="bg-primary rounded-lg p-8 md:p-12 text-primary-foreground">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                  Stay Informed
                </h3>
                <p className="text-primary-foreground/80">
                  Subscribe to our newsletter for event announcements, policy updates, 
                  and opportunities to get involved.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-md bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <Button variant="gold" size="lg">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">Past Events</h2>
            <p className="text-muted-foreground max-w-2xl">
              Explore our history of impactful convenings and the conversations that have 
              shaped our approach to AI governance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {pastEvents.map((event) => (
              <EventCard key={event.id} event={event} isPast />
            ))}
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section className="section-padding bg-secondary">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">Media & Publications</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Access recordings, policy briefs, and educational materials from our events.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Event Recordings",
                description: "Watch recordings of keynotes, panels, and workshops from our past events.",
                cta: "View Library"
              },
              {
                title: "Policy Briefs",
                description: "Download policy recommendations and research outputs from our convenings.",
                cta: "Browse Documents"
              },
              {
                title: "Photo Gallery",
                description: "Visual documentation of our global engagement and community impact.",
                cta: "View Gallery"
              }
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-lg p-8 text-center">
                <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground mb-6">{item.description}</p>
                <Button variant="outline" size="sm">
                  {item.cta} <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
