import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { useState } from "react";

interface Props {
  report: string;
}

const ReportPanel = ({ report }: Props) => {
  const [showReport, setShowReport] = useState(false);

  const downloadReport = () => {
    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `city-resilience-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      className="bubbly-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <h3 className="text-lg font-bold font-display text-foreground mb-4">
        📄 Simulation Report
      </h3>

      <div className="flex gap-3">
        <motion.button
          className="bubbly-button flex items-center gap-2 text-sm"
          onClick={downloadReport}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <Download className="w-4 h-4" />
          Download Report
        </motion.button>

        <motion.button
          className="rounded-xl px-4 py-2 font-bold text-sm bg-muted text-foreground flex items-center gap-2 border border-border"
          onClick={() => setShowReport(!showReport)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          style={{ fontFamily: "var(--font-display)" }}
        >
          <FileText className="w-4 h-4" />
          {showReport ? "Hide" : "View"} Report
        </motion.button>
      </div>

      {showReport && (
        <motion.pre
          className="mt-4 rounded-xl bg-muted p-4 text-xs text-muted-foreground overflow-auto max-h-64 font-mono whitespace-pre"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
        >
          {report}
        </motion.pre>
      )}
    </motion.div>
  );
};

export default ReportPanel;
