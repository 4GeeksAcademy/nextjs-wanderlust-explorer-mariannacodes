import Image from "next/image";
import type { Experience } from "@/types/experience";

interface ExperienceInfoProps {
  experience: Experience;
}

const ExperienceInfo = ({ experience }: ExperienceInfoProps) => (
  <div className="space-y-6">
    <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
      <Image
        alt={experience.title}
        className="object-cover"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 66vw"
        src={experience.imageUrl}
      />
    </div>
    <span className="inline-block rounded-full bg-brand-light px-3 py-1 text-sm text-brand">
      {experience.category}
    </span>
    <h1 className="text-3xl font-bold">{experience.title}</h1>
    <div className="flex flex-wrap gap-4 text-gray-600">
      <span>📍 {experience.destination}</span>
      <span>★ {experience.rating.toFixed(1)}</span>
      <span>⏱️ {experience.duration}</span>
    </div>
    <p className="leading-relaxed text-gray-700">{experience.description}</p>
  </div>
);

export default ExperienceInfo;
