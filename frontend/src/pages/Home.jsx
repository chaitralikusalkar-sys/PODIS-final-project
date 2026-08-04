import { Link } from "react-router-dom";
import "../styles/Home.css";


function Home() {

  return (

    <div className="home-page">


      {/* Hero Section */}

      <section className="hero-section">


        <h1>
          Welcome to PODIS
        </h1>


        <p>
          PODIS (Personal Offline Document Information System) helps you
          securely manage, organize, upload, and search your documents in one
          place.
        </p>


        <div className="hero-buttons">


          <Link 
            to="/login"
            className="login-btn"
          >
            Login
          </Link>


          <Link
            to="/register"
            className="register-btn"
          >
            Register
          </Link>


        </div>


      </section>




      {/* Features Section */}


      <section className="features-section">


        <h2>
          Key Features
        </h2>



        <div className="feature-container">


          <div className="feature-card">


            <h3>
              📁 Document Management
            </h3>


            <p>
              Upload, organize, and manage all your important documents in one
              secure location.
            </p>


          </div>





          <div className="feature-card">


            <h3>
              🔒 Secure Storage
            </h3>


            <p>
              Keep your files safe with secure offline storage and controlled
              access.
            </p>


          </div>





          <div className="feature-card">


            <h3>
              🔍 Fast Search
            </h3>


            <p>
              Quickly find documents using powerful search functionality.
            </p>


          </div>



        </div>


      </section>


    </div>

  );

}


export default Home;