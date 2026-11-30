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
![Airbnb Experiences](docs/design-references/airbnb-experiences.png)
- **Qué tomé:** tarjetas con imagen grande y bordes redondeados, icono de corazón sobre la foto, rating y precio en la parte inferior.

### 2. GetYourGuide
![GetYourGuide](docs/design-references/getyourguide.png)
- **Qué tomé:** barra de búsqueda protagonista y filtros de categoría como botones tipo "chip".

### 3. Viator
![Viator](docs/design-references/viator.png)
- **Qué tomé:** combinación de búsqueda + filtros visibles sobre el grid de resultados y contador de resultados.

## 🛠️ Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Estado: `useState`, Context nativo de React y query params de la URL (sin librerías externas)