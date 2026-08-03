import Benefits from "./components/Benefits";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Avaliacoes from "./components/Avaliacoes";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#080914] text-white">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Products />
        <Avaliacoes />
      </main>
      <Footer />
      <a
        href="#inicio"
        aria-label="Voltar ao topo"
        className="fixed bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-violet-500 text-lg font-bold text-white shadow-lg shadow-violet-950/40 transition hover:-translate-y-1 hover:bg-violet-400"
      >
        ↑
      </a>
    </div>
  );
}

export default App;
