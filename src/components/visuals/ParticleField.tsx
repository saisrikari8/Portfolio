interface ParticleFieldProps {
  density?: "subtle" | "balanced";
}

const STATIC_NODES = [
  { x: "8%", y: "18%", size: 2, color: "bg-[#C65D3B]/45" },
  { x: "22%", y: "74%", size: 1.5, color: "bg-[#2E4F3E]/45" },
  { x: "38%", y: "12%", size: 1.5, color: "bg-[#D97736]/40" },
  { x: "54%", y: "86%", size: 2, color: "bg-[#8B6240]/45" },
  { x: "71%", y: "22%", size: 2, color: "bg-[#C65D3B]/45" },
  { x: "86%", y: "64%", size: 1.5, color: "bg-[#2E4F3E]/45" },
];

export default function ParticleField({ density = "subtle" }: ParticleFieldProps) {
  const nodes = density === "subtle" ? STATIC_NODES.slice(0, 4) : STATIC_NODES;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {nodes.map((node, idx) => (
        <span
          key={idx}
          style={{
            left: node.x,
            top: node.y,
            width: `${node.size * 2}px`,
            height: `${node.size * 2}px`,
          }}
          className={`absolute rounded-full ${node.color}`}
        />
      ))}
    </div>
  );
}
