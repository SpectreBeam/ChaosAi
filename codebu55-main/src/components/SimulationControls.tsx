import { useState } from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Props {
  onRun: (params: { numSimulations: number; alpha: number; beta: number }) => void;
  isRunning: boolean;
}

const SimulationControls = ({ onRun, isRunning }: Props) => {
  const [numSims, setNumSims] = useState(5000);
  const [alpha, setAlpha] = useState(0.5);
  const [beta, setBeta] = useState(0.5);

  return (
    <motion.div
      className="bubbly-card space-y-6"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, type: "spring" }}
    >
      <h2 className="text-xl font-bold font-display text-foreground flex items-center gap-2">
        ⚙️ Simulation Settings
      </h2>

      {/* Number of Simulations */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-foreground">
            Simulations
          </label>
          <Tooltip>
            <TooltipTrigger>
              <Info className="w-4 h-4 text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent className="max-w-[200px]">
              More simulations = more accurate results. Try 1,000–10,000.
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="flex items-center gap-3">
          <Slider
            value={[numSims]}
            onValueChange={([v]) => setNumSims(v)}
            min={100}
            max={10000}
            step={100}
            className="flex-1"
          />
          <span className="text-sm font-bold text-primary min-w-[50px] text-right">
            {numSims.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Alpha */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-foreground">
            Propagation (α)
          </label>
          <Tooltip>
            <TooltipTrigger>
              <Info className="w-4 h-4 text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent className="max-w-[200px]">
              How strongly stress spreads between systems. Higher = more cascading failures.
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="flex items-center gap-3">
          <Slider
            value={[alpha]}
            onValueChange={([v]) => setAlpha(v)}
            min={0}
            max={1}
            step={0.05}
            className="flex-1"
          />
          <span className="text-sm font-bold text-primary min-w-[40px] text-right">
            {alpha.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Beta */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-foreground">
            Shock Factor (β)
          </label>
          <Tooltip>
            <TooltipTrigger>
              <Info className="w-4 h-4 text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent className="max-w-[200px]">
              Random shock intensity. Higher = more surprise failures and extreme events.
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="flex items-center gap-3">
          <Slider
            value={[beta]}
            onValueChange={([v]) => setBeta(v)}
            min={0}
            max={1}
            step={0.05}
            className="flex-1"
          />
          <span className="text-sm font-bold text-primary min-w-[40px] text-right">
            {beta.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Run Button */}
      <motion.button
        className="bubbly-button w-full text-lg"
        onClick={() => onRun({ numSimulations: numSims, alpha, beta })}
        disabled={isRunning}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        {isRunning ? (
          <span className="flex items-center justify-center gap-2">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="inline-block"
            >
              ⏳
            </motion.span>
            Running...
          </span>
        ) : (
          "🚀 Run Simulation"
        )}
      </motion.button>

      {/* Model info */}
      <div className="rounded-xl bg-muted p-4 text-xs text-muted-foreground space-y-1">
        <p className="font-semibold text-foreground">📖 About this model</p>
        <p>
          Monte Carlo simulation with cascading failure propagation across 5
          interconnected city infrastructure systems. Inspired by AI-driven
          resilience modeling.
        </p>
      </div>
    </motion.div>
  );
};

export default SimulationControls;
