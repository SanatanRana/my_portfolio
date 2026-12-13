import { GalleryItem, GalleryCategory } from "@/types";

/**
 * Photo Gallery Data.
 * Organized with Sanatan's real NCC, campus, professional, and personal photos,
 * plus placeholder slots for categories awaiting uploads (Business, Travel).
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "gal-prof-1",
    title: "Formal Portrait",
    caption: "Professional blazer portrait.",
    category: "Professional",
    src: "/images/profile/hero-blazer.jpg",
    date: "2026",
    location: "Bhopal, MP",
    orientation: "portrait",
    objectPosition: "50% 25%",
    isPlaceholder: false,
  },
  {
    id: "gal-ncc-events-1",
    title: "NCC Annual Camp Parade Ground",
    caption:
      "National Cadet Corps (NCC) parade ground formation with cadets and officers.",
    category: "Events",
    src: "/images/gallery/ncc-parade-ground.jpg",
    date: "2024",
    location: "NCC Camp Ground",
    orientation: "landscape",
    objectPosition: "50% 50%",
    isPlaceholder: false,
  },
  {
    id: "gal-memories-1",
    title: "Campus — 'Be the change you want to see'",
    caption:
      "At college standing beside the wall quote that inspires my personal motto.",
    category: "Memories",
    src: "/images/profile/campus-be-the-change.jpg",
    date: "2025",
    location: "OIST Bhopal",
    orientation: "portrait",
    objectPosition: "50% 30%",
    isPlaceholder: false,
  },
  {
    id: "gal-ncc-events-2",
    title: "NCC Directorate Night Parade Standee",
    caption:
      "National Cadet Corps (MP & CG Directorate) — 'In khaki pride, they march in line.'",
    category: "Events",
    src: "/images/gallery/ncc-motto-night.jpg",
    date: "2024",
    location: "NCC Camp",
    orientation: "portrait",
    objectPosition: "50% 60%",
    isPlaceholder: false,
  },
  {
    id: "gal-prof-2",
    title: "Outdoor Formal Portrait",
    caption: "Black blazer portrait in natural light.",
    category: "Professional",
    src: "/images/profile/sanatan-portrait.jpg",
    date: "2025",
    location: "Madhya Pradesh",
    orientation: "portrait",
    objectPosition: "50% 35%",
    isPlaceholder: false,
  },
  {
    id: "gal-personal-1",
    title: "Celebrating Personal Milestones",
    caption: "A proud milestone moment outdoors.",
    category: "Personal",
    src: "/images/gallery/personal-car-milestone.jpg",
    date: "2025",
    location: "Madhya Pradesh",
    orientation: "portrait",
    objectPosition: "50% 35%",
    isPlaceholder: false,
  },
  {
    id: "gal-business-1",
    title: "Ventures & Brainstorming (Placeholder)",
    caption:
      "Photo Placeholder — Ready for your business, product pitch, or meetup photos.",
    category: "Business",
    src: "/images/gallery/placeholder-business.svg",
    date: "2026",
    location: "India",
    orientation: "landscape",
    isPlaceholder: true,
  },
  {
    id: "gal-travel-1",
    title: "Travel & Exploration (Placeholder)",
    caption:
      "Photo Placeholder — Ready for your travel and outdoor photography.",
    category: "Travel",
    src: "/images/gallery/placeholder-travel.svg",
    date: "2025",
    location: "India",
    orientation: "landscape",
    isPlaceholder: true,
  },
];

export const galleryCategories: ("All" | GalleryCategory)[] = [
  "All",
  "Professional",
  "Personal",
  "Events",
  "Travel",
  "Business",
  "Memories",
];
