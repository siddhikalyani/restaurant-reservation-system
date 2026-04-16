import { useState } from "react";

function ReservationForm() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    guests: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input type="date" name="date" onChange={handleChange} required />
      <input type="time" name="time" onChange={handleChange} required />
      <input name="guests" placeholder="Guests" onChange={handleChange} required />
      <button type="submit">Reserve</button>
    </form>
  );
}

export default ReservationForm;