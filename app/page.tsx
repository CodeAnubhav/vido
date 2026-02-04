import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-primary/30">
      <Navbar />

      <Hero />

      <Features />

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 relative">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">How Vido Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Go from idea to viral video in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Describe your idea",
                desc: "Just type a topic or paste a URL. Our AI writes the script and finds relevant visuals.",
              },
              {
                step: "02",
                title: "AI Generation",
                desc: "Vido generates a unique video with voiceovers, subtitles, and trending music.",
              },
              {
                step: "03",
                title: "Schedule & Post",
                desc: "Review the video and schedule it to post automatically on all your social channels.",
              }
            ].map((item, i) => (
              <div key={i} className="relative group p-8 rounded-2xl glass hover:bg-glass-bg/80 transition-all border border-glass-border">
                <div className="text-6xl font-black text-muted/20 mb-4 absolute top-4 right-4 z-0">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / CTA Section */}
      <section id="pricing" className="py-24 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/20 blur-[120px] rounded-full -z-10" />

        <div className="container px-4 md:px-6 text-center">
          <div className="glass p-12 md:p-20 rounded-3xl border border-glass-border max-w-4xl mx-auto relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Ready to dominate <br />
                <span className="text-gradient">short-form content?</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
                Join 10,000+ creators using Vido to automate their growth.
                Start your free trial today.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="h-14 px-8 rounded-full text-lg bg-linear-to-r from-primary-gradient-start to-primary-gradient-end hover:opacity-90 shadow-lg shadow-primary/25">
                  Get Started for Free
                  <ArrowRight className="ml-2 size-5" />
                </Button>
                <Button size="lg" variant="ghost" className="h-14 px-8 rounded-full text-lg hover:bg-primary/10">
                  View Pricing
                </Button>
              </div>

              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" /> No credit card required</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" /> 14-day free trial</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
