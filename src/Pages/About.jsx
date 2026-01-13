import React from 'react'
import Layout from '../Component/Layout'
import second_bannner from "../assets/second_bannner.svg"
import "../App.css";
import 'animate.css';

function About() {
  return (
    <Layout>
      <>
        <section>
          <div className="container">
            <div className="row">
              <div className="banner_block">
                <div className="w-full about_main_upper">
                  <div className="about_main-box flex items-center justify-between">
                    <div className="about_first">
                      <img src={second_bannner} alt="aboutbanner_image" width={349} height={500} />
                    </div>
                    <div className="about_second">
                      <div className="skill text-2xl text-black text-center m-7 animate__fadeInDownBig animate__animated animate__fadeInDown">
                        About <span className='myskill_txt text-2xl text-black me_txt'>Me</span>
                      </div>
                      <div className="about_para animate__animated animate__fadeInDown">
                        Hello! I'm <strong>Khan Alfiya Khatoon</strong>, a passionate and creative <strong>Frontend Web Developer</strong> with a solid foundation in modern web technologies. My journey into tech began after graduating in 2022 from V.S. Patel Arts & Science College, and I've been building user-focused digital experiences ever since.
                        <br /><br />
                        I started my career at <strong>Techno Heaven Travel Consultancy</strong>, where I worked for a year on building interactive, website design like travel page . Over time, I mastered <strong>React JS</strong>—including functional components, hooks like <code>useState</code>, <code>useEffect</code>, and <code>useContext</code>—and integrated tools such as <strong>React Router</strong>, <strong>Firebase</strong>, and <strong>Bootstrap</strong> into real-world projects.
                        <br /><br />
                        I specialize in creating responsive designs, form handling, API integration, and managing POST requests to deliver dynamic and seamless web experiences. I'm currently focused on building my personal portfolio and designing complete website.
                        <br /><br />
                        Outside of coding, I’m deeply interested in <strong>UI/UX design</strong>, exploring new frontend frameworks, and continuously learning to stay ahead in the ever-evolving web development landscape. Every project is an opportunity to innovate and create something impactful.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    </Layout>
  );
}

export default About;
