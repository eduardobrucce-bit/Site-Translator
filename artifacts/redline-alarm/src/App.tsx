import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, ShieldAlert, Zap, Lock, Crosshair, ChevronRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  const [selectedVariant, setSelectedVariant] = useState<"standard" | "pro">("pro");

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rotate-45 flex items-center justify-center">
              <span className="-rotate-45 font-display font-black text-white text-lg">RL</span>
            </div>
            <span className="font-display font-bold text-xl tracking-wider uppercase">THE RED LINE</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 overflow-hidden">
        {/* Abstract red glow background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <motion.div 
              initial="initial"
              animate="animate"
              variants={fadeIn}
              className="flex flex-col gap-6"
            >
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 w-fit">
                <span className="flex w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs font-medium text-white/80 uppercase tracking-wider">Estoque Limitado</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-black font-display uppercase leading-[0.9]">
                Proteção <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-600">Implacável.</span>
              </h1>
              
              <p className="text-lg text-white/60 max-w-md">
                O sistema de segurança automotiva definitivo para quem não aceita falhas. Chega de alarmes baratos que te deixam na mão.
              </p>

              {/* Price & Variant Selector */}
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-display font-bold">R$ 899,00</span>
                  <span className="text-white/40 line-through mb-1">R$ 1.199,00</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setSelectedVariant("standard")}
                    className={`p-4 border rounded-lg text-left transition-all ${selectedVariant === "standard" ? "border-primary bg-primary/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                  >
                    <div className="font-bold mb-1">Standard</div>
                    <div className="text-xs text-white/60">Proteção Essencial</div>
                  </button>
                  <button 
                    onClick={() => setSelectedVariant("pro")}
                    className={`p-4 border rounded-lg text-left transition-all relative overflow-hidden ${selectedVariant === "pro" ? "border-primary bg-primary/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                  >
                    <div className="absolute top-0 right-0 bg-primary text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">MAIS VENDIDO</div>
                    <div className="font-bold mb-1">Pro Tracker</div>
                    <div className="text-xs text-white/60">GPS + Corte de Ignição</div>
                  </button>
                </div>

                <Button size="lg" className="w-full h-14 text-lg font-bold uppercase tracking-wider bg-primary hover:bg-red-700 transition-all rounded-none group mt-2">
                  Adicionar ao Carrinho
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                {/* Trust Badges */}
                <div className="flex items-center justify-between gap-4 mt-4 text-xs text-white/50 font-medium">
                  <div className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-primary" /> Garantia Vitalícia</div>
                  <div className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-primary" /> Pagamento Seguro</div>
                  <div className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-primary" /> Envio Expresso</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square relative z-10">
                <img 
                  src="/hero-product.png" 
                  alt="The Red Line Alarm Remote" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl -z-10" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-white/10 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black font-display text-primary mb-2">15k+</div>
              <div className="text-sm text-white/60 uppercase tracking-widest font-semibold">Instalações</div>
            </div>
            <div>
              <div className="text-4xl font-black font-display text-primary mb-2">99.9%</div>
              <div className="text-sm text-white/60 uppercase tracking-widest font-semibold">Taxa de Sucesso</div>
            </div>
            <div>
              <div className="text-4xl font-black font-display text-primary mb-2">0</div>
              <div className="text-sm text-white/60 uppercase tracking-widest font-semibold">Mensalidades</div>
            </div>
            <div>
              <div className="text-4xl font-black font-display text-primary mb-2">24/7</div>
              <div className="text-sm text-white/60 uppercase tracking-widest font-semibold">Proteção Ativa</div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black font-display uppercase">Por que as pessoas <br/><span className="text-primary">fizeram a troca</span></h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 border border-white/10 bg-white/5 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldAlert className="w-24 h-24" />
              </div>
              <h3 className="text-xl font-bold mb-6 text-white/50">Alarmes Tradicionais</h3>
              <ul className="space-y-4 text-white/60">
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-red-500 font-bold">✕</span>
                  Plástico frágil e controle que quebra fácil
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-red-500 font-bold">✕</span>
                  Falso positivo toda vez que passa um caminhão
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-red-500 font-bold">✕</span>
                  Alcance ridículo (você precisa estar do lado do carro)
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-red-500 font-bold">✕</span>
                  Fácil de interceptar e clonar o sinal
                </li>
              </ul>
            </div>

            <div className="p-8 border-2 border-primary bg-primary/10 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Crosshair className="w-24 h-24 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-6 text-primary">The Red Line</h3>
              <ul className="space-y-4 font-medium">
                <li className="flex items-start gap-3">
                  <Check className="mt-1 text-primary w-5 h-5 shrink-0" />
                  Carcaça em polímero reforçado com textura fibra de carbono
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-1 text-primary w-5 h-5 shrink-0" />
                  Sensores de choque ajustáveis e inteligentes
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-1 text-primary w-5 h-5 shrink-0" />
                  Alcance estendido de até 1.5km (Tecnologia LoRa)
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-1 text-primary w-5 h-5 shrink-0" />
                  Criptografia militar Rolling Code inquebrável
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black font-display uppercase mb-6">
                Engenharia <br/>de <span className="text-primary">Precisão</span>
              </h2>
              <p className="text-lg text-white/60 mb-6">
                Construído para entusiastas. Cada componente do The Red Line foi projetado para resistir a vibrações extremas, calor intenso e tentativas de violação. Não é apenas um alarme, é uma declaração de que seu veículo não será levado sem uma luta.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-primary font-bold">01</div>
                  <span className="font-medium text-white/80">Placas seladas com resina epóxi (Waterproof)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-primary font-bold">02</div>
                  <span className="font-medium text-white/80">Fiação stealth na cor preta para disfarce total</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-primary font-bold">03</div>
                  <span className="font-medium text-white/80">Bateria de backup integrada (Sirene ativa mesmo com cabos cortados)</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/dashboard.png" alt="Instalação no painel" className="w-full h-[300px] object-cover rounded-xl" />
              <img src="/craftsmanship.png" alt="Construção artesanal" className="w-full h-[300px] object-cover rounded-xl mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black font-display uppercase">Perguntas Frequentes</h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border-white/10 bg-white/5 px-6 rounded-lg data-[state=open]:border-primary transition-colors">
              <AccordionTrigger className="hover:no-underline text-lg font-bold py-6">É compatível com meu carro?</AccordionTrigger>
              <AccordionContent className="text-white/60 pb-6 text-base">
                O The Red Line é universal e funciona em 99% dos veículos 12V. Seja um JDM dos anos 90, um muscle car clássico ou um esportivo moderno, a instalação é direta.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-white/10 bg-white/5 px-6 rounded-lg data-[state=open]:border-primary transition-colors">
              <AccordionTrigger className="hover:no-underline text-lg font-bold py-6">Preciso pagar mensalidade?</AccordionTrigger>
              <AccordionContent className="text-white/60 pb-6 text-base">
                Não. Ao contrário da maioria dos rastreadores e sistemas modernos, o The Red Line não possui taxas mensais ou assinaturas. Você paga uma vez e o equipamento é seu.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-white/10 bg-white/5 px-6 rounded-lg data-[state=open]:border-primary transition-colors">
              <AccordionTrigger className="hover:no-underline text-lg font-bold py-6">Posso instalar sozinho?</AccordionTrigger>
              <AccordionContent className="text-white/60 pb-6 text-base">
                Se você tem experiência com elétrica automotiva básica, sim. Fornecemos um manual detalhado. No entanto, para garantir a segurança máxima e discrição (esconder bem os módulos), recomendamos um instalador profissional.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-white/10 bg-white/5 px-6 rounded-lg data-[state=open]:border-primary transition-colors">
              <AccordionTrigger className="hover:no-underline text-lg font-bold py-6">O que é a função "Corte de Ignição" da versão Pro?</AccordionTrigger>
              <AccordionContent className="text-white/60 pb-6 text-base">
                Um relé de alta capacidade integrado que desativa a bomba de combustível ou o motor de arranque quando o alarme dispara. Mesmo que consigam ligar o contato, o carro não vai a lugar nenhum.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="bg-black pt-24 pb-12 border-t border-white/10">
        <div className="container mx-auto px-4 text-center max-w-2xl mb-24">
          <h2 className="text-3xl font-black font-display uppercase mb-4">Aliste-se no Esquadrão</h2>
          <p className="text-white/60 mb-8">Receba acesso antecipado a novos produtos, edições limitadas e dicas de segurança automotiva. Sem spam, apenas potência.</p>
          <form className="flex gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <Input 
              type="email" 
              placeholder="Seu melhor e-mail" 
              className="bg-white/5 border-white/10 focus-visible:ring-primary h-12 rounded-none"
            />
            <Button type="submit" className="bg-primary hover:bg-red-700 h-12 px-8 rounded-none font-bold uppercase tracking-wider">
              Acelerar
            </Button>
          </form>
        </div>

        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-12 text-sm text-white/50">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6 text-white">
              <div className="w-6 h-6 bg-primary rotate-45 flex items-center justify-center">
                <span className="-rotate-45 font-display font-black text-white text-[10px]">RL</span>
              </div>
              <span className="font-display font-bold text-lg tracking-wider uppercase">THE RED LINE</span>
            </div>
            <p className="max-w-xs mb-6">
              Equipamento de segurança de nível tático para o entusiasta automotivo sério. 
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">A Loja</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Rastrear Pedido</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider">Suporte</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">Manuais de Instalação</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Garantia</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Política de Devolução</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Termos de Serviço</a></li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} The Red Line Security. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
