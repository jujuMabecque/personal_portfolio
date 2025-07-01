import Hey from "./components/Hey"; // Adjust the path based on your actual structure
import Header from "./components/Header"
import Background from "./components/BackGround"
import ScrollProgress from "./components/ScrollProgress"
import ProjectTitle from "./components/ProjectTitle"
import ProjectsSection from "./components/ProjectsSection"
import CardRow from "./components/CardRow"
import Formation from "./components/Formation"
import Contact from "./components/Contact"
import Experience from "./components/ExperienceBar"
import ExperienceBar from "./components/ExperienceBar";

export default function Home() {
  return (
    <div className="wrapper">
      <div className="BackgroundLayer">
        <Background />
      </div>
      
      <Hey /> 
      <div className="HeaderContainer">
      <Header />
      </div>
      
      
      <ScrollProgress />

      <div className="ProjectSectionContainer">
        <ProjectTitle text="Projects" />
        <ProjectsSection />
      </div>
      
      <div className="experience-container">
        <ExperienceBar />
      </div>

      <div className="card-row-container">
        <CardRow />
      </div>

      <div className="formation-container">
        <Formation />
      </div>

      <div className="contact-container">
        <Contact />
      </div>
      
      
    </div>
  );
}
