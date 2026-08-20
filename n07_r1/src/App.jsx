//App.jsx-->
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  const navigate = useNavigate();

  const handleOnlineCoursesClick = () => {
    navigate("/courses");
  };
  const handleLoginClick = () => {
    navigate("/login");
  };

  return (
    <div className="App">
      <header>
        <h1>CareerPath Finder</h1>
        <nav>
          <button className="login-btn" onClick={handleLoginClick}>Login</button>
        </nav>
      </header>

      <section className="hero">
        <h2>Discover Your Career Path!</h2>
        <p>Take tests, explore your strengths, and find the right career options for you.</p>
        <button className="get-started-btn">Get Started</button>
      </section>

      <section className="features">
        <div className="feature online-courses" onClick={handleOnlineCoursesClick}>
          <h3>Online Courses</h3>
        </div>
        <div className="feature">
          <h3>Personality Tests</h3>
        </div>
        <div className="feature">
          <h3>Skill Evaluation</h3>
        </div>
        <div className="feature">
          <h3>Career Recommendations</h3>
        </div>
      </section>

      <footer>
        <p>&copy; 2025 CareerPath Finder | Built for students</p>
      </footer>
    </div>
  );
}

export default App;
