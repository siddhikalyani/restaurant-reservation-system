import ReservationForm from "./components/ReservationForm";
import ViewBookings from "./pages/ViewBookings";

function App() {
  return (
    <div>
      <h1>Restaurant Reservation</h1>

      <ReservationForm />
      <ViewBookings />  {/* 👈 ADD THIS */}
      
    </div>
  );
}

export default App;