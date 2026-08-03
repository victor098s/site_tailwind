function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05060d] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="text-xl font-black text-white">
            VliteStreaming<span className="text-violet-400">+</span>
          </p>
          <p className="mt-2">Histórias que iluminam o seu tempo.</p>
        </div>

        <p>© 2026 VliteStreaming. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
