import { motion } from "framer-motion";

export default function Letter({ name, date, greeting, paragraphs, closing, signature }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      style={{
        maxWidth: "680px",
        width: "100%",
        background: "linear-gradient(135deg, #fffdf9 0%, #fff5e8 100%)",
        borderRadius: "16px",
        padding: "clamp(2rem, 6vw, 4rem)",
        boxShadow: "0 8px 60px rgba(0,0,0,0.35), 0 1px 0 rgba(201,149,106,0.3) inset",
        border: "1px solid rgba(201,149,106,0.25)",
        position: "relative",
      }}
    >
      {/* Corner flourishes */}
      {["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"].map((pos, i) => (
        <span
          key={i}
          className={`absolute ${pos} font-script`}
          style={{ color: "#C9956A", fontSize: "1.4rem", opacity: 0.45, lineHeight: 1 }}
          aria-hidden="true"
        >
          ❧
        </span>
      ))}

      {/* Date */}
      <p
        className="font-body text-sm text-right mb-8"
        style={{ color: "#C9956A", letterSpacing: "0.05em" }}
      >
        {date}
      </p>

      {/* Greeting */}
      <p
        className="font-script text-2xl mb-8"
        style={{ color: "#8B1A4A" }}
      >
        {greeting}
      </p>

      {/* Body */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {paragraphs.map((text, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 + i * 0.2, ease: "easeOut" }}
            className="font-body"
            style={{ color: "#3D1A24", lineHeight: 2, fontSize: "1.05rem" }}
          >
            {text}
          </motion.p>
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 my-10">
        <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, #C9956A)" }} />
        <span style={{ color: "#C9956A" }}>♡</span>
        <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, #C9956A, transparent)" }} />
      </div>

      {/* Closing */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <p className="font-body mb-1" style={{ color: "#3D1A24" }}>{closing}</p>
        <p className="font-script text-3xl" style={{ color: "#8B1A4A" }}>{signature}</p>
      </motion.div>
    </motion.div>
  );
}
