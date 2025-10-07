import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import HomePage from "./HomePage";
import PageDetailWrapper from "./PageDetailWrapper";
import ContactForm from "./ContactForm";
import ProjectsList from "./ProjectList";
import ProjectDetailWrapper from "./ProjectDetailWrapper";
import ArticleDetailWrapper from "./ArticleDetailWrapper";
import About from "./About";
import Skills from "./Skills";
import Blog from "./Blog";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/page/:id" element={<PageDetailWrapper />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<ProjectsList />} />
        <Route path="/project/:id" element={<ProjectDetailWrapper />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/blog" element={<Blog />} /> {/* keep only one */}
        <Route path="/article/:id" element={<ArticleDetailWrapper />} />
        <Route path="/contact" element={<ContactForm />} />
      </Routes>
    </Router>
  );
}

export default App;
