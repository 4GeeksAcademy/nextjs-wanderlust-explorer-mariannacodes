import Link from "next/link";
import { CATEGORIES } from "@/types/experience";
import FeaturedExperiences from "@/components/FeaturedExperiences";

const Home = () => (
	<div className="space-y-12">
		<section className="rounded-3xl bg-gradient-to-br from-brand to-cyan-500 px-6 py-16 text-center text-white">
			<h1 className="mx-auto max-w-3xl text-3xl font-bold sm:text-4xl">
				Descubre experiencias únicas alrededor del mundo
			</h1>
			<p className="mx-auto mt-4 max-w-xl text-white/90">
				Encuentra aventuras, sabores y momentos inolvidables en cada destino.
			</p>
			<Link className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand" href="/experiences">
				Explorar experiencias
			</Link>
		</section>
		<section className="space-y-4">
			<h2 className="text-2xl font-bold">Explora por categoría</h2>
			<div className="flex flex-wrap gap-3">
				{CATEGORIES.map((category) => (
					<Link className="rounded-full border bg-white px-4 py-2 text-brand hover:bg-brand-light" href={`/experiences?category=${category}`} key={category}>
						{category}
					</Link>
				))}
			</div>
		</section>
		<section className="space-y-4">
			<h2 className="text-2xl font-bold">Mejor valoradas</h2>
			<FeaturedExperiences />
		</section>
	</div>
);

export default Home;
