import { useNavigate } from 'react-router-dom'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <h1>AKILNILA B</h1>
      <p className="subtitle">Web Developer | UI/UX Designer</p>

      <div className="home-buttons">
        <button onClick={() => navigate('/projects')}>View Projects</button>
        <a href="/resume.pdf" target="_blank" rel="noreferrer">
          <button>View Resume</button>
        </a>
      </div>

      <div className="social-icons">
        <a href="https://github.com/Akilnila" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
        <a href="https://linkedin.com/in/b-akilnila" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
        <a href="mailto:akilnila17@gmail.com">
          <MdEmail />
        </a>
      </div>
    </div>
  )
}

export default Home