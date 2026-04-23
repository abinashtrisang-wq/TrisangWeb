// Background.jsx
export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">

      {/* 🔥 RADIAL GLOW (Primary Brand Color) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(3,122,188,0.25),transparent_40%)]"></div>

      {/* 🔥 SECONDARY GLOW (Dark Teal) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(0,67,96,0.25),transparent_45%)]"></div>

      {/* 🔥 GRID LINES (Tech feel) */}
      <div className="absolute inset-0 
        bg-[linear-gradient(rgba(3,122,188,0.08)_1px,transparent_1px),
             linear-gradient(90deg,rgba(3,122,188,0.08)_1px,transparent_1px)] 
        bg-[size:50px_50px]">
      </div>

      {/* 🔥 VIGNETTE (edges darker for focus) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_60%,rgba(0,0,0,0.9))]"></div>

    </div>
  );
}