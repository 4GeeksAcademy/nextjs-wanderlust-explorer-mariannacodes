import { Suspense } from "react";
import ExperiencesExplorer from "@/components/ExperiencesExplorer";

const ExperiencesPage = () => (
	<Suspense
		fallback={
			<p className="text-center text-gray-500">Cargando experiencias…</p>
		}
	>
		<ExperiencesExplorer />
	</Suspense>
);

export default ExperiencesPage;
