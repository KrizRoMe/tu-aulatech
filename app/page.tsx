import { Briefcase, Sparkles, Clock, Search, ArrowRight } from "lucide-react";

const cursos = [
  {
    titulo: "Desarrollo Web",
    descripcion: "Aprende HTML, CSS y JavaScript creando proyectos reales.",
    nivel: "Principiante",
    imagen: "/course-web.svg",
  },
  {
    titulo: "JavaScript",
    descripcion: "Domina los fundamentos de JavaScript moderno.",
    nivel: "Intermedio",
    imagen: "/course-js.svg",
  },
  {
    titulo: "Git y GitHub",
    descripcion: "Aprende a trabajar con control de versiones.",
    nivel: "Principiante",
    imagen: "/course-git.svg",
  },
];

const beneficios = [
  {
    icono: Briefcase,
    titulo: "Proyectos prácticos",
    descripcion: "Construye proyectos reales que puedes sumar a tu portafolio.",
  },
  {
    icono: Sparkles,
    titulo: "Contenido actualizado",
    descripcion: "Cursos revisados constantemente con las últimas herramientas.",
  },
  {
    icono: Clock,
    titulo: "Aprende a tu ritmo",
    descripcion: "Accede al contenido cuando quieras, sin horarios fijos.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold text-indigo-700">AulaTech</span>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium text-slate-700 hover:text-indigo-700">
              Inicio
            </a>
            <a href="#cursos" className="text-sm font-medium text-slate-700 hover:text-indigo-700">
              Cursos
            </a>
            <a href="#nosotros" className="text-sm font-medium text-slate-700 hover:text-indigo-700">
              Nosotros
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {/* ERROR 3: botón de icono sin nombre accesible (sin aria-label ni texto) */}
            <button className="rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-indigo-700">
              <Search className="h-5 w-5" />
            </button>
            <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
              Iniciar sesión
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Aprende tecnología. Construye tu futuro.
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Desarrolla habilidades en programación, desarrollo web y tecnología con
            cursos prácticos.
          </p>
          <a
            href="#cursos"
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            Explorar cursos
          </a>
        </div>

        <div className="flex flex-col items-center">
          {/* ERROR 1: imagen sin atributo alt */}
          <img
            src="/hero-illustration.svg"
            width={480}
            height={360}
            className="w-full max-w-md drop-shadow-xl"
          />
          {/* ERROR 4: contraste insuficiente (texto gris claro sobre fondo blanco) */}
          <p className="mt-3 text-sm text-gray-300">
            Ilustración generada con fines educativos
          </p>
        </div>
      </section>

      {/* Cursos destacados */}
      <section id="cursos" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-slate-900">Cursos destacados</h2>
            {/* ERROR 6: enlace de solo icono sin nombre accesible */}
            <a
              href="#cursos"
              className="hidden items-center gap-1 text-indigo-700 hover:text-indigo-900 sm:flex"
            >
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {cursos.map((curso) => (
              <article
                key={curso.titulo}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <img
                  src={curso.imagen}
                  alt={`Ilustración del curso ${curso.titulo}`}
                  width={400}
                  height={220}
                  className="h-44 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-3 w-fit rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                    Nivel: {curso.nivel}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{curso.titulo}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{curso.descripcion}</p>
                  <button className="mt-6 rounded-lg border border-indigo-600 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50">
                    Ver curso
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Aprende haciendo */}
      <section id="nosotros" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-900">
          Aprende haciendo
        </h2>
        <div className="grid gap-10 sm:grid-cols-3">
          {beneficios.map((beneficio) => {
            const Icono = beneficio.icono;
            return (
              <div key={beneficio.titulo} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                  <Icono className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{beneficio.titulo}</h3>
                <p className="mt-2 text-sm text-slate-600">{beneficio.descripcion}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Formulario de suscripción */}
      <section className="bg-indigo-700 py-20">
        <div className="mx-auto max-w-xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white">¿Quieres recibir nuevos cursos?</h2>
          <p className="mt-3 text-indigo-100">
            Suscríbete y te avisamos cuando publiquemos contenido nuevo.
          </p>

          <form className="mt-8 flex flex-col gap-4 text-left">
            <div>
              {/* ERROR 5: label sin htmlFor y input sin id (no están asociados) */}
              <label className="mb-1 block text-sm font-medium text-white">Nombre</label>
              <input
                type="text"
                placeholder="Tu nombre"
                className="w-full rounded-lg border border-transparent px-4 py-3 text-slate-900 focus:border-indigo-300 focus:outline-none"
              />
            </div>

            <div>
              {/* ERROR 2: input de email sin label asociado, solo placeholder */}
              <input
                type="email"
                placeholder="Ingresa tu correo"
                className="w-full rounded-lg border border-transparent px-4 py-3 text-slate-900 focus:border-indigo-300 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-white px-4 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
            >
              Suscribirme
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row">
            <div>
              <span className="text-xl font-bold text-white">AulaTech</span>
              <p className="mt-2 text-sm text-slate-400">Aprende. Practica. Construye.</p>
            </div>

            <nav className="flex gap-6">
              <a href="#" className="text-sm text-slate-300 hover:text-white">
                Inicio
              </a>
              <a href="#cursos" className="text-sm text-slate-300 hover:text-white">
                Cursos
              </a>
              <a href="#nosotros" className="text-sm text-slate-300 hover:text-white">
                Nosotros
              </a>
            </nav>
          </div>

          <p className="mt-10 text-xs text-slate-400">
            © 2026 AulaTech. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
