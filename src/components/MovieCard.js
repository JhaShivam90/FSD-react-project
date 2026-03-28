const colors = [
  "#1a1a2e", "#16213e", "#0f3460",
  "#1b1b2f", "#2c003e", "#1a0a2e",
  "#0d1b2a", "#1c1c1c"
];

function MovieCard({ movie, addBooking, index }) {
  const bg = colors[index % colors.length];

  return (
    <div style={{
      background: bg,
      border: "1px solid #333",
      borderRadius: "12px",
      padding: "16px",
      color: "white",
      transition: "transform 0.2s",
      cursor: "pointer"
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
    >
      <div style={{
        background: "rgba(255,255,255,0.07)",
        borderRadius: "8px",
        height: "120px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "40px",
        marginBottom: "12px"
      }}>
        🎬
      </div>

      <h3 style={{ margin: "0 0 6px", fontSize: "15px" }}>{movie.title}</h3>

      <div style={{ display: "flex", gap: "6px", marginBottom: "8px", flexWrap: "wrap" }}>
        <span style={{ background: "#ff4444", padding: "2px 8px", borderRadius: "10px", fontSize: "11px" }}>
          {movie.genre}
        </span>
        <span style={{ background: "#333", padding: "2px 8px", borderRadius: "10px", fontSize: "11px" }}>
          {movie.lang}
        </span>
        <span style={{ background: "#333", padding: "2px 8px", borderRadius: "10px", fontSize: "11px" }}>
          ⏱ {movie.duration}
        </span>
      </div>

      <p style={{ color: "#FFD700", margin: "0 0 8px", fontSize: "13px" }}>
        ⭐ {movie.rating} / 5
      </p>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#4caf50", fontWeight: "bold", fontSize: "16px" }}>
          ₹{movie.price}
        </span>
        <button
          onClick={() => addBooking(movie)}
          style={{
            background: "linear-gradient(135deg, #cc0000, #ff4444)",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "13px"
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default MovieCard;