# 🌍 Wanderlust Explorer

App interactiva con React y Next.js para descubrir, buscar, filtrar y guardar experiencias de viaje alrededor del mundo. MVP del explorador de **Wanderlust Labs**.

## 🚀 Cómo ejecutar

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## 🗺️ Páginas

| Ruta | Descripción |
|---|---|
| `/` | Home con sección hero |
| `/experiences` | Explorador con búsqueda y filtros (categoría y destino) sincronizados con la URL |
| `/experiences/[id]` | Detalle de una experiencia |
| `/favorites` | Experiencias marcadas como favoritas |
| `/profile` | Perfil simulado con contador de favoritos |

Ejemplo de enlace compartible: `/experiences?search=vela&category=Adventure&destination=Croatia`

## 🎨 Design References

Antes de construir los componentes, analicé estas interfaces reales de descubrimiento de experiencias:

### 1. Airbnb Experiences
### 1. Airbnb Experiences — https://www.airbnb.es/s/experiences ###
- **Qué tomé:** tarjetas con imagen grande y bordes redondeados, icono de corazón sobre la foto, rating y precio en la parte inferior.

### 2. GetYourGuide
### 2. GetYourGuide — https://www.getyourguide.es ###
- **Qué tomé:** barra de búsqueda protagonista y filtros de categoría como botones tipo "chip".

### 3. Viator
### 3. Viator — https://www.viator.com ###
- **Qué tomé:** combinación de búsqueda + filtros visibles sobre el grid de resultados y contador de resultados.

## 🛠️ Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Estado: `useState`, Context nativo de React y query params de la URL (sin librerías externas)


## ✨ Funcionalidades

- 🔍 **Búsqueda por título** con regex case-insensitive (`new RegExp(term, "i")`), escapando caracteres especiales.
- 🏷️ **Filtros de categoría y destino** independientes y combinables con la búsqueda.
- 🔗 **Filtros en la URL** (`useSearchParams`, `usePathname`, `router.replace`): los enlaces se pueden compartir y los inputs se prerrellenan al cargar.
- ❤️ **Favoritos** compartidos entre páginas con `useState` en un `FavoritesProvider` (Context nativo de React) y pasados como props a las tarjetas.
- 🧭 **Navbar** con enlace activo mediante `usePathname`.
- 📄 **Título dinámico** del documento en el detalle con `useEffect`.
- 📱 Diseño **responsive** (mobile-first).

## 🧩 Arquitectura

```
src/
├── app/            → rutas: /, /experiences, /experiences/[id], /favorites, /profile
├── components/     → ExperienceCard, ExperienceGrid, SearchBar, FilterBar, Navbar, FavoriteButton…
├── context/        → FavoritesProvider
├── hooks/          → useFilters (filtros + URL), useFavorites
├── lib/            → filterExperiences, getExperienceById, getDestinations
├── data/           → experiences.ts (100 experiencias generadas con IA), user.ts
└── types/          → Experience, Category, UserProfile
```

## 🤖 Dataset

Las 100 experiencias de `src/data/experiences.ts` se generaron con un asistente de código con IA (GitHub Copilot): 20 por categoría y 51 países distintos.