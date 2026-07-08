import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Zap, Brain, Clock, BarChart3, Target } from 'lucide-react';

interface TestSelectionProps {
  onSelectTest: (testType: 'riasec' | 'talentview') => void;
  onBack: () => void;
}

export default function TestSelection({ onSelectTest, onBack }: TestSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-slate-400 hover:text-slate-200 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Escolha seu Teste Vocacional
            </h1>
            <p className="text-xl text-slate-400">
              Selecione a opção que melhor se adequa ao seu tempo e necessidade
            </p>
          </div>
        </div>

        {/* Test Options */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* RIASEC Test */}
          <Card 
            onClick={() => onSelectTest('riasec')}
            className="bg-slate-800 border-slate-700 p-8 cursor-pointer hover:border-amber-500/50 hover:bg-slate-800/80 transition-all group"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Teste Rápido</h2>
                <p className="text-amber-400 font-semibold">RIASEC</p>
              </div>
              <Zap className="w-8 h-8 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="font-semibold text-white">5-10 minutos</p>
                  <p className="text-sm text-slate-400">Teste rápido e objetivo</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="font-semibold text-white">10 Perguntas</p>
                  <p className="text-sm text-slate-400">Descoberta rápida de vocação</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="font-semibold text-white">6 Tipos RIASEC</p>
                  <p className="text-sm text-slate-400">Modelo científico validado</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4 mb-6">
              <p className="text-sm text-slate-300">
                <strong>Ideal para:</strong> Quem quer uma descoberta rápida e inicial sobre sua vocação
              </p>
            </div>

            <Button 
              onClick={() => onSelectTest('riasec')}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-12"
            >
              Começar Teste Rápido
            </Button>
          </Card>

          {/* Talentview 3D Test */}
          <Card 
            onClick={() => onSelectTest('talentview')}
            className="bg-slate-800 border-slate-700 p-8 cursor-pointer hover:border-blue-500/50 hover:bg-slate-800/80 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-blue-500/20 text-blue-300 px-3 py-1 text-xs font-semibold rounded-bl-lg">
              NOVO
            </div>

            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Teste Completo</h2>
                <p className="text-blue-400 font-semibold">Talentview 3D</p>
              </div>
              <Brain className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="font-semibold text-white">15-20 minutos</p>
                  <p className="text-sm text-slate-400">Análise profunda e detalhada</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="font-semibold text-white">53 Perguntas</p>
                  <p className="text-sm text-slate-400">Avalia 3 dimensões principais</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="font-semibold text-white">Análise 3D</p>
                  <p className="text-sm text-slate-400">Competências, Valores, Personalidade</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
              <p className="text-sm text-slate-300">
                <strong>Ideal para:</strong> Quem busca análise profunda com recomendações personalizadas
              </p>
            </div>

            <Button 
              onClick={() => onSelectTest('talentview')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-12"
            >
              Começar Teste Completo
            </Button>
          </Card>
        </div>

        {/* Comparison Table */}
        <Card className="bg-slate-800 border-slate-700 p-8 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Comparação Detalhada</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Característica</th>
                  <th className="text-center py-3 px-4 text-amber-400 font-semibold">Teste Rápido</th>
                  <th className="text-center py-3 px-4 text-blue-400 font-semibold">Teste Completo</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">Tempo</td>
                  <td className="text-center py-3 px-4 text-white">5-10 min</td>
                  <td className="text-center py-3 px-4 text-white">15-20 min</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">Quantidade de Perguntas</td>
                  <td className="text-center py-3 px-4 text-white">10</td>
                  <td className="text-center py-3 px-4 text-white">53</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">Dimensões Avaliadas</td>
                  <td className="text-center py-3 px-4 text-white">1 (Interesses)</td>
                  <td className="text-center py-3 px-4 text-white">3 (Competências, Valores, Personalidade)</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">Tipos de Resultado</td>
                  <td className="text-center py-3 px-4 text-white">6 Tipos RIASEC</td>
                  <td className="text-center py-3 px-4 text-white">8 Perfis Talentview</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">Profundidade</td>
                  <td className="text-center py-3 px-4 text-white">Inicial</td>
                  <td className="text-center py-3 px-4 text-white">Profunda</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-300">Recomendações</td>
                  <td className="text-center py-3 px-4 text-white">Carreiras</td>
                  <td className="text-center py-3 px-4 text-white">Carreiras + Ações</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        {/* Info Section */}
        <div className="bg-slate-700/30 border border-slate-600 rounded-lg p-8 text-center">
          <p className="text-slate-300 mb-4">
            Ambos os testes são <strong>100% privados e seguros</strong>. Seus dados serão coletados apenas com sua autorização e seguindo as normas de LGPD.
          </p>
          <p className="text-slate-400 text-sm">
            Você pode fazer ambos os testes se desejar uma experiência completa de descoberta vocacional.
          </p>
        </div>
      </div>
    </div>
  );
}
