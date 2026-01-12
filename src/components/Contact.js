import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { profile } from '../data/profile';

const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-foreground/[0.02]">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Contact Me</h2>
        </div>

        <div className="flex flex-wrap gap-10">
          <div className="flex-1 min-w-[280px]">
            <ToastContainer />
            <h3 className="text-xl font-semibold">Get In Touch</h3>
            <p className="text-muted-foreground mt-2">Feel free to contact me for any work or suggestions below.</p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-primary" />
                <a href={`mailto:${profile.social.email}`} className="hover:text-primary transition-colors">
                  {profile.social.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaLinkedin className="text-primary" />
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  {profile.social.linkedin.replace(/^https?:\/\//, '')}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaGithub className="text-primary" />
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  {profile.social.github.replace(/^https?:\/\//, '')}
                </a>
              </div>
            </div>
          </div>
          {/* right-side form removed per request */}
        </div>
      </div>
    </section>
  );
};

export default Contact;
