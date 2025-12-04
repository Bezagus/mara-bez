export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">Mara Mentoría</h3>
            <p className="text-sm text-muted-foreground">
              Transformando profesionales a través de mentoría integral en soft
              skills.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/mentoria" className="hover:text-primary transition">
                  Mentoría Personas
                </a>
              </li>
              <li>
                <a href="/empresas" className="hover:text-primary transition">
                  Servicios Empresas
                </a>
              </li>
              <li>
                <a href="/libro" className="hover:text-primary transition">
                  El Libro
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                Email:{" "}
                <a
                  href="mailto:info@mara.com"
                  className="hover:text-primary transition"
                >
                  info@mara.com
                </a>
              </li>
              <li>Teléfono: +54 9 11 XXXX-XXXX</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Términos
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} Mara Mentoría. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
