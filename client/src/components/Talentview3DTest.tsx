import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Download, RotateCcw, MessageCircle, ChevronRight } from 'lucide-react';
import { vocaSkillsQuestions, calculateVocaSkillsProfile, vocaSkillsProfiles, TalentviewResult } from '@/lib/vocaSkillsData';
import { trpc } from '@/lib/trpc';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '@/lib/vocaInterestData';

interface Talentview3DTestProps {
  onBack: () => void;
  userData: {
    name: string;
    email: string;
    phone: string;
    partnerCompanyName: string;
    ageRange: string;
    education: string;
    employment: string;
  };
  acceptLGPD: boolean;
  acceptCommunications: boolean;
}

export default function Talentview3DTest({
  onBack,
  userData,
  acceptLGPD,
  acceptCommunications
}: Talentview3DTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<TalentviewResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const trackWhatsappClickMutation = trpc.admin.trackWhatsappClick.useMutation();
  const saveResultMutation = trpc.admin.saveTestResult.useMutation();
  const { data: companies = [] } = trpc.admin.getCompanies.useQuery();

  const question = vocaSkillsQuestions[currentQuestion];
  const progress = Math.round(((currentQuestion + 1) / vocaSkillsQuestions.length) * 100);

  const handleAnswerSelect = (value: number) => {
    const newAnswers = { ...answers, [question.id]: value };
    setAnswers(newAnswers);

    // Auto-advance to next question
    if (currentQuestion < vocaSkillsQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Test completed
      const testResult = calculateVocaSkillsProfile(newAnswers);
      setResult(testResult);
      setShowResults(true);

      // Save result to database
      const company = companies.find(c => c.name === userData.partnerCompanyName);
      if (company) {
        saveResultMutation.mutate({
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          partnerCompanyName: userData.partnerCompanyName,
          ageRange: userData.ageRange,
          education: userData.education,
          employment: userData.employment,
          testType: 'vocaSkills',
          vocaSkillsProfile: testResult.profile,
          vocaSkillsScores: testResult,
          scores: {},
          acceptedLGPD: acceptLGPD,
          acceptedCommunications: acceptCommunications,
          companyId: company.id
        });
      }
    }
  };

  const handleWhatsappClick = () => {
    if (result) {
      const message = `${WHATSAPP_MESSAGE}\n\nMeu Perfil Talentview 3D: ${result.profile}`;
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
      
      if (result) {
        trackWhatsappClickMutation.mutate({
          testResultId: 0,
          companyId: 0 // Será atualizado com ID real da empresa
        });
      }
    }
  };

  const handleDownloadPDF = () => {
    if (result) {
      // TODO: Implementar download de PDF
      alert('Download de PDF será implementado em breve');
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
    setShowResults(false);
  };

  // Test in progress
  if (!showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
        <div className="container max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Button
              onClick={onBack}
              variant="ghost"
              className="text-slate-400 hover:text-slate-200 mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>

            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Teste Talentview 3D</h1>
                <p className="text-slate-400">Pergunta {currentQuestion + 1} de {vocaSkillsQuestions.length}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-400">{progress}%</div>
                <p className="text-sm text-slate-400">Progresso</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <Card className="bg-slate-800 border-slate-700 p-8 mb-8">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-white mb-2">{question.text}</h2>
              <p className="text-slate-400 text-sm">Dimensão: {question.dimension === 'competencies' ? 'Competências' : question.dimension === 'values' ? 'Valores' : 'Personalidade'}</p>
            </div>

            {/* Answer Options */}
            <div className="space-y-4">
              {/* Phrase 1 */}
              <button
                onClick={() => handleAnswerSelect(1)}
                className="w-full p-6 rounded-lg border-2 border-slate-600 hover:border-blue-500 hover:bg-slate-700/50 transition-all text-left group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full border-2 border-slate-500 group-hover:border-blue-400 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-3 h-3 rounded-full bg-transparent group-hover:bg-blue-400 transition-colors" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{question.phrase1}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors flex-shrink-0" />
                </div>
              </button>

              {/* Phrase 2 */}
              <button
                onClick={() => handleAnswerSelect(2)}
                className="w-full p-6 rounded-lg border-2 border-slate-600 hover:border-blue-500 hover:bg-slate-700/50 transition-all text-left group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full border-2 border-slate-500 group-hover:border-blue-400 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-3 h-3 rounded-full bg-transparent group-hover:bg-blue-400 transition-colors" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{question.phrase2}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors flex-shrink-0" />
                </div>
              </button>
            </div>

            {/* Info */}
            <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <p className="text-sm text-slate-300">
                <strong>Dica:</strong> Não existem respostas certas ou erradas. Escolha a frase com a qual você mais se identifica.
              </p>
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              onClick={() => {
                if (currentQuestion > 0) {
                  setCurrentQuestion(currentQuestion - 1);
                  delete answers[question.id];
                  setAnswers({ ...answers });
                }
              }}
              disabled={currentQuestion === 0}
              variant="outline"
              className="border-slate-600 text-slate-200 hover:bg-slate-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Anterior
            </Button>

            <div className="text-sm text-slate-400">
              {currentQuestion + 1} / {vocaSkillsQuestions.length}
            </div>

            <div className="text-sm text-slate-400">
              {answers[question.id] ? '✓ Respondida' : 'Pendente'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results
  if (result) {
    const profile = vocaSkillsProfiles[result.profile];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
        <div className="container max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-white mb-2">Seu Perfil Talentview 3D</h1>
            <p className="text-xl text-slate-400">Análise completa de competências, valores e personalidade</p>
          </div>

          {/* Main Profile Card */}
          <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/50 p-12 mb-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">{profile.name}</h2>
            <p className="text-xl text-slate-300 mb-8">{result.description}</p>

            {/* Dimensions Overview */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-slate-800/50 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-slate-400 mb-4">TOP COMPETÊNCIAS</h3>
                <div className="space-y-2">
                  {result.topCompetencies.map((comp, idx) => (
                    <div key={idx} className="text-white font-medium">{comp}</div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-slate-400 mb-4">TOP VALORES</h3>
                <div className="space-y-2">
                  {result.topValues.map((val, idx) => (
                    <div key={idx} className="text-white font-medium">{val}</div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-slate-400 mb-4">TOP PERSONALIDADE</h3>
                <div className="space-y-2">
                  {result.topPersonality.map((pers, idx) => (
                    <div key={idx} className="text-white font-medium">{pers}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Scores Visualization */}
            <div className="bg-slate-800/50 rounded-lg p-8 mb-8">
              <h3 className="text-lg font-semibold text-white mb-6">Scores Detalhados</h3>

              <div className="space-y-8">
                {/* Competencies */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 mb-4">Competências</h4>
                  <div className="space-y-3">
                    {Object.entries(result.competencies)
                      .sort(([, a], [, b]) => b - a)
                      .slice(0, 5)
                      .map(([key, value]) => (
                        <div key={key}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm text-slate-300">{key}</span>
                            <span className="text-sm font-semibold text-blue-400">{value}%</span>
                          </div>
                          <div className="w-full bg-slate-700 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Values */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 mb-4">Valores</h4>
                  <div className="space-y-3">
                    {Object.entries(result.values)
                      .sort(([, a], [, b]) => b - a)
                      .slice(0, 5)
                      .map(([key, value]) => (
                        <div key={key}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm text-slate-300">{key}</span>
                            <span className="text-sm font-semibold text-blue-400">{value}%</span>
                          </div>
                          <div className="w-full bg-slate-700 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Personality */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 mb-4">Personalidade</h4>
                  <div className="space-y-3">
                    {Object.entries(result.personality)
                      .sort(([, a], [, b]) => b - a)
                      .slice(0, 5)
                      .map(([key, value]) => (
                        <div key={key}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm text-slate-300">{key}</span>
                            <span className="text-sm font-semibold text-blue-400">{value}%</span>
                          </div>
                          <div className="w-full bg-slate-700 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Recommendations */}
          <Card className="bg-slate-800 border-slate-700 p-8 mb-8">
            <h3 className="text-2xl font-bold text-white mb-6">Carreiras Recomendadas</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {profile.careers.map((career, idx) => (
                <div key={idx} className="bg-slate-700/50 rounded-lg p-4 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span className="text-white">{career}</span>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-white mb-6">Próximos Passos</h3>
            <div className="space-y-3">
              {profile.recommendations.map((rec, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-400">{idx + 1}</span>
                  </div>
                  <p className="text-slate-300">{rec}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Button
              onClick={handleDownloadPDF}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-12 flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              Baixar PDF
            </Button>

            <Button
              onClick={handleWhatsappClick}
              className="bg-green-600 hover:bg-green-700 text-white font-bold h-12 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Chamar no WhatsApp
            </Button>

            <Button
              onClick={handleRestart}
              variant="outline"
              className="border-slate-600 text-slate-200 hover:bg-slate-800 font-bold h-12 flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Refazer Teste
            </Button>
          </div>

          {/* Back Button */}
          <div className="text-center">
            <Button
              onClick={onBack}
              variant="ghost"
              className="text-slate-400 hover:text-slate-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para Testes
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
