const colors = [
  "#1a1a2e", "#16213e", "#0f3460",
  "#1b1b2f", "#2c003e", "#1a0a2e",
  "#0d1b2a", "#1c1c1c"
];

function MovieCard({ movie, addBooking, bookings, index }) {
  const bg = colors[index % colors.length];
  const booked = bookings.find(b => b.id === movie.id);
  const quantity = booked ? booked.quantity : 0;

  return (
    <div style={{
      background: bg,
      border: "1px solid #333",
      borderRadius: "12px",
      padding: "16px",
      color: "white",
      transition: "transform 0.2s",
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
    >

      {/* Movie Icon */}
      <div style={{
        background: "rgba(255,255,255,0.07)",
        borderRadius: "8px",
        height: "120px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "40px",
        marginBottom: "12px",
      }}>
        🎬
      </div>

      {/* Title */}
      <h3 style={{ margin: "0 0 6px", fontSize: "15px" }}>{movie.title}</h3>

      {/* Tags */}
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

      {/* Rating */}
      <p style={{ color: "#FFD700", margin: "0 0 10px", fontSize: "13px" }}>
        ⭐ {movie.rating} / 5
      </p>

      {/* Ticket Count — below rating */}
      <p style={{ 
        color: "#aaa", 
        fontSize: "13px", 
        margin: "0 0 12px" 
      }}>
        🎟️ Tickets Booked: <strong style={{ color: "white" }}>{quantity}</strong>
      </p>

      {/* Price and Buy Now */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#4caf50", fontWeight: "bold", fontSize: "16px" }}>
          ₹{movie.price}
        </span>
        <button
          onClick={() => addBooking({ ...movie, action: "add" })}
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
          Buy Now
        </button>
      </div>

    </div>
  );
}

export default MovieCard;