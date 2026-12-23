import { lazy, Suspense } from "react";

import { About, Contact, Experience, Education, Hero, Navbar, Tech, Works, Footer } from "./components";
import WhenVisible from "./components/canvas/WhenVisible";

const StarsCanvas = lazy(() => import("./components/canvas/Stars"));

// Order: who I am → where I worked → what I studied → what I
// built → what I use → get in touch.
const App = () => (
  <div className="relative z-0 overflow-x-clip">
    <div className="studio fixed inset-0 -z-10" aria-hidden="true" />
    <Navbar />
    <Hero />
    <About />
    <Experience />
    <Education />
    <Works />
    <Tech />
    <div className="relative z-0">
      <Contact />
      <WhenVisible className="absolute inset-0 z-[-1]">
        {(visible) => (
          <Suspense fallback={null}>
            <StarsCanvas visible={visible} />
          </Suspense>
        )}
      </WhenVisible>
    </div>
    <Footer />
  </div>
);

export default App;
