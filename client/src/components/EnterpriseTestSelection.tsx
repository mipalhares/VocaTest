import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, Brain, Users, ArrowRight, Info } from 'lucide-react';

interface EnterpriseTestSelectionProps {
  onSelectTest: (testType: 'riasec' | 'talentview' | 'disc') => void;
  onBack: () => void;
}

export default function EnterpriseTestSelection({ onSelectTest, onBack }: EnterpriseTestSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Selecione o Teste</h1>
          <p className="text-slate-400">Escolha qual teste vocacional seus colaboradores farão</p>
        </div>

        {/* Test Options */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* RIASEC Test */}
          <Card className="bg-slate-800 border-slate-700 p-8 hover:border-amber-500/50 transition cursor-pointer group"
            onClick={() => onSelectTest('riasec')}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">RIASEC</h3>
                <p className="text-amber-400 font-semibold text-sm">Teste Rápido</p>
              </div>
              <Zap className="w-8 h-8 text-amber-400 group-hover:scale-110 transition" />
            </div>

            <p className="text-slate-300 mb-6 text-sm leading-relaxed">
              Identifique os tipos profissionais e interesses de carreira em apenas 5-10 minutos.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-amber-400">✓</span>
                <span className="text-slate-300 text-sm">10 perguntas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400">✓</span>
                <span className="text-slate-300 text-sm">5-10 minutos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400">✓</span>
                <span className="text-slate-300 text-sm">6 tipos profissionais</span>
              </div>
            </div>

            <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
              Selecionar <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Card>

          {/* Talentview 3D Test */}
          <Card className="bg-slate-800 border-slate-700 p-8 hover:border-blue-500/50 transition cursor-pointer group"
            onClick={() => onSelectTest('talentview')}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Talentview 3D</h3>
                <p className="text-blue-400 font-semibold text-sm">Teste Completo</p>
              </div>
              <Brain className="w-8 h-8 text-blue-400 group-hover:scale-110 transition" />
            </div>

            <p className="text-slate-300 mb-6 text-sm leading-relaxed">
              Análise profunda de competências, valores e personalidade para decisões estratégicas.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-blue-400">✓</span>
                <span className="text-slate-300 text-sm">53 perguntas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-blue-400">✓</span>
                <span className="text-slate-300 text-sm">15-20 minutos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-blue-400">✓</span>
                <span className="text-slate-300 text-sm">8 perfis detalhados</span>
              </div>
            </div>

            <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold">
              Selecionar <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Card>

          {/* DISC Test */}
          <Card className="bg-slate-800 border-slate-700 p-8 hover:border-emerald-500/50 transition cursor-pointer group"
            onClick={() => onSelectTest('disc')}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">DISC</h3>
                <p className="text-emerald-400 font-semibold text-sm">Comportamento</p>
              </div>
              <Users className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition" />
            </div>

            <p className="text-slate-300 mb-6 text-sm leading-relaxed">
              Avalie comportamento, comunicação e dinâmica de equipes para melhor gestão.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                <span className="text-slate-300 text-sm">20 perguntas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                <span className="text-slate-300 text-sm">5-10 minutos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                <span className="text-slate-300 text-sm">16 perfis comportamentais</span>
              </div>
            </div>

            <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold">
              Selecionar <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Card>
        </div>

        {/* Comparison Table */}
        <Card className="bg-slate-800 border-slate-700 p-8 mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Comparação de Testes</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Característica</th>
                  <th className="text-center py-3 px-4 text-amber-400 font-semibold">RIASEC</th>
                  <th className="text-center py-3 px-4 text-blue-400 font-semibold">Talentview 3D</th>
                  <th className="text-center py-3 px-4 text-emerald-400 font-semibold">DISC</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">Foco Principal</td>
                  <td className="text-center py-3 px-4 text-slate-400">Carreira</td>
                  <td className="text-center py-3 px-4 text-slate-400">Valores + Competências</td>
                  <td className="text-center py-3 px-4 text-slate-400">Comportamento</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">Tempo</td>
                  <td className="text-center py-3 px-4 text-slate-400">5-10 min</td>
                  <td className="text-center py-3 px-4 text-slate-400">15-20 min</td>
                  <td className="text-center py-3 px-4 text-slate-400">5-10 min</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">Melhor Para</td>
                  <td className="text-center py-3 px-4 text-slate-400">Transição de carreira</td>
                  <td className="text-center py-3 px-4 text-slate-400">Seleção estratégica</td>
                  <td className="text-center py-3 px-4 text-slate-400">Dinâmica de equipes</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-300">Reajuste Profissional</td>
                  <td className="text-center py-3 px-4">
                    <span className="text-green-400 font-semibold">✓</span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className="text-green-400 font-semibold">✓✓</span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className="text-green-400 font-semibold">✓✓✓</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        {/* Info Box */}
        <Card className="bg-blue-500/10 border border-blue-500/30 p-6 flex items-start gap-4 mb-8">
          <Info className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-300 mb-2">Dica</h4>
            <p className="text-blue-200 text-sm">
              Para uma análise completa do seu time, considere aplicar múltiplos testes. Cada um fornece perspectivas diferentes sobre seus colaboradores.
            </p>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            onClick={onBack}
            variant="outline"
            className="flex-1 border-slate-600 text-slate-200 hover:bg-slate-800 py-3"
          >
            Voltar
          </Button>
        </div>
      </div>
    </div>
  );
}
