function Header({ totalTickets }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #cc0000, #ff4444)",
      color: "white",
      padding: "16px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 4px 15px rgba(255,0,0,0.3)"
    }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "26px", letterSpacing: "1px" }}>
          🎬 BookMyShow
        </h1>
        <p style={{ margin: 0, fontSize: "12px", opacity: 0.85 }}>
          Book the best entertainment
        </p>
      </div>
      <div style={{
        background: "white",
        color: "#cc0000",
        padding: "10px 20px",
        borderRadius: "25px",
        fontWeight: "bold",
        fontSize: "15px"
      }}>
        🎟️ {totalTickets} Ticket{totalTickets !== 1 ? "s" : ""}
      </div>
    </div>
  );
}

export default Header;