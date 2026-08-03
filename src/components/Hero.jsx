function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(139,92,246,.35),transparent_24rem),radial-gradient(circle_at_10%_70%,rgba(236,72,153,.18),transparent_25rem)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-28 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-violet-300/25 bg-violet-400/10 px-4 py-2 text-xs font-bold tracking-widest text-violet-200">
            SEU UNIVERSO, SEM LIMITES
          </p>
          <h1 className="max-w-xl text-5xl font-black leading-[.95] tracking-tight sm:text-6xl lg:text-7xl">
            Histórias que{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500">
              iluminam
            </span>{" "}
            o seu tempo.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
            Filmes, séries e documentários selecionados para você viver cada
            pausa como uma grande estreia.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#catalogo"
              className="rounded-full bg-slate-500 px-6 py-3.5 font-bold shadow-xl shadow-violet-950/50 transition hover:-translate-y-1 hover:bg-teal-400"
            >
              Começar a assistir
            </a>
            <a
              href="#beneficios"
              className="rounded-full border border-white/20 px-6 py-3.5 font-bold text-slate-100 transition hover:border-white hover:bg-white/10"
            >
              Conhecer a VliteStreaming +
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-violet-500/20 blur-3xl" />
          <img
            className="h-[460px] w-full rounded-[1.55rem] object-cover"
            src="https://ingresso-a.akamaihd.net/b2b/production/uploads/articles-content/9d5a30f4-2666-4caf-944c-f36ea328c83c.jpg"
            alt="Sala de cinema com poltronas vermelhas"
          />
          <div className="absolute inset-x-2 bottom-2 rounded-b-[1.55rem] bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent px-7 pb-7 pt-24">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-violet-300">
              VliteStreaming
            </p>
            <p className="mt-2 text-2xl font-bold">A Odisseia</p>
            <div className="mt-3 flex items-center gap-3 text-xs text-slate-200">
              <span>2026</span>
              <span>•</span>
              <span>Ação/Fantasia</span>
              <span className="rounded bg-orange-500 px-2 py-1">14</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
