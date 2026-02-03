const doctors = [
  {
    name: "Dr. Ananya Rao",
    specialty: "General Physician",
    image: "/doctors/doctor1.jpg",
  },
  {
    name: "Dr. Rajesh Kumar",
    specialty: "Cardiologist",
    image: "/doctors/doctor2.jpg",
  },
  {
    name: "Dr. Sneha Patel",
    specialty: "Pediatrician",
    image: "/doctors/doctor3.jpg",
  },
  {
    name: "Dr. Vikram Singh",
    specialty: "Orthopedic Surgeon",
    image: "/doctors/doctor4.jpg",
  },
];

export default function Doctors() {
  return (
    <section className="doctors" id="doctors">
      <h2>Our Doctors</h2>

      <div className="doctor-grid">
        {doctors.map((doc, index) => (
          <div className="doctor-card" key={index}>
            <img src={doc.image} alt={doc.name} />
            <h3>{doc.name}</h3>
            <p>{doc.specialty}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
