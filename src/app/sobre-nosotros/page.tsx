import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { OWNER_EMAIL, OWNER_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre nosotros y equipo editorial",
  description:
    "Conoce al equipo editorial de Biomagnetistas.com, cómo verificamos terapeutas de Par Biomagnético en 16 países y nuestra política de transparencia médica y comercial.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/sobre-nosotros/`,
    name: `Sobre nosotros — ${SITE_NAME}`,
    mainEntity: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: OWNER_EMAIL,
      founder: {
        "@type": "Person",
        name: OWNER_NAME,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <LegalPage title="Sobre nosotros y equipo editorial">
        <p className="lead">
          <strong>Biomagnetistas.com</strong> es un directorio independiente y publicación educativa creada para ayudar a personas en Latinoamérica, España y Estados Unidos a encontrar terapeutas de Par Biomagnético con información verificable y expectativas realistas.
        </p>

        <h2 id="verificacion">Cómo verificamos el directorio en 16 países</h2>
        <p>
          Nuestro equipo editorial recopila y contrasta información pública de centros y terapeutas en 16 países (Perú, México, Colombia, Argentina, Chile, Ecuador, Bolivia, Venezuela, Guatemala, Costa Rica, Panamá, República Dominicana, Uruguay, Paraguay, España y EE. UU.), evaluando dirección comprobable, canales oficiales de contacto, claridad en las tarifas, reseñas públicas y ética profesional. Puedes consultar los criterios completos en nuestra{" "}
          <Link href="/metodologia/">metodología del ranking</Link>.
        </p>

        <h2 id="aviso-salud">Compromiso editorial y descargo médico</h2>
        <p>
          Todas las guías de nuestro blog tienen carácter estrictamente informativo y divulgativo. El biomagnetismo es una práctica complementaria que <strong>no sustituye el diagnóstico, el tratamiento ni el seguimiento de un médico colegiado</strong>. Descartamos cualquier contenido que prometa curas milagrosas. Revisa nuestro{" "}
          <Link href="/aviso-medico/">aviso médico</Link> para conocer las contraindicaciones principales (como marcapasos, quimioterapia activa o embarazo).
        </p>

        <h2 id="transparencia">Transparencia comercial y afiliados</h2>
        <p>
          Mantenemos una relación comercial con <strong>Biomagnetismo Bens</strong> (Lima, Perú) y podemos recibir comisiones por inscripciones a su curso online o enlaces de afiliado de productos recomendados, lo cual declaramos abiertamente en nuestra{" "}
          <Link href="/divulgacion-de-afiliados/">divulgación de afiliados</Link>. El sitio también muestra anuncios publicitarios gestionados mediante Google AdSense.
        </p>

        <h2 id="titular-contacto">Titularidad y contacto</h2>
        <p>
          Titular responsable: <strong>{OWNER_NAME}</strong>, domiciliado en Lima, Perú. Para correcciones de fichas, solicitudes de inclusión o consultas editoriales, visita nuestra página de{" "}
          <Link href="/contacto/">contacto</Link> o escribe directamente a{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
      </LegalPage>
    </>
  );
}
