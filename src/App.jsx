import { About, Contact, Experience, Education, Hero, Navbar, Tech, Works, Footer, StarsCanvas } from "./components";

// Order: who I am → where I worked → what I studied → what I
// built → what I use → get in touch.
const App = () => (
  <div className="relative z-0 bg-primary overflow-x-clip">
    <Navbar />
    <Hero />
    <About />
    <Experience />
    <Education />
    <Works />
    <Tech />
    <div className="relative z-0">
      <Contact />
      <StarsCanvas />
    </div>
    <Footer />
  </div>
);

export default App;
