import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null); // 'success' | 'error' | 'loading'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_PUBLIC_KEY
      );
      setStatus('success');
      formRef.current.reset();
      setTimeout(() => setStatus(null), 5000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Let's Connect</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-description">
            Have a project in mind or just want to chat? I'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info animate-on-scroll">
            <h3>Let's Build Something Great Together</h3>
            <p className="contact-info-text">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Feel free to reach out through the form or
              directly via email or phone.
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-method-icon">📧</div>
                <div>
                  <div className="contact-method-label">Email</div>
                  <a href="mailto:opabunmidavid@gmail.com" className="contact-method-value">
                    opabunmidavid@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon">📱</div>
                <div>
                  <div className="contact-method-label">Phone</div>
                  <a href="tel:+16467240255" className="contact-method-value">
                    +1 (646) 724 0255
                  </a>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon">📍</div>
                <div>
                  <div className="contact-method-label">Location</div>
                  <div className="contact-method-value">New York, USA</div>
                </div>
              </div>
            </div>
          </div>

          <form
            ref={formRef}
            className="contact-form animate-on-scroll"
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label htmlFor="from_name">Your Name</label>
              <input
                type="text"
                id="from_name"
                name="from_name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reply_to">Your Email</label>
              <input
                type="email"
                id="reply_to"
                name="reply_to"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Project Inquiry"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn-primary form-submit"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Sending...' : 'Send Message →'}
            </button>

            {status === 'success' && (
              <div className="form-status success">
                ✅ Message sent successfully! I'll get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div className="form-status error">
                ❌ Oops! Something went wrong. Please try again or email me directly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
