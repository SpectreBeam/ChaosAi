import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SimulationControls from "@/components/SimulationControls";
import CollapseGauge from "@/components/CollapseGauge";
import StressCards from "@/components/StressCards";
import ExtremeEvents from "@/components/ExtremeEvents";
import FlowDiagram from "@/components/FlowDiagram";
import ReportPanel from "@/components/ReportPanel";
import { runSimulation, type SimulationResult, type SimulationParams } from "@/lib/simulation";

const Index = () => {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = useCallback((params: SimulationParams) => {
    setIsRunning(true);
    setResult(null);

    // Use setTimeout to allow the UI to show loading state
    setTimeout(() => {
      const res = runSimulation(params);
      setResult(res);
      setIsRunning(false);
    }, 800);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        className="gradient-hero px-6 py-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl md:text-4xl font-black font-display text-primary-foreground drop-shadow-sm">
          🌆 City Resilience Dashboard
        </h1>
        <p className="mt-2 text-primary-foreground/80 font-body text-sm md:text-base max-w-xl mx-auto">
          Simulate cascading failures across city infrastructure using Monte Carlo methods.
          Adjust parameters and see how resilient your city really is!
        </p>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-4 space-y-6">
            <SimulationControls onRun={handleRun} isRunning={isRunning} />
            <FlowDiagram isAnimating={isRunning} />
          </div>

          {/* Right Panel - Results */}
          <div className="lg:col-span-8 space-y-6">
            {/* Loading State */}
            <AnimatePresence>
              {isRunning && (
                <motion.div
                  className="bubbly-card flex flex-col items-center justify-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="text-6xl"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    🌆
                  </motion.div>
                  <p className="mt-4 text-lg font-display font-bold text-muted-foreground">
                    Running simulations...
                  </p>
                  <div className="mt-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-3 h-3 rounded-full bg-primary"
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.6,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Empty State */}
            {!result && !isRunning && (
              <motion.div
                className="bubbly-card flex flex-col items-center justify-center py-20 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <span className="text-6xl mb-4">🏗️</span>
                <h3 className="text-xl font-display font-bold text-foreground">
                  Ready to Simulate
                </h3>
                <p className="mt-2 text-muted-foreground max-w-md">
                  Configure your simulation parameters on the left and hit
                  <strong> 🚀 Run Simulation</strong> to see how your city holds up
                  under stress!
                </p>
              </motion.div>
            )}

            {/* Results */}
            {result && !isRunning && (
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {/* Top row: Gauge + Extreme Events */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CollapseGauge probability={result.collapseProbability} />
                  <ExtremeEvents events={result.extremeEvents} />
                </div>

                {/* Stress bars */}
                <StressCards stresses={result.systemStresses} />

                {/* Report */}
                <ReportPanel report={result.report} />
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-6 mt-8">
        <div className="max-w-7xl mx-auto text-center text-xs text-muted-foreground space-y-2">
          <p className="font-semibold text-foreground text-sm font-display">
            📊 Understanding Stress Levels
          </p>
          <p>
            <span className="inline-block w-3 h-3 rounded-full gradient-success mr-1 align-middle" />
            <strong>0–40%:</strong> Normal operation &nbsp;
            <span className="inline-block w-3 h-3 rounded-full gradient-warning mr-1 align-middle" />
            <strong>40–65%:</strong> Elevated stress &nbsp;
            <span className="inline-block w-3 h-3 rounded-full gradient-danger mr-1 align-middle" />
            <strong>65%+:</strong> Critical — risk of cascade failure
          </p>
          <p className="text-muted-foreground/70">
            Built with Monte Carlo simulation • Cascading failure model • AI-inspired resilience analysis
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
