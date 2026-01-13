import Layout from '../Component/Layout';
import "../App.css";
import 'animate.css';
import React, { useState, useEffect } from 'react';

function Projetc() {
  const [projects, setProjects] = useState([]);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    fetch('https://my-portfolio-4122a-default-rtdb.firebaseio.com/projectdata.json')
      .then(res => res.json())
      .then(data => {
        if (data) {
          // ✅ Convert object to array
          const loadedProjects = Object.entries(data).map(([id, value]) => ({ id, ...value }));
          setProjects(loadedProjects.reverse()); // latest first
        } else {
          setProjects([]); // fallback
        }
      })
      .catch(err => {
        console.error("Error fetching projects:", err);
        setProjects([]);
      });
  }, []);

  // helper function: check if media is video
  const isVideo = (url) => {
    return url && url.match(/\.(mp4|webm|ogg)$/i);
  };

  return (
    <Layout>
      <div className="container-fluid bg-black py-5">
        <div className="container">
          <div className="text-white text-center text-3xl my_txt mb-5 about_main_upper">
            My <span className="project_txt">Projects</span>
          </div>

          <div className="row">
            {projects.map((item, index) => (
              <div key={item.id} className="col-md-4 col-sm-6 mb-4">
                <div
                  className={`project_main text-white animate__animated ${
                    hoveredIndex === index ? 'animate__pulse' : ''
                  }`}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    {/* ✅ Video check */}
                    {isVideo(item.media) ? (
                      <video
                        src={item.media}
                        controls
                        className="img-fluid rounded"
                      />
                    ) : (
                      <img
                        src={item.media}
                        alt={item.heading}
                        className="img-fluid rounded"
                      />
                    )}

                    <div className="text_main">
                      <div className="heading">{item.heading}</div>
                    </div>
                    <div className="project_para">{item.text}</div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Projetc;
