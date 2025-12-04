import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Navigation } from "@components/Navigation";
import { Footer } from "@components/Footer";

export default function MentoringScreen() {
  const plans = [
    {
      name: "Inicial",
      price: "$250",
      description: "4 sesiones mensuales",
      features: [
        "Sesiones mensuales de mentoría",
        "Acceso a recursos digitales",
        "Feedback personalizado",
        "Soporte por email",
      ],
      cta: "Comenzar",
      highlighted: false,
    },
    {
      name: "Profesional",
      price: "$500",
      description: "Plan más popular",
      features: [
        "8 sesiones mensuales",
        "Plan personalizado de desarrollo",
        "Acceso a comunidad privada",
        "Soporte prioritario",
        "Recursos premium",
      ],
      cta: "Seleccionar",
      highlighted: true,
    },
    {
      name: "Premium",
      price: "$800",
      description: "Máximo crecimiento",
      features: [
        "12 sesiones mensuales",
        "Acceso ilimitado a mentoría",
        "Consultoría de negocio",
        "Acceso a red de profesionales",
        "Todos los recursos premium",
      ],
      cta: "Solicitar",
      highlighted: false,
    },
  ];

  const painPoints = [
    {
      title: "No sabes cómo venderte",
      description:
        "Tienes excelentes habilidades pero no logras comunicarlas efectivamente.",
    },
    {
      title: "Comunicación limitada",
      description:
        "Luchas con la comunicación asertiva y la presencia profesional.",
    },
    {
      title: "Estancamiento profesional",
      description:
        "Sientes que no avanzas a pesar de tu esfuerzo y dedicación.",
    },
    {
      title: "Falta de dirección",
      description:
        "No tienes claridad sobre cómo alcanzar tus objetivos profesionales.",
    },
  ];

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 text-balance">
                Potencia tus Habilidades
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-balance">
                Mentoría especializada en soft skills, comunicación y venta de
                servicios personales.
              </p>
              <Link
                href="/agenda"
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition font-semibold"
              >
                Agendar entrevista de admisión
              </Link>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-96">
              <Image
                src="/mentoring-session-coaching.jpg"
                alt="Sesión de mentoría"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            ¿Por qué Mentoría?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {painPoints.map((point, i) => (
              <div
                key={i}
                className="bg-secondary rounded-lg p-8 border border-border flex gap-4"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <div className="text-2xl">
                    {i === 0 && "💬"}
                    {i === 1 && "🎯"}
                    {i === 2 && "📈"}
                    {i === 3 && "🗺️"}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">{point.title}</h3>
                  <p className="text-muted-foreground">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metodología */}
      <section className="bg-secondary py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Nuestra Metodología
          </h2>
          <div className="space-y-6">
            <div className="bg-background rounded-lg p-6 border border-border">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-bold mb-2">Diagnóstico Inicial</h3>
                  <p className="text-muted-foreground">
                    Analizamos tus habilidades, objetivos y oportunidades de
                    mejora.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-background rounded-lg p-6 border border-border">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-bold mb-2">Plan Personalizado</h3>
                  <p className="text-muted-foreground">
                    Diseñamos un plan específico basado en tus necesidades y
                    metas.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-background rounded-lg p-6 border border-border">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-bold mb-2">Mentoría Activa</h3>
                  <p className="text-muted-foreground">
                    Sesiones regulares con feedback práctico y herramientas de
                    aplicación inmediata.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-background rounded-lg p-6 border border-border">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-bold mb-2">Resultados Medibles</h3>
                  <p className="text-muted-foreground">
                    Evaluamos progreso y ajustamos el plan para maximizar tu
                    transformación.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Planes */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">
            Planes de Mentoría
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Elige el plan que mejor se adapta a tus necesidades y objetivos
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-xl p-8 transition ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-card border border-border"
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p
                  className={`text-sm mb-4 ${plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                >
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span
                    className={
                      plan.highlighted
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground"
                    }
                  >
                    /mes
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <CheckCircle2 size={20} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/agenda"
                  className={`w-full block text-center py-3 rounded-lg font-semibold transition ${
                    plan.highlighted
                      ? "bg-primary-foreground text-primary hover:opacity-90"
                      : "bg-primary text-primary-foreground hover:opacity-90"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
