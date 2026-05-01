function Card({ image, title, description }) {
  return (
    <article className="card">
      <img src={image} alt={title} className="card-image" />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default Card
