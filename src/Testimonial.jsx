function Testimonial({ quote, name, photo }) {
  return (
    <section className="testimonial">
      <img src={photo} alt={name} className="testimonial-photo" />
      <blockquote>"{quote}"</blockquote>
      <p>- {name}</p>
    </section>
  )
}

export default Testimonial
