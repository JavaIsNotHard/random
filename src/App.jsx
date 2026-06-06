import { content } from "./content";
import FloatingHearts from "./components/FloatingHearts";
import Letter from "./components/Letter";

export default function App() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <FloatingHearts />
      <main
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "3rem 1.5rem",
          background: "linear-gradient(160deg, #3D1A24 0%, #6B2040 50%, #8B1A4A 100%)",
        }}
      >
        <Letter
          name={content.name}
          date={content.date}
          greeting={content.greeting}
          paragraphs={content.letter}
          closing={content.closing}
          signature={content.signature}
        />
      </main>
    </div>
  );
}
