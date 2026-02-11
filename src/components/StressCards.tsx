import { motion } from "framer-motion";
import type { SystemStress } from "@/lib/simulation";

interface Props {
  stresses: SystemStress[];
}

const getBarColor = (stress: number) => {
  if (stress < 0.4) return "gradient-success";
  if (stress < 0.65) return "gradient-warning";
  return "gradient-danger";
};

const StressCards = ({ stresses }: Props) => {
  return (
    <motion.div
      className="bubbly-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-lg font-bold font-display text-foreground mb-4">
        Average Stress per System
      </h3>

      <div className="space-y-4">
        {stresses.map((sys, i) => (
          <motion.div
            key={sys.name}
            className="space-y-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-foreground">
                {sys.emoji} {sys.name}
              </span>
              <span className="font-bold text-muted-foreground">
                {(sys.avgStress * 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
              <motion.div
                className={`stress-bar h-full ${getBarColor(sys.avgStress)}`}
                initial={{ width: 0 }}
                animate={{ width: `${sys.avgStress * 100}%` }}
                transition={{
                  duration: 1,
                  delay: 0.4 + i * 0.1,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StressCards;
