function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="bg-gradient-to-b from-violet-950/35 to-[#080914] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-[.2em] text-violet-300">
          Quem assiste, recomenda
        </p>
        <h2 className="mt-3 text-center text-3xl font-black tracking-tight sm:text-4xl">
          Sua próxima história favorita começa aqui.
        </h2>
        <div className="mt-11 grid gap-5 lg:grid-cols-3">
          <figure className="rounded-3xl border border-white/10 bg-[#15172a]/80 p-7">
            <div className="text-lg tracking-[.2em] text-amber-300">★★★★★</div>
            <blockquote className="mt-5 text-lg leading-8 text-slate-200">
              O melhor streaming que já usei, simplesmente sensacional !
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTVUGKe4NdwjkrFS7vzqlloVGOAroJopjYeIx-b_eDebbFR8DvrSMCAf1K6Ma7afFRdRx2RjQTXn4abrjJylQcH6luD5602lleKzEOD49OQA2SjatoQA_8BDAy545N2Q9xtFTjB2-x8ysk&s=19"
                alt="Vin Diesel"
                className="h-11 w-11 rounded-full"
              />
              <div>
                <p className="font-bold">Vin Diesel</p>
                <p className="text-sm text-slate-400">
                  Assinante VliteStreaming+
                </p>
              </div>
            </figcaption>
          </figure>
          <figure className="rounded-3xl border border-white/10 bg-[#15172a]/80 p-7">
            <div className="text-lg tracking-[.2em] text-amber-300">★★★★★</div>
            <blockquote className="mt-5 text-lg leading-8 text-slate-200">
              Aqui posso ver todos os meus filmesm favoritos, é por isso que
              gosto da VliteStreaming
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3">
              <img
                src="data:image/webp;base64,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"
                className="h-11 w-11 rounded-full"
              />
              <div>
                <p className="font-bold">Cris Hemsworth</p>
                <p className="text-sm text-slate-400">
                  Assinante VliteStreaming+
                </p>
              </div>
            </figcaption>
          </figure>
          <figure className="rounded-3xl border border-white/10 bg-[#15172a]/80 p-7">
            <div className="text-lg tracking-[.2em] text-amber-300">★★★★★</div>
            <blockquote className="mt-5 text-lg leading-8 text-slate-200">
              A VliteStreaming me proporciona a melhor experiência
              cinematográfica do mundo !
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC9zyGWBe3sMk9xL1E-k9rCwg1XR9IptadrQ5sH5kGIthi4GN4ncEpd03kHGtIv76MfQ6EIgpes43M7hRe_FMsdMjnt7HSwZf2eiz-mIiAow&s=10"
                alt="Matt Damon"
                className="h-11 w-11 rounded-full"
              />
              <div>
                <p className="font-bold">Matt Damon</p>
                <p className="text-sm text-slate-400">
                  Assinante VliteStreaming+
                </p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
