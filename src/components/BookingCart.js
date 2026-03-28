function BookingCart({ bookings, removeBooking }) {
  const totalAmount = bookings.reduce((sum, movie) => sum + movie.price, 0);

  return (
    <div
      style={{
        background: "#1a1a1a",
        border: "1px solid #333",
        borderRadius: "12px",
        padding: "20px",
        color: "white",
        position: "sticky",
        top: "20px",
      }}
    >
      <h2
        style={{
          margin: "0 0 16px",
          color: "#ff4444",
          borderBottom: "1px solid #333",
          paddingBottom: "10px",
        }}
      >
        🛒 Your Bookings
      </h2>

      {bookings.length === 0 ? (
        <div style={{ textAlign: "center", padding: "30px 0", color: "#666" }}>
          <p style={{ fontSize: "30px" }}>🎟️</p>
          <p>No tickets booked yet!</p>
        </div>
      ) : (
        bookings.map((movie, index) => (
          <div
            key={index}
            style={{
              background: "#252525",
              borderRadius: "8px",
              padding: "10px 12px",
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <p style={{ margin: 0, fontSize: "13px", fontWeight: "bold" }}>
                {movie.title}
              </p>
              <p style={{ margin: 0, color: "#4caf50", fontSize: "13px" }}>
                ₹{movie.price}
              </p>
            </div>
            <button
              onClick={() => removeBooking(index)}
              style={{
                background: "transparent",
                border: "1px solid #ff4444",
                color: "#ff4444",
                borderRadius: "50%",
                width: "26px",
                height: "26px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              ✕
            </button>
          </div>
        ))
      )}

      <div
        style={{
          borderTop: "1px solid #333",
          paddingTop: "14px",
          marginTop: "10px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "14px",
          }}
        >
          <span style={{ color: "#aaa" }}>Total Tickets:</span>
          <span style={{ fontWeight: "bold" }}>{bookings.length}</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "16px",
          }}
        >
          <span style={{ color: "#aaa" }}>Total Amount:</span>
          <span
            style={{ color: "#4caf50", fontWeight: "bold", fontSize: "18px" }}
          >
            ₹{totalAmount}
          </span>
        </div>
        {bookings.length > 0 && (
          <button
            style={{
              width: "100%",
              background: "linear-gradient(135deg, #4caf50, #2e7d32)",
              color: "white",
              border: "none",
              padding: "12px",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            ✅ Confirm Booking
          </button>
        )}
      </div>
    </div>
  );
}

export default BookingCart;
