import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useState } from 'react';
import { ArrowLeft, Download, RotateCcw, MessageCircle } from 'lucide-react';
import { questions, riasecTypes, calculateVocaInterestProfile, WHATSAPP_NUMBER, WHATSAPP_MESSAGE, EAD_ADVENTISTA_INFO, partnerCompanies, getRandomCharacters } from '@/lib/vocaInterestData';
import { trpc } from '@/lib/trpc';
import TestSelection from './TestSelection';
import Talentview3DTest from './Talentview3DTest';

interface VocationalTestProps {
  onBack: () => void;
}

export interface UserProfileData {
  name: string;
  email: string;
  phone: string;
  partnerCompanyName: string;
  ageRange: string;
  education: string;
  employment: string;
}

export default function VocationalTest({ onBack }: VocationalTestProps) {
  const [testType, setTestType] = useState<'riasec' | 'talentview' | null>(null);
  const [step, setStep] = useState<'password' | 'company' | 'form' | 'test' | 'results'>('password');
  const { data: companies = [] } = trpc.admin.getCompanies.useQuery();
  const validatePasswordMutation = trpc.admin.validatePassword.useMutation();
  const trackWhatsappClickMutation = trpc.admin.trackWhatsappClick.useMutation();
  const saveResultMutation = trpc.admin.saveTestResult.useMutation();
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [authorizeCompanyShare, setAuthorizeCompanyShare] = useState(false);
  const [userData, setUserData] = useState<UserProfileData>({
    name: '',
    email: '',
    phone: '',
    partnerCompanyName: '',
    ageRange: '',
    education: '',
    employment: ''
  });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({
    R: 0, I: 0, A: 0, S: 0, E: 0, C: 0
  });
  const [showLGPD, setShowLGPD] = useState(false);
  const [acceptLGPD, setAcceptLGPD] = useState(false);
  const [acceptCommunications, setAcceptCommunications] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [randomCharacters, setRandomCharacters] = useState<string[]>([]);
  const [testResultId, setTestResultId] = useState<number | null>(null);

  // Se testType não foi selecionado, mostrar TestSelection
  if (testType === null) {
    return (
      <TestSelection
        onSelectTest={(type) => setTestType(type)}
        onBack={onBack}
      />
    );
  }

  const handlePasswordSubmit = async () => {
    if (!passwordInput.trim()) {
      setPasswordError('Por favor, digite a senha');
      return;
    }
    
    try {
      setPasswordError('Validando senha...');
      let isValid = false;
      
      for (const company of companies) {
        try {
          const result = await validatePasswordMutation.mutateAsync({
            companyId: company.id,
            password: passwordInput.trim(),
          });
          if (result && result.isValid) {
            isValid = true;
            break;
          }
        } catch (error) {
          // Continue to next company
        }
      }
      
      if (isValid) {
        setPasswordError('');
        setStep('company');
      } else {
        setPasswordError('Senha incorreta. Tente novamente.');
      }
    } catch (error) {
      setPasswordError('Erro ao validar senha. Tente novamente.');
    }
  };

  const handleCompanySelection = () => {
    const companyName = userData.partnerCompanyName.trim();
    if (!companyName) {
      alert('Por favor, digite o nome da empresa');
      return;
    }
    if (!authorizeCompanyShare) {
      alert('Por favor, autorize o compartilhamento de dados para continuar');
      return;
    }
    setStep('form');
  };

  const handleAnswerChange = (field: keyof UserProfileData, value: string) => {
    setUserData({ ...userData, [field]: value });
    if (formErrors[field]) {
      setFormErrors({ ...formErrors, [field]: '' });
    }
  };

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

    if (!userData.ageRange) {
      errors.ageRange = 'Por favor, selecione sua faixa etária';
    }

    if (!userData.education) {
      errors.education = 'Por favor, selecione seu nível de escolaridade';
    }

    if (!userData.employment) {
      errors.employment = 'Por favor, selecione sua situação profissional';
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

  const handleAnswerSelect = (answerId: string) => {
    setSelectedAnswers((prev) => {
      const isSelected = prev.includes(answerId);
      if (isSelected) {
        return prev.filter((id) => id !== answerId);
      } else if (prev.length < 3) {
        return [...prev, answerId];
      }
      return prev;
    });
  };

  const handleNext = async () => {
    const question = questions[currentQuestion];
    const newScores = { ...scores };

    selectedAnswers.forEach((answerId) => {
      const answer = question.answers.find((a) => a.id === answerId);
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
      // Get random 3 characters for the primary type
      const profileCodes = calculateVocaInterestProfile(newScores);
      const primaryType = riasecTypes[profileCodes[0]];
      const randomChars = getRandomCharacters(primaryType.similarCharacters, 3);
      setRandomCharacters(randomChars);
      
      // Save test result to database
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
          testType: 'vocaInterest',
          vocaInterestProfile: profileCodes.join(''),
          scores: newScores,
          acceptedLGPD: acceptLGPD,
          acceptedCommunications: acceptCommunications,
          companyId: company.id,
        }, {
          onSuccess: (result: any) => {
            if (result && result.id) {
              setTestResultId(result.id);
            }
            setStep('results');
          }
        })
      } else {
        setStep('results');
      }
    }
  };

  // Password Step
  if (step === 'password') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-slate-800 border-slate-700">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-2 text-center">Teste Vocacional</h1>
            <p className="text-slate-400 mb-8 text-center">Digite a senha para acessar o teste</p>

            <div className="mb-6">
              <Label className="text-slate-200 mb-2 block">Senha de Acesso *</Label>
              <Input
                type="password"
                placeholder="Digite a senha"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (passwordError) setPasswordError('');
                }}
                onKeyPress={(e) => e.key === 'Enter' && handlePasswordSubmit()}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 h-12"
              />
              {passwordError && <p className="text-red-500 text-sm mt-2">{passwordError}</p>}
              <p className="text-slate-500 text-sm mt-2">Cada empresa parceira possui uma senha única</p>
            </div>

            <Button
              onClick={handlePasswordSubmit}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-12"
            >
              Acessar Teste
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Company Selection Step
  if (step === 'company') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl bg-slate-800 border-slate-700">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-2">Bem-vindo ao Teste Vocacional</h1>
            <p className="text-slate-400 mb-8">Qual empresa disponibilizou este link para você?</p>

            <div className="mb-8">
              <Label className="text-slate-200 mb-2 block">Nome da Empresa Parceira *</Label>
              <Input
                placeholder="Ex: EAD Adventista, Empresa XYZ, etc."
                value={userData.partnerCompanyName}
                onChange={(e) => handleAnswerChange('partnerCompanyName', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 h-12"
              />
              <p className="text-slate-500 text-sm mt-2">Digite o nome da empresa que disponibilizou este teste para você</p>
            </div>

            <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600 mb-8">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="authorize-share"
                  checked={authorizeCompanyShare}
                  onCheckedChange={(checked) => setAuthorizeCompanyShare(checked as boolean)}
                  className="mt-1"
                />
                <Label htmlFor="authorize-share" className="text-slate-200 cursor-pointer">
                  Autorizo o compartilhamento de meus dados com a empresa informada para fins de orientação profissional e oferecimento de cursos alinhados com meu perfil *
                </Label>
              </div>
            </div>

            <Button
              onClick={handleCompanySelection}
              disabled={!userData.partnerCompanyName.trim() || !authorizeCompanyShare}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-12 disabled:opacity-50"
            >
              Continuar
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Form Step
  if (step === 'form') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
        <div className="container max-w-2xl">
          <Button
            onClick={() => setStep('company')}
            variant="ghost"
            className="text-slate-400 hover:text-white mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <Card className="bg-slate-800 border-slate-700 p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Seus Dados</h1>

            <div className="space-y-6">
              <div>
                <Label className="text-slate-200 mb-2 block">Nome Completo *</Label>
                <Input
                  placeholder="Ex: João Silva Santos"
                  value={userData.name}
                  onChange={(e) => handleAnswerChange('name', e.target.value)}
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
                  onChange={(e) => handleAnswerChange('email', e.target.value)}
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
                  onChange={(e) => handleAnswerChange('phone', e.target.value.replace(/\D/g, ''))}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
                <p className="text-slate-500 text-sm mt-1">Formato: 11 dígitos (código de área + número)</p>
                {formErrors.phone && <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>}
              </div>

              <div>
                <Label className="text-slate-200 mb-2 block">Faixa Etária *</Label>
                <select
                  value={userData.ageRange}
                  onChange={(e) => handleAnswerChange('ageRange', e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2"
                >
                  <option value="">Selecione...</option>
                  <option value="18-25">18-25 anos</option>
                  <option value="26-35">26-35 anos</option>
                  <option value="36-45">36-45 anos</option>
                  <option value="46+">46+ anos</option>
                </select>
                {formErrors.ageRange && <p className="text-red-500 text-sm mt-1">{formErrors.ageRange}</p>}
              </div>

              <div>
                <Label className="text-slate-200 mb-2 block">Nível de Escolaridade *</Label>
                <select
                  value={userData.education}
                  onChange={(e) => handleAnswerChange('education', e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2"
                >
                  <option value="">Selecione...</option>
                  <option value="Ensino Médio">Ensino Médio</option>
                  <option value="Ensino Superior Incompleto">Ensino Superior Incompleto</option>
                  <option value="Ensino Superior Completo">Ensino Superior Completo</option>
                  <option value="Pós-graduação">Pós-graduação</option>
                </select>
                {formErrors.education && <p className="text-red-500 text-sm mt-1">{formErrors.education}</p>}
              </div>

              <div>
                <Label className="text-slate-200 mb-2 block">Situação Profissional Atual *</Label>
                <select
                  value={userData.employment}
                  onChange={(e) => handleAnswerChange('employment', e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2"
                >
                  <option value="">Selecione...</option>
                  <option value="Desempregado(a)">Desempregado(a)</option>
                  <option value="Empregado(a)">Empregado(a)</option>
                  <option value="Autônomo(a)">Autônomo(a)</option>
                  <option value="Estudante">Estudante</option>
                </select>
                {formErrors.employment && <p className="text-red-500 text-sm mt-1">{formErrors.employment}</p>}
              </div>
            </div>

            <div className="space-y-4 bg-slate-700/50 p-4 rounded-lg border border-slate-600 mt-8">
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
              className="w-full mt-8 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-12"
            >
              Começar Teste
            </Button>
          </Card>

          <Dialog open={showLGPD} onOpenChange={setShowLGPD}>
            <DialogContent className="bg-slate-800 border-slate-700 max-h-96 overflow-y-auto">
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
      </div>
    );
  }

  // Render Talentview 3D Test if selected
  if (testType === 'talentview' && step === 'test') {
    return (
      <Talentview3DTest
        onBack={() => {
          setTestType(null);
          setStep('password');
        }}
        userData={userData}
        acceptLGPD={acceptLGPD}
        acceptCommunications={acceptCommunications}
      />
    );
  }

  // Test Step (RIASEC)
  if (step === 'test') {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
        <div className="container max-w-2xl">
          <Button
            onClick={() => setStep('form')}
            variant="ghost"
            className="text-slate-400 hover:text-white mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <Card className="bg-slate-800 border-slate-700 p-8">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-white font-semibold">Pergunta {currentQuestion + 1} de {questions.length}</h2>
                <span className="text-amber-400 font-bold">{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-amber-400 to-amber-500 h-2 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-8">{question.text}</h3>

            <div className="space-y-4 mb-8">
              {question.answers.map((answer) => (
                <div
                  key={answer.id}
                  onClick={() => handleAnswerSelect(answer.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedAnswers.includes(answer.id)
                      ? 'border-amber-500 bg-amber-500/10'
                      : 'border-slate-600 bg-slate-700/50 hover:border-amber-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        selectedAnswers.includes(answer.id)
                          ? 'border-amber-500 bg-amber-500'
                          : 'border-slate-500'
                      }`}
                    >
                      {selectedAnswers.includes(answer.id) && <span className="text-white text-sm">✓</span>}
                    </div>
                    <p className="text-white">{answer.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-slate-400 text-sm mb-8">Selecione até 3 opções que mais se identificam com você</p>

            <Button
              onClick={handleNext}
              disabled={selectedAnswers.length === 0}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-12 disabled:opacity-50"
            >
              Próxima Pergunta
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  // Results Step
  const profileCodes = calculateVocaInterestProfile(scores);
  const primaryType = riasecTypes[profileCodes[0]];

  const openWhatsApp = async () => {
    if (testResultId) {
      try {
        const company = companies.find(c => c.name === userData.partnerCompanyName);
        if (company) {
          await trackWhatsappClickMutation.mutateAsync({
            testResultId,
            companyId: company.id,
          });
        }
      } catch (error) {
        console.error('Error tracking WhatsApp click:', error);
      }
    }
    
    const message = `${WHATSAPP_MESSAGE}\n\n--- Dados do Perfil ---\nPerfil: ${primaryType.name} (${primaryType.code})\nNome: ${userData.name}\nEmail: ${userData.email}\nFaixa Etária: ${userData.ageRange}\nEscolaridade: ${userData.education}\nSituação Profissional: ${userData.employment}\nEmpresa Parceira: ${userData.partnerCompanyName}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const downloadPDF = () => {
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
            <strong>Faixa Etária:</strong> ${userData.ageRange}<br>
            <strong>Escolaridade:</strong> ${userData.education}<br>
            <strong>Situação Profissional:</strong> ${userData.employment}<br>
            <strong>Empresa Parceira:</strong> ${userData.partnerCompanyName}<br>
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
          <p>${randomCharacters.join(', ')}</p>

          <div class="footer">
            <p>Teste Vocacional RIASEC - VocaTest 2026</p>
            <p>Resultado gerado em ${new Date().toLocaleString('pt-BR')}</p>
            <p>Compartilhado com ${userData.partnerCompanyName} para fins educacionais</p>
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
                setStep('password');
                setCurrentQuestion(0);
                setSelectedAnswers([]);
                setScores({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 });
                setAuthorizeCompanyShare(false);
                setPasswordInput('');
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
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-slate-400 text-sm">Nome</p>
              <p className="text-white font-semibold">{userData.name}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Email</p>
              <p className="text-white font-semibold">{userData.email}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Faixa Etária</p>
              <p className="text-white font-semibold">{userData.ageRange}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Escolaridade</p>
              <p className="text-white font-semibold">{userData.education}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Situação Profissional</p>
              <p className="text-white font-semibold">{userData.employment}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Empresa Parceira</p>
              <p className="text-white font-semibold">{userData.partnerCompanyName}</p>
            </div>
          </div>
        </Card>

        {/* Profile Card */}
        <Card className={`bg-gradient-to-br from-slate-800 to-slate-700 border-slate-600 p-8 mb-8`}>
          <div className="flex items-start gap-4">
            <div className="text-5xl">{primaryType.icon}</div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-2">{primaryType.name}</h2>
              <p className="text-slate-200 mb-4">{primaryType.code}</p>
              <p className="text-slate-300">{primaryType.description}</p>
            </div>
          </div>
        </Card>

        {/* Superpower */}
        <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">Seu Superpoder Vocacional</h3>
          <p className="text-xl text-amber-400 font-bold mb-4">{primaryType.superpower}</p>
          <p className="text-slate-200">{primaryType.inspiringMessage}</p>
        </Card>

        {/* Characteristics and Work Environment */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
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
              {randomCharacters.map((char, idx) => (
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
