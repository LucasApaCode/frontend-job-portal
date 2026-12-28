# Portal de Empleo — Landing Page

Landing page de un portal de empleo construida con **Next.js 15 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS 4**. Es un proyecto de portafolio centrado en maquetación y UI: solo frontend, con datos de ejemplo declarados dentro de los propios componentes.

## Secciones

| Sección | Qué incluye |
| --- | --- |
| **Hero** | Titular y barra de búsqueda con campos de cargo y ciudad |
| **Categorías** | Grilla de categorías laborales con cantidad de vacantes (8 categorías) |
| **Empleos** | Tarjetas con logo, cargo, ubicación, tipo de contrato y urgencia |
| **Empresas destacadas** | Carrusel de compañías top |
| **Info** | Bloque de valor con imagen y beneficios |
| **Planes y tarifas** | Tarjetas de precios: Básico, Estándar y Premium |
| **Reseñas** | Carrusel de testimonios de usuarios |
| **Navbar / Footer** | Navegación responsive con menú mobile, footer y botón de volver arriba |

## Detalles de UI

- Modo claro/oscuro con `next-themes`
- Animaciones de scroll con AOS
- Carruseles con `react-multi-carousel`
- Efecto tilt en tarjetas con `react-parallax-tilt`
- Iconografía con `react-icons`

## Stack

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS 4
- **Extras:** next-themes · AOS · react-multi-carousel · react-parallax-tilt · react-icons

## Cómo correrlo

```bash
git clone https://github.com/LucasApaCode/frontend-job-portal.git
cd frontend-job-portal
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Estructura

```
app/             layout, page y estilos globales (App Router)
components/
  Home/          Hero, Category, Job, TopCompany, Info, Price, Review, Navbar, Footer
  Helper/        ScrollToTop, ThemeToggler, SectionHeading
  Hoc/           Provider (tema)
constant/        NavLinks
public/images/   logos, avatares e imágenes de ejemplo
```

## Estado

Proyecto de práctica de maquetación. No tiene backend ni autenticación: los enlaces navegan a `#` y los datos son estáticos.
