"use client";

import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Footer } from "@components/Footer";
import { Navigation } from "@components/Navigation";

export default function BookingScreen() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const availabilityData: Record<string, { time: string; type: string }[]> = {
    "15-12-2024": [
      { time: "10:00", type: "Personas" },
      { time: "14:00", type: "Personas" },
      { time: "16:00", type: "Empresas" },
    ],
    "20-12-2024": [
      { time: "09:00", type: "Personas" },
      { time: "15:00", type: "Personas" },
    ],
    "22-12-2024": [{ time: "11:00", type: "Empresas" }],
    "10-01-2025": [
      { time: "10:00", type: "Personas" },
      { time: "14:00", type: "Personas" },
    ],
    "15-01-2025": [{ time: "09:30", type: "Empresas" }],
  };

  // Obtener fechas disponibles únicas y ordenadas
  const uniqueDates = Object.keys(availabilityData).sort();

  // Horarios disponibles para la fecha seleccionada
  const selectedDateTimes = selectedDate
    ? availabilityData[selectedDate] || []
    : [];

  // Información de la sesión
  const sessionInfo = [
    { icon: "💰", label: "Completamente Gratuito", value: "" },
    { icon: "⏱️", label: "Duración", value: "30 minutos" },
    { icon: "👤", label: "Modalidad", value: "Consulta 1-a-1" },
    { icon: "📋", label: "Prep", value: "Sin obligación de compra" },
  ];

  return (
    <>
      <Navigation />

      <section className="relative bg-gradient-to-r from-primary/20 to-background py-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 opacity-20">
          <Image
            src="/calendar-booking-hero.jpg"
            alt="Booking"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold text-center mb-6">
            Agendar Reunión
          </h1>
          <p className="text-center text-muted-foreground text-lg mb-4 max-w-2xl mx-auto">
            Selecciona un día y horario para tu entrevista de admisión o reunión
            de consulta.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* LEFT COLUMN - Calendar and Times */}
            <div>
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Calendar className="text-primary" size={28} />
                  Selecciona un Día
                </h2>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {uniqueDates.map((dateKey) => {
                    const [day, month, year] = dateKey.split("-");
                    const monthNames = [
                      "",
                      "Ene",
                      "Feb",
                      "Mar",
                      "Abr",
                      "May",
                      "Jun",
                      "Jul",
                      "Ago",
                      "Sep",
                      "Oct",
                      "Nov",
                      "Dic",
                    ];
                    const displayDate = `${day} ${monthNames[Number.parseInt(month)]}`;

                    return (
                      <button
                        key={dateKey}
                        onClick={() => {
                          setSelectedDate(dateKey);
                          setSelectedTime(null);
                        }}
                        className={`p-3 rounded-lg border-2 transition font-semibold text-center text-sm ${
                          selectedDate === dateKey
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card hover:border-primary/50"
                        }`}
                      >
                        {displayDate}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedDate && (
                <div className="animate-in fade-in slide-in-from-top-2">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Clock className="text-primary" size={24} />
                    Horarios - {selectedDate}
                  </h3>

                  <div className="grid grid-cols-2 gap-2">
                    {selectedDateTimes.map((slot, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedTime(slot.time)}
                        className={`p-3 rounded-lg border-2 transition text-center ${
                          selectedTime === slot.time
                            ? "border-primary bg-primary/10 text-primary font-bold"
                            : "border-border bg-card hover:border-primary/50"
                        }`}
                      >
                        <p className="font-bold">{slot.time}</p>
                        <p className="text-xs text-muted-foreground">
                          {slot.type}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-10 bg-card rounded-xl p-6 border border-border">
                <h3 className="text-lg font-bold mb-5">Lo que Incluye</h3>
                <div className="space-y-3">
                  {sessionInfo.map((info, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="text-2xl flex-shrink-0">{info.icon}</div>
                      <div>
                        <p className="font-semibold text-sm">{info.label}</p>
                        {info.value && (
                          <p className="text-sm text-muted-foreground">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - Form and Visual */}
            <div className="space-y-6">
              <div className="relative rounded-xl overflow-hidden h-48 bg-primary/10 border-2 border-border">
                <Image
                  src="/mentoring-session-coaching.jpg"
                  alt="Sesión de mentoría"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Form */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="text-lg font-bold mb-4">Tu Información</h3>
                <form className="space-y-3">
                  <div>
                    <label className="block font-semibold mb-1 text-sm">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 rounded-lg bg-background text-foreground border border-border text-sm"
                      placeholder="Tu nombre"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-sm">
                      Email *
                    </label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 rounded-lg bg-background text-foreground border border-border text-sm"
                      placeholder="tu@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-sm">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      className="w-full px-3 py-2 rounded-lg bg-background text-foreground border border-border text-sm"
                      placeholder="+54 9 11 XXXX-XXXX"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-sm">
                      ¿Qué buscas? *
                    </label>
                    <select
                      className="w-full px-3 py-2 rounded-lg bg-background text-foreground border border-border text-sm"
                      required
                    >
                      <option>Seleccionar...</option>
                      <option>Mentoría Personal</option>
                      <option>Servicio Empresarial</option>
                      <option>Consulta General</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-sm">
                      Mensaje
                    </label>
                    <textarea
                      className="w-full px-3 py-2 rounded-lg bg-background text-foreground border border-border text-sm h-16"
                      placeholder="Cuéntame sobre tu situación..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={!selectedDate || !selectedTime}
                    className={`w-full py-3 rounded-lg font-semibold text-sm transition ${
                      selectedDate && selectedTime
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                    }`}
                  >
                    {selectedDate && selectedTime
                      ? "Confirmar Reserva"
                      : "Selecciona fecha y hora"}
                  </button>
                </form>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Recibirás un email de confirmación inmediatamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
