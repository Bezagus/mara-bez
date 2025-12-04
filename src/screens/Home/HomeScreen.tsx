import Link from "next/link";
import { ArrowRight, Users, Briefcase, Book, Calendar } from "lucide-react";
import Image from "next/image";
import { Navigation } from "@components/Navigation";
import { Footer } from "@components/Footer";

export default function HomeScreen() {
  const pastEvents = [
    {
      date: "1 Dic",
      title: "Workshop: Liderazgo Efectivo",
      time: "18:00 hs",
      status: "Pasado",
    },
    {
      date: "24 Nov",
      title: "Charla: Marca Personal",
      time: "19:00 hs",
      status: "Pasado",
    },
    {
      date: "15 Nov",
      title: "Sesión Q&A con Profesionales",
      time: "17:00 hs",
      status: "Pasado",
    },
  ];

  const upcomingEvents = [
    {
      date: "15 Dic",
      title: "Charla: Comunicación Efectiva",
      time: "18:00 hs",
      status: "Próximo",
    },
    {
      date: "22 Dic",
      title: "Workshop: Venta de Servicios Personales",
      time: "19:00 hs",
      status: "Próximo",
    },
    {
      date: "10 Ene",
      title: "Mentoría Grupal Enero",
      time: "10:00 hs",
      status: "Próximo",
    },
  ];

  const allEvents = [...upcomingEvents, ...pastEvents];
  const clientLogos = [
    "TechCorp",
    "Innovation Labs",
    "Growth Consultants",
    "Digital Solutions",
    "Future Ventures",
  ];

  return (
    <>
      <Navigation />

      <section className="relative bg-gradient-to-b from-primary/8 to-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 text-balance">
                Potencia tus Habilidades
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-balance">
                Mentoría profesional en soft skills, comunicación y venta de
                servicios personales. Desarrolla tu máximo potencial.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/mentoria"
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2 font-semibold"
                >
                  ¿Buscas Mentoría? <ArrowRight size={20} />
                </Link>
                <Link
                  href="/empresas"
                  className="bg-card text-foreground px-8 py-3 rounded-lg hover:bg-muted transition flex items-center justify-center gap-2 font-semibold border border-border"
                >
                  ¿Sos Empresa? <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/hero-professional-growth.jpg"
                alt="Crecimiento profesional"
                width={500}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <div className="flex justify-center">
              <div className="relative w-80 h-80 rounded-2xl overflow-hidden border-4 border-primary/30 shadow-xl">
                <Image
                  src="/professional-woman-mentoring-coach.jpg"
                  alt="Mara - Mentor profesional"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Text */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Sobre Mara
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Con más de 10 años de experiencia en desarrollo profesional y
                coaching empresarial, Mara se ha dedicado a transformar la forma
                en que los profesionales se comunican, venden sus servicios y
                lideran. Su metodología probada ha ayudado a cientos de
                emprendedores y profesionales a alcanzar sus objetivos.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="text-primary font-bold text-2xl min-w-fit">
                    10+
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Años de Experiencia
                    </p>
                    <p className="text-sm text-muted-foreground">
                      En mentoría y coaching profesional
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-primary font-bold text-2xl min-w-fit">
                    500+
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Profesionales Mentoreados
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Transformados en sus carreras
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-primary font-bold text-2xl min-w-fit">
                    50+
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Empresas Asesoradas
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Con mejoras en comunicación
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-muted-foreground font-semibold mb-12">
            Empresas que confían en nosotros
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {clientLogos.map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition"
              >
                <span className="text-sm font-semibold text-muted-foreground text-center">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Soluciones integrales para profesionales y empresas que quieren
            crecer
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* B2C Card */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition group">
              <div className="relative h-48 overflow-hidden bg-primary/10">
                <Image
                  src="/mentoring-professional.jpg"
                  alt="Mentoría Personas"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mb-6">
                  <Users className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Mentoría Personas
                </h3>
                <p className="text-muted-foreground mb-6">
                  Planes personalizados para profesionales que buscan mejorar
                  sus soft skills y venta de servicios.
                </p>
                <Link
                  href="/mentoria"
                  className="text-primary font-semibold hover:gap-2 inline-flex items-center gap-1 transition"
                >
                  Ver planes <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* B2B Card */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition group">
              <div className="relative h-48 overflow-hidden bg-primary/10">
                <Image
                  src="/business-meeting-team.jpg"
                  alt="Servicios Empresas"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mb-6">
                  <Briefcase className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Servicios Empresas
                </h3>
                <p className="text-muted-foreground mb-6">
                  Charlas, capacitaciones y consultoría para mejorar
                  comunicación y desempeño de equipos.
                </p>
                <Link
                  href="/empresas"
                  className="text-primary font-semibold hover:gap-2 inline-flex items-center gap-1 transition"
                >
                  Conocer más <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Product Card */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition group">
              <div className="relative h-48 overflow-hidden bg-primary/10">
                <Image
                  src="/book-author-writing.jpg"
                  alt="El Libro"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mb-6">
                  <Book className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  El Libro
                </h3>
                <p className="text-muted-foreground mb-6">
                  Guía práctica: "Venta de Servicios Personales" - Disponible en
                  formato digital y físico.
                </p>
                <Link
                  href="/libro"
                  className="text-primary font-semibold hover:gap-2 inline-flex items-center gap-1 transition"
                >
                  Comprar ahora <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12">Eventos</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {allEvents.map((event, i) => (
              <div
                key={i}
                className="bg-card rounded-lg p-6 border border-border hover:border-primary/30 transition"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="text-primary" size={24} />
                    <div>
                      <p className="font-bold text-primary">{event.date}</p>
                      <p className="text-sm text-muted-foreground">
                        {event.time}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      event.status === "Próximo"
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {event.status}
                  </span>
                </div>
                <h4 className="font-semibold text-foreground mb-3">
                  {event.title}
                </h4>
                {event.status === "Próximo" ? (
                  <Link
                    href="/agenda"
                    className="text-primary text-sm font-semibold hover:underline"
                  >
                    Reservar lugar →
                  </Link>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    Evento completado
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            ¿Listo para Transformarte?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Comienza hoy mismo. Agenda una entrevista de admisión gratuita.
          </p>
          <Link
            href="/agenda"
            className="inline-block bg-primary-foreground text-primary px-8 py-3 rounded-lg hover:opacity-90 transition font-semibold"
          >
            Agendar ahora
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
