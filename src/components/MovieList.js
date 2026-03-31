import MovieCard from "./MovieCard";

function MovieList({ movies, addBooking, bookings }) {
  return (
    <div>
      <h2 style={{ color: "white", borderLeft: "4px solid #ff4444", paddingLeft: "12px", marginBottom: "16px" }}>
        🎥 Now Showing
      </h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "16px"
      }}>
        {movies.map((movie, index) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            addBooking={addBooking}
            bookings={bookings}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default MovieList;