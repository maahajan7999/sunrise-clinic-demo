import { CLINIC_CONFIG } from "../config";
import { PhotoFrame } from "./PhotoFrame";

interface DoctorPhotoPlaceholderProps {
  className?: string;
}

export function DoctorPhotoPlaceholder({
  className = "",
}: DoctorPhotoPlaceholderProps) {
  return (
    <PhotoFrame
      variant="doctor"
      label="Photo here"
      caption={`${CLINIC_CONFIG.doctorName} — ${CLINIC_CONFIG.doctorRole}`}
      className={className}
    />
  );
}
