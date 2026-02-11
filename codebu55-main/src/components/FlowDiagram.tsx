import { motion } from "framer-motion";

interface Props {
  isAnimating: boolean;
}

const nodes = [
  { id: "Climate", emoji: "🔥", x: 80, y: 40 },
  { id: "Traffic", emoji: "🚗", x: 220, y: 40 },
  { id: "Power", emoji: "⚡", x: 150, y: 120 },
  { id: "Water", emoji: "💧", x: 60, y: 200 },
  { id: "Hospital", emoji: "🏥", x: 240, y: 200 },
];

const edges = [
  { from: 0, to: 1 },
  { from: 0, to: 2 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 2, to: 4 },
  { from: 3, to: 4 },
];

const FlowDiagram = ({ isAnimating }: Props) => {
  return (
    <motion.div
      className="bubbly-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <h3 className="text-lg font-bold font-display text-foreground mb-2">
        🔗 System Dependencies
      </h3>
      <p className="text-xs text-muted-foreground mb-3">
        How stress cascades between city systems
      </p>

      <svg viewBox="0 0 320 260" className="w-full max-w-xs mx-auto">
        {/* Edges */}
        {edges.map((edge, i) => {
          const from = nodes[edge.from];
          const to = nodes[edge.to];
          return (
            <g key={i}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="hsl(var(--border))"
                strokeWidth="2"
              />
              {isAnimating && (
                <motion.circle
                  r="4"
                  fill="hsl(var(--primary))"
                  initial={{ opacity: 0 }}
                  animate={{
                    cx: [from.x, to.x],
                    cy: [from.y, to.y],
                    opacity: [1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.3,
                    repeat: Infinity,
                    repeatDelay: edges.length * 0.3,
                  }}
                />
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <g key={node.id}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="24"
              fill="hsl(var(--card))"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              animate={
                isAnimating
                  ? { scale: [1, 1.1, 1], strokeWidth: [2, 3, 2] }
                  : {}
              }
              transition={
                isAnimating
                  ? { duration: 2, delay: i * 0.2, repeat: Infinity }
                  : {}
              }
            />
            <text
              x={node.x}
              y={node.y + 5}
              textAnchor="middle"
              fontSize="18"
              className="select-none"
            >
              {node.emoji}
            </text>
            <text
              x={node.x}
              y={node.y + 42}
              textAnchor="middle"
              fontSize="9"
              fill="hsl(var(--muted-foreground))"
              fontFamily="var(--font-body)"
              fontWeight="600"
            >
              {node.id}
            </text>
          </g>
        ))}
      </svg>
    </motion.div>
  );
};

export default FlowDiagram;
