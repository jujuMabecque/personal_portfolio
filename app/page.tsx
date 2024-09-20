import Hey from "./components/Hey"; // Adjust the path based on your actual structure
import Header from "./components/Header"
import Background from "./components/BackGround"
import ScrollProgress from "./components/ScrollProgress"
import ProjectTitle from "./components/ProjectTitle"
import ProjectsSection from "./components/ProjectsSection"
import CardRow from "./components/CardRow"
import Formation from "./components/Formation"
import Contact from "./components/Contact"

export default function Home() {
  return (
    <div>
      <Background />
      <Hey /> 
      <Header />
      <ScrollProgress />
      
        <ProjectTitle text="Projects" />
        <ProjectsSection />
      
      
        <CardRow />
      
      
        <Formation />
      
      
        <Contact />
      
      
    </div>
  );
}
