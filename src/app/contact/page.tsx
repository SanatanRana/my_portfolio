import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { SocialCard } from "@/components/cards/SocialCard";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Sanatan Rana via direct email, contact form, or official social channels.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <Mail className="h-3.5 w-3.5" />
            <span>Reach Out</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s Connect.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Whether you&apos;re hiring a software developer, exploring a startup
            idea, or simply want to exchange notes on technology and business—I
            would be glad to hear from you.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="glass-surface rounded-3xl p-6">
              <h2 className="text-base font-bold text-white">Direct Details</h2>
              <div className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#C4B5FD]" />
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-white hover:text-[#C4B5FD]"
                  >
                    {profileData.email}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#C4B5FD]" />
                  <span>{profileData.location}</span>
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {socialLinks.map((item) => (
                <SocialCard key={item.platform} item={item} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
