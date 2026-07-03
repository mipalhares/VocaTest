import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, Download, RotateCcw, MessageCircle } from 'lucide-react';
import { questions, riasecTypes, calculateRIASECProfile, WHATSAPP_NUMBER, WHATSAPP_MESSAGE, EAD_ADVENTISTA_INFO } from '@/lib/riasecData';

interface VocationalTestProps {
  onBack: () => void;
}

export default function VocationalTest({ onBack }: VocationalTestProps) {
  const [step, setStep] = useState<'form' | 'test' | 'results'>('form');
  const [userData, setUserData] = useState({ name: '', email: '', phone: '' });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({
    R: 0, I: 0, A: 0, S: 0, E: 0, C: 0
  });
  const [showLGPD, setShowLGPD] = useState(false);
  const [acceptLGPD, setAcceptLGPD] = useState(false);
  const [acceptCommunications, setAcceptCommunications] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!userData.name || userData.name.trim().length < 3) {
      errors.name = 'Nome deve ter pelo menos 3 caracteres';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!userData.email || !emailRegex.test(userData.email)) {
      errors.email = 'Email inválido';
    }
    
    const phoneRegex = /^\d{11}$/;
    if (!userData.phone || !phoneRegex.test(userData.phone.replace(/\D/g, ''))) {
      errors.phone = 'Telefone deve ter 11 dígitos';
    }
    
    if (!acceptLGPD) {
      errors.lgpd = 'Você deve aceitar os termos de LGPD e compartilhamento de dados';
    }
    
    if (!acceptCommunications) {
      errors.communications = 'Você deve aceitar receber informações sobre cursos e oportunidades';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = () => {
    if (validateForm()) {
      setStep('test');
    }
  };

  const handleAnswerToggle = (answerId: string) => {
    setSelectedAnswers(prev => {
      if (prev.includes(answerId)) {
        return prev.filter(id => id !== answerId);
      } else if (prev.length < 3) {
        return [...prev, answerId];
      }
      return prev;
    });
  };

  const handleNextQuestion = () => {
    const question = questions[currentQuestion];
    const newScores = { ...scores };

    selectedAnswers.forEach(answerId => {
      const answer = question.answers.find(a => a.id === answerId);
      if (answer) {
        Object.entries(answer.scores).forEach(([type, points]) => {
          newScores[type] = (newScores[type] || 0) + points;
        });
      }
    });

    setScores(newScores);
    setSelectedAnswers([]);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStep('results');
    }
  };

  const profileCodes = calculateRIASECProfile(scores);
  const primaryType = riasecTypes[profileCodes[0]];

  const downloadPDF = () => {
    // Simple PDF generation using HTML
    const content = `
      <html>
        <head>
          <title>Resultado - Teste Vocacional RIASEC</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
            h1 { color: #F59E0B; text-align: center; }
            h2 { color: #1E293B; margin-top: 30px; border-bottom: 2px solid #F59E0B; padding-bottom: 10px; }
            .info { background: #f0f0f0; padding: 15px; margin: 20px 0; border-radius: 8px; }
            .profile { background: #f9fafb; padding: 20px; margin: 20px 0; border-left: 4px solid #F59E0B; }
            .careers { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 15px 0; }
            .career { background: #f0f0f0; padding: 10px; border-radius: 4px; }
            .superpower { font-size: 18px; font-weight: bold; color: #F59E0B; margin: 15px 0; }
            .footer { margin-top: 40px; text-align: center; color: #999; font-size: 12px; }
          </style>
        </head>
        <body>
          <h1>🎓 Resultado - Teste Vocacional RIASEC</h1>
          
          <div class="info">
            <strong>Participante:</strong> ${userData.name}<br>
            <strong>Email:</strong> ${userData.email}<br>
            <strong>Telefone:</strong> ${userData.phone}<br>
            <strong>Data:</strong> ${new Date().toLocaleDateString('pt-BR')}
          </div>

          <h2>Seu Perfil Profissional</h2>
          <div class="profile">
            <h3>${primaryType.name} (${primaryType.code})</h3>
            <p>${primaryType.description}</p>
          </div>

          <h2>Seu Superpoder Vocacional</h2>
          <div class="superpower">${primaryType.superpower}</div>
          <p>${primaryType.inspiringMessage}</p>

          <h2>Características Principais</h2>
          <ul>
            ${primaryType.characteristics.map(c => `<li>${c}</li>`).join('')}
          </ul>

          <h2>Ambiente de Trabalho Ideal</h2>
          <p>${primaryType.workEnvironment}</p>

          <h2>Carreiras Recomendadas</h2>
          <div class="careers">
            ${primaryType.careers.map(c => `<div class="career">${c}</div>`).join('')}
          </div>

          <h2>Personagens Similares</h2>
          <p>${primaryType.similarCharacters.join(', ')}</p>

          <div class="footer">
            <p>Teste Vocacional RIASEC - VocaTest 2026</p>
            <p>Resultado gerado em ${new Date().toLocaleString('pt-BR')}</p>
            <p>Compartilhado com ${EAD_ADVENTISTA_INFO.name} para fins educacionais</p>
          </div>
        </body>
      </html>
    `;

    const blob = new Blob([content], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `resultado-${userData.name.toLowerCase().replace(/\s+/g, '-')}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const openWhatsApp = () => {
    const message = `${WHATSAPP_MESSAGE}\n\nMeu perfil: ${primaryType.name} (${primaryType.code})\nNome: ${userData.name}\nEmail: ${userData.email}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  // Form Step
  if (step === 'form') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-slate-800 border-slate-700">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-2">Teste Vocacional</h1>
            <p className="text-slate-400 mb-8">Antes de começar, precisamos de algumas informações</p>

            <div className="space-y-6">
              <div>
                <Label className="text-slate-200 mb-2 block">Nome Completo *</Label>
                <Input
                  placeholder="Ex: João Silva Santos"
                  value={userData.name}
                  onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
                {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
              </div>

              <div>
                <Label className="text-slate-200 mb-2 block">Email *</Label>
                <Input
                  type="email"
                  placeholder="Ex: joao@email.com"
                  value={userData.email}
                  onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
                {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
              </div>

              <div>
                <Label className="text-slate-200 mb-2 block">Telefone (Celular) *</Label>
                <Input
                  type="tel"
                  placeholder="Ex: 11999999999"
                  value={userData.phone}
                  onChange={(e) => setUserData({ ...userData, phone: e.target.value.replace(/\D/g, '') })}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
                <p className="text-slate-500 text-sm mt-1">Formato: 11 dígitos (código de área + número)</p>
                {formErrors.phone && <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>}
              </div>

              <div className="space-y-4 bg-slate-700/50 p-4 rounded-lg border border-slate-600">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="lgpd"
                    checked={acceptLGPD}
                    onCheckedChange={(checked) => setAcceptLGPD(checked as boolean)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label htmlFor="lgpd" className="text-slate-200 cursor-pointer font-semibold">
                      Aceito os termos de LGPD, Política de Privacidade e Compartilhamento de Dados *
                    </Label>
                    <p className="text-slate-400 text-sm mt-1 mb-2">
                      Meus dados serão compartilhados com a {EAD_ADVENTISTA_INFO.name} para fins educacionais e de orientação profissional.
                    </p>
                    <Button
                      variant="link"
                      onClick={() => setShowLGPD(true)}
                      className="text-amber-400 hover:text-amber-300 p-0 h-auto text-sm"
                    >
                      Ler termos completos
                    </Button>
                  </div>
                </div>
                {formErrors.lgpd && <p className="text-red-500 text-sm">{formErrors.lgpd}</p>}

                <div className="border-t border-slate-600 pt-4">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="communications"
                      checked={acceptCommunications}
                      onCheckedChange={(checked) => setAcceptCommunications(checked as boolean)}
                      className="mt-1"
                    />
                    <Label htmlFor="communications" className="text-slate-200 cursor-pointer font-semibold">
                      Desejo receber informações sobre cursos, ebooks e aulas gratuitas sobre carreira e formação profissional *
                    </Label>
                  </div>
                  {formErrors.communications && <p className="text-red-500 text-sm mt-2">{formErrors.communications}</p>}
                </div>
              </div>

              <Button
                onClick={handleFormSubmit}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-12"
              >
                Começar Teste
              </Button>

              <p className="text-center text-slate-500 text-sm">* Campos obrigatórios</p>
            </div>
          </div>
        </Card>

        {/* LGPD Modal */}
        <Dialog open={showLGPD} onOpenChange={setShowLGPD}>
          <DialogContent className="bg-slate-800 border-slate-700 max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white">Termos de LGPD e Política de Privacidade</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 text-slate-300 text-sm">
              <div>
                <h3 className="font-semibold text-white mb-2">1. Coleta de Dados</h3>
                <p>Coletamos seu nome completo, email e telefone para fins de contato, personalização do resultado e orientação profissional.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">2. Base Legal</h3>
                <p>O tratamento de seus dados é baseado no seu consentimento explícito, conforme artigo 7º da Lei Geral de Proteção de Dados (LGPD).</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">3. Compartilhamento de Dados com EAD Adventista</h3>
                <p>Seus dados (nome, email e telefone) serão compartilhados com a {EAD_ADVENTISTA_INFO.name} para fins educacionais, orientação vocacional e recomendação de cursos alinhados com seu perfil RIASEC. Você poderá receber comunicações sobre cursos, ebooks e oportunidades de aprendizado.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">4. Uso dos Dados</h3>
                <p>Seus dados serão utilizados para: (a) enviar o resultado do teste vocacional; (b) compartilhar com a {EAD_ADVENTISTA_INFO.name}; (c) se autorizado, enviar informações sobre cursos, ebooks gratuitos e aulas sobre carreira e formação profissional.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">5. Comunicações Opcionais</h3>
                <p>Se você aceitar a opção de receber comunicações, poderá receber emails e mensagens sobre cursos, ebooks exclusivos, aulas gratuitas e oportunidades profissionais alinhadas com seu perfil. Você pode cancelar a qualquer momento.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">6. Segurança</h3>
                <p>Implementamos medidas técnicas e administrativas para proteger seus dados contra acesso não autorizado, alteração ou destruição.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">7. Seus Direitos</h3>
                <p>Você tem direito de: acessar seus dados, corrigir informações incorretas, solicitar a exclusão de seus dados, revogar seu consentimento a qualquer momento, e receber informações sobre como seus dados estão sendo utilizados.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">8. Retenção de Dados</h3>
                <p>Seus dados serão armazenados pelo período necessário para cumprir as finalidades descritas, ou conforme exigido por lei. Você pode solicitar a exclusão a qualquer momento.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">9. Contato</h3>
                <p>Para dúvidas sobre privacidade, direitos ou para revogar seu consentimento, entre em contato: contato@vocatest.com</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Test Step
  if (step === 'test') {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
        <div className="container max-w-2xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <span className="text-slate-400">Pergunta {currentQuestion + 1} de {questions.length}</span>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <Card className="bg-slate-800 border-slate-700 p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-8">{question.text}</h2>

            <div className="space-y-4 mb-8">
              {question.answers.map((answer) => (
                <div
                  key={answer.id}
                  className="flex items-center gap-3 p-4 rounded-lg border-2 border-slate-700 hover:border-amber-500/50 cursor-pointer transition-all"
                  onClick={() => handleAnswerToggle(answer.id)}
                >
                  <Checkbox
                    checked={selectedAnswers.includes(answer.id)}
                    onCheckedChange={() => handleAnswerToggle(answer.id)}
                    className="cursor-pointer"
                  />
                  <Label className="flex-1 cursor-pointer text-slate-200">
                    {answer.text}
                  </Label>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <Button
                onClick={handleNextQuestion}
                disabled={selectedAnswers.length === 0}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold disabled:opacity-50"
              >
                Próxima ({selectedAnswers.length})
              </Button>
            </div>

            <p className="text-center text-slate-500 text-sm mt-4">Selecione até 3 opções que melhor descrevem você</p>
          </Card>
        </div>
      </div>
    );
  }

  // Results Step
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white">Seus Resultados</h1>
          <div className="flex gap-4">
            <Button
              onClick={downloadPDF}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar PDF
            </Button>
            <Button
              onClick={() => {
                setStep('form');
                setCurrentQuestion(0);
                setSelectedAnswers([]);
                setScores({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 });
              }}
              variant="outline"
              className="border-slate-600 text-slate-200 hover:bg-slate-800"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Refazer Teste
            </Button>
          </div>
        </div>

        {/* User Info */}
        <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <p className="text-slate-400 text-sm">Nome</p>
              <p className="text-white font-semibold">{userData.name}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Email</p>
              <p className="text-white font-semibold">{userData.email}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Telefone</p>
              <p className="text-white font-semibold">{userData.phone}</p>
            </div>
          </div>
        </Card>

        {/* Primary Type */}
        <Card className="bg-gradient-to-r from-amber-500/20 to-amber-600/20 border-amber-500/50 p-8 mb-8">
          <div className="flex items-start gap-6">
            <div className="text-6xl">{primaryType.icon}</div>
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-white mb-2">{primaryType.name}</h2>
              <p className="text-amber-300 font-semibold mb-4">Tipo {primaryType.code}</p>
              <p className="text-slate-200 mb-6">{primaryType.description}</p>
              <div className="bg-amber-500/20 border border-amber-500/50 rounded-lg p-4">
                <p className="text-amber-300 font-semibold mb-2">Seu Superpoder Vocacional:</p>
                <p className="text-white">{primaryType.superpower}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Characteristics */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h3 className="text-xl font-bold text-white mb-4">Características Principais</h3>
            <ul className="space-y-2">
              {primaryType.characteristics.map((char, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-200">
                  <span className="text-amber-400 mt-1">•</span>
                  {char}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <h3 className="text-xl font-bold text-white mb-4">Ambiente de Trabalho Ideal</h3>
            <p className="text-slate-200 mb-6">{primaryType.workEnvironment}</p>
            <h3 className="text-lg font-bold text-white mb-3">Personagens Similares</h3>
            <div className="space-y-2">
              {primaryType.similarCharacters.map((char, idx) => (
                <p key={idx} className="text-slate-300">✨ {char}</p>
              ))}
            </div>
          </Card>
        </div>

        {/* Careers */}
        <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Carreiras Recomendadas</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {primaryType.careers.map((career, idx) => (
              <div key={idx} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
                <p className="text-white font-semibold">{career}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Inspiring Message */}
        <Card className="bg-slate-700/50 border-slate-600 p-8 text-center mb-8">
          <p className="text-xl text-slate-200 italic">{primaryType.inspiringMessage}</p>
        </Card>

        {/* WhatsApp CTA */}
        <Card className="bg-gradient-to-r from-green-500/20 to-green-600/20 border-green-500/50 p-8 mb-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">🎁 Receba Ebooks e Aula Gratuita!</h3>
          <p className="text-slate-200 mb-6">Clique no botão abaixo para entrar em contato via WhatsApp e garantir seus ebooks exclusivos sobre carreira e formação profissional, além de uma aula gratuita personalizada.</p>
          <Button
            onClick={openWhatsApp}
            className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 text-lg h-12"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Chamar no WhatsApp
          </Button>
        </Card>

        {/* CTA */}
        <div className="flex gap-4 justify-center">
          <Button
            onClick={downloadPDF}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8"
          >
            <Download className="w-4 h-4 mr-2" />
            Baixar Resultado em PDF
          </Button>
          <Button
            onClick={onBack}
            variant="outline"
            className="border-slate-600 text-slate-200 hover:bg-slate-800 px-8"
          >
            Voltar à Home
          </Button>
        </div>
      </div>
    </div>
  );
}
