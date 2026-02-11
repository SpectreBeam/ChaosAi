import { motion } from "framer-motion";

interface Props {
  probability: number;
}

const CollapseGauge = ({ probability }: Props) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const filled = (probability / 100) * circumference;
  const color =
    probability < 30
      ? "hsl(var(--secondary))"
      : probability < 60
      ? "hsl(var(--accent))"
      : "hsl(var(--destructive))";

  const riskLabel =
    probability < 30 ? "Low Risk 🟢" : probability < 60 ? "Moderate ⚠️" : "High Risk 🔴";

  return (
    <motion.div
      className="bubbly-card flex flex-col items-center gap-3"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, type: "spring" }}
    >
      <h3 className="text-lg font-bold font-display text-foreground">
        Collapse Probability
      </h3>

      <div className="relative w-44 h-44">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - filled }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-3xl font-black font-display"
            style={{ color }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {probability}%
          </motion.span>
        </div>
      </div>

      <span className="text-sm font-semibold text-muted-foreground">
        {riskLabel}
      </span>
    </motion.div>
  );
};

export default CollapseGauge;
