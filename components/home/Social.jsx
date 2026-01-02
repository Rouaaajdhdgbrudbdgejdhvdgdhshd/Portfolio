import React from 'react';

const Social = () => {
  return (
    <div className="home__social">
        {/* WhatsApp */}
        <a href="https://wa.me/1234567890" className="home__social-icon" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-whatsapp"></i>
        </a>

        {/* Mail */}
        <a href="mailto:lezzarroua3@gmail.com" className="home__social-icon" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-envelope-alt"></i>
        </a>

        {/* LinkedIn */}
        <a href="https://www.linkedin.com/" className="home__social-icon" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-linkedin"></i>
        </a>

        {/* GitHub */}
        <a href="https://github.com/AmiraSoltani21?tab=repositories" className="home__social-icon" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-github-alt"></i>
        </a>
    </div>
  );
}

export default Social;

