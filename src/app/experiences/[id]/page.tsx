import { Suspense } from "react";
import ExperienceDetail from "@/components/ExperienceDetail";

const ExperiencePage = () => (
  <Suspense
    fallback={
      <p className="text-center text-gray-500">Cargando experiencia…</p>
    }
  >
    <ExperienceDetail />
  </Suspense>
);

export default ExperiencePage;
