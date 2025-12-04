import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Navigation } from "@components/Navigation";
import { Footer } from "@components/Footer";

export default function EnterprisesScreen() {
  const services = [
    {
      title: "Charlas y Speakers",
      description:
        "Inspirational talks sobre comunicación, liderazgo y venta para equipos completos.",
      features: ["1-2 horas", "Presencial o virtual", "Customizable"],
    },
    {
      title: "Capacitaciones In-Company",
      description:
        "Workshops prácticos en soft skills, comunicación asertiva y venta.",
      features: [
        "Múltiples sesiones",
        "Interactivas",
        "Certificación incluida",
      ],
    },
    {
      title: "Consultoría de Comunicación",
      description: "Diagnóstico y mejora de comunicación interna y externa.",
      features: ["Análisis profundo", "Plan de mejora", "Seguimiento"],
    },
  ];

  const caseStudies = [
    {
      company: "TechCorp",
      result: "+35% en satisfacción de equipo",
      challenge: "Comunicación interna débil",
    },
    {
      company: "Growth Ventures",
      result: "+50% en capacidad de venta",
      challenge: "Equipos de ventas sin habilidades blandas",
    },
    {
      company: "Innovation Labs",
      result: "+40% retención de talento",
      challenge: "Liderazgo y comunicación",
    },
  ];

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="bg-gradient-to-b from-accent/10 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 text-balance">
                Servicios para Empresas
              </h1>
              <p className="text-xl text-muted-foreground mb-4 text-balance">
                Mejora la comunicación interna y potencia las habilidades de
                venta de tus equipos
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Soluciones diseñadas para empresas y PYMES que buscan crecer
              </p>
              <Link
                href="/agenda"
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition font-semibold"
              >
                Solicitar consulta
              </Link>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-96">
              <Image
                src="/corporate-training-workshop.jpg"
                alt="Capacitación corporativa"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Propuesta de Valor */}
      <section className="bg-background py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            ¿Por qué trabajar con nosotros?
          </h2>
          <div className="space-y-4">
            <div className="bg-secondary rounded-lg p-6 border border-border flex gap-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                ✓
              </div>
              <div>
                <h3 className="font-bold mb-2">
                  Mejora de Comunicación Interna
                </h3>
                <p className="text-muted-foreground">
                  Equipos mejor alineados, menos conflictos, mayor
                  productividad.
                </p>
              </div>
            </div>
            <div className="bg-secondary rounded-lg p-6 border border-border flex gap-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                ✓
              </div>
              <div>
                <h3 className="font-bold mb-2">Potenciación de Ventas</h3>
                <p className="text-muted-foreground">
                  Equipos con mejor comunicación y argumentación cierran más
                  negocios.
                </p>
              </div>
            </div>
            <div className="bg-secondary rounded-lg p-6 border border-border flex gap-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                ✓
              </div>
              <div>
                <h3 className="font-bold mb-2">Retención de Talento</h3>
                <p className="text-muted-foreground">
                  Equipos desarrollados y motivados son equipos que permanecen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Nuestros Servicios
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-background rounded-xl border border-border overflow-hidden hover:shadow-lg transition group"
              >
                <div className="relative h-40 bg-primary/10 overflow-hidden">
                  <Image
                    src={
                      i === 0
                        ? "/speaker-presentation.jpg"
                        : i === 1
                          ? "/workshop-training.jpg"
                          : "/communication-consulting.jpg"
                    }
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/agenda"
                    className="text-primary font-semibold hover:gap-2 inline-flex items-center gap-1 transition"
                  >
                    Más información <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Casos de Éxito
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg overflow-hidden border border-border hover:shadow-lg transition group"
              >
                <div className="relative h-40 bg-primary/10 overflow-hidden">
                  <Image
                    src={`/success-case-${i + 1}.jpg`}
                    alt={study.company}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{study.company}</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Desafío: {study.challenge}
                  </p>
                  <div className="bg-primary text-primary-foreground rounded-lg p-4 text-center">
                    <p className="text-sm opacity-90">Resultado</p>
                    <p className="text-2xl font-bold">{study.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form CTA */}
      <section className="bg-primary py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-primary-foreground text-center mb-12">
            Formulario de Contacto Corporativo
          </h2>
          <form className="space-y-6 bg-primary-foreground/5 p-8 rounded-xl border border-primary-foreground/20">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-primary-foreground font-semibold mb-2">
                  Nombre de Empresa
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg bg-background text-foreground border border-border"
                  placeholder="Tu empresa"
                />
              </div>
              <div>
                <label className="block text-primary-foreground font-semibold mb-2">
                  Contacto
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2 rounded-lg bg-background text-foreground border border-border"
                  placeholder="tu@empresa.com"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-primary-foreground font-semibold mb-2">
                  Cargo
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg bg-background text-foreground border border-border"
                  placeholder="Ej: Gerente de RRHH"
                />
              </div>
              <div>
                <label className="block text-primary-foreground font-semibold mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 rounded-lg bg-background text-foreground border border-border"
                  placeholder="+54 9 11 XXXX-XXXX"
                />
              </div>
            </div>
            <div>
              <label className="block text-primary-foreground font-semibold mb-2">
                Necesidad Principal
              </label>
              <select className="w-full px-4 py-2 rounded-lg bg-background text-foreground border border-border">
                <option>Seleccionar...</option>
                <option>Charla o Speaker</option>
                <option>Capacitación In-Company</option>
                <option>Consultoría de Comunicación</option>
                <option>Otra necesidad</option>
              </select>
            </div>
            <div>
              <label className="block text-primary-foreground font-semibold mb-2">
                Mensaje
              </label>
              <textarea
                className="w-full px-4 py-2 rounded-lg bg-background text-foreground border border-border h-32"
                placeholder="Cuéntanos sobre tu necesidad..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-primary-foreground text-primary px-6 py-3 rounded-lg hover:opacity-90 transition font-semibold"
            >
              Enviar Consulta
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}
