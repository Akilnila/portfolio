import { FaGithub, FaLinkedin, FaWhatsapp, FaPhone } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

function Contact() {
  return (
    <div className="contact">
      <h2>Contact Me</h2>
       <p className="contact-intro">
        I'm open to opportunities, collaborations, or just a conversation. Reach out!
      </p>

      <div className="contact-links">
        <a href="mailto:akilnila17@gmail.com"><MdEmail /> akilnila17@gmail.com</a>
        <a href="tel:+919942311425"><FaPhone /> +91 9942311425</a>
        <a href="https://wa.me/919942311425" target="_blank" rel="noreferrer">
          <FaWhatsapp /> WhatsApp Me
        </a>
        <a href="https://github.com/Akilnila" target="_blank" rel="noreferrer">
          <FaGithub /> GitHub
        </a>
        <a href="https://linkedin.com/in/b-akilnila" target="_blank" rel="noreferrer">
          <FaLinkedin /> LinkedIn
        </a>
      </div>
    </div>
  )
}

export default Contact