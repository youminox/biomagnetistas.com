import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_CITY, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: { absolute: "Carlos Eden Lingan Borja (Charlie Lingan) | Biomagnetistas.com" },
  description:
    "Titularidad oficial, dirección editorial, trayectoria empresarial y contacto directo de Biomagnetistas.com, proyecto propiedad de Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "es_419",
    url: CANONICAL_URL,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de Biomagnetistas.com",
    description:
      "Conoce al propietario legal y director editorial responsable de Biomagnetistas.com.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `Carlos Eden Lingan Borja — Propietario de ${SITE_NAME}`,
  url: CANONICAL_URL,
  inLanguage: "es",
  description:
    "Página oficial de titularidad, responsabilidad editorial y contacto de Biomagnetistas.com, propiedad de Carlos Eden Lingan Borja (Charlie Lingan).",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Emprendedor Digital y Director Editorial",
    worksFor: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  },
};

export default function PropietarioPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <Breadcrumbs items={[{ label: "Carlos Eden Lingan Borja" }]} />

      {/* Layout Variant 2: Asymmetric editorial profile header with teal clinical-trust accent */}
      <section className="rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50/90 via-white to-slate-50 p-7 sm:p-10 shadow-xs">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
              Titularidad Oficial y Transparencia Editorial
            </span>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] leading-tight">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="text-base leading-relaxed text-slate-700">
              El sitio web <strong>biomagnetistas.com</strong> es propiedad de{" "}
              <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>,
              fundador, titular legal y director editorial responsable del proyecto. Esta página
              acredita la autoría institucional y la responsabilidad sobre los contenidos publicados
              conforme a las directrices de <strong>Google E-E-A-T</strong>, las políticas de{" "}
              <strong>Google AdSense</strong> y el{" "}
              <strong>Acuerdo Operativo de Amazon Afiliados</strong>.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3.5 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Estándares de Publicación
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-600" />
                <span>Identificación clara del titular responsable y canal de contacto directo.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-600" />
                <span>Divulgación transparente de enlaces de afiliado y espacios publicitarios.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                <span>Enfoque informativo responsable: el biomagnetismo no sustituye la atención médica.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Variant 2 Middle Split: Contact + Legal Sidebar Left, Niche Purpose Right */}
      <div className="grid gap-8 lg:grid-cols-[1fr_1.55fr] items-start">
        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-slate-200 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-400">
              Contacto Directo Oficial
            </p>
            <h2 className="text-xl font-black text-white">
              Consultas, Correcciones y Contacto Comercial
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Si tienes dudas sobre alguna ficha del directorio, deseas reportar una actualización
              editorial, proponer una corrección o realizar una consulta comercial o legal, puedes
              escribir directamente al titular:
            </p>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Correo Electrónico Oficial
              </p>
              <p className="text-base font-bold">
                <a
                  href="mailto:info@charlielingan.com"
                  className="text-teal-400 underline underline-offset-2 hover:text-teal-300"
                >
                  info@charlielingan.com
                </a>
              </p>
              <p className="text-xs text-slate-400">Domicilio: {OWNER_CITY}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Documentación y Políticas del Sitio
            </p>
            <ul className="space-y-2 text-sm font-medium text-teal-800">
              <li>
                <Link href="/sobre-nosotros/" className="hover:underline">
                  Sobre nosotros y equipo editorial →
                </Link>
              </li>
              <li>
                <Link href="/metodologia/" className="hover:underline">
                  Metodología de evaluación y rankings →
                </Link>
              </li>
              <li>
                <Link href="/aviso-medico/" className="hover:underline">
                  Aviso médico y contraindicaciones →
                </Link>
              </li>
              <li>
                <Link href="/divulgacion-de-afiliados/" className="hover:underline">
                  Divulgación de afiliados →
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:underline">
                  Aviso legal y privacidad →
                </Link>
              </li>
            </ul>
          </div>
        </aside>

        <article className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 space-y-5 text-[15px] leading-relaxed text-slate-700">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Propósito Real del Proyecto
          </p>
          <h2 className="text-2xl font-black text-slate-900">
            Por qué nació {SITE_NAME} para orientar a quienes buscan Par Biomagnético
          </h2>
          <p>
            Quienes buscan un terapeuta de Par Biomagnético en Perú, Latinoamérica, España o
            Estados Unidos suelen enfrentarse a directorios desactualizados, teléfonos inactivos,
            precios poco claros y promesas exageradas que generan desconfianza. Elegir mal no solo
            implica perder tiempo y dinero, sino también exponerse a desinformación sobre una
            práctica complementaria que exige criterio y seriedad.
          </p>
          <p>
            {SITE_NAME} fue creado precisamente para ordenar ese panorama con información práctica,
            transparente y verificable. Publicamos guías por país y ciudad, rangos de precios
            referenciales, criterios concretos para evaluar a un terapeuta antes de agendar y
            análisis honestos sobre imanes terapéuticos y material complementario disponible en
            tiendas como Amazon.
          </p>
          <p>
            Nuestro compromiso editorial se apoya en dos principios firmes: ayudar al lector a tomar
            decisiones mejor informadas —ahorrando tiempo y evitando gastos innecesarios— y mantener
            una postura rigurosa de responsabilidad informativa, dejando siempre claro que el
            biomagnetismo es una disciplina complementaria que jamás reemplaza el diagnóstico ni el
            tratamiento de un profesional médico.
          </p>
        </article>
      </div>

      {/* Business Trajectory Credential Card (ZERO external links to brands) */}
      <section className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-9 space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Trayectoria Empresarial
          </p>
          <h2 className="text-2xl font-black text-slate-900">
            Experiencia como Emprendedor Digital y Creador de Marcas
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
            Carlos Eden Lingan Borja cuenta con trayectoria consolidada desarrollando proyectos
            digitales y construyendo marcas reales enfocadas en utilidad práctica, posicionamiento
            orgánico y operación comercial sostenible.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
            <span className="inline-block rounded-md bg-teal-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-800">
              Ecosistema Digital
            </span>
            <h3 className="text-lg font-black text-slate-900">You Minox</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Desarrollo de medios digitales especializados, plataformas editoriales y soluciones web
              orientadas a responder dudas concretas de los usuarios.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
            <span className="inline-block rounded-md bg-teal-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-800">
              Construcción de Marca
            </span>
            <h3 className="text-lg font-black text-slate-900">Venzzio</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Iniciativa comercial centrada en identidad de marca, propuesta de valor clara y
              crecimiento enfocado en la confianza del cliente.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
            <span className="inline-block rounded-md bg-teal-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-800">
              Operación Empresarial
            </span>
            <h3 className="text-lg font-black text-slate-900">Proflimsa</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Experiencia empresarial ligada a gestión operativa real, estándares de servicio y
              cumplimiento comercial continuo.
            </p>
          </div>
        </div>
      </section>

      {/* Closing Contextual Section with SINGLE external dofollow link to charlielingan.com */}
      <section className="rounded-2xl border border-teal-200 bg-white p-7 sm:p-8 space-y-3">
        <h2 className="text-xl font-black text-slate-900">
          Referencia Oficial del Fundador
        </h2>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
          {SITE_NAME} forma parte de un portafolio independiente de guías especializadas dirigidas
          con criterios transparentes de autoría y rigor informativo. Si deseas conocer más sobre la
          historia profesional, otros proyectos digitales y publicaciones institucionales del
          propietario, puedes visitar la{" "}
          <a
            href="https://charlielingan.com"
            target="_blank"
            rel="noopener"
            className="font-bold text-teal-700 underline decoration-teal-700/40 underline-offset-2 hover:text-teal-900"
          >
            web oficial de Charlie Lingan
          </a>
          .
        </p>
      </section>
    </div>
  );
}
