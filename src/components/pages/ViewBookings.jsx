import { useEffect, useState } from "react";

function ViewBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/reservations")
      .then(res => res.json())
      .then(data => setBookings(data));
  }, []);

  return (
    <div>
      <h2>All Bookings</h2>

      {bookings.map((b, index) => (
        <div key={index}>
          <p>{b.name} | {b.date} | {b.time} | {b.guests}</p>
        </div>
      ))}
    </div>
  );
}

export default ViewBookings;