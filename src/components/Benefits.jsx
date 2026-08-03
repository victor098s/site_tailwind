function Benefits() {
  return (
    <section
      id="beneficios"
      className="border-y border-white/10 bg-[#101124] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[.2em] text-violet-300">
          Feita para maratonar
        </p>
        <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
            Mais momentos seus. Menos tempo procurando.
          </h2>
          <p className="max-w-sm text-slate-400">
            Uma experiência simples, bonita e pensada até nos detalhes.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl border border-white/10 bg-white/[.03] p-7 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-2 hover:border-violet-400/50 hover:bg-violet-400/10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/20 text-2xl text-violet-200">
              ◈
            </span>
            <h3 className="mt-6 text-xl font-bold">Tudo em um lugar</h3>
            <p className="mt-3 leading-7 text-slate-400">
              Do clássico ao lançamento, encontre sua próxima obsessão em poucos
              cliques.
            </p>
          </article>

          <article className="rounded-3xl border border-white/10 bg-white/[.03] p-7 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-2 hover:border-violet-400/50 hover:bg-violet-400/10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/20 text-2xl text-violet-200">
              ⌁
            </span>
            <h3 className="mt-6 text-xl font-bold">Do seu jeito</h3>
            <p className="mt-3 leading-7 text-slate-400">
              Perfis para toda a família e recomendações que realmente combinam
              com você.
            </p>
          </article>

          <article className="rounded-3xl border border-white/10 bg-white/[.03] p-7 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-2 hover:border-violet-400/50 hover:bg-violet-400/10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/20 text-2xl text-violet-200">
              ▣
            </span>
            <h3 className="mt-6 text-xl font-bold">Onde você estiver</h3>
            <p className="mt-3 leading-7 text-slate-400">
              Assista no celular, TV, tablet ou computador com qualidade
              incrível.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Benefits;
