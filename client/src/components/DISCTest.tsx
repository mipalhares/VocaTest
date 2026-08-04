import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { discQuestions, calculateVocaStyleProfile, getVocaStyleProfileDescription, VocaStyleProfile } from '@/lib/vocaStyleData';
import { ChevronRight, ChevronLeft, CheckCircle2, AlertCircle } from 'lucide-react';

interface DISCTestProps {
  companyId?: number;
  onComplete: (profile: string, scores: Record<string, number>) => void;
  onBack: () => void;
}

export default function DISCTest({ companyId, onComplete, onBack }: DISCTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [profile, setProfile] = useState<VocaStyleProfile | null>(null);
  const [profileId, setProfileId] = useState<string>('');

  const question = discQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / discQuestions.length) * 100;
  const answered = Object.keys(answers).length;

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [question.id]: score };
    setAnswers(newAnswers);

    if (currentQuestion < discQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Teste completo
      const profileId = calculateVocaStyleProfile(newAnswers);
      const profileData = getVocaStyleProfileDescription(profileId);
      setProfileId(profileId);
      setProfile(profileData);
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (answers[question.id] !== undefined) {
      if (currentQuestion < discQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      }
    }
  };

  const handleComplete = () => {
    const scores: Record<string, number> = {
      dominancia: 0,
      influencia: 0,
      estabilidade: 0,
      conformidade: 0
    };

    discQuestions.forEach(q => {
      const score = answers[q.id] || 0;
      scores[q.category] += score;
    });

    onComplete(profileId, scores);
  };

  if (showResults && profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
        <div className="container max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Button
              onClick={onBack}
              variant="ghost"
              className="text-slate-400 hover:text-slate-200 mb-4"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </div>

          {/* Results Card */}
          <Card className="bg-slate-800 border-slate-700 p-8 mb-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-blue-400" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-white mb-2">Teste Concluído!</h1>
              <p className="text-slate-400">Seu perfil DISC foi identificado</p>
            </div>

            {/* Profile Result */}
            <div className="bg-slate-700/50 rounded-lg p-8 mb-8">
              <div className="text-center mb-6">
                <h2 className="text-5xl font-bold text-blue-400 mb-2">{profileId}</h2>
                <h3 className="text-2xl font-bold text-white mb-2">{profile.name}</h3>
                <p className="text-slate-300 text-lg">{profile.description}</p>
              </div>

              {/* Characteristics */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">Características</h4>
                  <ul className="space-y-2">
                    {profile.characteristics.map((char, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-blue-400 mt-1">•</span>
                        <span className="text-slate-300">{char}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">Pontos Fortes</h4>
                  <ul className="space-y-2">
                    {profile.strengths.map((strength, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-green-400 mt-1">✓</span>
                        <span className="text-slate-300">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Challenges */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-white mb-4">Desafios</h4>
                <ul className="space-y-2">
                  {profile.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-amber-400 mt-1">!</span>
                      <span className="text-slate-300">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Team Role & Communication */}
              <div className="grid md:grid-cols-2 gap-8 mb-8 p-6 bg-slate-800 rounded-lg">
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 mb-2">Papel em Equipe</h4>
                  <p className="text-white font-semibold">{profile.teamRole}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 mb-2">Estilo de Comunicação</h4>
                  <p className="text-white font-semibold">{profile.communicationStyle}</p>
                </div>
              </div>

              {/* Recommended Roles */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Funções Recomendadas</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.recommendedRoles.map((role, idx) => (
                    <span key={idx} className="px-4 py-2 bg-blue-500/20 border border-blue-500/50 rounded-full text-blue-300 text-sm font-medium">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={handleComplete}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3"
              >
                Finalizar e Salvar Resultado
              </Button>
              <Button
                onClick={onBack}
                variant="outline"
                className="flex-1 border-slate-600 text-slate-200 hover:bg-slate-800"
              >
                Voltar
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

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
            <ChevronLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-white">Teste DISC</h1>
            <span className="text-slate-400">
              {currentQuestion + 1} de {discQuestions.length}
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-500 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="bg-slate-800 border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            {question.text}
          </h2>

          {/* Answer Options */}
          <div className="space-y-4 mb-8">
            {[
              { value: 1, label: 'Discordo Totalmente', color: 'red' },
              { value: 2, label: 'Discordo', color: 'orange' },
              { value: 3, label: 'Neutro', color: 'slate' },
              { value: 4, label: 'Concordo', color: 'green' },
              { value: 5, label: 'Concordo Totalmente', color: 'emerald' }
            ].map(option => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left font-semibold
                  ${answers[question.id] === option.value
                    ? `bg-${option.color}-500/20 border-${option.color}-500 text-white`
                    : `bg-slate-700 border-slate-600 text-slate-300 hover:border-${option.color}-500/50`
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option.label}</span>
                  {answers[question.id] === option.value && (
                    <CheckCircle2 className="w-5 h-5" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="outline"
              className="flex-1 border-slate-600 text-slate-200 hover:bg-slate-700 disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Anterior
            </Button>
            <Button
              onClick={handleNext}
              disabled={answers[question.id] === undefined || currentQuestion === discQuestions.length - 1}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50"
            >
              Próxima
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Info */}
          <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-blue-300 text-sm">
              Responda com base em como você naturalmente age e se comunica no ambiente corporativo.
            </p>
          </div>
        </Card>

        {/* Stats */}
        <div className="text-center text-slate-400">
          <p>Respondidas: <span className="text-white font-semibold">{answered}</span> de {discQuestions.length}</p>
        </div>
      </div>
    </div>
  );
}
