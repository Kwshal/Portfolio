import { useState } from 'react';

const Contact = () => {
     const [formData, setFormData] = useState({ name: '', email: '', message: '' });

     const handleChange = (e) => {
          setFormData({ ...formData, [e.target.name]: e.target.value });
     };

     const handleSubmit = (e) => {
          e.preventDefault();
          console.log('Form data submitted:', formData);
          // Here you would typically send the data to a backend or email service
          alert('Thank you for your message! I will get back to you soon.');
          setFormData({ name: '', email: '', message: '' });
     };

     return (
          <section id="contact" className="contact-section">
               <div className="contact-content">
                    <h2 className="contact-title">Contact Me</h2>
                    <div className="contact-form-wrap">
                         <form onSubmit={handleSubmit} className="contact-form">
                              <div className="form-group">
                                   <label htmlFor="name" className="form-label">Name</label>
                                   <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="form-input" />
                              </div>
                              <div className="form-group">
                                   <label htmlFor="email" className="form-label">Email</label>
                                   <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
                              </div>
                              <div className="form-group">
                                   <label htmlFor="message" className="form-label">Message</label>
                                   <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="5" className="form-input"></textarea>
                              </div>
                              <button type="submit" className="contact-submit-btn">
                                   Send Message
                              </button>
                         </form>
                         <div className="contact-social">
                              <p className="contact-social-label">Or reach out via my social channels:</p>
                              <div className="contact-social-links">
                                   <a href="#" className="contact-social-link"><Github size={28} /></a>
                                   <a href="#" className="contact-social-link"><Linkedin size={28} /></a>
                                   <a href="#" className="contact-social-link"><Twitter size={28} /></a>
                              </div>
                         </div>
                    </div>
               </div>
          </section>
     );
};

export default Contact;
