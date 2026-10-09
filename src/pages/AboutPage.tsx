import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe, Users, MapPin, Target, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import founderImage from "@/assets/founder-headshot.png";
import veeraImage from "@/assets/veera-gurusamy.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

const countryNames: Record<string, string> = {
  af: "Afghanistan", ax: "Aland Islands", al: "Albania", dz: "Algeria", as: "American Samoa",
  ad: "Andorra", ao: "Angola", ai: "Anguilla", aq: "Antarctica", ag: "Antigua and Barbuda",
  ar: "Argentina", am: "Armenia", aw: "Aruba", au: "Australia", at: "Austria", az: "Azerbaijan",
  bs: "Bahamas", bh: "Bahrain", bd: "Bangladesh", bb: "Barbados", by: "Belarus", be: "Belgium",
  bz: "Belize", bj: "Benin", bm: "Bermuda", bt: "Bhutan", bo: "Bolivia", ba: "Bosnia and Herzegovina",
  bw: "Botswana", bv: "Bouvet Island", br: "Brazil", io: "British Indian Ocean Territory",
  bn: "Brunei Darussalam", bg: "Bulgaria", bf: "Burkina Faso", bi: "Burundi", kh: "Cambodia",
  cm: "Cameroon", ca: "Canada", cv: "Cape Verde", ky: "Cayman Islands", cf: "Central African Republic",
  td: "Chad", cl: "Chile", cn: "China", cx: "Christmas Island", cc: "Cocos (Keeling) Islands",
  co: "Colombia", km: "Comoros", cg: "Congo", cd: "Congo, Democratic Republic", ck: "Cook Islands",
  cr: "Costa Rica", ci: "Cote D'Ivoire", hr: "Croatia", cu: "Cuba", cy: "Cyprus", cz: "Czech Republic",
  dk: "Denmark", dj: "Djibouti", dm: "Dominica", do: "Dominican Republic", ec: "Ecuador", eg: "Egypt",
  sv: "El Salvador", gq: "Equatorial Guinea", er: "Eritrea", ee: "Estonia", et: "Ethiopia",
  fk: "Falkland Islands", fo: "Faroe Islands", fj: "Fiji", fi: "Finland", fr: "France",
  gf: "French Guiana", pf: "French Polynesia", tf: "French Southern Territories", ga: "Gabon",
  gm: "Gambia", ge: "Georgia", de: "Germany", gh: "Ghana", gi: "Gibraltar", gr: "Greece",
  gl: "Greenland", gd: "Grenada", gp: "Guadeloupe", gu: "Guam", gt: "Guatemala", gg: "Guernsey",
  gn: "Guinea", gw: "Guinea-Bissau", gy: "Guyana", ht: "Haiti", hm: "Heard Island and Mcdonald Islands",
  va: "Holy See (Vatican State)", hn: "Honduras", hk: "Hong Kong", hu: "Hungary",
  is: "Iceland", in: "India", id: "Indonesia", ir: "Iran", iq: "Iraq", ie: "Ireland",
  im: "Isle of Man", il: "Israel", it: "Italy", jm: "Jamaica", jp: "Japan", je: "Jersey",
  jo: "Jordan", kz: "Kazakhstan", ke: "Kenya", ki: "Kiribati", kp: "North Korea", kr: "South Korea",
  kw: "Kuwait", kg: "Kyrgyzstan", la: "Laos", lv: "Latvia", lb: "Lebanon", ls: "Lesotho",
  lr: "Liberia", ly: "Libya", li: "Liechtenstein", lt: "Lithuania", lu: "Luxembourg",
  mo: "Macao", mk: "Macedonia", mg: "Madagascar", mw: "Malawi", my: "Malaysia", mv: "Maldives",
  ml: "Mali", mt: "Malta", mh: "Marshall Islands", mq: "Martinique", mr: "Mauritania",
  mu: "Mauritius", yt: "Mayotte", mx: "Mexico", fm: "Micronesia", md: "Moldova", mc: "Monaco",
  mn: "Mongolia", me: "Montenegro", ms: "Montserrat", ma: "Morocco", mz: "Mozambique",
  mm: "Myanmar", na: "Namibia", nr: "Nauru", np: "Nepal", nl: "Netherlands", an: "Netherlands Antilles",
  nc: "New Caledonia", nz: "New Zealand", ni: "Nicaragua", ne: "Niger", ng: "Nigeria",
  nu: "Niue", nf: "Norfolk Island", mp: "Northern Mariana Islands", no: "Norway", om: "Oman",
  pk: "Pakistan", pw: "Palau", ps: "Palestine", pa: "Panama", pg: "Papua New Guinea",
  py: "Paraguay", pe: "Peru", ph: "Philippines", pn: "Pitcairn", pl: "Poland", pt: "Portugal",
  pr: "Puerto Rico", qa: "Qatar", re: "Reunion", ro: "Romania", ru: "Russian Federation",
  rw: "Rwanda", sh: "Saint Helena", kn: "Saint Kitts and Nevis", lc: "Saint Lucia",
  pm: "Saint Pierre and Miquelon", vc: "Saint Vincent", ws: "Samoa",
  sm: "San Marino", st: "Sao Tome and Principe", sa: "Saudi Arabia", sn: "Senegal",
  rs: "Serbia", sc: "Seychelles", sl: "Sierra Leone", sg: "Singapore", sk: "Slovakia",
  si: "Slovenia", sb: "Solomon Islands", so: "Somalia", za: "South Africa", gs: "South Georgia",
  es: "Spain", lk: "Sri Lanka", sd: "Sudan", sr: "Suriname", sj: "Svalbard",
  sz: "Swaziland", se: "Sweden", ch: "Switzerland", sy: "Syria", tw: "Taiwan",
  tj: "Tajikistan", tz: "Tanzania", th: "Thailand", tl: "Timor-Leste", tg: "Togo",
  tk: "Tokelau", to: "Tonga", tt: "Trinidad and Tobago", tn: "Tunisia", tr: "Turkey",
  tm: "Turkmenistan", tc: "Turks and Caicos Islands", tv: "Tuvalu", ug: "Uganda",
  ua: "Ukraine", ae: "United Arab Emirates", gb: "United Kingdom", us: "United States",
  um: "US Minor Outlying Islands", uy: "Uruguay", uz: "Uzbekistan", vu: "Vanuatu",
  ve: "Venezuela", vn: "Viet Nam", vg: "British Virgin Islands", vi: "US Virgin Islands",
  wf: "Wallis and Futuna", eh: "Western Sahara", ye: "Yemen", zm: "Zambia", zw: "Zimbabwe"
};

