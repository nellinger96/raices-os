import { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Pause, Play } from "lucide-react";
import { motion } from "framer-motion";
import "./index.css";

const WHATSAPP_LINK =
  "https://wa.me/19099264118?text=Hola%20Ra%C3%ADces%20OS.%0A%0AMe%20interesa%20un%20proyecto.%0A%0A%E2%80%A2%20Nombre%3A%0A%E2%80%A2%20Empresa%3A%0A%E2%80%A2%20%C2%BFQu%C3%A9%20necesitas%3F%0A%E2%98%90%20P%C3%A1gina%20web%0A%E2%98%90%20Software%20personalizado%0A%E2%98%90%20Automatizaci%C3%B3n%0A%E2%98%90%20No%20estoy%20seguro%0A%0ACu%C3%A9ntame%20un%20poco%20sobre%20tu%20negocio.";

const projects = [
  {
    number: "01",
    name: "NEXO OS",
    label: "Sistema empresarial",
    headline: "Un solo sistema para operar dos negocios.",
    description:
      "Creamos una plataforma personalizada para Alma que centraliza prospectos, empleados, ventas, concursos, planes de pago y rastreo de pólizas.",
    features: ["Prospectos", "Empleados", "Ventas", "Planes de pago", "Policy tracker"],
    link: "https://alianzasoftware.netlify.app/",
    media: "/media/nexo.mp4",
    secondaryMedia: "/media/nexo1.mp4",
  },
  {
    number: "02",
    name: "Iglesia de Todos los Días",
    label: "Sistema para iglesia",
    headline: "Una iglesia más organizada, conectada y preparada para crecer.",
    description:
      "Ayudamos a Pastor Socrates con una plataforma para organizar la iglesia, compartir información y crear cursos o clases para su congregación.",
    features: ["Anuncios", "Eventos", "Visitantes", "Cursos", "Congregación"],
    link: "https://iglesiadetodoslosdias.church/todos-los-dias",
    media: "/media/church.mp4",
    secondaryMedia: "/media/pastordash.mp4",
  },
  {
    number: "03",
    name: "CaterflowOS",
    label: "Software para catering",
    headline: "Un sistema para manejar eventos, clientes y operación interna.",
    description:
      "Creamos un sistema para Clara que ayuda con clientes, contratos, preparación de cocina, facturas, ingresos, dashboard y analíticas.",
    features: ["Clientes", "Contratos", "Kitchen prep", "Facturas", "Analytics"],
    link: "https://caterflowos.netlify.app/",
    media: "/media/cateros.mp4",
  },
];

const websites = [
  {
    name: "Las Cazuelas",
    type: "Restaurante",
    link: "https://lascazuelas.netlify.app/",
  },
  {
    name: "Book Hibachi",
    type: "Reservas privadas",
    link: "https://bookhibachi.com",
  },
];

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F0E8] text-[#12372F]">
      <Navbar />
      <OpeningScene />
      <ProblemScene />
      <ProjectGallery />
      <WebsiteScene />
      <PhilosophyScene />
      <ProcessScene />
      <InvestmentScene />
      <FinalCTA />
      <MobileWhatsAppButton />
    </main>
  );
}

function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#12372F]/10 bg-[#F5F0E8]/85 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#" className="flex items-center gap-3">
          <img
            src="/media/raiceslogo.png"
            alt="Raíces OS Logo"
            className="h-12 w-auto object-contain md:h-14"
          />
        </a>

        <nav className="hidden items-center gap-8 text-sm text-[#12372F]/65 md:flex">
          <a href="#proyectos" className="hover:text-[#12372F]">
            Proyectos
          </a>
          <a href="#proceso" className="hover:text-[#12372F]">
            Proceso
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#12372F]/20 px-5 py-2.5 text-[#12372F] hover:bg-[#12372F] hover:text-[#F5F0E8]"
          >
            Hablemos por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

