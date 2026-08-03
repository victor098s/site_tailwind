function Products() {
  return (
    <section id="catalogo" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.2em] text-fuchsia-300">
              Em destaque
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Dê play no inesperado.
            </h2>
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#15172a] shadow-lg shadow-black/20">
            <div className="relative overflow-hidden">
              <img
                src="https://cinemaeafins.com.br/wp-content/uploads/2026/06/homem-aranha-um-novo-dia-poster.webp"
                alt={`Homem aranha um novo dia `}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Homem aranha, um novo dia</h3>
              <p className="mt-1 text-sm text-slate-400">
                Ação, Aventura, Fantasia, Ficção cientifíca
              </p>
              <p className="mt-1 text-sm text-slate-400">Duração: 2h30min</p>
              <button
                type="button"
                className="mt-5 w-full rounded-xl bg-white/10 py-2.5 text-sm font-bold transition hover:bg-violet-500"
              >
                Assistir agora
              </button>
            </div>
          </article>
          <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#15172a] shadow-lg shadow-black/20">
            <div className="relative overflow-hidden">
              <img
                src="https://upload.wikimedia.org/wikipedia/pt/1/1a/Age_of_Extinction.jpg"
                alt={`Transformers 4 `}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">
                Transformers: A era da extrinção
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Ação, Ficção cientifíca
              </p>
              <p className="mt-1 text-sm text-slate-400">Duração: 2h46min</p>
              <button
                type="button"
                className="mt-5 w-full rounded-xl bg-white/10 py-2.5 text-sm font-bold transition hover:bg-violet-500"
              >
                Assistir agora
              </button>
            </div>
          </article>
          <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#15172a] shadow-lg shadow-black/20">
            <div className="relative overflow-hidden">
              <img
                src="https://br.web.img2.acsta.net/c_310_420/pictures/19/04/26/17/30/2428965.jpg"
                alt={` Vingadores: ultimato`}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Vingadores: ultimato</h3>
              <p className="mt-1 text-sm text-slate-400">
                Ação, Aventura, Ficção cientifíca
              </p>
              <p className="mt-1 text-sm text-slate-400">Duração: 3h01min</p>
              <button
                type="button"
                className="mt-5 w-full rounded-xl bg-white/10 py-2.5 text-sm font-bold transition hover:bg-violet-500"
              >
                Assistir agora
              </button>
            </div>
          </article>
          <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#15172a] shadow-lg shadow-black/20">
            <div className="relative overflow-hidden">
              <img
                src="https://m.media-amazon.com/images/M/MV5BZThkZmY4YjAtMjk0YS00YmFiLTkxODMtZjU3ZjU5NTMxNDU0XkEyXkFqcGc@._V1_.jpg"
                alt={`+Velozes + Furiosos`}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">+Velozes + Furioso</h3>
              <p className="mt-1 text-sm text-slate-400">
                Ação, Assalto, Crime, Suspense, Valozes e Furiosos
              </p>
              <p className="mt-1 text-sm text-slate-400">Duração: 1h46min</p>
              <button
                type="button"
                className="mt-5 w-full rounded-xl bg-white/10 py-2.5 text-sm font-bold transition hover:bg-violet-500"
              >
                Assistir agora
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Products;
