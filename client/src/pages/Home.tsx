import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, Sparkles, TrendingUp, Users, Zap, Lock } from 'lucide-react';
import { useLocation } from 'wouter';
import VocationalTest from '@/components/VocationalTest';

export default function Home() {
  const [showTest, setShowTest] = useState(false);
  const [, setLocation] = useLocation();

  if (showTest) {
    return <VocationalTest onBack={() => setShowTest(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img 
              src="/manus-storage/logo_c2c850b7.png" 
              alt="Logo" 
              className="w-8 h-8"
            />
            <span className="font-display text-xl font-bold text-amber-400">VocaTest</span>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              onClick={() => setShowTest(true)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold"
            >
              Fazer Teste
            </Button>
            <Button 
              onClick={() => setLocation('/admin-login')}
              variant="outline"
              size="sm"
              className="border-slate-600 text-slate-200 hover:bg-slate-800 flex items-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Painel ADM
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'url(/manus-storage/hero-background_ad2bbc89.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/0 via-slate-900/50 to-slate-900" />
        
        <div className="container relative z-10 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-medium text-amber-300">Descubra sua vocação profissional</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white leading-tight">
            Desbloqueie seu <span className="text-amber-400">Superpoder</span> Profissional
          </h1>
          
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Um teste vocacional científico baseado no modelo RIASEC que ajuda você a descobrir sua verdadeira vocação em apenas 5-10 minutos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              onClick={() => setShowTest(true)}
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-lg h-14 px-8"
            >
              Começar Teste Agora <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-slate-600 text-slate-200 hover:bg-slate-800 font-semibold text-lg h-14 px-8"
            >
              Saiba Mais
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-400">10</div>
              <div className="text-sm text-slate-400">Perguntas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-400">5-10</div>
              <div className="text-sm text-slate-400">Minutos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-400">100%</div>
              <div className="text-sm text-slate-400">Privado</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Por que fazer nosso teste?</h2>
            <p className="text-xl text-slate-400">Descubra os benefícios de uma orientação vocacional científica</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Rápido e Eficiente',
                description: 'Apenas 10 minutos para descobrir sua vocação. Sem complicações, direto ao ponto.'
              },
              {
                icon: TrendingUp,
                title: 'Baseado em Ciência',
                description: 'Utiliza o modelo RIASEC, validado cientificamente e usado por profissionais de RH.'
              },
              {
                icon: Users,
                title: 'Resultados Detalhados',
                description: 'Receba análise completa com carreiras recomendadas e perfil profissional.'
              },
              {
                icon: CheckCircle2,
                title: 'Sem Coleta de Dados',
                description: 'Sua privacidade é importante. Teste 100% privado e seguro.'
              },
              {
                icon: Sparkles,
                title: 'Exportar em PDF',
                description: 'Baixe seus resultados em PDF para compartilhar ou guardar.'
              },
              {
                icon: ArrowRight,
                title: 'Próximos Passos',
                description: 'Receba sugestões de cursos e oportunidades alinhadas com seu perfil.'
              }
            ].map((feature, idx) => (
              <Card key={idx} className="bg-slate-700/50 border-slate-600 p-6 hover:bg-slate-700/70 transition-colors">
                <feature.icon className="w-12 h-12 text-amber-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* RIASEC Types Preview */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Os 6 Tipos RIASEC</h2>
            <p className="text-xl text-slate-400">Descubra qual tipo melhor descreve você</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { code: 'R', name: 'Realista', emoji: '🔧', color: '#EA580C' },
              { code: 'I', name: 'Investigativo', emoji: '🔬', color: '#2563EB' },
              { code: 'A', name: 'Artístico', emoji: '🎨', color: '#A855F7' },
              { code: 'S', name: 'Social', emoji: '👥', color: '#10B981' },
              { code: 'E', name: 'Empreendedor', emoji: '💼', color: '#F59E0B' },
              { code: 'C', name: 'Convencional', emoji: '📊', color: '#64748B' }
            ].map((type) => (
              <Card 
                key={type.code}
                className="bg-slate-700/50 border-slate-600 p-8 text-center hover:bg-slate-700/70 transition-colors"
              >
                <div className="text-5xl mb-4">{type.emoji}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{type.name}</h3>
                <p className="text-slate-400">Tipo {type.code}</p>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-400 mb-6">Cada tipo tem características, carreiras e ambientes de trabalho únicos</p>
            <Button 
              onClick={() => setShowTest(true)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold"
            >
              Descubra Seu Tipo
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-slate-800/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Como Funciona</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Responda', description: '10 perguntas sobre seus interesses e preferências' },
              { step: '2', title: 'Calcule', description: 'Nosso algoritmo analisa suas respostas' },
              { step: '3', title: 'Descubra', description: 'Veja seu perfil RIASEC e características' },
              { step: '4', title: 'Explore', description: 'Conheça carreiras recomendadas para você' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-amber-400">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Para Empresas</h2>
            <p className="text-xl text-slate-400">Avalie seus colaboradores e otimize alocação de recursos</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Employee Card */}
            <Card className="bg-slate-700/50 border-slate-600 p-8 hover:border-blue-500/50 transition">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Colaborador</h3>
                  <p className="text-blue-400 font-semibold">Fazer Teste</p>
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <p className="text-slate-300 mb-6">Você é um colaborador? Acesse seu teste usando o código fornecido pela sua empresa.</p>
              <Button
                onClick={() => setLocation('/employee-access')}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold"
              >
                Acessar Teste <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>

            {/* Enterprise Card */}
            <Card className="bg-slate-700/50 border-slate-600 p-8 hover:border-emerald-500/50 transition">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Empresa</h3>
                  <p className="text-emerald-400 font-semibold">Gerenciar Testes</p>
                </div>
                <TrendingUp className="w-8 h-8 text-emerald-400" />
              </div>
              <p className="text-slate-300 mb-6">Sua empresa quer avaliar colaboradores? Cadastre-se e comece a gerenciar testes vocacionais.</p>
              <Button
                onClick={() => setLocation('/enterprise-signup')}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
              >
                Cadastrar Empresa <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <Card className="bg-gradient-to-r from-amber-500/20 to-amber-600/20 border-amber-500/50 p-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">Pronto para descobrir sua vocação?</h2>
            <p className="text-xl text-slate-300 mb-8">Leva apenas 5-10 minutos e pode mudar sua vida profissional</p>
            <Button 
              onClick={() => setShowTest(true)}
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-lg h-14 px-8"
            >
              Começar Teste Agora <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900/50 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Sobre</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-amber-400 transition">Sobre VocaTest</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Modelo RIASEC</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Recursos</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-amber-400 transition">Teste Vocacional</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Carreiras</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-amber-400 transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Termos</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">LGPD</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contato</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="mailto:contato@vocatest.com" className="hover:text-amber-400 transition">contato@vocatest.com</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">LinkedIn</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Instagram</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-700/50 pt-8 text-center text-slate-400">
            <p>&copy; 2026 VocaTest. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