const activeLocations: Record<string, { type: string; typeName: string; details: string; colorClass: string }> = {
  us: {
    type: "chapter",
    typeName: "Active Chapters & Policy Hubs",
    colorClass: "text-blue-400",
    details: "TruthInTech Hub. Directing national policy frameworks, coordinating local school/university chapters, and organizing AI literacy workshops."
  },
  in: {
    type: "education",
    typeName: "University Chapters & Technical Workshops",
    colorClass: "text-emerald-400",
    details: "Mentored 2,000+ students in collaboration with KIET University. Developing hands-on AI auditing seminars and community labs."
  },
  fr: {
    type: "policy",
    typeName: "International Partnerships & Policy Forums",
    colorClass: "text-amber-400",
    details: "UNESCO Learning Planet summit presenter. Advancing youth advocacy in international AI governance and civic trust dialogues."
  },
  be: {
    type: "policy",
    typeName: "European Policy Dialogues",
    colorClass: "text-amber-400",
    details: "Partnership with Europe-based PM4TheWorld network and participation in EU AI Act multi-stakeholder consultations."
  },
  ke: {
    type: "education",
    typeName: "Educational Programs & Chapter Development",
    colorClass: "text-purple-400",
    details: "Educational seminars, digital literacy workshops, and chapters expanding across Nairobi high schools and communities."
  },
  zw: {
    type: "chapter",
    typeName: "Youth Chapters & Robotics Partnerships",
    colorClass: "text-pink-400",
    details: "Collaborating with NextGen Labs and their robotics tech camp in Zimbabwe to advance digital literacy and youth tech participation."
  },
  jm: {
    type: "education",
    typeName: "EthicaAI Fellowship & Caribbean Outreach",
    colorClass: "text-purple-400",
    details: "Partnering with the EthicaAI fellowship to bring AI ethics education and tech governance to Jamaica and the Caribbean."
  }
};

