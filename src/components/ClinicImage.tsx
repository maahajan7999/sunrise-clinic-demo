import { CLINIC_CONFIG } from "../config";
import { PhotoFrame } from "./PhotoFrame";

interface ClinicImageProps {
  src?: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export function ClinicImage({
  alt,
  className = "",
}: ClinicImageProps) {
  return (
    <PhotoFrame
      variant="clinic"
      label="Photo here"
      caption={alt || `${CLINIC_CONFIG.clinicName} · ${CLINIC_CONFIG.shortLocation}`}
      className={className}
    />
  );
}
