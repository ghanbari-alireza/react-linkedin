export interface Testimonial {
  image: string
  text: string
  name: string
  position: string
  company: string
}

const testimonials: Testimonial[] = [
  {
    image: "images/testimonials/tiger1.jpg",
    text: "Simba is a brilliant developer. His attention to detail and ability to turn ideas into production-ready solutions is unmatched.",
    name: "Sarah Lee",
    position: "Senior Engineer",
    company: "Amazon",
  },
  {
    image: "images/testimonials/puma1.jpg",
    text: "His design and coding skills are top-notch. I truly enjoyed working with him on our mobile app project.",
    name: "James Kim",
    position: "Product Manager",
    company: "Google",
  },
  {
    image: "images/testimonials/eagle2.jpg",
    text: "Simba is one of the most reliable engineers I’ve worked with. He delivers clean, scalable code every time.",
    name: "Emily Zhang",
    position: "Tech Lead",
    company: "Meta",
  },
]

export default testimonials
