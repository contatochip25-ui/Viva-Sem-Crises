import React from 'react';
import { 
  BookOpen, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Lock, 
  FileText,
  Ban,
  ThumbsUp,
  Activity,
  Star,
  Quote,
  TrendingDown,
  XCircle
} from 'lucide-react';
import { Button } from './components/Button';
import { Section } from './components/Section';

const App: React.FC = () => {

  const scrollToOffer = () => {
    const element = document.getElementById('oferta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-700">
      
      {/* 1. HERO SECTION - AGRESSIVA & ESPECÍFICA */}
      <header className="bg-slate-900 text-white pt-12 pb-24 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs font-bold tracking-widest text-amber-300 uppercase bg-amber-900/40 rounded-full border border-amber-600/50 shadow-[0_0_15px_rgba(251,191,36,0.2)]">
            <AlertCircle className="w-3 h-3" />
            Alerta: Não ignore os sinais
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
            Hemorroidas: O erro silencioso que leva milhares de pessoas à <span className="text-red-400 decoration-red-400 underline decoration-4 underline-offset-4">mesa de cirurgia</span>.
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            Descubra como rotinas específicas — e pouco divulgadas — podem desinflamar crises, evitar o bisturi e devolver a paz ao ir ao banheiro.
          </p>
          
          <div className="flex flex-col items-center gap-4">
            <Button onClick={scrollToOffer} className="text-xl px-10 py-5 shadow-[0_0_20px_rgba(16,185,129,0.4)] animate-pulse">
              QUERO EVITAR A CIRURGIA
            </Button>
            <p className="text-sm text-slate-400 font-medium">
              ⚠️ Disponível por tempo limitado por <span className="text-emerald-400 font-bold">R$ 27,00</span>
            </p>
          </div>
        </div>
        
        {/* Background Effect */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
           <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-red-600/30 rounded-full blur-[100px]"></div>
           <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600/20 rounded-full blur-[100px]"></div>
        </div>
      </header>

      {/* 2. A DOR REAL (AGITANDO O PROBLEMA) */}
      <Section className="bg-white relative">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-8 text-center leading-tight">
            A sensação de "cacos de vidro" não desaparece sozinha.
          </h2>
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p>
              Ignorar o problema ou usar pomadas aleatórias apenas "mascara" o sintoma enquanto a inflamação interna continua crescendo. É como pintar uma parede rachada: o problema estrutural continua lá.
            </p>
            <p className="font-medium text-slate-800 border-l-4 border-red-500 pl-6 italic">
              "Primeiro vem o desconforto. Depois, o medo de ir ao banheiro. Por fim, a notícia de que a única solução restante é cirúrgica."
            </p>
            <p>
              Este ciclo acontece porque a maioria foca apenas no alívio imediato, esquecendo que o segredo para "secar" e desinflamar a hemorroida está na mudança mecânica e química da rotina diária.
            </p>
          </div>
        </div>
      </Section>

      {/* 3. PROVA SOCIAL (FORMATO DE ESTUDO DE CASO/ANÔNIMO) */}
      <Section className="bg-slate-50 border-y border-slate-200">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Eles decidiram não operar
          </h2>
          <p className="text-slate-500">Relatos reais de quem aplicou o método educativo.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex text-amber-400 mb-4">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <p className="text-slate-700 text-sm mb-6 italic">
              "Eu já tinha consulta marcada com o proctologista para agendar cirurgia. Estava desesperado com a dor. O guia me mostrou que eu estava usando o papel higiênico errado e comendo alimentos que eram 'lixa' para o intestino. Em 5 dias o alívio foi total."
            </p>
            <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
              <div className="bg-slate-200 w-10 h-10 rounded-full flex items-center justify-center font-bold text-slate-500 text-xs">M.S.</div>
              <div>
                <p className="text-sm font-bold text-slate-900">Mário S.</p>
                <p className="text-xs text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Compra Verificada
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex text-amber-400 mb-4">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <p className="text-slate-700 text-sm mb-6 italic">
              "Gastei mais de R$ 400 reais em pomadas famosas que via na TV. Aliviava na hora, mas voltava pior. O que aprendi no guia sobre banhos de assento e a postura correta valeu muito mais que os 27 reais."
            </p>
            <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
              <div className="bg-slate-200 w-10 h-10 rounded-full flex items-center justify-center font-bold text-slate-500 text-xs">R.L.</div>
              <div>
                <p className="text-sm font-bold text-slate-900">Roberto L.</p>
                <p className="text-xs text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Compra Verificada
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex text-amber-400 mb-4">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <p className="text-slate-700 text-sm mb-6 italic">
              "Tenho vergonha de falar disso com amigos, mas esse guia salvou minha rotina de trabalho. Não conseguia ficar sentado no escritório. As técnicas de alívio imediato são impressionantes."
            </p>
            <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
              <div className="bg-slate-200 w-10 h-10 rounded-full flex items-center justify-center font-bold text-slate-500 text-xs">A.C.</div>
              <div>
                <p className="text-sm font-bold text-slate-900">Ana C.</p>
                <p className="text-xs text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Compra Verificada
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. O QUE É O GUIA (Benefícios Claros) */}
      <Section className="bg-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Não é mágica. É fisiologia pura.
            </h2>
            <p className="text-slate-600 mb-6">
              Este guia não traz receitas milagrosas de internet. Ele condensa protocolos de higiene, alimentação anti-inflamatória e manobras físicas que reduzem a pressão nos vasos sanguíneos da região anal.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="bg-emerald-100 p-2 rounded-lg h-fit">
                  <Activity className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Protocolo SOS</h4>
                  <p className="text-sm text-slate-600">O que fazer exatamento nos primeiros 10 minutos de uma crise aguda para parar a dor.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-emerald-100 p-2 rounded-lg h-fit">
                  <Ban className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">A Lista Negra de Alimentos</h4>
                  <p className="text-sm text-slate-600">Comidas que parecem saudáveis mas que funcionam como "lixa" no intestino inflamado.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-emerald-100 p-2 rounded-lg h-fit">
                  <ShieldCheck className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Higiene sem Trauma</h4>
                  <p className="text-sm text-slate-600">Como se limpar sem agredir a região (o erro nº 1 de 90% das pessoas).</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-xl font-bold mb-6 border-b border-slate-700 pb-4">O que você leva hoje:</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-emerald-400 w-5 h-5 shrink-0" />
                <span>Guia Digital Completo (PDF)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-emerald-400 w-5 h-5 shrink-0" />
                <span>Cardápio Anti-inflamatório</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-emerald-400 w-5 h-5 shrink-0" />
                <span>Manual de Postura no Banheiro</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-emerald-400 w-5 h-5 shrink-0" />
                <span>Acesso Vitalício e Imediato</span>
              </li>
            </ul>
            <div className="mt-8 pt-6 border-t border-slate-700 text-center">
              <p className="text-sm text-slate-400 mb-2">De <span className="line-through">R$ 97,00</span> por apenas:</p>
              <div className="text-4xl font-extrabold text-white mb-4">R$ 27,00</div>
              <Button fullWidth onClick={scrollToOffer} className="bg-emerald-500 hover:bg-emerald-600 border-emerald-700">
                BAIXAR AGORA
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 5. ANCORAGEM DE PREÇO (POR QUE É BARATO) */}
      <Section className="bg-slate-50">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 text-slate-900">
          Quanto custa continuar sofrendo?
        </h2>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Lado Caro */}
          <div className="bg-white p-8 rounded-2xl border border-red-100 opacity-70 grayscale-[0.5] hover:grayscale-0 transition-all">
            <h3 className="text-xl font-bold text-slate-500 mb-6 flex items-center gap-2">
              <XCircle className="text-red-400" />
              O caminho tradicional
            </h3>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span>Pomada de farmácia (dura 1 semana)</span>
                <span className="font-bold text-red-400">R$ 60,00</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span>Consulta particular</span>
                <span className="font-bold text-red-400">R$ 350,00</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span>Cirurgia (custos extras)</span>
                <span className="font-bold text-red-400">R$ 2.000+</span>
              </li>
            </ul>
            <div className="mt-6 text-right font-bold text-slate-400">
              Total: Uma fortuna + Dor
            </div>
          </div>

          {/* Lado Barato (Guia) */}
          <div className="bg-white p-8 rounded-2xl border-2 border-emerald-500 shadow-xl transform md:scale-105 relative z-10">
            <div className="absolute -top-4 right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Melhor Escolha
            </div>
            <h3 className="text-xl font-bold text-emerald-800 mb-6 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" />
              Guia Educativo Blindado
            </h3>
            <ul className="space-y-4 text-sm text-slate-700">
              <li className="flex justify-between border-b border-emerald-50 pb-2">
                <span>Conhecimento Vitalício</span>
                <span className="font-bold text-emerald-600">Incluso</span>
              </li>
              <li className="flex justify-between border-b border-emerald-50 pb-2">
                <span>Prevenção de Cirurgia</span>
                <span className="font-bold text-emerald-600">Inestimável</span>
              </li>
              <li className="flex justify-between border-b border-emerald-50 pb-2">
                <span>Alívio e Bem-estar</span>
                <span className="font-bold text-emerald-600">Imediato</span>
              </li>
            </ul>
            <div className="mt-6 flex justify-between items-center">
               <span className="text-sm text-slate-500">Valor único de:</span>
               <div className="text-3xl font-extrabold text-emerald-600">R$ 27,00</div>
            </div>
          </div>
        </div>
        
        <p className="text-center text-slate-500 mt-8 max-w-2xl mx-auto text-sm">
          Menos que o valor de uma pizza. Menos que o valor de um Uber. Um investimento irrisório para quem deseja voltar a ter uma vida normal.
        </p>
      </Section>

      {/* 8. OFERTA FINAL */}
      <Section id="oferta" className="bg-slate-900 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Dê o primeiro passo para o alívio hoje.
          </h2>
          <p className="text-slate-300 mb-8 text-lg">
            Você tem duas opções: continuar tentando adivinhar o que fazer e arriscar piorar a inflamação, ou seguir um passo a passo testado e seguro por apenas R$ 27.
          </p>

          <div className="bg-white text-slate-800 p-8 rounded-2xl shadow-2xl mb-8">
            <div className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
              <span className="font-bold text-lg">Guia Cuidados Hemorroida</span>
              <div className="text-right">
                <span className="text-xs text-red-500 line-through block">R$ 97,00</span>
                <span className="text-3xl font-extrabold text-emerald-600">R$ 27,00</span>
              </div>
            </div>
            <Button fullWidth onClick={() => alert("Redirecionando para o checkout...")} className="text-xl py-6 bg-emerald-600 hover:bg-emerald-500 animate-pulse">
              QUERO ACESSAR AGORA E PARAR A DOR
            </Button>
             <div className="flex items-center justify-center gap-4 mt-4 text-xs text-slate-500">
               <span className="flex items-center gap-1"><Lock className="w-3 h-3"/> Compra Segura</span>
               <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Entrega Imediata</span>
             </div>
          </div>
          
          <div className="flex justify-center items-center gap-2 text-sm text-slate-400">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Garantia de 7 dias ou seu dinheiro de volta. Risco Zero.</span>
          </div>
        </div>
      </Section>

      {/* FOOTER - LEGAL */}
      <footer className="bg-slate-950 py-12 px-4 border-t border-slate-900 mt-auto">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-lg text-xs text-slate-500 text-justify leading-relaxed">
            <strong className="block text-center mb-2 text-slate-400">AVISO LEGAL IMPORTANTE</strong>
            Este produto é um material educativo digital sobre bem-estar e hábitos saudáveis. As informações contidas neste guia têm caráter exclusivamente informativo. <strong>Este produto não substitui o parecer médico profissional.</strong> Sempre consulte um médico para tratar assuntos de saúde. Os resultados podem variar de pessoa para pessoa. Nenhuma promessa de cura é feita neste material.
          </div>

          <div className="text-xs text-slate-600">
            <p>&copy; {new Date().getFullYear()} Saúde & Bem-estar Digital. Todos os direitos reservados.</p>
            <div className="mt-2 space-x-4">
              <a href="#" className="hover:text-slate-400 transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;