const AnimatedCounter = ({ value, duration = 1500 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useScrollReveal(0.1);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 10);
    const step = Math.ceil(end / (duration / incrementTime));
    
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isVisible, value, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const InteractiveMap = () => {
  const [mapSvg, setMapSvg] = useState<string>("");
  const [hoveredCountry, setHoveredCountry] = useState<{
    code: string;
    name: string;
    activeLoc?: typeof activeLocations[string];
  } | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    fetch("/world-map.svg")
      .then((res) => res.text())
      .then((data) => {
        let cleanSvg = data;
        const svgStart = data.indexOf("<svg");
        if (svgStart !== -1) {
          cleanSvg = data.slice(svgStart);
        }
        // Force width and height to be responsive
        cleanSvg = cleanSvg.replace(/width="[^"]+"/, 'width="100%"');
        cleanSvg = cleanSvg.replace(/height="[^"]+"/, 'height="100%"');
        setMapSvg(cleanSvg);
      });
  }, []);

  const handleMouseOver = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as SVGElement;
    if (!target) return;

    const elementWithId = target.closest("path[id], g[id]");
    if (!elementWithId) return;

    const countryId = elementWithId.getAttribute("id");
    if (!countryId) return;

    const code = countryId.toLowerCase();
    
    if (code === "world-map" || code.startsWith("layer") || code === "grid") return;

    let name = countryNames[code] || code.toUpperCase();
    let activeLoc = activeLocations[code] || (
      ["gb", "de", "nl", "it", "es", "ch", "at", "se", "no", "dk", "ie", "pt", "pl"].includes(code)
        ? {
            type: "policy",
            typeName: "International Partnerships & Policy Forums",
            colorClass: "text-amber-400",
            details: "Europe Hub & PM4TheWorld network partnership. Advancing youth-led AI governance and presenting at international forums like the UNESCO Learning Planet summit."
          }
        : undefined
    );

    // France specific check: only show active details for the mainland path, not the colonies/islands
    if (code === "fr") {
      const isMainland = target.classList.contains("mainland") || target.getAttribute("class") === "mainland";
      if (!isMainland) {
        activeLoc = undefined;
        name = "French Territory";
      }
    }

    setHoveredCountry({
      code,
      name,
      activeLoc
    });

    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseOut = () => {
    setHoveredCountry(null);
  };

  return (
    <div className="relative w-full bg-slate-900/40 rounded-2xl overflow-hidden p-2 md:p-4 border border-white/10 flex flex-col items-center">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <style dangerouslySetInnerHTML={{__html: `
        #world-map {
          width: 100% !important;
          height: auto !important;
          max-height: 480px !important;
        }
        #world-map path, #world-map g {
          fill: rgba(255, 255, 255, 0.1);
          stroke: rgba(96, 165, 250, 0.35);
          stroke-width: 0.8px;
          transition: fill 0.2s, stroke 0.2s, filter 0.2s;
        }
        #world-map path:hover, #world-map g:hover {
          fill: rgba(96, 165, 250, 0.2) !important;
          stroke: rgba(96, 165, 250, 0.6) !important;
          cursor: pointer;
        }

        /* Highlight Active Countries with Glows */
        #world-map #us, #world-map #us path {
          fill: rgba(59, 130, 246, 0.25) !important;
          stroke: rgba(59, 130, 246, 0.8) !important;
        }
        #world-map #in, #world-map #in path {
          fill: rgba(16, 185, 129, 0.25) !important;
          stroke: rgba(16, 185, 129, 0.8) !important;
        }
        
        /* Highlight Europe (Mainland France, Belgium, Germany, UK, etc.) */
        #world-map #fr .mainland,
        #world-map #be,
        #world-map #de,
        #world-map #gb, #world-map #gb path,
        #world-map #it,
        #world-map #es,
        #world-map #nl,
        #world-map #ch,
        #world-map #at,
        #world-map #se, #world-map #se path,
        #world-map #no, #world-map #no path,
        #world-map #dk,
        #world-map #ie,
        #world-map #pt,
        #world-map #pl {
          fill: rgba(245, 158, 11, 0.25) !important;
          stroke: rgba(245, 158, 11, 0.8) !important;
        }
        
        #world-map #ke, #world-map #ke path {
          fill: rgba(139, 92, 246, 0.25) !important;
          stroke: rgba(139, 92, 246, 0.8) !important;
        }
        #world-map #zw, #world-map #zw path {
          fill: rgba(236, 72, 153, 0.25) !important;
          stroke: rgba(236, 72, 153, 0.8) !important;
        }
        #world-map #jm, #world-map #jm path {
          fill: rgba(139, 92, 246, 0.25) !important;
          stroke: rgba(139, 92, 246, 0.8) !important;
        }

        /* Active hover effects */
        #world-map #us:hover, #world-map #us path:hover {
          fill: rgba(59, 130, 246, 0.5) !important;
          filter: drop-shadow(0 0 6px rgba(59, 130, 246, 0.5));
        }
        #world-map #in:hover, #world-map #in path:hover {
          fill: rgba(16, 185, 129, 0.5) !important;
          filter: drop-shadow(0 0 6px rgba(16, 185, 129, 0.5));
        }
        
        #world-map #fr .mainland:hover,
        #world-map #be:hover,
        #world-map #de:hover,
        #world-map #gb:hover, #world-map #gb path:hover,
        #world-map #it:hover,
        #world-map #es:hover,
        #world-map #nl:hover,
        #world-map #ch:hover,
        #world-map #at:hover,
        #world-map #se:hover, #world-map #se path:hover,
        #world-map #no:hover, #world-map #no path:hover,
        #world-map #dk:hover,
        #world-map #ie:hover,
        #world-map #pt:hover,
        #world-map #pl:hover {
          fill: rgba(245, 158, 11, 0.5) !important;
          filter: drop-shadow(0 0 6px rgba(245, 158, 11, 0.5));
        }
        
        #world-map #ke:hover, #world-map #ke path:hover {
          fill: rgba(139, 92, 246, 0.5) !important;
          filter: drop-shadow(0 0 6px rgba(139, 92, 246, 0.5));
        }
        #world-map #zw:hover, #world-map #zw path:hover {
          fill: rgba(236, 72, 153, 0.5) !important;
          filter: drop-shadow(0 0 6px rgba(236, 72, 153, 0.5));
        }
        #world-map #jm:hover, #world-map #jm path:hover {
          fill: rgba(139, 92, 246, 0.5) !important;
          filter: drop-shadow(0 0 6px rgba(139, 92, 246, 0.5));
        }
      `}} />

      {mapSvg ? (
        <div
          dangerouslySetInnerHTML={{ __html: mapSvg }}
          onMouseOver={handleMouseOver}
          onMouseMove={handleMouseMove}
          onMouseOut={handleMouseOut}
          className="w-full flex items-center justify-center"
        />
      ) : (
        <div className="w-full aspect-[2/1] flex items-center justify-center text-muted-foreground font-mono text-xs uppercase tracking-wider animate-pulse py-12">
          Loading Global Visualization...
        </div>
      )}

      {hoveredCountry && (
        <div
          style={{
            position: "absolute",
            left: `${tooltipPos.x}px`,
            top: `${tooltipPos.y - 12}px`,
            transform: "translate(-50%, -100%)",
            pointerEvents: "none"
          }}
          className="z-50 w-64 md:w-72 bg-[#09090b]/95 border border-white/10 backdrop-blur-xl rounded-xl p-4 shadow-[0_10px_35px_rgba(0,0,0,0.9)] text-left transition-all duration-75"
        >
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white/10" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-[5px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-[#09090b]" />

          <div className="flex flex-col gap-1.5">
            <span className={cn(
              "text-[9px] uppercase tracking-[0.2em] font-extrabold font-mono",
              hoveredCountry.activeLoc ? hoveredCountry.activeLoc.colorClass : "text-muted-foreground"
            )}>
              {hoveredCountry.activeLoc ? hoveredCountry.activeLoc.typeName : "International Network"}
            </span>
            <h4 className="text-sm font-bold text-white leading-tight">
              {hoveredCountry.name}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed font-light font-sans">
              {hoveredCountry.activeLoc ? hoveredCountry.activeLoc.details : "Part of TruthInTech's global network and outreach channels."}
            </p>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 p-2 md:p-2.5 rounded-lg border border-white/5 bg-black/40 backdrop-blur-md text-[8px] md:text-[10px] font-mono tracking-wider uppercase text-muted-foreground w-fit mx-auto md:mx-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Active Chapters</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          <span>Events & Education</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span>Policy & Partners</span>
        </div>
      </div>
    </div>
  );
};

// Reusable animated section component similar to HomePage
const RevealSection = ({
  children,
  className,
  delay = 0,
  animation = "up" // 'up' | 'left' | 'right'
}: {
  children: React.ReactNode,
  className?: string,
  delay?: number,
  animation?: "up" | "left" | "right"
}) => {
  const { ref, isVisible } = useScrollReveal(0.1);

  let hiddenClass = "reveal-hidden";
  let visibleClass = "reveal-visible";

  if (animation === "left") {
    hiddenClass = "reveal-hidden-left";
    visibleClass = "reveal-visible-left";
  } else if (animation === "right") {
    hiddenClass = "reveal-hidden-right";
    visibleClass = "reveal-visible-right";
  }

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

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16 relative overflow-hidden">
        {/* Abstract pattern */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] border border-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] border border-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />

        <div className="section-container relative z-10">
          <RevealSection className="max-w-3xl">
            <p className="text-white/90 font-bold tracking-widest uppercase text-[10px] mb-3">
              About TruthInTech
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight leading-tight">
              Building a Future Where <br /> Technology Serves Democracy
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/90 leading-relaxed font-light">
              We are a youth-led, globally oriented initiative working at the
              intersection of AI ethics, public policy, and education to ensure
              that technology advances democratic values.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Mission & Global Impact Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="space-y-12">
            
            {/* 1. Global Impact Heading */}
            <RevealSection animation="up" className="text-center md:text-left">
              <div className="text-primary font-mono text-xs tracking-widest uppercase font-bold">
                GLOBAL IMPACT
              </div>
            </RevealSection>

            {/* 2. Expanded World Map Card */}
            <RevealSection animation="up" delay={100} className="w-full">
              <div className="relative border border-white/10 bg-black/40 rounded-3xl p-3 md:p-6 overflow-hidden backdrop-blur-sm group hover:border-primary/20 transition-all duration-500 shadow-2xl">
                {/* Subtle background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] opacity-60 pointer-events-none" />
                
                <InteractiveMap />
              </div>
            </RevealSection>

            {/* 3. Our Mission & Stats Grid (Below the map) */}
            <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-start">
              
              {/* Our Mission (Spans 4 columns) */}
              <RevealSection animation="left" className="space-y-6 lg:col-span-4 lg:sticky lg:top-24">
                <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                  Our Mission
                </h2>
                <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    We believe that artificial intelligence should be developed and governed
                    through inclusive, youth-led AI governance frameworks that respect human
                    rights, promote transparency, and protect democratic institutions.
                  </p>
                  <p>
                    Our mission is to bridge the gap between rapid technological acceleration
                    and responsible public oversight. Through education, civic dialogue, and
                    multilateral policy engagement, we empower the next generation to audit
                    AI systems and shape the decisions governing emerging technology.
                  </p>
                </div>
              </RevealSection>

              {/* Statistics Grid (Spans 8 columns) */}
              <div className="lg:col-span-8 grid md:grid-cols-3 gap-6 h-full">
                {/* Stat 1: Students Reached */}
                <RevealSection animation="right" delay={150} className="h-full">
                  <div className="border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:border-emerald-500/20 transition-colors h-full flex flex-col justify-between">
                    <div>
                      <div className="text-4xl font-extrabold text-white mb-2 font-mono flex items-baseline gap-0.5">
                        <AnimatedCounter value={6000} />+
                      </div>
                      <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-3">STUDENTS REACHED</div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light mt-auto">
                      Through in-person events, virtual webinars, interactive sessions, and educational programming with schools and universities around the world.
                    </p>
                  </div>
                </RevealSection>

                {/* Stat 2: Policy Engagement */}
                <RevealSection animation="right" delay={200} className="h-full">
                  <div className="border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:border-blue-500/20 transition-colors h-full flex flex-col justify-between">
                    <div>
                      <div className="text-4xl font-extrabold text-white mb-2 font-mono">
                        GLOBAL
                      </div>
                      <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-3">POLICY ENGAGEMENT</div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light mt-auto">
                      Youth perspectives brought into international conversations on artificial intelligence governance, including engagement with United Nations forums and global policy discussions.
                    </p>
                  </div>
                </RevealSection>

                {/* Stat 3: Chapters & Network */}
                <RevealSection animation="right" delay={250} className="h-full">
                  <div className="border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:border-amber-500/20 transition-colors h-full flex flex-col justify-between">
                    <div>
                      <div className="text-4xl font-extrabold text-white mb-2 font-mono flex items-baseline gap-0.5">
                        <AnimatedCounter value={20} />+
                      </div>
                      <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-3">COUNTRIES ESTABLISHED</div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light mt-auto">
                      Youth-led chapters, fellowship cohorts, and educational initiatives spanning 20+ countries including the United States, India, Europe, Kenya, Zimbabwe, and Jamaica.
                    </p>
                  </div>
                </RevealSection>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Executive Leadership Section */}
      <section className="section-padding bg-background border-t border-white/5">
        <div className="section-container">
          <RevealSection className="max-w-3xl mx-auto text-center mb-16">
            <div className="text-primary font-mono text-xs tracking-widest uppercase font-bold mb-3">
              LEADERSHIP
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
              Executive Leadership
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Guiding TruthInTech’s global governance agenda, legislative advocacy, and youth-led policy frameworks.
            </p>
          </RevealSection>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto items-stretch">
            {/* Long Nguyen (Left) */}
            <RevealSection animation="left" className="h-full">
              <div className="bg-card rounded-2xl border border-white/10 overflow-hidden shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col h-full group">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                  <img
                    src={founderImage}
                    alt="Long Nguyen"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-primary font-mono text-xs tracking-widest uppercase font-bold mb-2">
                      FOUNDER & DIRECTOR
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 tracking-tight">Long Nguyen</h3>
                    <p className="text-sm font-medium text-emerald-400 mb-5">
                      Youth AI Governance & International Policy
                    </p>
                    <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                      <p>
                        Long Nguyen founded TruthInTech to address the critical governance gap in artificial intelligence. As a UN SDSN Forum Youth Delegate, Long has represented youth perspectives at major international assemblies including the UN General Assembly (UNGA80), the United Nations STI Forum, and UNESCO's Learning Planet conference in Paris.
                      </p>
                      <p>
                        With an interdisciplinary background spanning law, public policy, AI ethics, and global education, Long leads TruthInTech’s strategic outreach to ensure technology systems serve democratic values, civil liberties, and international public trust.
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-mono">Executive Leadership</span>
                    <a
                      href="https://www.linkedin.com/in/long-nguyen4/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold inline-flex items-center gap-1 transition-colors"
                    >
                      LinkedIn Profile <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* Veera Gurusamy (Right) */}
            <RevealSection animation="right" delay={150} className="h-full">
              <div className="bg-card rounded-2xl border border-white/10 overflow-hidden shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col h-full group">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                  <img
                    src={veeraImage}
                    alt="Veera Gurusamy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-primary font-mono text-xs tracking-widest uppercase font-bold mb-2">
                      LEGISLATIVE DIRECTOR
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 tracking-tight">Veera Gurusamy</h3>
                    <p className="text-sm font-medium text-emerald-400 mb-5">
                      Legislative Affairs, Congressional Policy & Civic Advocacy
                    </p>
                    <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                      <p>
                        Veera Gurusamy serves as Legislative Director at TruthInTech, spearheading policy formulation and legislative engagement. He brings distinguished Capitol Hill experience from the Alliance for American Leadership in Washington, D.C.—meeting with Members of Congress and senior staff, authoring policy briefings and congressional leave-behinds, preparing bill summaries, and drafting newsletters distributed to over 10,000 congressional staffers.
                      </p>
                      <p>
                        Veera also worked with CT State Representative Anthony Nolan observing General Assembly legislative sessions, leads the Connecticut chapter of the Budget Bridge Foundation drafting financial literacy policy papers for Senator Douglas McCrory, serves as Administrative Director for the High School Caucus, and won Best Delegate at Harvard Model Congress 2026. At TruthInTech, he leads legislative strategy to codify responsible AI standards into actionable public policy.
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-mono">Legislative Affairs</span>
                    <a
                      href="https://www.linkedin.com/in/veera-gurusamy-1910a1344/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold inline-flex items-center gap-1 transition-colors"
                    >
                      LinkedIn Profile <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary/30">
        <div className="section-container">
          <RevealSection className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 tracking-tight">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground">
              These principles guide everything we do, from our policy recommendations
              to how we convene our community.
            </p>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Transparency",
                description: "We practice what we preach, maintaining openness in our own processes and decision-making."
              },
              {
                title: "Inclusion",
                description: "We actively seek diverse perspectives, especially from communities most affected by AI systems."
              },
              {
                title: "Evidence-Based",
                description: "Our recommendations are grounded in rigorous research and real-world experience."
              },
              {
                title: "Collaboration",
                description: "We believe in the power of multi-stakeholder partnership to create lasting change."
              }
            ].map((value, idx) => (
              <RevealSection key={value.title} delay={idx * 100} className="text-center group">
                <div className="w-16 h-16 bg-white border border-border rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <span className="text-primary font-sans text-2xl font-bold group-hover:text-primary-foreground transition-colors">
                    {value.title[0]}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="section-container text-center">
          <RevealSection className="mb-12">
            <h2 className="text-3xl font-bold mb-4 tracking-tight">Global Collaboration</h2>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              TruthInTech works with a diverse network of partners including academic
              institutions, civil society organizations, and international bodies.
            </p>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              "Academic Partners",
              "NGO Partners",
              "Government Bodies",
              "Tech Companies"
            ].map((partner, idx) => (
              <RevealSection key={partner} delay={idx * 100} className="bg-white/5 rounded-lg p-8 text-center border border-white/10 backdrop-blur-sm">
                <p className="font-semibold text-white/90">{partner}</p>
              </RevealSection>
            ))}
          </div>

          <RevealSection className="inline-block">
            <Link to="#" className="text-accent hover:text-white transition-colors border-b border-accent/50 hover:border-white pb-1">
              Become a Partner
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-background section-padding border-t border-border">
        <div className="section-container text-center">
          <RevealSection>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 tracking-tight">
              Join Our Mission
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
              Whether through attending events, contributing to research, or partnering
              with us on initiatives, there are many ways to get involved.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="default" size="lg" className="rounded-full px-8">
                Contact Us
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8" asChild>
                <Link to="/events">
                  View Events <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>
    </Layout>
  );
}
