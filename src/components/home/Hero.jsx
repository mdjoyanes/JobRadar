import { Search, MapPin, ArrowRight } from "lucide-react";

function Hero() {
    return (
        <section className="relative overflow-hidden">

            {/* Fondo */}

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2563eb25,transparent_55%)]" />

            <div className="relative mx-auto flex min-h-[90vh] max-w-7xl items-center px-6">

                <div className="grid w-full items-center gap-20 lg:grid-cols-2">

                    {/* Texto */}

                    <div>

                        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                            🚀 Plataforma inteligente de empleo
                        </span>

                        <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
                            Encuentra tu próximo
                            <span className="block text-blue-500">
                                trabajo ideal.
                            </span>
                        </h1>

                        <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
                            Busca, compara y guarda ofertas de empleo desde un único lugar.
                            JobRadar reúne oportunidades de distintas plataformas para ayudarte
                            a encontrar el puesto que mejor encaja contigo.
                        </p>

                        {/* Buscador */}

                        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900 p-3 shadow-2xl">

                            <div className="grid gap-3 md:grid-cols-3">

                                <div className="flex items-center gap-3 rounded-xl bg-zinc-950 px-4 py-4">

                                    <Search className="text-blue-500" size={20} />

                                    <input
                                        placeholder="React Developer"
                                        className="w-full bg-transparent outline-none placeholder:text-zinc-500"
                                    />

                                </div>

                                <div className="flex items-center gap-3 rounded-xl bg-zinc-950 px-4 py-4">

                                    <MapPin className="text-blue-500" size={20} />

                                    <input
                                        placeholder="Barcelona"
                                        className="w-full bg-transparent outline-none placeholder:text-zinc-500"
                                    />

                                </div>

                                <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 font-medium transition hover:bg-blue-500">

                                    Buscar

                                    <ArrowRight size={18} />

                                </button>

                            </div>

                        </div>

                        <div className="mt-10 flex flex-wrap gap-8 text-sm text-zinc-500">

                            <span>+25.000 ofertas</span>

                            <span>+4.000 empresas</span>

                            <span>Actualización diaria</span>

                        </div>

                    </div>

                    {/* Tarjeta */}

                    <div className="hidden justify-center lg:flex">

                        <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">

                            <div className="flex items-center justify-between">

                                <div>

                                    <h3 className="text-2xl font-bold">
                                        React Developer
                                    </h3>

                                    <p className="mt-2 text-zinc-400">
                                        Barcelona · Híbrido
                                    </p>

                                </div>

                                <span className="rounded-full bg-green-500/20 px-3 py-2 text-sm text-green-400">
                                    Nuevo
                                </span>

                            </div>

                            <div className="mt-8 space-y-3">

                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Empresa</span>
                                    <span>Glovo</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Salario</span>
                                    <span>35.000 €</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Nivel</span>
                                    <span>Junior</span>
                                </div>

                            </div>

                            <button className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-semibold transition hover:bg-blue-500">
                                Ver oferta
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;