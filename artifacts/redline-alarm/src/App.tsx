import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Menu,
  ShoppingBag,
  Star,
  Zap,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";

const CARS = [
  { id: "green", name: "Lamborghini Aventador SVJ (Verde)", img: "/car-green.png" },
  { id: "white", name: "Lamborghini Aventador SVJ (Branco)", img: "/car-white.png" },
  { id: "red", name: "Lamborghini Aventador SVJ (Vermelho)", img: "/car-red.png" },
  { id: "orange", name: "Lamborghini Aventador SVJ (Laranja)", img: "/car-orange.png" },
];

const GALLERY = ["/car-green.png", "/desk-lifestyle-green.png", "/desk-lifestyle-white.png", "/car-white.png"];

const REVIEWS = [
  {
    name: "Tom H.",
    text: "Eu estava desconfiado. Já fui enganado tantas vezes por coisas que parecem incríveis nos vídeos e chegam parecendo um brinquedo. Isso não é assim. A base em aço inoxidável é real, o detalhe do carro é real, o som é real. No começo eu não tinha certeza se podia confiar — mas o que é vendido aqui não é falso.",
  },
  {
    name: "Marcelo R.",
    text: "Comprei de brincadeira e virou o objeto favorito da minha mesa. O som do motor é surpreendentemente fiel e a réplica é muito bem feita. Superou completamente minhas expectativas.",
  },
  {
    name: "Bianca S.",
    text: "Todo mundo que entra no meu escritório comenta. A qualidade do acabamento em aço e o nível de detalhe do carro são impressionantes para o preço. Recomendo sem pensar duas vezes.",
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

export default function LandingPage() {
  const [selectedCar, setSelectedCar] = useState(CARS[0]);
  const [bundleCarA, setBundleCarA] = useState(CARS[0]);
  const [bundleCarB, setBundleCarB] = useState(CARS[0]);
  const [plan, setPlan] = useState<"single" | "bundle">("bundle");
  const [activeImage, setActiveImage] = useState(GALLERY[0]);
  const [reviewIndex, setReviewIndex] = useState(0);

  const nextReview = () => setReviewIndex((i) => (i + 1) % REVIEWS.length);
  const prevReview = () => setReviewIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-primary selection:text-white">
      {/* Top banner */}
      <div className="bg-primary text-white text-center text-xs md:text-sm font-semibold tracking-wide py-2.5 px-4 uppercase">
        Frete Grátis Para Todo o Mundo em Todos os Pedidos
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-neutral-100">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-5xl">
          <button aria-label="Menu" className="p-2 -ml-2">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center">
            <span className="font-display font-black text-xl tracking-tight italic">The</span>
            <span className="font-display font-black text-xl tracking-tight italic border-b-2 border-primary">RedLine</span>
          </div>
          <button aria-label="Carrinho" className="p-2 -mr-2">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-lg mx-auto">
        {/* Gallery */}
        <section className="px-4 pt-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="aspect-square w-full rounded-xl overflow-hidden bg-neutral-50">
            <img src={activeImage} alt="O Despertador Redline" className="w-full h-full object-contain" />
          </motion.div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {GALLERY.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`aspect-square rounded-md overflow-hidden border-2 bg-neutral-50 transition-colors ${activeImage === img ? "border-primary" : "border-neutral-200"}`}
              >
                <img src={img} alt={`Miniatura ${i + 1}`} className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </section>

        {/* Product info */}
        <section className="px-4 mt-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex text-primary">
              {[0, 1, 2, 3].map((i) => (
                <Star key={i} className="w-4 h-4 fill-primary" />
              ))}
              <Star className="w-4 h-4 fill-primary/40" />
            </div>
            <span className="text-sm text-neutral-500">Aprovado por mais de 1.400 Amantes de Carros no Mundo</span>
          </div>

          <h1 className="text-2xl font-extrabold font-display mb-2">O Despertador Redline</h1>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-extrabold">R$ 849,00</span>
            <span className="text-neutral-400 line-through text-lg">R$ 1.498,00</span>
          </div>

          <p className="text-neutral-600 leading-relaxed mb-5">
            Cansado de despertadores de celular sem graça? O Redline te acorda com o som real do motor do seu carro, rodas girando, e uma chama de escape em LED 3D. Comece o dia com energia e inspiração.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-start gap-2">
              <Zap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm font-semibold">Desperte com o Som Real do Motor</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm font-semibold">Réplica Realista em Escala 1:24</span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm font-semibold">Aço Inoxidável Feito Para Durar</span>
            </div>
            <div className="flex items-start gap-2">
              <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm font-semibold">Feito à Mão, Peça Única</span>
            </div>
          </div>

          {/* Car selector for single view */}
          <div className="mb-6">
            <div className="text-sm font-semibold mb-2">
              Selecione seu carro: <span className="font-normal text-neutral-600">{selectedCar.name}</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {CARS.map((car) => (
                <button
                  key={car.id}
                  onClick={() => setSelectedCar(car)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 bg-neutral-50 transition-colors ${selectedCar.id === car.id ? "border-primary" : "border-neutral-200"}`}
                >
                  <img src={car.img} alt={car.name} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Plans */}
          <div className="flex flex-col gap-3 mb-6">
            <button
              onClick={() => setPlan("single")}
              className={`w-full text-left border rounded-xl p-4 flex items-center justify-between transition-colors ${plan === "single" ? "border-primary" : "border-neutral-200"}`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${plan === "single" ? "border-primary" : "border-neutral-300"}`}>
                  {plan === "single" && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
                </span>
                <span className="font-bold">Comprar 1</span>
              </div>
              <div className="text-right">
                <div className="font-bold">R$ 499,00</div>
                <div className="text-neutral-400 line-through text-sm">R$ 749,00</div>
              </div>
            </button>

            <div
              onClick={() => setPlan("bundle")}
              className={`relative w-full border-2 rounded-xl p-4 cursor-pointer transition-colors ${plan === "bundle" ? "border-primary bg-primary/5" : "border-neutral-200"}`}
            >
              <div className="absolute -top-3 right-4 bg-primary text-white text-[11px] font-bold px-3 py-1 rounded-full">Melhor Oferta</div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-3">
                  <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${plan === "bundle" ? "border-primary" : "border-neutral-300"}`}>
                    {plan === "bundle" && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
                  </span>
                  <span className="font-bold">Compre 1, Leve 1 com 30% OFF</span>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-bold">R$ 849,00</div>
                  <div className="text-neutral-400 line-through text-sm">R$ 1.498,00</div>
                </div>
              </div>
              <div className="text-primary text-sm font-semibold mb-3 ml-8">Economize R$ 649,00</div>

              {plan === "bundle" && (
                <div className="flex flex-col gap-2 ml-8">
                  <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-lg p-2">
                    <img src={bundleCarA.img} alt={bundleCarA.name} className="w-10 h-10 object-contain" />
                    <select
                      value={bundleCarA.id}
                      onChange={(e) => setBundleCarA(CARS.find((c) => c.id === e.target.value) ?? CARS[0])}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 text-sm bg-transparent outline-none"
                    >
                      {CARS.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-lg p-2">
                    <img src={bundleCarB.img} alt={bundleCarB.name} className="w-10 h-10 object-contain" />
                    <select
                      value={bundleCarB.id}
                      onChange={(e) => setBundleCarB(CARS.find((c) => c.id === e.target.value) ?? CARS[0])}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 text-sm bg-transparent outline-none"
                    >
                      {CARS.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="text-sm text-neutral-500 mb-4">Feito à mão sob encomenda · Chega em 5–6 semanas</div>

          <Button size="lg" className="w-full h-14 text-base font-bold uppercase tracking-wide bg-primary hover:bg-red-700 rounded-lg mb-4">
            Adicionar ao Carrinho
          </Button>

          <div className="flex items-center justify-center gap-6 text-sm font-medium mb-6">
            <div className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary" /> Garantia de 60 Dias</div>
            <div className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary" /> Frete Grátis Incluído</div>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-4">
            <p className="text-sm text-neutral-700">
              <span className="font-bold text-primary">Primeiro Lote Esgotado!</span> A produção do segundo lote está quase completa — garantir sua vaga agora assegura a entrega ainda neste lote.
            </p>
            <div className="mt-3 h-2 rounded-full bg-neutral-200 overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: "88%" }} />
            </div>
          </div>

          <Accordion type="single" collapsible className="w-full mb-4">
            <AccordionItem value="desc" className="border-neutral-200">
              <AccordionTrigger className="hover:no-underline text-base font-semibold py-4">Descrição</AccordionTrigger>
              <AccordionContent className="text-neutral-600 pb-4 text-sm">
                O Despertador Redline é uma réplica em escala 1:24 do seu carro dos sonhos, com base em aço inoxidável escovado, rodas que giram e chama de escape em LED 3D. Ao tocar, ele reproduz o som real do motor do modelo escolhido — nada de bipes genéricos.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="ship" className="border-neutral-200">
              <AccordionTrigger className="hover:no-underline text-base font-semibold py-4">Envio e Entrega</AccordionTrigger>
              <AccordionContent className="text-neutral-600 pb-4 text-sm">
                Cada unidade é feita à mão sob encomenda. O prazo de produção e envio é de 5 a 6 semanas. Enviamos para todo o mundo com frete grátis incluído em qualquer pedido.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* Why thousands choose */}
        <motion.section {...fadeIn} className="px-4 py-12 text-center">
          <h2 className="text-3xl font-extrabold font-display leading-tight mb-8">
            Por Que Milhares Estão Escolhendo a Red Line Em Vez de Tudo Mais
          </h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-red-800 flex items-center justify-center mb-3">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <div className="font-bold mb-1">Inspiração Diária</div>
              <div className="text-sm text-neutral-500">Um lembrete diário do carro dos seus sonhos ao lado da sua cama</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-red-800 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <div className="font-bold mb-1">Nunca Mais Aperte o Soneca</div>
              <div className="text-sm text-neutral-500">Você nunca mais vai apertar o soneca dos seus sonhos</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-red-800 flex items-center justify-center mb-3">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>
              <div className="font-bold mb-1">Feito Para Durar</div>
              <div className="text-sm text-neutral-500">Feito com aço inoxidável real e resistente</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-red-800 flex items-center justify-center mb-3">
                <RotateCcw className="w-7 h-7 text-white" />
              </div>
              <div className="font-bold mb-1">Som Real do Motor</div>
              <div className="text-sm text-neutral-500">Ajustado ao som do escapamento do seu carro</div>
            </div>
          </div>
        </motion.section>

        {/* For the car guys */}
        <motion.section {...fadeIn} className="px-4 py-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-extrabold font-display leading-tight">
              Para os Caras de Carro <span className="text-primary/60">Que Não Aceitam Menos</span>
            </h2>
            <p className="text-neutral-500 mt-3">
              Para os apaixonados por carros que não se contentam com a média nos seus produtos, nem na vida.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden mb-6">
            <img src="/desk-lifestyle-white.png" alt="Carro de mesa Red Line" className="w-full h-64 object-cover" />
          </div>
          <Button size="lg" className="w-full h-12 font-bold uppercase tracking-wide bg-primary hover:bg-red-700 rounded-lg">
            Comprar Agora
          </Button>
        </motion.section>

        {/* Craftsmanship image + checklist */}
        <motion.section {...fadeIn} className="px-4 py-8">
          <div className="rounded-xl overflow-hidden mb-6">
            <img src="/desk-lifestyle-green.png" alt="Carro de mesa Red Line" className="w-full h-72 object-cover" />
          </div>
          <div className="flex flex-col gap-5">
            {[
              { icon: CheckCircle2, title: "Plataforma em Aço Real", desc: "Feita com aço escovado para durar por anos" },
              { icon: Heart, title: "Feito à Mão, Peça Única", desc: "Cada unidade é construída sob encomenda. Sem estoque, sem atalhos" },
              { icon: Sparkles, title: "Inspiração Diária", desc: "Um lembrete todos os dias, ao acordar e dormir, do carro dos seus sonhos" },
              { icon: Clock, title: "Nunca Mais Aperte o Soneca", desc: "Diga adeus aos despertadores sem graça e ao hábito de apertar o soneca" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <item.icon className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-primary">{item.title}</div>
                  <div className="text-sm text-neutral-500">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <Button size="lg" className="w-full h-12 mt-8 font-bold uppercase tracking-wide bg-primary hover:bg-red-700 rounded-lg">
            Comprar Agora
          </Button>
        </motion.section>

        {/* Reviews */}
        <motion.section {...fadeIn} className="px-4 py-10 text-center">
          <h2 className="text-2xl font-extrabold font-display leading-tight mb-8">
            Junte-se a Mais de 1.400 Amantes de Carros Que Fizeram a Mudança
          </h2>
          <div className="bg-neutral-50 rounded-xl p-6 text-left min-h-[220px] flex flex-col">
            <div className="flex text-primary mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary" />
              ))}
            </div>
            <p className="text-neutral-600 text-sm leading-relaxed flex-1">{REVIEWS[reviewIndex].text}</p>
            <div className="flex items-center gap-2 mt-4">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                {REVIEWS[reviewIndex].name[0]}
              </div>
              <div className="text-sm font-semibold flex items-center gap-1">
                {REVIEWS[reviewIndex].name} <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> <span className="text-neutral-400 font-normal">Cliente verificado</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-5">
            <button onClick={prevReview} className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center hover:border-primary transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={nextReview} className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center hover:border-primary transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.section>

        {/* Why switch */}
        <motion.section {...fadeIn} className="px-4 py-10 text-center">
          <h2 className="text-2xl font-extrabold font-display leading-tight mb-3">
            Por Que Milhares Fizeram a Troca dos Despertadores Tradicionais
          </h2>
          <p className="text-neutral-500 mb-8">
            Descubra por que milhares fizeram a troca dos alarmes tradicionais para o nosso
          </p>

          <div className="grid grid-cols-3 text-sm border border-neutral-200 rounded-xl overflow-hidden">
            <div className="p-4 bg-neutral-50 font-bold flex flex-col items-center justify-end min-h-[70px]"></div>
            <div className="p-4 bg-primary/5 font-bold flex flex-col items-center justify-end min-h-[70px] leading-tight">O Despertador Red Line</div>
            <div className="p-4 bg-neutral-50 font-bold flex flex-col items-center justify-end min-h-[70px] leading-tight text-neutral-500">Despertadores Tradicionais</div>

            {[
              "Te Acorda",
              "Design Peça Única",
              "Presença na Mesa",
              "Som Real do Motor",
              "Construção de Alta Qualidade",
              "Inspiração Diária",
            ].map((label, i) => (
              <div key={`row-${i}`} className="contents">
                <div className="p-4 border-t border-neutral-200 text-left font-medium">{label}</div>
                <div className="p-4 border-t border-neutral-200 bg-primary/5 flex justify-center">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
                <div className="p-4 border-t border-neutral-200 flex justify-center">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-neutral-800">
                    {i === 0 ? <Check className="w-3.5 h-3.5 text-white" /> : <X className="w-3.5 h-3.5 text-white" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Handmade process */}
        <motion.section {...fadeIn} className="px-4 py-10">
          <h2 className="text-3xl font-extrabold font-display text-center mb-10">Processo Artesanal Peça Única</h2>
          <div className="flex flex-col gap-8">
            {[
              { n: 1, title: "Pedido Recebido", desc: "Assim que recebemos seu pedido, começamos a construir seu carro do zero, à mão" },
              { n: 2, title: "Produção + Controle de Qualidade", desc: "Depois que seu despertador entra em produção, garantimos que seu produto fique perfeito, como o carro de verdade" },
              { n: 3, title: "Enviado Direto Para Sua Porta", desc: "Embalamos e enviamos seu pedido direto para você, onde quer que esteja no mundo" },
            ].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">{step.n}</div>
                  {i < 2 && <div className="w-px flex-1 bg-neutral-200 mt-2" />}
                </div>
                <div className="pb-2">
                  <div className="font-bold mb-1">{step.title}</div>
                  <div className="text-sm text-neutral-500">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* FAQs */}
        <motion.section {...fadeIn} className="px-4 py-10">
          <h2 className="text-3xl font-extrabold font-display text-center mb-8">Perguntas Frequentes</h2>
          <Accordion type="single" collapsible className="w-full space-y-3">
            <AccordionItem value="q1" className="border-neutral-200 bg-neutral-50 rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline text-base font-semibold py-4">Como o despertador funciona?</AccordionTrigger>
              <AccordionContent className="text-neutral-600 pb-4 text-sm">
                O Redline usa um sensor de toque e um botão na base de aço. Ao ativar o alarme, o modelo reproduz o som real do motor do carro escolhido, com as rodas girando e a chama de escape em LED 3D piscando, até você desativá-lo.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2" className="border-neutral-200 bg-neutral-50 rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline text-base font-semibold py-4">Quão alto ele é?</AccordionTrigger>
              <AccordionContent className="text-neutral-600 pb-4 text-sm">
                O volume é ajustável e forte o suficiente para te acordar em qualquer quarto, mas sem ser desconfortável em ambientes pequenos como um escritório.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3" className="border-neutral-200 bg-neutral-50 rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline text-base font-semibold py-4">Ele realmente soa como o carro de verdade?</AccordionTrigger>
              <AccordionContent className="text-neutral-600 pb-4 text-sm">
                Sim. Cada som de motor é gravado a partir do carro real correspondente e ajustado para reprodução fiel nos alto-falantes internos do produto.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4" className="border-neutral-200 bg-neutral-50 rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline text-base font-semibold py-4">É o mesmo que os despertadores da Amazon?</AccordionTrigger>
              <AccordionContent className="text-neutral-600 pb-4 text-sm">
                Não. Nossos modelos são feitos à mão sob encomenda, com base em aço inoxidável real e som de motor licenciado — não os despertadores plásticos genéricos em massa que você encontra em marketplaces.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5" className="border-neutral-200 bg-neutral-50 rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline text-base font-semibold py-4">Quanto tempo demora o envio?</AccordionTrigger>
              <AccordionContent className="text-neutral-600 pb-4 text-sm">
                Como cada peça é feita à mão sob encomenda, o prazo de produção e envio é de 5 a 6 semanas. O frete é grátis para qualquer lugar do mundo.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.section>

        <div className="px-4 pb-6">
          <Button size="lg" className="w-full h-12 font-bold uppercase tracking-wide bg-primary hover:bg-red-700 rounded-lg">
            Comprar Agora
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-950 text-white pt-16 pb-10">
        <div className="max-w-lg mx-auto px-4 text-center mb-12">
          <h2 className="text-2xl font-extrabold font-display mb-3">Receba Novidades no Seu E-mail</h2>
          <p className="text-neutral-400 mb-6 text-sm">Acesso antecipado a lançamentos, edições limitadas e promoções exclusivas.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <Input
              type="email"
              placeholder="Seu melhor e-mail"
              className="bg-white/5 border-white/10 focus-visible:ring-primary h-11 rounded-lg text-white"
            />
            <Button type="submit" className="bg-primary hover:bg-red-700 h-11 px-6 rounded-lg font-bold uppercase tracking-wide shrink-0">
              Enviar
            </Button>
          </form>
        </div>

        <div className="max-w-lg mx-auto px-4 grid grid-cols-2 gap-8 text-sm text-neutral-400 mb-10">
          <div>
            <h4 className="font-bold text-white mb-3 uppercase tracking-wide text-xs">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">A Loja</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Rastrear Pedido</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3 uppercase tracking-wide text-xs">Suporte</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">Perguntas Frequentes</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Garantia</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Política de Devolução</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Termos de Serviço</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-lg mx-auto px-4 pt-6 border-t border-white/10 text-center text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} The RedLine. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
