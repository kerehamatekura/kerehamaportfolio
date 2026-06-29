
import './App.css'
import photo1 from './assets/kabout1.jpg'
import photo2 from './assets/kabout2.jpg'
import photo3 from './assets/kabout3.jpg'
import photo4 from './assets/kabout4.jpg'
import photokstorage from './assets/kstorage.png'
import photokerehamanz from './assets/kerehamanz.png'
import phototmom from './assets/tmom.png'
import bbnzCert from './assets/bbnzcert.pdf'
import svasum from './assets/svasum.pdf'
import svalogo from './assets/svalogo.png'
import bbnzlogo from './assets/bbnzlogo.png'
const portfolioLink = 'https://portfolio.kerehama.nz'
const contactLink = 'https://kerehama.nz/#connect'
function App() {
  return (
    <>
      <section className="hero"> {/* this is the hero section of the website */}
        <div className="hero-text">
          <h1>KEREHAMA ANDREWS</h1> {/* this my name :) */}
         
          <p>Student | Developer</p> {/* this will be tagline typa thing */}
        </div>
          <div className="hero-buttons"> {/* buttons for hero */}
            <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
My Projects :)</button> {/* to projects #projects */}
            <button className="btn btn-secondary" onClick={() => document.getElementById('awards').scrollIntoView({ behavior: 'smooth' })}>
My Awards and Achievements!</button> {/* to awards #awards */}
          </div>
      </section> {/* hero section of the website ends here */}

      <section className="about"> {/* this is the about section of the website */}
        <h2>Who am I?</h2>
        <p>My name is Kerehama, I have lived in Tauranga for most of my life and I have grown up learning to code from my dad Stephen Andrews. As well as coding I play and referee basketball under Tauranga City Basketball. I also play for Te Maru o Mauao who are a club who plays in the National Māori Basketball Tournament. I also have played in the very well known HoopNations Classic 2025 which is a massive basketball tournament  with over 200 participating teams. I also play in the local Pinoy Basketball League. </p>
        <div className="about-photos"> {/* photos for about */}
          <img src={photo1} alt="Run" /> 
          <img src={photo2} alt="Basketball" /> 
          <img src={photo3} alt="Aus" /> 
          <img src={photo4} alt="Basketball" /> 
          </div>

      </section>

      <section className="projects" id="projects"> {/* this is the projects section of the website */}
        <h2>My Projects!</h2>
        <div className="project-cards"> {/* ma projectss */}
          <div className="project-card">
             <a href="https://storage.kerehama.nz" target="_blank" rel="noopener noreferrer">
            <img src={photokstorage} alt="Storage" />
           
            <h3>Kerehama Storage</h3>
            <p>This is a side project I made for my house where anyone of my family members can locate items in our storage room using a search feature or qr code it also has a check in/out feature that lets us keep track of where everything is!</p>
            </a>
          </div>
        
          <div className="project-card">
            <a href="https://kerehama.nz" target="_blank" rel="noopener noreferrer">
            <img src={photokerehamanz} alt="kerehama.nz" />
            <h3>kerehama.nz</h3>
            <p>This is the domain that I host all of my projects on. It has my main home site at the landing page and a portfolio site at portfolio.kerehama.nz, These sites were made using AI to make the creation more productive and efficient but they are still my own work. This site that you are currently on was made fully by me no AI writing the code just me. </p>
            </a>
          </div>

          <div className="project-card">
            <a href="https://www.temaruomauao.basketball/" target="_blank" rel="noopener noreferrer">
            <img src={phototmom} alt="tmom" />
            <h3>Te Maru o Mauao Māori Basketball</h3>
            <p>This is a site I was commissioned to make complete with forms to register and information etc</p>
            </a>
          </div>


        </div>
      </section>

      <section className="awards" id="awards"> {/* this is the awards section of the website */} 
<h2>My Awards and Achievements!</h2>
        <div className="awards-cards"> {/* ma awards */}
         
          <div className="awards-card">
           <img src={svalogo} alt="Student Volunteer Army" />
           <div className="awards-text">
            <h3>500+ Hours of Service - SVA</h3>
            <p>Awarded the 3 badges for service with the SVA, 80 hours, 250 hours and 500 hours.</p>
            <a href={svasum} target="_blank" rel="noopener noreferrer">Summary of Service →</a>
            </div>
          </div>
           <div className="awards-card">
            <img src={bbnzlogo} alt="Basketball New Zealand" />
            <div className="awards-text">
            <h3>BBNZ Level 1 Referee Official</h3>
            <p>Completing my level one Referee Qualification with Basketball New Zealand.</p>
            <a href={bbnzCert} target="_blank" rel="noopener noreferrer">Qualification →</a>
           </div>
           </div>
        </div>
          
      </section>

      <section className="closing"> {/* this is the end section of the website */}
      <h2>This must mean goodbye :(</h2>
      <p>Sadly that is it for this site. But don’t worry! I have a lot more for you to see if you would like! Maybe you can go have a look at my sites shown in the project page or you can go to my personal official portfolio (I did use a bit of AI here and there for my other projects but not for this one!) Your choice! If you have any suggestions or constructive criticism click below to contact me or to go have a look at my portfolio!</p>
      <div className="closing-buttons"> {/* buttons for closing */}
        <a href={portfolioLink} className="btn btn-primary" target="_blank" rel="noopener noreferrer">My very cool portfolio!</a>
        <a href={contactLink} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">My contact details!</a>
      </div>
    </section>
    </>

    
  )
}

export default App
