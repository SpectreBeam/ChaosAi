import { motion } from "framer-motion";
import type { ExtremeEvent } from "@/lib/simulation";

interface Props {
  events: ExtremeEvent[];
}

const medals = ["🥇", "🥈", "🥉"];

const ExtremeEvents = ({ events }: Props) => {
  return (
    <motion.div
      className="bubbly-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="text-lg font-bold font-display text-foreground mb-4">
        💥 Top 3 Extreme Events
      </h3>

      <div className="space-y-3">
        {events.map((event, i) => (
          <motion.div
            key={i}
            className="rounded-xl bg-muted p-4 space-y-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.15, type: "spring" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-foreground">
                {medals[i]} Event #{i + 1}
              </span>
              <span
                className={`text-xs font-bold px-2 py-1 rounded-full ${
                  event.severity > 0.7
                    ? "bg-destructive/10 text-destructive"
                    : event.severity > 0.5
                    ? "bg-accent/30 text-accent-foreground"
                    : "bg-secondary/30 text-secondary-foreground"
                }`}
              >
                Severity: {(event.severity * 100).toFixed(0)}%
              </span>
            </div>
            <div className="grid grid-cols-1 gap-1">
              {event.systems.slice(0, 3).map((sys, j) => (
                <div
                  key={j}
                  className="flex items-center justify-between text-xs text-muted-foreground"
                >
                  <span>{sys}</span>
                  <span className="font-bold">
                    {(event.stressLevels[j] * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ExtremeEvents;
