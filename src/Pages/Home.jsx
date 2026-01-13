import React from 'react'
import Layout from '../Component/Layout'
import second_bannner from "../assets/second_bannner.svg"
import first_banner from "../assets/first_banner.svg"
// All icons
import { FaHtml5, FaGithub, FaReact, FaBootstrap, FaCss3, FaInstagram } from "react-icons/fa";
import { TbBrandJavascript } from "react-icons/tb";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiStorybook, SiPostman, SiMaterialdesignicons } from "react-icons/si";
import { IoLogoFirebase } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa6";
import "../App.css";
import 'animate.css';
import { Link } from "react-router";
import  { useState, useEffect } from 'react';
import skilldata from './skill'; // Updated skill data
import 'aos/dist/aos.css';
import AOS from 'aos';

const icons = {
  FaHtml5,
  FaGithub,
  FaReact,
  FaBootstrap,
  TbBrandJavascript,
  RiTailwindCssFill,
  FaCss3,
  SiStorybook,
  IoLogoFirebase,
  SiPostman,
  SiMaterialdesignicons, // Added for Material UI
};
function Home() {
     const [projects, setProjects] = useState([]);
     const [hoveredIndex, setHoveredIndex] = useState(null);
      const [formData, setFormData] = useState({
         name: "",
         email: "",
         website: "",
         message: "",
       });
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
         useEffect(() => {
           AOS.init({ duration: 1000, once: true });
         }, []);
           const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  // Form submit handler with Firebase API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://my-portfolio-4122a-default-rtdb.firebaseio.com/portfoliodata.json",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            Yourname: formData.name,
            Email: formData.email,
            websitelink: formData.website,
            text: formData.message,
          }),
        }
      );

      if (response.ok) {
        alert("Message sent successfully!");
        // Reset form
        setFormData({
          name: "",
          email: "",
          website: "",
          message: "",
        });
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please try again later.");
    }
  };
       
  return (
    <Layout>
      <>
      <section>
 <div className="container">
        <div className="row">
          <div className="banner_blockn banner_main">
          <div className="w-full about_main_upper">
  <div className="main_box flex  justify-between ">
        <div className="first_box">
    <div className="first_txt_main animate__animated animate__fadeInDown ">
      <span className='text-black text-3xl  mr-2 hello_txt '>Hello I’ am</span><span className='text-3xl name_txt'>Khan Alfiya.</span><br>
      </br> <span className='text-3xl name_txt mr-2'>Frontend</span> <span className='dev_txt text-3xl'>Developer</span>
      <br></br> <span className='text-black text-3xl mr-2 hello_txt '>Based In</span> <span className='text-3xl name_txt'>India.</span>
     <p className='about_para text-black md:font-light md:text-[14px] '>
       <p className='about_para text-black md:font-light md:text-[14px] '>
  I’m Khan Alfiya Khatoon, a creative and detail-oriented Frontend Web Developer based in India. I specialize in building clean, modern, and responsive interfaces using React.js, Bootstrap, and Firebase. I’m passionate about bringing ideas to life through code and continuously learning to stay ahead in the world of frontend development.
</p>
      </p>
    </div>
     

        </div>
        <div className="second_box">
          <img src={first_banner} alt="my_image" width={630} height={630} />
        </div>
      </div>
          </div>
          </div>
        </div>
      </div>
      </section>
    <section>
             <div className="container">
               <div className="row">
                 <div className="banner_block">
                   <div className="w-full">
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
     <section>
  <div className="container-fluid bg-black py-5">
        <div className="container">
          <div className="text-white text-center text-3xl my_txt mb-5">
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
     </section>
           <section className="py-10 px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold mb-10">
          My <span className="text-black">Skills</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {skilldata.map((item, index) => {
            const IconComponent = icons[item.icon];
            return (
              <div
                key={index}
                className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-lg transition-all duration-300"
                data-aos="fade-up"
              >
                <div className="text-4xl text-black mb-2">
                  {IconComponent ? <IconComponent /> : <span>⚙️</span>}
                </div>
                <div className="text-base font-medium text-gray-800">{item.text}</div>
              </div>
            );
          })}
        </div>
      </section>
   <section>
     <div className="container">
        <div className="row">
          <div className="w-full">
            <div className="banner_block">
              <div className="contact-main flex justify-between">
                <div className="conatct-leff">
                  {/* Form start */}
                  <form onSubmit={handleSubmit} className="input_main">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      className="form-control"
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      className="form-control"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      name="website"
                      placeholder="Your website (If exists)"
                      className="form-control"
                      value={formData.website}
                      onChange={handleChange}
                    />
                    <textarea
                      name="message"
                      placeholder="How can I help?*"
                      required
                      value={formData.message}
                      onChange={handleChange}
                    />
                    <button
                      type="submit"
                      className="bg-black text-white px-4 py-2 mt-4"
                    >
                      Send Message
                    </button>
                  </form>

                  {/* Social links */}
                  <div className="social_link_mains flex items-center gap-3 mt-2.5">
                    <div className="get_text bg-black p-2 text-white">
                      Get In Touch
                    </div>
                    <Link to="https://www.instagram.com/website_design_idea_7890/?hl=en">
                      <div className="insta_div bg-white p-2 text-black border-1">
                        <FaInstagram />
                      </div>
                    </Link>
                   
                     <Link to="https://github.com/Alfiya-0111">
                      <div className="github_div bg-white p-2 text-black border-1">
                        <FaGithub />
                      </div>
                    </Link>
                      <Link to="https://www.linkedin.com/in/khan-alfiya-001b4b226/">
                      <div className="linkdin_div bg-white p-2 text-black border-1">
                        <FaLinkedin />
                      </div>
                    </Link>
                   
                  </div>
                </div>

                <div className="contact-right conatct-leff animate__animated animate__fadeInDown">
                  <div className="talk_text">
                    <span className="text-3xl name_txt mr-2">Let’s</span>
                    <span className="dev_txt text-3xl mr-2">talk</span>
                    <span className="text-3xl name_txt">for</span>
                  </div>
                  <div className="some_txt text-3xl name_txt">
                    Something special
                  </div>
                  <p className="contact_para">
                    I seek to push the limits of creativity to create
                    high-engaging, user-friendly, and memorable interactive
                    experiences.
                  </p>
                  <div className="email_txt text-black-500 font-medium text-2xl">
                    Youremail@gmail.com
                  </div>
                  <div className="no_txt text-black-500 font-medium text-2xl">
                    1234567890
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
  )
}

export default Home