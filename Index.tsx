import { useState } from "react";
import TypingTest from "@/components/TypingTest";
import BackgroundMusic from "@/components/BackgroundMusic";
import LandingPage from "@/components/LandingPage";
import { ShaderAnimation } from "@/components/ui/shader-animation";

export type Difficulty = "easy" | "medium" | "hard";

const Index = () => {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Shader is ALWAYS rendered, fixed behind everything */}
      <ShaderAnimation />

      {/* Content layer */}
      <div className="relative z-10 min-h-screen">
        {difficulty ? (
          <TypingTest difficulty={difficulty} onBack={() => setDifficulty(null)} />
        ) : (
          <LandingPage onStart={(d) => setDifficulty(d)} />
        )}
      </div>

      <BackgroundMusic />
    </div>
  );
};

export default Index;
