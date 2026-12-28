import kids from "@/assets/4kids.jpg";
import kidsMobile from "@/assets/4kids-m.jpg";
import weather from "@/assets/weather.jpg";
import vocab from "@/assets/vocab-bridge.jpg";

export const shots: Record<string, { src: string; mobile?: string }> = {
  "4kids": { src: kids, mobile: kidsMobile },
  weather: { src: weather },
  "vocab-bridge": { src: vocab },
};
