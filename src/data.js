import hero1 from "./assets/hero/hero-1.webp";
import hero2 from "./assets/hero/hero-2.webp";
import hero3 from "./assets/hero/hero-3.webp";

export const CONTACT = {
  embedUrl: "https://maps.google.com/maps?q=27.6762153,85.315988&hl=en&z=16&output=embed",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=27.6762153,85.315988",
  phone1: "01-5409001",
  phone2: "9801221222",
  email: "grihadesign.info@gmail.com",
  address: "Pulchowk-3, Lalitpur, Nepal",
  mapUrl:
    "https://www.google.com/maps/place/Griha+Design+%26+Construction+Pvt.+Ltd./@27.6762153,85.3134077,833m/data=!3m2!1e3!4b1!4m6!3m5!1s0x39eb19003373e75b:0x7b53ed9e525b01d9!8m2!3d27.6762153!4d85.315988",
  whatsapp: "https://wa.me/9779801221222",
  facebook: "https://www.facebook.com/grihadesignandconstruction",
  instagram: "https://www.instagram.com/griha_design_and_construction",
};

// Shapo review widget (create/edit it in your Shapo dashboard)
export const SHAPO_WIDGET_ID = "ed7e272afa556c25762b";

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Team", href: "#team" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const HERO_SLIDES = [
  {
    eyebrow: "EST. NEPAL · EARTHQUAKE-RESISTANT DESIGN",
    title: "Constructing With Skill & Creativity",
    copy:
      "We build safe, stylish and durable homes using Class-A materials and modern engineering — precision from the first sketch to the final key.",
    image: hero1,
  },
  {
    eyebrow: "RESIDENTIAL · COMMERCIAL · INSTITUTIONAL",
    title: "Your Dream Home, Our Expertise",
    copy:
      "From architectural blueprints to structural load calculations, our engineers turn ambitious ideas into buildings that stand for generations.",
    image: hero2,
  },
  {
    eyebrow: "122+ PROJECTS DELIVERED ACROSS NEPAL",
    title: "From Concept To Completion",
    copy:
      "Design, supervision, construction and finishing under one roof — so your project moves forward without the usual friction.",
    image: hero3,
  },
];

export const STATS = [
  { value: "122+", label: "Projects Completed", note: "since inception" },
  { value: "100%", label: "Positive Feedback", note: "client satisfaction" },
  { value: "12+", label: "Pending Projects", note: "in active pipeline" },
  { value: "5+", label: "Awards Won", note: "industry recognition" },
];

export const CLIENT_TYPES = [
  {
    icon: "home",
    title: "Residential",
    copy:
      "Private homes and apartments engineered for earthquake resistance without compromising on space, light or style.",
  },
  {
    icon: "commercial",
    title: "Commercial",
    copy:
      "Offices, retail and mixed-use buildings designed for durability, efficient footprints and long operating life.",
  },
  {
    icon: "institutional",
    title: "Institutional",
    copy:
      "Schools, clinics and municipal works built to public-safety standards with full civil-engineering support.",
  },
  {
    icon: "renovation",
    title: "Renovation & Retrofit",
    copy:
      "Structural reinforcement and modernisation for ageing buildings — restoring safety without starting from zero.",
  },
];

export const TEAM = [
  { name: "Siddhi Bhakta Maharjan", role: "Managing Director", image: "/team/siddhi-bhakta-maharjan.webp" },
  { name: "Sandip Budhathoki", role: "Managing Director", image: "/team/sandip-budhathoki.webp" },
  { name: "Niran Tuladhar", role: "Managing Director", image: "/team/niran-tuladhar.webp" },
  { name: "Pradeep Thapa", role: "Senior Architect", image: "/team/pradeep-thapa.webp" },
  { name: "Smriti Thapa", role: "Junior Architect", image: "/team/smriti-thapa.webp" },
  { name: "Shir Singh Maharjan", role: "Civil Engineer", image: "/team/shir-singh-maharjan.webp" },
  { name: "Rudra Bahadur Basnet", role: "Admin Officer", image: "/team/rudra-bahadur-basnet.webp" },
  { name: "Sani Datta Maharjan", role: "Admin Officer", image: "/team/sani-datta-maharjan.webp" },
  { name: "Sanish Maharjan", role: "Accountant", image: "/team/sanish-maharjan.webp" },
  { name: "Niroj Koirala", role: "Civil Engineer", image: "/team/niroj-koirala.webp" },
  { name: "Suman Kumar Shrestha", role: "Civil Engineer", image: "/team/suman-kumar-shrestha.webp" },
];

export const PROCESS = [
  {
    step: "01",
    icon: "consult",
    title: "Consult & Survey",
    copy: "We visit the site, understand your brief and budget, and scope the project honestly.",
    points: ["Site visit", "Brief & budget", "Scope outline"],
  },
  {
    step: "02",
    icon: "design",
    title: "Design & Engineer",
    copy: "Architectural drawings, 3D visualisation and structural load calculations, refined with you.",
    points: ["Architectural drawings", "3D visualisation", "Structural design"],
  },
  {
    step: "03",
    icon: "build",
    title: "Build & Supervise",
    copy: "Class-A materials, on-site engineers and transparent progress updates through every phase.",
    points: ["Class-A materials", "On-site engineers", "Progress updates"],
  },
  {
    step: "04",
    icon: "handover",
    title: "Finish & Handover",
    copy: "Final finishing, quality checks, and a building that's genuinely ready to move into.",
    points: ["Final finishing", "Quality checks", "Key handover"],
  },
];

export const TESTIMONIALS = [
  {
    name: "Pradip Thapa",
    role: "Client",
    quote:
      "Griha's site supervision is the most disciplined I've worked with on a Kathmandu Valley project — deadlines held, and quality never slipped.",
  },
  {
    name: "Bikram Tamang",
    role: "Client",
    quote:
      "They walked us through every structural decision in plain language. Our home was finished on schedule and within the quoted budget.",
  },
  {
    name: "Tek Bahadur Gautam",
    role: "Client",
    quote:
      "Earthquake-resistant construction was our top priority. Griha's engineers took that seriously from the foundation up.",
  },
];

export const SERVICES = [
  { icon: "build", title: "Residential & Commercial Construction", copy: "Homes, apartments and commercial buildings built to code with Class-A materials." },
  { icon: "design", title: "Architectural & Structural Design", copy: "Drawings and load calculations engineered for earthquake resistance." },
  { icon: "interior", title: "Interior & Exterior Design", copy: "Façades and interiors planned together so the finished building feels cohesive." },
  { icon: "renovate", title: "Renovation & Retrofitting", copy: "Strengthen and modernise existing buildings without starting from scratch." },
  { icon: "extend", title: "Home Extensions & Remodeling", copy: "Add floors, rooms and new layouts that work with your existing structure." },
  { icon: "civil", title: "Civil Engineering Works", copy: "Foundations, retaining walls and site works handled by qualified engineers." },
  { icon: "consult", title: "Consultancy & Supervision", copy: "Independent technical advice and on-site supervision for your own project." },
  { icon: "land", title: "Land Development & Plotting", copy: "Survey, planning and plotting to turn raw land into build-ready sites." },
];
