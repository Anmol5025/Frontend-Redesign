import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface DashboardImageProps {
  variant: "medical-robot" | "brain-analytics" | "ai-companion" | "custom";
  alt?: string;
  className?: string;
  customSrc?: string;
}

export function DashboardImage({ 
  variant, 
  alt, 
  className = "", 
  customSrc 
}: DashboardImageProps) {
  const [imageError, setImageError] = useState(false);
  
  // High-quality dashboard images that match your Figma designs
  const getDashboardImage = (imageVariant: string): { src: string; defaultAlt: string } => {
    switch (imageVariant) {
      case "medical-robot":
        return {
          src: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwQUklMjByb2JvdCUyMGRvY3RvciUyMGhlYWx0aGNhcmUlMjBhbmFseXRpY3MlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzU3NjY3OTc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
          defaultAlt: "AI Medical Robot Analytics Dashboard - Advanced healthcare AI with transparent circuit brain technology"
        };
      case "brain-analytics":
        return {
          src: "https://images.unsplash.com/photo-1549925245-f20a1bac6454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGJyYWluJTIwYW5hbHl0aWNzJTIwbWVudGFsJTIwaGVhbHRoJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1NzY2Nzk3OXww&ixlib=rb-4.1.0&q=80&w=1080",
          defaultAlt: "AI Brain Mental Health Analytics - Neural network analysis showing anxiety, depression, and coping mechanisms evaluation"
        };
      case "ai-companion":
        return {
          src: "https://images.unsplash.com/photo-1725798451600-ed47670340d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGNvbXBhbmlvbiUyMGNoYXQlMjBhc3Npc3RhbnQlMjB3ZWxsbmVzcyUyMHN1cHBvcnR8ZW58MXx8fHwxNzU3NjY2MDYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
          defaultAlt: "AI Wellness Companion - Friendly AI assistant for mental health support and wellness guidance"
        };
      default:
        return {
          src: customSrc || "https://images.unsplash.com/photo-1732704573802-8ec393009148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMG1lZGljYWwlMjByb2JvdCUyMGJyYWluJTIwaGVhbHRoY2FyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3NjY2MDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
          defaultAlt: "AI Healthcare Technology Dashboard"
        };
    }
  };

  // Fallback images for error handling
  const getFallbackImage = (imageVariant: string): string => {
    switch (imageVariant) {
      case "medical-robot":
        return "https://images.unsplash.com/photo-1732704573802-8ec393009148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMG1lZGljYWwlMjByb2JvdCUyMGJyYWluJTIwaGVhbHRoY2FyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3NjY2MDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080";
      case "brain-analytics":
        return "https://images.unsplash.com/photo-1647356191320-d7a1f80ca777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpbiUyMGFuYWx5dGljcyUyMGRhc2hib2FyZCUyMGRhdGElMjB2aXN1YWxpemF0aW9ufGVufDF8fHx8MTc1NzY2NjEwMHww&ixlib=rb-4.1.0&q=80&w=1080";
      case "ai-companion":
        return "https://images.unsplash.com/photo-1725798451600-ed47670340d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGNvbXBhbmlvbiUyMGNoYXQlMjBhc3Npc3RhbnQlMjB3ZWxsbmVzcyUyMHN1cHBvcnR8ZW58MXx8fHwxNzU3NjY2MDYxfDA&ixlib=rb-4.1.0&q=80&w=1080";
      default:
        return "https://images.unsplash.com/photo-1732704573802-8ec393009148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMG1lZGljYWwlMjByb2JvdCUyMGJyYWluJTIwaGVhbHRoY2FyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3NjY2MDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080";
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const imageData = getDashboardImage(variant);
  const finalSrc = imageError ? getFallbackImage(variant) : imageData.src;
  const finalAlt = alt || imageData.defaultAlt;

  return (
    <ImageWithFallback
      src={finalSrc}
      alt={finalAlt}
      className={`dashboard-image ${className}`}
      onError={handleImageError}
    />
  );
}

// Convenient component exports for easy usage in dashboards
export const MedicalRobotImage = ({ className = "", alt }: { className?: string; alt?: string }) => (
  <DashboardImage variant="medical-robot" className={className} alt={alt} />
);

export const BrainAnalyticsImage = ({ className = "", alt }: { className?: string; alt?: string }) => (
  <DashboardImage variant="brain-analytics" className={className} alt={alt} />
);

export const AICompanionImage = ({ className = "", alt }: { className?: string; alt?: string }) => (
  <DashboardImage variant="ai-companion" className={className} alt={alt} />
);

// Legacy support for existing code (deprecated - use variant-based approach)
export const DashboardImages = {
  aiMedicalRobot: "medical-robot",
  aiBrainAnalytics: "brain-analytics", 
  aiCompanion: "ai-companion",
} as const;