function OpeningScene() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 md:px-8">
      <div className="absolute -left-40 top-0 h-[700px] w-[700px] rounded-full bg-[#1E5A48]/12 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[560px] w-[560px] rounded-full bg-[#B88A2E]/16 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-xs font-black uppercase tracking-[0.38em] text-[#B88A2E]"
          >
            Raíces OS
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="max-w-5xl text-[15vw] font-black leading-[0.86] tracking-[-0.08em] text-[#12372F] sm:text-[12vw] md:text-[6.8vw]"
          >
            Sistemas digitales para negocios que ya no pueden operar como antes.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-[#12372F]/70 md:text-xl"
          >
            Diseñamos software, páginas web, dashboards y automatizaciones para
            negocios locales que necesitan orden, presencia y sistemas hechos a
            la medida.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#proyectos"
              className="w-full rounded-full bg-[#12372F] px-7 py-4 text-center text-sm font-black uppercase tracking-[0.16em] text-[#F5F0E8] sm:w-auto"
            >
              Ver proyectos
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border border-[#12372F]/20 px-7 py-4 text-center text-sm font-black uppercase tracking-[0.16em] text-[#12372F] sm:w-auto"
            >
              Hablemos por WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="absolute inset-0 rounded-full bg-[#B88A2E]/20 blur-3xl" />
          <div className="relative rounded-[3rem] border border-[#12372F]/10 bg-white/70 p-8 shadow-2xl shadow-[#12372F]/10">
            <img
              src="/media/raiceslogo.png"
              alt="Raíces OS"
              className="mx-auto w-full max-w-[430px] object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProblemScene() {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl border-y border-[#12372F]/10 py-20">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="mb-8 text-xs font-black uppercase tracking-[0.38em] text-[#B88A2E]">
              El problema
            </p>
            <h2 className="text-5xl font-black leading-[0.9] tracking-[-0.07em] md:text-8xl md:leading-[0.85]">
              Excel. WhatsApp. Papel. Memoria.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-[#12372F]/70 md:text-xl md:leading-9">
            Así empiezan muchos negocios. Pero no es así como escalan. Cuando tu
            operación depende de mensajes perdidos, hojas desordenadas y
            seguimiento manual, el negocio empieza a perder dinero sin darse
            cuenta.
          </p>
        </div>
      </div>
    </section>
  );
}

function ProjectGallery() {
  return (
    <section id="proyectos" className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-8 text-xs font-black uppercase tracking-[0.38em] text-[#B88A2E]">
          Trabajo real
        </p>

        <h2 className="max-w-5xl text-5xl font-black leading-[0.9] tracking-[-0.07em] md:text-8xl md:leading-[0.88]">
          Proyectos construidos para clientes reales.
        </h2>
      </div>

      <div className="mt-14 space-y-8 md:mt-20 md:space-y-10">
        {projects.map((project) => (
          <ProjectScene key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectScene({ project }) {
  const mainVideoRef = useRef(null);
  const secondaryVideoRef = useRef(null);
  const [mainPlaying, setMainPlaying] = useState(false);
  const [secondaryPlaying, setSecondaryPlaying] = useState(false);

  const toggleMainVideo = () => {
    const video = mainVideoRef.current;
    if (!video) return;

    if (mainPlaying) {
      video.pause();
      setMainPlaying(false);
    } else {
      video.play();
      setMainPlaying(true);
    }
  };

  const toggleSecondaryVideo = () => {
    const video = secondaryVideoRef.current;
    if (!video) return;

    if (secondaryPlaying) {
      video.pause();
      setSecondaryPlaying(false);
    } else {
      video.play();
      setSecondaryPlaying(true);
    }
  };

  return (
    <article className="mx-auto grid max-w-7xl gap-6 rounded-[2rem] border border-[#12372F]/10 bg-white p-4 shadow-xl shadow-[#12372F]/10 md:min-h-[85vh] md:grid-cols-[1.08fr_0.92fr] md:gap-8 md:rounded-[2.5rem] md:p-8">
      <div className="relative flex min-h-[420px] items-center justify-center overflow-visible rounded-[1.5rem] border border-[#12372F]/10 bg-[#12372F] p-5 md:min-h-[620px] md:rounded-[2rem] md:p-8">
        <div className="absolute inset-0 rounded-[1.5rem] bg-[radial-gradient(circle_at_50%_20%,rgba(184,138,46,0.28),transparent_45%)] md:rounded-[2rem]" />

        <div className="relative w-full max-w-[720px] rounded-[1.4rem] border border-white/10 bg-[#071E19] p-3 shadow-2xl shadow-black/40 md:rounded-[1.75rem] md:p-4">
          <div className="mb-3 flex items-center justify-between px-1 md:mb-4">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-white/25" />
              <span className="h-3 w-3 rounded-full bg-white/25" />
              <span className="h-3 w-3 rounded-full bg-white/25" />
            </div>

            <p className="hidden text-xs uppercase tracking-[0.25em] text-white/45 sm:block">
              Preview
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[1rem] border border-white/10 bg-black">
            <video
              ref={mainVideoRef}
              src={project.media}
              className="block h-full w-full object-cover"
              muted
              loop
              playsInline
              preload="metadata"
            />

            <button
              onClick={toggleMainVideo}
              className="absolute bottom-4 left-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/90 text-[#12372F] shadow-xl backdrop-blur-md transition hover:scale-105"
              aria-label={mainPlaying ? "Pausar video principal" : "Reproducir video principal"}
            >
              {mainPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>

          {project.secondaryMedia && (
            <div className="absolute bottom-6 right-6 z-20 w-[42%] overflow-hidden rounded-[1rem] border border-white/20 bg-black shadow-2xl shadow-black/70 md:-bottom-8 md:-right-8 md:w-[42%] md:rounded-[1.25rem]">
              <video
                ref={secondaryVideoRef}
                src={project.secondaryMedia}
                className="block h-full w-full object-cover"
                muted
                loop
                playsInline
                preload="metadata"
              />

              <button
                onClick={toggleSecondaryVideo}
                className="absolute bottom-3 left-3 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/90 text-[#12372F] shadow-xl backdrop-blur-md transition hover:scale-105 md:h-10 md:w-10"
                aria-label={secondaryPlaying ? "Pausar video secundario" : "Reproducir video secundario"}
              >
                {secondaryPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col justify-between p-2 md:p-8">
        <div>
          <div className="flex items-center justify-between gap-5 border-b border-[#12372F]/10 pb-6">
            <p className="text-sm font-black text-[#B88A2E]">{project.number}</p>
            <p className="text-right text-xs font-bold uppercase tracking-[0.22em] text-[#12372F]/45 md:tracking-[0.25em]">
              {project.label}
            </p>
          </div>

          <h3 className="mt-8 text-4xl font-black leading-[0.92] tracking-[-0.06em] md:mt-10 md:text-7xl">
            {project.headline}
          </h3>

          <p className="mt-7 text-base leading-8 text-[#12372F]/70 md:mt-8 md:text-lg">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.features.map((feature) => (
              <span
                key={feature}
                className="rounded-full border border-[#12372F]/10 bg-[#F5F0E8] px-4 py-2 text-sm text-[#12372F]/80"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-3 text-[#B88A2E]"
        >
          <span className="font-black uppercase tracking-[0.16em]">
            Abrir proyecto
          </span>
          <ArrowUpRight size={22} />
        </a>
      </div>
    </article>
  );
}

function WebsiteScene() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#12372F] p-6 text-[#F5F0E8] md:p-12">
        <p className="mb-8 text-xs font-black uppercase tracking-[0.38em] text-[#D4AF37]">
          Sitios web
        </p>

        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <h2 className="text-5xl font-black leading-[0.9] tracking-[-0.07em] md:text-8xl md:leading-[0.85]">
            Páginas que no parecen hechas con plantilla.
          </h2>

          <div className="grid gap-5">
            {websites.map((site) => (
              <a
                key={site.name}
                href={site.link}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 hover:border-[#D4AF37]/50 md:p-7"
              >
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-[#D4AF37]">
                    {site.type}
                  </p>
                  <h3 className="mt-3 text-3xl font-black tracking-[-0.06em] md:text-4xl">
                    {site.name}
                  </h3>
                </div>
                <ArrowUpRight className="shrink-0 text-[#D4AF37] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhilosophyScene() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl border-y border-[#12372F]/10 py-20 md:py-24">
        <p className="mb-8 text-xs font-black uppercase tracking-[0.38em] text-[#B88A2E]">
          Filosofía
        </p>

        <h2 className="max-w-6xl text-5xl font-black leading-[0.9] tracking-[-0.07em] md:text-9xl md:leading-[0.85]">
          No hacemos páginas. Creamos sistemas.
        </h2>

        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
          {[
            "Orden para operar con claridad.",
            "Imagen profesional para generar confianza.",
            "Herramientas diseñadas para crecer contigo.",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[2rem] border border-[#12372F]/10 bg-white p-7 shadow-lg shadow-[#12372F]/5"
            >
              <CheckCircle2 className="mb-8 text-[#B88A2E]" />
              <p className="text-2xl font-black leading-tight tracking-[-0.04em]">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessScene() {
  const steps = [
    "Conocemos tu negocio",
    "Diseñamos la solución",
    "Construimos contigo",
    "Capacitamos a tu equipo",
    "Seguimos mejorando",
  ];

  return (
    <section id="proceso" className="px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="mb-8 text-xs font-black uppercase tracking-[0.38em] text-[#B88A2E]">
          Proceso
        </p>

        <h2 className="max-w-4xl text-5xl font-black leading-[0.92] tracking-[-0.07em] md:text-8xl md:leading-[0.9]">
          Así convertimos una operación desordenada en un sistema.
        </h2>

        <div className="mt-14 grid gap-5 md:mt-16 md:grid-cols-5">
          {steps.map((step, index) => (
            <div
              key={step}
              className="min-h-[150px] border-t border-[#12372F]/20 pt-6 md:min-h-[240px]"
            >
              <p className="text-sm font-black text-[#B88A2E]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-10 text-3xl font-black leading-none tracking-[-0.06em] md:mt-20">
                {step}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InvestmentScene() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#12372F]/10 bg-white shadow-xl shadow-[#12372F]/10 md:rounded-[3rem]">
        <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-[#12372F] p-7 text-[#F5F0E8] md:p-14">
            <p className="mb-8 text-xs font-black uppercase tracking-[0.32em] text-[#D4AF37]">
              Inversión
            </p>

            <h2 className="text-4xl font-black leading-[0.95] tracking-[-0.06em] sm:text-5xl md:text-7xl md:leading-[0.9]">
              Cada negocio necesita una solución diferente.
            </h2>
          </div>

          <div className="flex flex-col justify-between p-7 md:p-14">
            <div>
              <p className="text-lg leading-8 text-[#12372F]/70 md:text-xl md:leading-9">
                Algunos negocios necesitan una página profesional. Otros
                necesitan formularios, dashboards, usuarios, automatizaciones y
                una base de datos completa. Primero entendemos tu operación y
                después te damos una propuesta clara.
              </p>

              <div className="mt-8 rounded-[1.5rem] border border-[#12372F]/10 bg-[#F5F0E8] p-6">
                <p className="text-sm font-black uppercase tracking-[0.22em] text-[#B88A2E]">
                  Sin paquetes genéricos
                </p>
                <p className="mt-4 text-2xl font-black tracking-[-0.04em] text-[#12372F]">
                  Diseñamos la solución según lo que tu negocio realmente necesita.
                </p>
              </div>
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full justify-center rounded-full bg-[#12372F] px-7 py-4 text-sm font-black uppercase tracking-[0.16em] text-[#F5F0E8] sm:w-auto"
            >
              Hablemos por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section
      id="contacto"
      className="flex min-h-screen items-center px-5 py-28 text-center md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <img
          src="/media/raiceslogo.png"
          alt="Raíces OS"
          className="mx-auto mb-10 w-56 object-contain"
        />

        <h2 className="text-[18vw] font-black leading-[0.82] tracking-[-0.09em] sm:text-7xl md:text-[9vw]">
          Tu negocio ya tiene raíces. Ahora necesita sistema.
        </h2>

        <p className="mx-auto mt-10 max-w-2xl text-lg leading-8 text-[#12372F]/70">
          Escríbenos por WhatsApp y veamos qué sistema podemos construir para
          organizar, modernizar y hacer crecer tu operación.
        </p>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex w-full justify-center rounded-full bg-[#12372F] px-8 py-5 text-sm font-black uppercase tracking-[0.16em] text-[#F5F0E8] sm:w-auto"
        >
          Hablemos por WhatsApp
        </a>
      </div>
    </section>
  );
}

function MobileWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 right-5 z-50 flex justify-center rounded-full bg-[#12372F] px-6 py-4 text-sm font-black uppercase tracking-[0.14em] text-[#F5F0E8] shadow-2xl shadow-[#12372F]/30 md:hidden"
    >
      Hablemos por WhatsApp
    </a>
  );
}

export default App;