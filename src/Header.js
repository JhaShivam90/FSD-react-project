function Header({ totalTickets }) {
  return (
    <div style={{ background: "#222", color: "white", padding: "15px" }}>
      <h2>BookMyShow Clone</h2>
      <p>Total Tickets: {totalTickets}</p>
    </div>
  );
}

export default Header;
