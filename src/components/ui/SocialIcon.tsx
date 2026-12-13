import React from "react";
import { Github, Linkedin, Youtube, Instagram, Facebook } from "lucide-react";
import { SocialPlatform } from "@/types";

export function SocialIcon({
  platform,
  className = "h-5 w-5",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case "YouTube":
      return <Youtube className={className} aria-hidden="true" />;
    case "Instagram":
      return <Instagram className={className} aria-hidden="true" />;
    case "Facebook":
      return <Facebook className={className} aria-hidden="true" />;
    case "GitHub":
      return <Github className={className} aria-hidden="true" />;
    case "LinkedIn":
      return <Linkedin className={className} aria-hidden="true" />;
  }
}
