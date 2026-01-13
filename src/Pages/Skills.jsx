import React, { useEffect } from 'react';
import Layout from '../Component/Layout';
import skilldata from './skill'; // Updated skill data
import 'aos/dist/aos.css';
import AOS from 'aos';

// All icons
import { FaHtml5, FaGithub, FaReact, FaBootstrap, FaCss3 } from "react-icons/fa";
import { TbBrandJavascript } from "react-icons/tb";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiStorybook, SiPostman, SiMaterialdesignicons } from "react-icons/si";
import { IoLogoFirebase } from "react-icons/io5";

// Icons object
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

function Skills() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <Layout>
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold mb-10  about_main_upper">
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
    </Layout>
  );
}

export default Skills;
