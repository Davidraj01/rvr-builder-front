import {
  Building2, Sofa, ShieldCheck, Users, Sparkles, Ruler, Facebook, Instagram, Globe
} from "lucide-react";

import elevationNightRed from "./assets/projects/elevation-night-red.jpg";
import elevationYellow from "./assets/projects/elevation-yellow.jpg";
import elevationNavyFront from "./assets/projects/elevation-navy-front.jpg";
import elevationDetail from "./assets/projects/elevation-detail.jpg";
import designBedroomTv from "./assets/projects/design-bedroom-tv.jpg";
import designBedroom from "./assets/projects/design-bedroom.jpg";
import designBathroom from "./assets/projects/design-bathroom.jpg";
import designWardrobe from "./assets/projects/design-wardrobe.jpg";
import designFoyer from "./assets/projects/design-foyer.jpg";
import siteExterior from "./assets/projects/site-exterior.jpg";
import siteLivingTv from "./assets/projects/site-living-tv.jpg";
import siteCeilingSwing from "./assets/projects/site-ceiling-swing.jpg";
import siteHallWide from "./assets/projects/site-hall-wide.jpg";
import rvrLogo from "./assets/rvr-logo.png";

export { rvrLogo };

export const BRAND = {
  name: "RVR Builders",
  tagline: "We Build Your Dreams",
  short: "Construction & Interiors"
};

export const CONTACT = {
  phone: "+91 93448 11434",
  phoneRaw: "919344811434",
  email: "rvrbuildersarani@gmail.com",
  addressLine: "88, Bharathiyar Street (Back Side), Kosapalaiyam",
  city: "Arani, Tamil Nadu",
  pincode: "632301"
};

export const SOCIAL_LINKS = [
  { label: "Google", href: "https://www.google.com/search?kgmid=%2Fg%2F11xgg638l_&hl=en-IN&q=RVR%20BUILDERS&shem=epsd1%2Cltae%2Crimspwouoe&shndl=30&source=sh%2Fx%2Floc%2Fosrp%2Fm1%2F4&kgs=8801c6c57af8122d", icon: Globe },
  { label: "Facebook", href: "https://www.facebook.com/share/19EA98i7xh/", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/rvr_builders", icon: Instagram }
];

export const NAV = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/contact", "Contact"]
];

export const heroSlides = [
  { src: siteExterior, alt: "Completed RVR Builders residence exterior" },
  { src: elevationNightRed, alt: "Contemporary residence elevation at night" },
  { src: siteHallWide, alt: "Spacious finished living hall" },
  { src: elevationYellow, alt: "Modern yellow elevation design" },
  { src: designBedroomTv, alt: "Master bedroom and TV unit interior design" },
  { src: elevationNavyFront, alt: "Navy residential facade design" }
];

export const services = [
  { id: "building-construction", title: "Building Construction", text: "Quality-focused construction solutions for residential and commercial spaces.", icon: Building2, image: elevationNightRed },
  { id: "residential-construction", title: "Residential Construction", text: "Homes designed around your lifestyle, requirements, and long-term comfort.", icon: Ruler, image: elevationYellow },
  { id: "commercial-construction", title: "Commercial Construction", text: "Professional construction solutions for offices, commercial buildings, and business spaces.", icon: Building2, image: elevationNavyFront },
  { id: "renovation-remodeling", title: "Renovation & Remodeling", text: "Transform existing spaces with carefully planned renovation and remodeling.", icon: Sparkles, image: elevationDetail },
  { id: "residential-interiors", title: "Residential Interiors", text: "Personalized interiors balancing comfort, functionality, and style.", icon: Sofa, image: designBedroom },
  { id: "commercial-interiors", title: "Commercial Interiors", text: "Professional environments designed to support your business and brand.", icon: Users, image: designBedroomTv },
  { id: "modular-kitchen", title: "Modular Kitchen", text: "Smart, functional, and stylish kitchen solutions for modern living.", icon: Ruler, image: designBathroom },
  { id: "complete-interiors", title: "Complete Interior Solutions", text: "From concept and planning to execution and finishing, we create complete spaces.", icon: Sofa, image: designFoyer }
];

export const projects = [
  { name: "Contemporary Residence", location: "Arani, Tamil Nadu", category: "Construction", image: elevationNightRed },
  { name: "Modern Elevation Design", location: "Arani, Tamil Nadu", category: "Construction", image: elevationYellow },
  { name: "Residential Facade", location: "Arani, Tamil Nadu", category: "Construction", image: elevationNavyFront },
  { name: "Elevation Detailing", location: "Arani, Tamil Nadu", category: "Construction", image: elevationDetail },
  { name: "Completed Residence", location: "Arani, Tamil Nadu", category: "Construction", image: siteExterior },
  { name: "Master Bedroom & TV Unit", location: "Arani, Tamil Nadu", category: "Interiors", image: designBedroomTv },
  { name: "Bedroom Interior", location: "Arani, Tamil Nadu", category: "Interiors", image: designBedroom },
  { name: "Bathroom Design", location: "Arani, Tamil Nadu", category: "Interiors", image: designBathroom },
  { name: "Wardrobe & Storage", location: "Arani, Tamil Nadu", category: "Interiors", image: designWardrobe },
  { name: "Foyer Design", location: "Arani, Tamil Nadu", category: "Interiors", image: designFoyer },
  { name: "Living Room & TV Unit", location: "Arani, Tamil Nadu", category: "Interiors", image: siteLivingTv },
  { name: "False Ceiling Detail", location: "Arani, Tamil Nadu", category: "Interiors", image: siteCeilingSwing },
  { name: "Living Hall", location: "Arani, Tamil Nadu", category: "Interiors", image: siteHallWide }
];

export const projectVideos = [
  { name: "3D Elevation Walkthrough", video: "/videos/elevation-walkthrough.mp4", poster: "/videos/elevation-walkthrough-poster.jpg", time: "0:45", kind: "Design preview" },
  { name: "Completed Home Walkthrough", video: "/videos/home-walkthrough.mp4", poster: "/videos/home-walkthrough-poster.jpg", time: "1:08", kind: "Finished home" }
];

export const pillars = [
  { icon: ShieldCheck, t: "Quality First", d: "Attention to quality at every stage of the project.", c: "c1" },
  { icon: Users, t: "Professional Execution", d: "Experienced professionals working with a structured approach.", c: "c2" },
  { icon: Sparkles, t: "Customer Focused", d: "Your requirements and vision remain at the centre.", c: "c3" },
  { icon: Building2, t: "End-to-End Solutions", d: "Construction and interiors under one roof.", c: "c4" }
];

export const values = [
  ["Quality", "We believe quality should never be compromised."],
  ["Integrity", "We maintain transparency and professionalism."],
  ["Innovation", "We embrace modern ideas and practical design solutions."],
  ["Commitment", "We stay committed to our clients and their project goals."]
];

export const approach = [
  ["Building Construction", "Quality-focused construction solutions for residential and commercial spaces."],
  ["Residential Construction", "Homes designed around your lifestyle, requirements, and long-term comfort."],
  ["Renovation & Remodeling", "Transform existing spaces with carefully planned renovation and remodeling."],
  ["Interior Solutions", "Personalized interiors balancing comfort, functionality, and style."]
];

export const images = {
  elevationNightRed, elevationYellow, elevationNavyFront, elevationDetail,
  designBedroomTv, designBedroom, designBathroom, designWardrobe, designFoyer,
  siteExterior, siteLivingTv, siteCeilingSwing, siteHallWide
};
