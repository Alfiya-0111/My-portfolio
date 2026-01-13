import React, { useState } from "react";
import Layout from "../Component/Layout";
import { FaInstagram, FaGithub } from "react-icons/fa";
import { Link } from "react-router";
import { FaLinkedin } from "react-icons/fa6";
import "../App.css";
import "animate.css";
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    message: "",
  });
  // Input change handler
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
      <div className="container">
        <div className="row">
          <div className="w-full about_main_upper">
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
    
    </Layout>
  );
}

export default Contact;
