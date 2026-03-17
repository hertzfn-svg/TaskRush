import workerImg from "@/assets/worker.png";
import employerImg from "@/assets/employer.png";
import MatchCard from "@/components/MatchCard";
import { Briefcase, Users, Download } from "lucide-react";
import { useRef, useCallback } from "react";

const Index = () => {
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleDownload = useCallback(async () => {
    if (!canvasRef.current) return;
    const { default: html2canvas } = await import("html2canvas");
    const canvas = await html2canvas(canvasRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    });
    const link = document.createElement("a");
    link.download = "taskrush-facebook-post.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-4">
      {/* Download button */}
      <button
        onClick={handleDownload}
        className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105"
      >
        <Download className="h-5 w-5" />
        Descarregar imagem para Facebook
      </button>

      {/* Facebook post canvas — 1200x630 ratio */}
      <div
        ref={canvasRef}
        className="relative overflow-hidden"
        style={{
          width: "min(1200px, 95vw)",
          aspectRatio: "1200 / 630",
        }}
      >
        {/* Background split */}
        <div className="absolute inset-0 bg-background" />
        <div
          className="absolute inset-0 bg-primary"
          style={{
            clipPath: "polygon(52% 0, 100% 0, 100% 100%, 42% 100%)",
          }}
        />
        {/* Subtle glow center */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 47% 50%, hsla(24, 100%, 50%, 0.12) 0%, transparent 60%)",
          }}
        />

        {/* Content grid */}
        <div className="relative flex h-full w-full items-center justify-between px-[5%]">
          {/* LEFT — Worker side */}
          <div className="flex flex-col items-center gap-2" style={{ flex: "0 0 28%" }}>
            <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1">
              <Users className="h-3 w-3 text-primary" />
              <span className="text-[11px] font-bold text-foreground">Trabalhadores</span>
            </div>
            <img
              src={workerImg}
              alt="Trabalhadora pronta"
              className="h-auto w-full max-w-[220px] object-contain drop-shadow-2xl"
            />
          </div>

          {/* CENTER — Match card + text */}
          <div className="z-20 flex flex-col items-center gap-4" style={{ flex: "0 0 36%" }}>
            {/* Headline */}
            <div className="text-center">
              <h1 className="text-balance text-2xl font-black leading-tight tracking-tighter text-foreground sm:text-3xl lg:text-4xl">
                Trabalhadores ou empregos?
              </h1>
              <p className="mt-1 text-sm font-medium text-muted-foreground sm:text-base">
                A TaskRush liga-o{" "}
                <span className="font-bold text-primary">rapidamente!</span>
              </p>
            </div>
            {/* Match card — scaled down */}
            <div className="scale-[0.82] sm:scale-90 lg:scale-100">
              <MatchCard />
            </div>
          </div>

          {/* RIGHT — Employer side */}
          <div className="flex flex-col items-center gap-2" style={{ flex: "0 0 28%" }}>
            <div className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1">
              <Briefcase className="h-3 w-3 text-primary" />
              <span className="text-[11px] font-bold text-foreground">Empregadores</span>
            </div>
            <img
              src={employerImg}
              alt="Empregador a receber trabalhador"
              className="h-auto w-full max-w-[220px] object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-3 py-3"
          style={{ background: "hsla(222, 47%, 8%, 0.7)", backdropFilter: "blur(8px)" }}
        >
          <span className="text-xs font-semibold text-muted-foreground">
            Descarregue a app agora — é grátis!
          </span>
          <span className="rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
            taskrush.app
          </span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Formato: 1200×630 — ideal para publicações no Facebook
      </p>
    </div>
  );
};

export default Index;
