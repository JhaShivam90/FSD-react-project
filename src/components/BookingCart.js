function BookingCart({ bookings, removeBooking }) {
  const totalAmount = bookings.reduce((sum, b) => sum + b.price * b.quantity, 0);
  const totalTickets = bookings.reduce((sum, b) => sum + b.quantity, 0);

  return (
    <div style={{
      background: "#1a1a1a",
      border: "1px solid #333",
      borderRadius: "12px",
      padding: "20px",
      color: "white",
      position: "sticky",
      top: "20px"
    }}>
      <h2 style={{ margin: "0 0 16px", color: "#ff4444", borderBottom: "1px solid #333", paddingBottom: "10px" }}>
        🛒 Your Bookings
      </h2>

      {bookings.length === 0 ? (
        <div style={{ textAlign: "center", padding: "30px 0", color: "#666" }}>
          <p style={{ fontSize: "30px" }}>🎟️</p>
          <p>No tickets booked yet!</p>
        </div>
      ) : (
        bookings.map((movie) => (
          <div key={movie.id} style={{
            background: "#252525",
            borderRadius: "8px",
            padding: "10px 12px",
            marginBottom: "10px",
            border: "1px solid #333"
          }}>

            {/* Movie Name + Remove button */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <p style={{ margin: 0, fontSize: "13px", fontWeight: "bold" }}>
                🎬 {movie.title}
              </p>
              <button
                onClick={() => removeBooking(movie.id)}
                style={{
                  background: "transparent",
                  border: "1px solid #ff4444",
                  color: "#ff4444",
                  borderRadius: "50%",
                  width: "26px",
                  height: "26px",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >✕</button>
            </div>

            {/* Ticket count box */}
            <div style={{
              background: "#1a1a1a",
              borderRadius: "8px",
              padding: "8px 12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "6px"
            }}>
              <span style={{ color: "#aaa", fontSize: "12px" }}>🎟️ Tickets</span>
              <span style={{
                background: "#ff4444",
                color: "white",
                borderRadius: "20px",
                padding: "2px 12px",
                fontWeight: "bold",
                fontSize: "14px"
              }}>
                {movie.quantity}
              </span>
            </div>

            {/* Price per ticket */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "4px"
            }}>
              <span style={{ color: "#aaa", fontSize: "12px" }}>
                ₹{movie.price} × {movie.quantity}
              </span>
              <span style={{ color: "#4caf50", fontWeight: "bold", fontSize: "14px" }}>
                ₹{movie.price * movie.quantity}
              </span>
            </div>

          </div>
        ))
      )}

      {/* Total Section */}
      <div style={{ borderTop: "1px solid #333", paddingTop: "14px", marginTop: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <span style={{ color: "#aaa" }}>Total Tickets:</span>
          <span style={{ fontWeight: "bold" }}>{totalTickets}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
          <span style={{ color: "#aaa" }}>Total Amount:</span>
          <span style={{ color: "#4caf50", fontWeight: "bold", fontSize: "18px" }}>₹{totalAmount}</span>
        </div>
        {bookings.length > 0 && (
          <button style={{
            width: "100%",
            background: "linear-gradient(135deg, #4caf50, #2e7d32)",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "15px",
            cursor: "pointer"
          }}>
            ✅ Confirm Booking
          </button>
        )}
      </div>
    </div>
  );
}

export default BookingCart;