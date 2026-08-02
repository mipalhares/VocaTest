import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, Share2, ArrowLeft, Mail, Briefcase, Award, TrendingUp } from 'lucide-react';
import { useLocation } from 'wouter';


interface ResultData {
  testType: 'riasec' | 'talentview' | 'disc';
  profile: string;
  scores: Record<string, number>;
  candidateName: string;
  candidateEmail: string;
}

export default function CandidateResults() {
  const [, setLocation] = useLocation();
  const [results, setResults] = useState<ResultData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Recuperar resultados do localStorage ou da sessão
    const savedResults = localStorage.getItem('testResults');
    if (savedResults) {
      try {
        setResults(JSON.parse(savedResults));
      } catch (err) {
        console.error('Erro ao carregar resultados:', err);
      }
    }
    setIsLoading(false);
  }, []);

  const handleDownloadPDF = () => {
    // TODO: Implementar download de PDF com resultados
    alert('Download de PDF em desenvolvimento');
  };

  const handleShareResults = () => {
    // TODO: Implementar compartilhamento de resultados
    alert('Compartilhamento de resultados em desenvolvimento');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Carregando seus resultados...</p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
        <div className="container max-w-2xl mx-auto">
          <Button
            onClick={() => setLocation('/')}
            variant="ghost"
            className="text-slate-400 hover:text-slate-200 mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <Card className="bg-slate-800 border-slate-700 p-8 text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Nenhum resultado encontrado</h1>
            <p className="text-slate-400 mb-6">
              Parece que você não tem resultados salvos. Faça um teste para ver seus resultados aqui.
            </p>
            <Button
              onClick={() => setLocation('/employee-access')}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              Fazer Teste
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const getRIASECColor = (type: string) => {
    const colors: Record<string, string> = {
      'R': 'text-red-400',
      'I': 'text-green-400',
      'A': 'text-blue-400',
      'S': 'text-yellow-400',
      'E': 'text-purple-400',
      'C': 'text-pink-400',
    };
    return colors[type] || 'text-slate-400';
  };

  const getDISCColor = (type: string) => {
    const colors: Record<string, string> = {
      'D': 'text-red-400',
      'I': 'text-yellow-400',
      'S': 'text-green-400',
      'C': 'text-blue-400',
    };
    return colors[type] || 'text-slate-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            onClick={() => setLocation('/')}
            variant="ghost"
            className="text-slate-400 hover:text-slate-200 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        {/* Results Card */}
        <Card className="bg-slate-800 border-slate-700 p-8 mb-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center">
                <Award className="w-10 h-10 text-blue-400" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Teste Concluído!</h1>
            <p className="text-slate-400">Aqui estão seus resultados</p>
          </div>

          {/* Candidate Info */}
          <div className="bg-slate-700/50 rounded-lg p-6 mb-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-slate-400 text-sm mb-1">Nome</p>
                <p className="text-white font-semibold">{results.candidateName}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Email</p>
                <p className="text-white font-semibold">{results.candidateEmail}</p>
              </div>
            </div>
          </div>

          {/* Test Type Badge */}
          <div className="mb-8">
            <p className="text-slate-400 text-sm mb-3">Tipo de Teste</p>
            <div className="inline-block px-4 py-2 bg-blue-500/20 border border-blue-500/50 rounded-full">
              <p className="text-blue-300 font-semibold">
                {results.testType === 'riasec' && 'RIASEC - Teste Rápido'}
                {results.testType === 'talentview' && 'Talentview 3D - Teste Completo'}
                {results.testType === 'disc' && 'DISC - Comportamento'}
              </p>
            </div>
          </div>

          {/* Profile Result */}
          {results.testType === 'riasec' && (
            <div className="bg-slate-700/50 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">Seu Perfil RIASEC</h2>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="text-6xl font-bold">
                  {results.profile.split('').map((letter, idx) => (
                    <span key={idx} className={getRIASECColor(letter)}>
                      {letter}
                    </span>
                  ))}
                </div>
              </div>

              {/* Scores */}
              <div className="space-y-4 mb-8">
                {Object.entries(results.scores).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-300 font-semibold">{key.toUpperCase()}</span>
                      <span className="text-white font-bold">{value}</span>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-blue-500 h-full transition-all duration-300"
                        style={{ width: `${(value / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendations */}
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-300 mb-3">Recomendações de Carreira</h3>
                <ul className="space-y-2 text-blue-200 text-sm">
                  <li>• Explore carreiras alinhadas com seu perfil</li>
                  <li>• Considere transições profissionais estratégicas</li>
                  <li>• Desenvolva habilidades complementares</li>
                </ul>
              </div>
            </div>
          )}

          {results.testType === 'disc' && (
            <div className="bg-slate-700/50 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">Seu Perfil DISC</h2>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="text-6xl font-bold">
                  {results.profile.split('').map((letter, idx) => (
                    <span key={idx} className={getDISCColor(letter)}>
                      {letter}
                    </span>
                  ))}
                </div>
              </div>

              {/* Scores */}
              <div className="space-y-4 mb-8">
                {Object.entries(results.scores).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-300 font-semibold capitalize">{key}</span>
                      <span className="text-white font-bold">{value}</span>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full transition-all duration-300"
                        style={{ width: `${(value / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendations */}
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-emerald-300 mb-3">Dinâmica de Equipe</h3>
                <ul className="space-y-2 text-emerald-200 text-sm">
                  <li>• Seu comportamento em equipes</li>
                  <li>• Estilo de comunicação preferido</li>
                  <li>• Papel ideal em projetos colaborativos</li>
                </ul>
              </div>
            </div>
          )}

          {results.testType === 'talentview' && (
            <div className="bg-slate-700/50 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">Seu Perfil Talentview 3D</h2>
              
              <div className="mb-8">
                <p className="text-blue-300 font-semibold text-lg">{results.profile}</p>
              </div>

              {/* Scores by Category */}
              <div className="space-y-6 mb-8">
                {Object.entries(results.scores).map(([category, value]) => (
                  <div key={category}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-300 font-semibold capitalize">{category}</span>
                      <span className="text-white font-bold">{value}</span>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-300"
                        style={{ width: `${(value / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendations */}
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-purple-300 mb-3">Análise Estratégica</h3>
                <ul className="space-y-2 text-purple-200 text-sm">
                  <li>• Competências profissionais identificadas</li>
                  <li>• Valores e motivações pessoais</li>
                  <li>• Traços de personalidade relevantes</li>
                </ul>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <Button
              onClick={handleDownloadPDF}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Baixar PDF
            </Button>
            <Button
              onClick={handleShareResults}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Compartilhar
            </Button>
            <Button
              onClick={() => setLocation('/')}
              variant="outline"
              className="border-slate-600 text-slate-200 hover:bg-slate-800 font-semibold py-3"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </div>
        </Card>

        {/* Info Box */}
        <Card className="bg-blue-500/10 border border-blue-500/30 p-6 flex items-start gap-4">
          <Mail className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-300 mb-2">Próximos Passos</h4>
            <p className="text-blue-200 text-sm">
              Seus resultados foram salvos. Você pode acessá-los novamente usando seu email e código de acesso. Compartilhe com seu RH para análises de desenvolvimento profissional.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
