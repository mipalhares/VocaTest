import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check, ArrowLeft, Zap, Crown } from 'lucide-react';
import { useLocation } from 'wouter';

interface Plan {
  id: number;
  name: string;
  price: number;
  monthlyTests: number;
  description: string;
  features: string[];
  recommended?: boolean;
}

export default function PlanSelection() {
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  const plans: Plan[] = [
    {
      id: 1,
      name: 'Starter',
      price: 250,
      monthlyTests: 50,
      description: 'Ideal para pequenas empresas',
      features: [
        '50 testes por mês',
        'Acesso ao dashboard de resultados',
        'Exportação em CSV',
        'Suporte por email',
        '3 tipos de testes (RIASEC, Talentview 3D, DISC)',
      ],
    },
    {
      id: 2,
      name: 'Pro',
      price: 500,
      monthlyTests: 150,
      description: 'Ideal para médias e grandes empresas',
      features: [
        '150 testes por mês',
        'Acesso ao dashboard de resultados',
        'Exportação em CSV',
        'Suporte prioritário',
        '3 tipos de testes (RIASEC, Talentview 3D, DISC)',
        'Análises avançadas',
        'Relatórios personalizados',
      ],
      recommended: true,
    },
  ];

  const handleSelectPlan = (planId: number) => {
    setSelectedPlan(planId);
    // TODO: Redirecionar para página de checkout/confirmação
    localStorage.setItem('selectedPlan', JSON.stringify(planId));
    alert(`Plano ${plans.find(p => p.id === planId)?.name} selecionado! Próximo: Confirmação de pagamento.`);
  };

  const pricePerTest = (price: number, tests: number) => {
    return (price / tests).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Button
            onClick={() => setLocation('/')}
            variant="ghost"
            className="text-slate-400 hover:text-slate-200 mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Escolha seu Plano</h1>
            <p className="text-slate-400 text-lg">
              Selecione o plano ideal para sua empresa e comece a aplicar testes aos seus colaboradores
            </p>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {plans.map(plan => (
            <Card
              key={plan.id}
              className={`relative border-2 transition-all duration-300 ${
                plan.recommended
                  ? 'border-blue-500 bg-slate-800 shadow-2xl shadow-blue-500/20 transform md:scale-105'
                  : 'border-slate-700 bg-slate-800 hover:border-slate-600'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                    <Crown className="w-4 h-4" />
                    Recomendado
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Plan Name */}
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">{plan.name}</h2>
                  <p className="text-slate-400">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-slate-700">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-white">R$ {plan.price}</span>
                    <span className="text-slate-400">/mês</span>
                  </div>
                  <p className="text-slate-400 text-sm">
                    R$ {pricePerTest(plan.price, plan.monthlyTests)} por teste
                  </p>
                </div>

                {/* Tests Info */}
                <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-5 h-5 text-blue-400" />
                    <span className="font-semibold text-blue-300">{plan.monthlyTests} testes/mês</span>
                  </div>
                  <p className="text-blue-200 text-sm">
                    Testes ilimitados para seus colaboradores dentro do limite mensal
                  </p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h3 className="font-semibold text-white mb-4">Incluso no plano:</h3>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full py-3 font-semibold transition-all ${
                    plan.recommended
                      ? 'bg-blue-500 hover:bg-blue-600 text-white'
                      : 'bg-slate-700 hover:bg-slate-600 text-white'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selecionado' : 'Escolher Plano'}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <Card className="bg-slate-800 border-slate-700 p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Perguntas Frequentes</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-white mb-2">Posso mudar de plano depois?</h3>
              <p className="text-slate-400">
                Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. A mudança será refletida no próximo ciclo de cobrança.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">O que acontece se exceder o limite de testes?</h3>
              <p className="text-slate-400">
                Você será notificado quando estiver próximo do limite. Pode fazer upgrade para um plano superior ou aguardar a renovação mensal.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">Há contrato de longo prazo?</h3>
              <p className="text-slate-400">
                Não! Você pode cancelar sua assinatura a qualquer momento. Sem compromisso de longo prazo.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">Posso testar antes de pagar?</h3>
              <p className="text-slate-400">
                Entre em contato conosco para solicitar uma versão de teste gratuita com funcionalidades limitadas.
              </p>
            </div>
          </div>
        </Card>

        {/* Contact Section */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 mb-4">Dúvidas sobre qual plano escolher?</p>
          <Button
            variant="outline"
            className="border-blue-500 text-blue-400 hover:bg-blue-500/10"
          >
            Fale com nosso time
          </Button>
        </div>
      </div>
    </div>
  );
}
