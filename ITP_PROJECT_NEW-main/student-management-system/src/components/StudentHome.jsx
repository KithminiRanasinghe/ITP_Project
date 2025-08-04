import React from "react";

const StudentHome = () => {
  return (
    <div 
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Video Section */}
      <div 
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "50vh",
        }}
      >
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source 
            src="home.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Cards Section */}
      <div 
        style={{
          paddingTop: "55vh",
          paddingBottom: "100px",
          textAlign: "center",
          zIndex: 1,
        }}
      >
<div 
  style={{
    backgroundImage: "url('/gradient_1.jpg')", 
    backgroundSize: "cover",
    backgroundPosition: "center",
    textAlign: "center",
    padding: "50px 0",
  }}
>
  <h1 
    style={{
      fontSize: "2.5em", 
      marginBottom: "20px",
      color:"white",
    }}
  >
    WHO WE ARE <br></br> ZINETH ONLINE PLATFORM
  </h1>
  <p 
    style={{
      fontSize: "1.5em", 
      color:"white",
    }}
  >
    ZINETH LMS is an advanced education platform that offers courses and tutorials, <br></br>video lessons, student and teacher dashboards, and curriculum management.
  </p>
</div>


        <div 
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            marginTop: "20px",
          }}
        >
          {/* First Card */}
          <div 
          style={{
            minWidth: "300px",
            height: "400px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/pexels-anastasiya-gepp-654466-1462630.jpg')", // Add background image URL here
            backgroundSize: "cover",
            backgroundPosition: "center",
            }}
          >
            <h2 style={{ fontSize: "3.5em", marginBottom: "20px",color:"white" }}>EDUCATION FIRST</h2>
            <p style={{ fontSize: "1.5em", textAlign: "center",color:"white" }}>
              Children excelled top ranks in island or district don't need special teachers. But ordinary children should be guided by best teachers to enter the university as well as to pass the exam.
            </p>
          </div>

          {/* Second Card */}
          <div 
          style={{
            minWidth: "300px",
            height: "400px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/pexels-olly-3762800.jpg')", // Add background image URL here
            backgroundSize: "cover",
            backgroundPosition: "center",
            }}
          >
            <h2 style={{ fontSize: "3.5em", marginBottom: "20px",color:"white"  }}>INSPIRING FUTURE LEADERS</h2>
            <p style={{ fontSize: "1.5em", textAlign: "center",color:"white"  }}>
              Every child has the potential to become a future leader. With the right education and guidance, we can empower our students to achieve their dreams and make a positive impact on the world.
            </p>
          </div>

          {/* Third Card */}
          <div 
            style={{
              minWidth: "300px",
              height: "400px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/pexels-fauxels-3184312.jpg')", // Add background image URL here
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h2 style={{ fontSize: "3.5em", marginBottom: "20px",color:"white"  }}>About us</h2>
            <p style={{ fontSize: "1.5em", textAlign: "center", color:"white" }}>
            Welcome to Zineth, Sri Lanka's premier educational institution for school students. We specialize in providing quality education to students in science and mathematics streams, meeting the knowledge and skill requirements for future success.
            </p>
          </div>

{/* Fourth Card */}
<div 
  style={{
    minWidth: "300px",
    height: "400px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/contact.jpg')", // Add background image URL here
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <h2 style={{ fontSize: "3.5em", marginBottom: "20px", zIndex: 1,color:"white" }}>Contact us</h2>

  <ul 
    style={{ 
      listStyleType: "disc", 
      textAlign: "center", 
      padding: "0",
      borderRadius: "8px",
      zIndex: 1,
    }}
  >
    <li style={{ fontSize: "1.5em", marginBottom: "10px", textAlign: "left",color:"white"}}>071-11222456</li>
    <li style={{ fontSize: "1.5em", marginBottom: "10px", textAlign: "left",color:"white" }}>zineth@gmail.com</li>
    <li style={{ fontSize: "1.5em", textAlign: "left",color:"white"}}>info@zineth.com</li>
  </ul>
</div>


        </div>
      </div>

      {/* Footer */}
      <div 
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          backgroundColor: "#333",
          color: "#fff",
          textAlign: "center",
          padding: "10px 0",
          zIndex: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {/* Social Media Icons */}
        <a href="#facebook" target="_blank" rel="noopener noreferrer">
          <i 
            className="fa fa-facebook fa-lg"
            style={{ color: "#fff" }}
          ></i>
        </a>
        <a href="#twitter" target="_blank" rel="noopener noreferrer">
          <i 
            className="fa fa-twitter fa-lg"
            style={{ color: "#fff" }}
          ></i>
        </a>
        <a href="#instagram" target="_blank" rel="noopener noreferrer">
          <i 
            className="fa fa-instagram fa-lg"
            style={{ color: "#fff" }}
          ></i>
        </a>
        
        <p style={{ margin: "0", paddingLeft: "20px" }}>© 2024 Student Home. All rights reserved.</p>
      </div>
    </div>
  );
};

export default StudentHome;
