import { motion } from 'framer-motion'
import { CheckCircle, MessageCircle } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="flex justify-between items-center p-6 shadow-sm bg-white">
        <div className="flex items-center gap-3">
          <img src="/DigiPrime_RoseGold_Perfil.png" alt="DigiPrime Logo" width="50" />
          <h1 className="text-xl font-bold text-rose-700">DigiPrime</h1>
        </div>
        <nav className="flex gap-6 font-medium">
          <a href="#sobre">Sobre</a>
          <a href="#servicos">Serviços</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-20 bg-gradient-to-r from-rose-100 to-rose-200">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-gray-900 mb-4"
        >
          Soluções Contábeis Digitais para o seu Negócio
        </motion.h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          Tenha mais tranquilidade, segurança e agilidade com a contabilidade digital da DigiPrime.
        </p>
        <a href="#contato" className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-2xl text-lg">
          Fale com a gente
        </a>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-20 max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Quem Somos</h3>
        <p className="text-center text-lg text-gray-600 max-w-3xl mx-auto">
          A <span className="font-semibold text-rose-700">DigiPrime</span> nasceu com o propósito de trazer soluções contábeis modernas e digitais para empreendedores e empresas de todos os portes. Nosso foco é simplificar processos, reduzir burocracias e apoiar o crescimento do seu negócio.
        </p>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 bg-gray-100">
        <h3 className="text-3xl font-bold text-center mb-12">Nossos Serviços</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="shadow-lg rounded-2xl p-6 text-center bg-white">
            <CheckCircle className="w-12 h-12 mx-auto text-rose-600 mb-4" />
            <h4 className="text-xl font-semibold mb-2">Abertura de Empresas</h4>
            <p className="text-gray-600">Abra sua empresa com segurança e praticidade, sem burocracia.</p>
          </div>
          <div className="shadow-lg rounded-2xl p-6 text-center bg-white">
            <CheckCircle className="w-12 h-12 mx-auto text-rose-600 mb-4" />
            <h4 className="text-xl font-semibold mb-2">Gestão Contábil</h4>
            <p className="text-gray-600">Controle completo das obrigações fiscais e contábeis do seu negócio.</p>
          </div>
          <div className="shadow-lg rounded-2xl p-6 text-center bg-white">
            <CheckCircle className="w-12 h-12 mx-auto text-rose-600 mb-4" />
            <h4 className="text-xl font-semibold mb-2">Consultoria Financeira</h4>
            <p className="text-gray-600">Planejamento tributário e financeiro para maximizar seus resultados.</p>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Entre em Contato</h3>
        <div className="max-w-xl mx-auto bg-white p-8 shadow-lg rounded-2xl">
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Seu nome" className="p-3 border rounded-lg" required />
            <input type="email" placeholder="Seu e-mail" className="p-3 border rounded-lg" required />
            <textarea placeholder="Sua mensagem" className="p-3 border rounded-lg" rows="4" required />
            <button className="bg-rose-600 hover:bg-rose-700 text-white py-3 rounded-2xl text-lg">Enviar</button>
          </form>

          {/* Botão WhatsApp dentro do contato */}
          <div className="text-center mt-6">
            <a
              href="https://wa.me/5511986346980?text=Olá%2C%20vi%20o%20site%20da%20DigiPrime%20e%20quero%20mais%20informações."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl text-lg shadow-md"
            >
              <MessageCircle className="w-6 h-6" /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/5511986346980?text=Olá%2C%20vi%20o%20site%20da%20DigiPrime%20e%20quero%20mais%20informações."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-900 text-gray-200">
        <p>© {new Date().getFullYear()} DigiPrime - Soluções Contábeis Digitais. Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}