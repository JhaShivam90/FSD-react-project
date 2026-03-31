import { useState } from "react";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import BookingCart from "./components/BookingCart";

function App() {
  const movies = [
    { id: 1, title: "Avengers: Endgame", price: 300, genre: "Action", rating: 4.8, duration: "3h 2m", lang: "English" },
    { id: 2, title: "Batman", price: 250, genre: "Action", rating: 4.5, duration: "2h 56m", lang: "English" },
    { id: 3, title: "Jawan", price: 200, genre: "Thriller", rating: 4.7, duration: "2h 49m", lang: "Hindi" },
    { id: 4, title: "Inception", price: 280, genre: "Sci-Fi", rating: 4.9, duration: "2h 28m", lang: "English" },
    { id: 5, title: "RRR", price: 180, genre: "Drama", rating: 4.6, duration: "3h 7m", lang: "Telugu" },
    { id: 6, title: "KGF Chapter 2", price: 220, genre: "Action", rating: 4.5, duration: "2h 48m", lang: "Kannada" },
    { id: 7, title: "Pathaan", price: 200, genre: "Action", rating: 4.3, duration: "2h 26m", lang: "Hindi" },
    { id: 8, title: "Spider-Man", price: 260, genre: "Sci-Fi", rating: 4.7, duration: "2h 28m", lang: "English" },
  ];

  const [bookings, setBookings] = useState([]);

  function addBooking(movie) {
    const exists = bookings.find(b => b.id === movie.id);
    if (movie.action === "remove") {
      if (!exists || exists.quantity === 0) return;
      if (exists.quantity === 1) {
        setBookings(bookings.filter(b => b.id !== movie.id));
      } else {
        setBookings(bookings.map(b =>
          b.id === movie.id ? { ...b, quantity: b.quantity - 1 } : b
        ));
      }
    } else {
      if (exists) {
        if (exists.quantity >= 10) return;
        setBookings(bookings.map(b =>
          b.id === movie.id ? { ...b, quantity: b.quantity + 1 } : b
        ));
      } else {
        setBookings([...bookings, { ...movie, quantity: 1 }]);
      }
    }
  }

  function removeBooking(id) {
    const exists = bookings.find(b => b.id === id);
    if (exists.quantity > 1) {
      setBookings(bookings.map(b =>
        b.id === id ? { ...b, quantity: b.quantity - 1 } : b
      ));
    } else {
      setBookings(bookings.filter(b => b.id !== id));
    }
  }

  const totalTickets = bookings.reduce((sum, b) => sum + b.quantity, 0);

  return (
    <div style={{ background: "#0f0f0f", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <Header totalTickets={totalTickets} />
      <div style={{ display: "flex", gap: "20px", padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ flex: 3 }}>
          <MovieList movies={movies} addBooking={addBooking} bookings={bookings} />
        </div>
        <div style={{ flex: 1 }}>
          <BookingCart bookings={bookings} removeBooking={removeBooking} />
        </div>
      </div>
    </div>
  );
}

export default App;