import Banner from './Banner.jsx'
import Card from './Card.jsx'
import Button from './Button.jsx'
import Testimonial from './Testimonial.jsx'
import Footer from './Footer.jsx'

function Greeting() {
  return (
    <>
      <h1>Hello World!</h1>
      <Banner />

      <section className="cards-grid">
        <Card
          image="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80"
          title="Web Development Service"
          description="Modern and responsive websites for your business."
        />
        <Card
          image="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=600&q=80"
          title="Digital Marketing"
          description="Grow your brand with targeted online campaigns."
        />
      </section>

      <section className="button-group">
        <Button text="Primary Medium" variant="primary" size="medium" />
        <Button text="Secondary Small" variant="secondary" size="small" />
        <Button text="Primary Large" variant="primary" size="large" />
      </section>

      <Testimonial
        quote="The service quality is amazing and the support team is very friendly."
        name="Jane Doe"
        photo="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80"
      />

      <Footer />
    </>
  )
}

export default Greeting
