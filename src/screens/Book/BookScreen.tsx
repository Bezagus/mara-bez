import Link from "next/link";
import { BookOpen, Download } from "lucide-react";
import Image from "next/image";
import { Navigation } from "@components/Navigation";
import { Footer } from "@components/Footer";

export default function BookScreen() {
  const benefits = [
    "Estrategias probadas para vender servicios",
    "Cómo crear autoridad profesional",
    "Técnicas de comunicación efectiva",
    "Herramientas prácticas de aplicación inmediata",
    "Casos de éxito reales",
    "Plan de acción personalizable",
  ];

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Venta de Servicios Personales
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                La guía completa para profesionales que quieren vender sus
                servicios de forma efectiva y ética.
              </p>

              <div className="bg-secondary rounded-lg p-6 border border-border mb-6">
                <h3 className="font-bold mb-4">¿Qué incluye?</h3>
                <ul className="space-y-2">
                  {benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#comprar"
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2 font-semibold"
                >
                  <Download size={20} />
                  Comprar Digital
                </Link>
                <Link
                  href="#comprar"
                  className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg hover:bg-secondary/80 transition flex items-center justify-center gap-2 font-semibold border border-border"
                >
                  <BookOpen size={20} />
                  Versión Física
                </Link>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-96">
              <Image
                src="/book-cover-venta-servicios.jpg"
                alt="Portada - Venta de Servicios Personales"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sinopsis */}
      <section className="bg-background py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-8">Sinopsis</h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Si eres un profesional independiente, consultor, coach o
              emprendedor, sabes que tu mayor activo es tu capacidad para vender
              tus servicios de forma efectiva.
            </p>
            <p>
              Pero también sabes que vender servicios personales es diferente a
              vender productos. Requiere confianza, autoridad y una comunicación
              impecable.
            </p>
            <p>
              Este libro te proporciona la hoja de ruta completa para construir
              tu marca personal, posicionarte como experto y cerrar ventas
              consistentemente.
            </p>
            <p>
              A través de estrategias probadas, casos de éxito y herramientas
              prácticas, aprenderás exactamente qué decir y cómo decirlo para
              que tus clientes ideales te busquen.
            </p>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Capítulos Principales
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                num: 1,
                title: "Fundamentos de la Venta Personal",
                desc: "Principios clave y mindset correcto",
              },
              {
                num: 2,
                title: "Construcción de Autoridad",
                desc: "Cómo posicionarte como experto",
              },
              {
                num: 3,
                title: "Comunicación Efectiva",
                desc: "Técnicas para articular tu propuesta",
              },
              {
                num: 4,
                title: "Prospección y Lead Generation",
                desc: "Encontrar clientes ideales",
              },
              {
                num: 5,
                title: "Presentación y Cierre de Ventas",
                desc: "De la propuesta al contrato",
              },
              {
                num: 6,
                title: "Plan de Acción Personalizado",
                desc: "Tu roadmap específico",
              },
            ].map((chapter) => (
              <div
                key={chapter.num}
                className="bg-background rounded-lg p-6 border border-border"
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold flex-shrink-0">
                    {chapter.num}
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">{chapter.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {chapter.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compra */}
      <section id="comprar" className="bg-background py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Opciones de Compra
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Digital */}
            <div className="bg-gradient-to-br from-primary/5 to-background rounded-2xl p-8 border-2 border-primary">
              <h3 className="text-2xl font-bold mb-4">Versión Digital</h3>
              <p className="text-muted-foreground mb-6">
                Acceso inmediato a PDF + recursos bonus digitales
              </p>
              <div className="bg-primary text-primary-foreground rounded-lg p-4 text-center mb-6">
                <p className="text-sm opacity-90 mb-1">Precio</p>
                <p className="text-4xl font-bold">$49.99</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  <span>PDF descargable</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  <span>Plantillas editables</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  <span>Acceso a comunidad privada</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  <span>Actualizaciones gratis</span>
                </li>
              </ul>
              <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition font-semibold">
                Comprar Ahora
              </button>
            </div>

            {/* Físico */}
            <div className="bg-gradient-to-br from-accent/5 to-background rounded-2xl p-8 border-2 border-border">
              <h3 className="text-2xl font-bold mb-4">Versión Física</h3>
              <p className="text-muted-foreground mb-6">
                Libro impreso con envío a domicilio + acceso digital
              </p>
              <div className="bg-accent text-accent-foreground rounded-lg p-4 text-center mb-6">
                <p className="text-sm opacity-90 mb-1">Precio</p>
                <p className="text-4xl font-bold">$79.99</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span>
                  <span>Libro impreso</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span>
                  <span>Envío incluido</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span>
                  <span>Versión PDF incluida</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span>
                  <span>Comunidad privada</span>
                </li>
              </ul>
              <button className="w-full bg-accent text-accent-foreground py-3 rounded-lg hover:opacity-90 transition font-semibold">
                Comprar Ahora
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
