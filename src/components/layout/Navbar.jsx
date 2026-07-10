import { Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-xl">
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}

                <a
                    href="/"
                    className="text-2xl font-black tracking-tight"
                >
                    Job<span className="text-blue-500">Radar</span>
                </a>

                {/* Desktop */}

                <div className="hidden items-center gap-8 text-sm text-zinc-400 lg:flex">

                    <a
                        href="#"
                        className="transition hover:text-white"
                    >
                        Buscar empleo
                    </a>

                    <a
                        href="#"
                        className="transition hover:text-white"
                    >
                        Empresas
                    </a>

                    <a
                        href="#"
                        className="transition hover:text-white"
                    >
                        Características
                    </a>

                    <a
                        href="#"
                        className="transition hover:text-white"
                    >
                        Contacto
                    </a>

                </div>

                {/* Botones */}

                <div className="hidden items-center gap-3 lg:flex">

                    <button className="rounded-full px-5 py-2 text-sm text-zinc-300 transition hover:text-white">
                        Iniciar sesión
                    </button>

                    <button className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-500">
                        Crear cuenta
                    </button>

                </div>

                {/* Mobile */}

                <button
                    onClick={() => setOpen(!open)}
                    className="lg:hidden"
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>

            </nav>

            {/* Menú móvil */}

            {open && (

                <div className="border-t border-zinc-800 bg-zinc-950 lg:hidden">

                    <div className="flex flex-col px-6 py-6">

                        <a
                            href="#"
                            className="py-3 text-zinc-300"
                        >
                            Buscar empleo
                        </a>

                        <a
                            href="#"
                            className="py-3 text-zinc-300"
                        >
                            Empresas
                        </a>

                        <a
                            href="#"
                            className="py-3 text-zinc-300"
                        >
                            Características
                        </a>

                        <a
                            href="#"
                            className="py-3 text-zinc-300"
                        >
                            Contacto
                        </a>

                        <button className="mt-6 rounded-full border border-zinc-700 py-3">
                            Iniciar sesión
                        </button>

                        <button className="mt-3 rounded-full bg-blue-600 py-3 font-medium">
                            Crear cuenta
                        </button>

                    </div>

                </div>

            )}

        </header>
    );
}

export default Navbar;