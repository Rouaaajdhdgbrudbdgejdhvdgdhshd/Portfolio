import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import './contact.css';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      'service_dyo6led',
      'template_3iv5y3l',
      form.current,
      'tsBnrYgs7KU7KNgA8'
    ).then(() => {
      setStatus('Message sent successfully!');
      e.target.reset();
    }).catch(() => {
      setStatus('Failed to send message. Please try again.');
    });
  };

  return (
    <section className="contact section" id="contact">
      <h1 className="section__title">Contact Me</h1>
      <span className="section__subtitle">
      <br/>
    
       
      </span>

      <div className="contact__container container">
        {/* Contact Cards - Two Columns */}
        <div className="contact__info contact__info-grid">
          <div className="contact__column">
            <div className="contact__card">
              <FaEnvelope className="contact__card-icon" />
              <div className="contact__card-content">
                <h3>Email</h3>
                <span>roualezzar3@gmail.com</span>
                <a href="mailto:roualezzar3@gmail.com" className="contact__button">Write Me</a>
              </div>
            </div>

            <div className="contact__card">
              <FaWhatsapp className="contact__card-icon" />
              <div className="contact__card-content">
                <h3>WhatsApp</h3>
                <span>(+213) 559878206</span>
                <a href="https://wa.me/213559878206" className="contact__button">Write Me</a>
              </div>
            </div>
          </div>

          <div className="contact__column">
            <div className="contact__card">
              <FaLinkedin className="contact__card-icon" />
              <div className="contact__card-content">
                <h3>LinkedIn</h3>
                <span>monprofil</span>
                <a href="https://www.linkedin.com/in/monprofil" className="contact__button">Visit</a>
              </div>
            </div>

            <div className="contact__card">
              <FaGithub className="contact__card-icon" />
              <div className="contact__card-content">
                <h3>GitHub</h3>
                <span>monprofil</span>
                <a href="https://github.com/AmiraSoltani21?tab=repositories" className="contact__button">Visit</a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact__form-container">
          <h3 className="contact__title">Send Me Your Message</h3>
          <form ref={form} onSubmit={sendEmail} className="contact__form">
            <input type="text" name="name" placeholder="Your Name" className="contact__input" required />
            <input type="email" name="email" placeholder="Your Email" className="contact__input" required />
            <textarea name="message" placeholder="Write your message..." className="contact__input contact__textarea" required />
            <button type="submit" className="button button--send">Send Message</button>
          </form>
          {status && <p className="contact__status">{status}</p>}
        </div>
      </div>
    </section>
  );
};

export default Contact;

