import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Truck, Droplets, Sparkles, Clock, Home as HomeIcon, ShieldCheck, Check, Star, PlayCircle, Shield } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { Countdown } from "@/components/countdown";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Assets
import heroImage from "@assets/ChatGPT_Image_10_de_fev._de_2026,_14_19_5178_1775430327174.png";
import beforeAfter1 from "@assets/foto_(2)_1775430333572.jpg";
import beforeAfter2 from "@assets/foto_(1)_1775430336455.jpg";
import beforeAfter3 from "@assets/foto_1775430339281.jpg";
import video1 from "@assets/1depoimento_1775430342490.mp4";
import video2 from "@assets/depoimento_2_‐_Feito_com_o_Clipchamp_1775430345947.mp4";

const LINK_1_UNIT = "https://entrega.logzz.com.br/pay/cksow-1-unidade";
const LINK_2_UNITS = "https://entrega.logzz.com.br/pay/kaqbv-2-unidade";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans overflow-x-hidden">
      {/* 1. STICKY HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-secondary text-secondary-foreground shadow-md py-3" : "bg-primary text-primary-foreground py-4"
        }`}
      >
        <div className="container mx-auto px-4 text-center flex items-center justify-center gap-2">
          <Truck className="w-5 h-5 animate-pulse-slow" />
          <span className="font-bold text-sm sm:text-base md:text-lg animate-pulse-slow">
            PAGAMENTO SOMENTE NA ENTREGA – COMPRE SEM RISCO!
          </span>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Liso Mágico Hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/40"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 text-white">
          <div className="max-w-3xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground border border-primary/30 px-4 py-2 rounded-full mb-6 backdrop-blur-sm shadow-[0_0_15px_rgba(201,168,76,0.3)] animate-glow">
                <Truck className="w-4 h-4" />
                <span className="font-semibold text-sm">PAGAMENTO NA ENTREGA</span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold leading-tight mb-6 text-white drop-shadow-lg">
                🔥 PROGRESSIVA LISO MÁGICO – CABELO LISO PERFEITO SEM SAIR DE CASA
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-lg sm:text-xl md:text-2xl mb-8 text-white/90 max-w-2xl font-light">
                Pague apenas quando receber! Sem risco, sem cartão, sem complicação!
              </p>
            </FadeIn>

            <FadeIn delay={300} className="flex flex-col sm:flex-row gap-4">
              <a
                href={LINK_1_UNIT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white text-secondary font-bold py-4 px-8 rounded-full text-lg shadow-xl hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 animate-pulse-slow"
              >
                COMPRAR 1 UNIDADE
              </a>
              <a
                href={LINK_2_UNITS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-primary text-primary-foreground font-bold py-4 px-8 rounded-full text-lg shadow-[0_0_20px_rgba(201,168,76,0.5)] hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 animate-pulse-slow"
              >
                COMPRAR 2 UNIDADES (DESCONTO)
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM / EMOTIONAL HOOK */}
      <section className="py-16 md:py-24 bg-card text-card-foreground">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-6">
              Você sofre com frizz, cabelo rebelde e gasta fortunas em salão?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Chega de perder horas no salão e gastar dinheiro que você não tem. O segredo dos melhores profissionais agora está disponível para você usar no conforto da sua casa. Liso impecável, brilho espelhado e hidratação profunda em minutos.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: <Sparkles className="w-8 h-8 text-primary" />, title: "Liso instantâneo" },
              { icon: <Droplets className="w-8 h-8 text-primary" />, title: "Hidratação profunda" },
              { icon: <ShieldCheck className="w-8 h-8 text-primary" />, title: "Sem formol agressivo" },
              { icon: <Star className="w-8 h-8 text-primary" />, title: "Brilho intenso" },
              { icon: <HomeIcon className="w-8 h-8 text-primary" />, title: "Resultado de salão em casa" },
              { icon: <Clock className="w-8 h-8 text-primary" />, title: "Efeito duradouro" },
            ].map((benefit, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="bg-card p-6 rounded-2xl shadow-sm border border-border/50 text-center flex flex-col items-center gap-4 hover:shadow-md transition-shadow">
                  <div className="bg-primary/10 p-4 rounded-full">
                    {benefit.icon}
                  </div>
                  <h3 className="font-bold text-lg">{benefit.title}</h3>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEFORE & AFTER SECTION */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-secondary mb-12">
              ANTES E DEPOIS REAIS – VEJA A TRANSFORMAÇÃO
            </h2>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[beforeAfter1, beforeAfter2, beforeAfter3].map((img, i) => (
              <FadeIn key={i} delay={i * 150}>
                <div className="group relative overflow-hidden rounded-2xl shadow-lg">
                  <img src={img} alt={`Antes e Depois ${i + 1}`} className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-center">
                    <span className="inline-block bg-primary text-primary-foreground font-bold px-4 py-1 rounded-full text-sm shadow-md mb-2">
                      ANTES → DEPOIS
                    </span>
                    <p className="text-white text-sm">Resultado na primeira aplicação</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-secondary mb-12">
              O QUE NOSSAS CLIENTES ESTÃO DIZENDO
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { name: "Mariana S.", color: "bg-pink-100 text-pink-700", initials: "MS", text: "Gente, não acreditei quando vi o resultado! O melhor de tudo é que paguei só quando chegou, zero medo de levar golpe na internet. Recomendo muito!" },
              { name: "Camila R.", color: "bg-purple-100 text-purple-700", initials: "CR", text: "Meu cabelo era super armado, gastava horrores no salão. Agora faço em casa rapidinho. E não precisei dar cartão de crédito! Compra super segura." },
              { name: "Fernanda L.", color: "bg-blue-100 text-blue-700", initials: "FL", text: "O brilho que fica é surreal. Chegou em 3 dias aqui na minha cidade e o motoboy foi super educado. Paguei no pix só na hora que ele me entregou." },
              { name: "Ana Paula M.", color: "bg-green-100 text-green-700", initials: "AP", text: "Estou apaixonada! O cabelo fica lisinho mesmo depois de lavar. Paguei só quando chegou, muito prático. Vou comprar mais pro estoque." },
            ].map((testimonial, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="bg-card p-6 rounded-2xl shadow-sm border border-border/50">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className={`${testimonial.color} font-bold text-lg`}>
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-bold text-lg">{testimonial.name}</h4>
                      <div className="flex text-primary">
                        {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 7. VIDEO TESTIMONIALS SECTION */}
      <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">
              DEPOIMENTOS EM VÍDEO
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeIn delay={100}>
              <div className="bg-secondary-foreground/5 rounded-2xl overflow-hidden border border-secondary-foreground/10">
                <video controls className="w-full aspect-[9/16] object-cover bg-black" poster={beforeAfter1}>
                  <source src={video1} type="video/mp4" />
                  Seu navegador não suporta vídeos.
                </video>
                <div className="p-4 text-center">
                  <p className="text-sm text-secondary-foreground/80">"Eu mesma fiz sozinha em casa, olha esse balanço!"</p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="bg-secondary-foreground/5 rounded-2xl overflow-hidden border border-secondary-foreground/10">
                <video controls className="w-full aspect-[9/16] object-cover bg-black" poster={beforeAfter2}>
                  <source src={video2} type="video/mp4" />
                  Seu navegador não suporta vídeos.
                </video>
                <div className="p-4 text-center">
                  <p className="text-sm text-secondary-foreground/80">"O brilho é impecável, parece que acabei de sair do salão."</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 8. HOW IT WORKS SECTION */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-secondary mb-12">
              COMO USAR – É SIMPLES ASSIM!
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { icon: "🧴", title: "Passo 1", text: "Aplique no cabelo limpo e úmido" },
              { icon: "⏳", title: "Passo 2", text: "Aguarde 20 a 30 minutos" },
              { icon: "🚿", title: "Passo 3", text: "Enxágue com água morna" },
              { icon: "✨", title: "Passo 4", text: "Resultado incrível: cabelo liso e brilhoso!" },
            ].map((step, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="text-center p-6">
                  <div className="text-5xl mb-4 bg-muted/50 w-24 h-24 mx-auto rounded-full flex items-center justify-center shadow-inner">
                    {step.icon}
                  </div>
                  <h3 className="font-bold text-xl text-secondary mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 9. URGENCY / SCARCITY SECTION */}
      <section className="py-12 bg-destructive text-destructive-foreground text-center">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 flex items-center justify-center gap-2">
              ⚠️ OFERTA LIMITADA – ESTOQUE ACABANDO!
            </h2>
            <p className="text-lg mb-6">Só restam poucas unidades disponíveis. Não perca!</p>
            
            <div className="flex justify-center mb-6">
              <Countdown />
            </div>

            <p className="font-bold text-xl uppercase tracking-wider">
              VOCÊ SÓ PAGA QUANDO RECEBER – RISCO ZERO!
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 10. PRICING SECTION */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-secondary mb-12">
              ESCOLHA SEU KIT
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-center">
            {/* Card 1 */}
            <FadeIn delay={100}>
              <div className="bg-card rounded-3xl p-8 border border-border/50 text-center shadow-md hover:shadow-lg transition-shadow relative overflow-hidden">
                <h3 className="font-serif font-bold text-2xl mb-2">1 UNIDADE</h3>
                <p className="text-muted-foreground mb-6">Para testar e se apaixonar</p>
                
                <div className="mb-6">
                  <span className="text-muted-foreground line-through text-lg block">De R$ 97,90</span>
                  <div className="flex justify-center items-baseline gap-1 text-secondary">
                    <span className="text-xl font-bold">Por</span>
                    <span className="text-5xl font-extrabold tracking-tighter">R$ 59,90</span>
                  </div>
                </div>

                <a
                  href={LINK_1_UNIT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-secondary text-secondary-foreground font-bold py-4 rounded-xl text-lg mb-4 hover:bg-secondary/90 transition-colors animate-pulse-slow"
                >
                  COMPRAR AGORA
                </a>
                
                <p className="text-sm font-bold flex items-center justify-center gap-1 text-green-600">
                  <Check className="w-4 h-4" /> PAGAMENTO APENAS NA ENTREGA – SEM RISCO!
                </p>
              </div>
            </FadeIn>

            {/* Card 2 */}
            <FadeIn delay={200}>
              <div className="bg-gradient-to-b from-primary/10 to-primary/5 rounded-3xl p-8 border-2 border-primary text-center shadow-xl relative overflow-hidden transform md:scale-105 z-10">
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-sm font-bold py-1 uppercase tracking-wider">
                  Mais Vendido - Melhor Custo Benefício
                </div>
                
                <h3 className="font-serif font-bold text-2xl mb-2 mt-4">2 UNIDADES</h3>
                <p className="text-muted-foreground mb-6">Tratamento completo e duradouro</p>
                
                <div className="mb-6">
                  <span className="text-muted-foreground line-through text-lg block">De R$ 195,80</span>
                  <div className="flex justify-center items-baseline gap-1 text-primary">
                    <span className="text-xl font-bold text-secondary">Por</span>
                    <span className="text-6xl font-extrabold tracking-tighter">R$ 99,90</span>
                  </div>
                </div>

                <div className="bg-green-100 text-green-800 font-bold px-4 py-2 rounded-lg mb-6 inline-block">
                  ECONOMIZE R$ 95,90
                </div>

                <a
                  href={LINK_2_UNITS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-primary text-primary-foreground font-bold py-5 rounded-xl text-xl mb-4 hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(201,168,76,0.4)] animate-pulse-slow"
                >
                  COMPRAR 2 E ECONOMIZAR
                </a>
                
                <p className="text-sm font-bold flex items-center justify-center gap-1 text-green-600">
                  <Check className="w-4 h-4" /> PAGAMENTO APENAS NA ENTREGA – SEM RISCO!
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 11. GUARANTEE SECTION */}
      <section className="py-16 bg-card text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <FadeIn>
            <Shield className="w-20 h-20 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-serif font-bold text-secondary mb-4">
              GARANTIA DE SATISFAÇÃO TOTAL
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Nós confiamos tanto no nosso produto que só cobramos quando ele chegar na sua mão. Se não gostar, não paga. Simples assim.
            </p>
            <p className="font-bold text-2xl text-primary uppercase tracking-wide">
              RISCO ZERO PARA VOCÊ
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 12. FINAL CTA SECTION */}
      <section className="py-20 bg-secondary text-secondary-foreground text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-secondary to-secondary"></div>
        <div className="container relative z-10 mx-auto px-4 max-w-3xl">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white leading-tight">
              Transforme seu cabelo hoje mesmo!
            </h2>
            <p className="text-lg md:text-xl mb-10 text-white/80">
              Milhares de mulheres já descobriram o segredo do liso perfeito em casa.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href={LINK_1_UNIT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white text-secondary font-bold py-4 px-8 rounded-full text-lg shadow-xl hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 animate-pulse-slow"
              >
                COMPRAR 1 UNIDADE
              </a>
              <a
                href={LINK_2_UNITS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-primary text-primary-foreground font-bold py-4 px-8 rounded-full text-lg shadow-[0_0_20px_rgba(201,168,76,0.5)] hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 animate-pulse-slow"
              >
                COMPRAR 2 UNIDADES
              </a>
            </div>

            <p className="text-white/60 font-medium flex items-center justify-center gap-2">
              <Truck className="w-5 h-5" /> Entrega em todo o Brasil | Pagamento somente na entrega
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 14. FOOTER */}
      <footer className="py-8 bg-[#1a110d] text-white/50 text-center text-sm">
        <div className="container mx-auto px-4">
          <p>Progressiva Liso Mágico &copy; {new Date().getFullYear()}</p>
          <p className="mt-2">Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* 13. STICKY MOBILE BUY BUTTON */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-card border-t border-border shadow-[0_-10px_20px_rgba(0,0,0,0.1)] z-50 animate-in slide-in-from-bottom-full duration-500">
        <a
          href={LINK_1_UNIT}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl text-lg shadow-lg hover:bg-primary/90 transition-colors animate-pulse-slow"
        >
          COMPRAR AGORA – PAGO NA ENTREGA
        </a>
      </div>
      
      {/* Spacer for mobile fixed button */}
      <div className="h-24 md:hidden"></div>
    </div>
  );
}
