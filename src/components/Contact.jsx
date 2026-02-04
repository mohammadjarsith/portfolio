import React, { useState, useRef } from 'react'
import '../style.css' // Ensure styles are applied
import emailjs from '@emailjs/browser'

const Contact = () => {
    const form = useRef();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        message: '',
        contact: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        console.log('Form Data Submitted:', formData);

        // Validate if contact is an email
        const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        const templateParams = {
            name: formData.name,
            from_name: formData.name, // Standard fallback
            title: formData.message,
            message: formData.message,  // Standard fallback
            your_name: 'Mohammad Jarsith',
            to_name: 'Mohammad Jarsith', // Standard fallback

            // Send the email to the OWNER so you get the message!
            to_email: 'mohammadjarsith@gmail.com',
            email: 'mohammadjarsith@gmail.com',
            recipient: 'mohammadjarsith@gmail.com',
            user_email: 'mohammadjarsith@gmail.com',

            // If you click "Reply", it should go to the VISITOR (if they gave an email)
            reply_to: isEmail(formData.contact) ? formData.contact : 'mohammadjarsith@gmail.com',

            contact_info: formData.contact // Send contact info explicitly
        };

        // If contact is not an email (e.g. phone), append info and tag as PHONE LEAD
        if (!isEmail(formData.contact)) {
            templateParams.to_name = "Owner (Phone Lead)";
            templateParams.message += `\n\n[PHONE LEAD Contact Info: ${formData.contact}]`;
            templateParams.title += ` [PHONE LEAD]`;
        } else {
            // Even if sending to user, ensure we log the contact info in the body just in case
            templateParams.message += `\n\n(Contact Info you provided: ${formData.contact})`;
        }

        emailjs.send(
            'service_3ydh4pj',
            'template_6u1lby2',
            templateParams,
            'mkmzqjYgMbTqYSe_6'
        )
            .then(() => {
                // SUCCESS: Main email sent to OWNER.

                // 2. Check if we should send an AUTO-REPLY to the VISITOR
                if (isEmail(formData.contact)) {
                    const autoReplyParams = {
                        to_name: formData.name,
                        user_email: formData.contact, // Needed for {{user_email}} in the To field
                        message: "Thanks for reaching out through my portfolio!\nI’ve received your message"
                    };

                    // Send Auto-Reply (Fire and forget - don't block the success alert)
                    emailjs.send(
                        'service_3ydh4pj',
                        'template_autoreply', // <--- REPLACE THIS WITH YOUR NEW TEMPLATE ID (e.g. template_xyz123)
                        autoReplyParams,
                        'mkmzqjYgMbTqYSe_6'
                    ).catch(err => console.error('Auto-reply failed:', err));
                }

                setLoading(false);
                alert('Thank you. I will get back to you as soon as possible.');
                setFormData({
                    name: '',
                    message: '',
                    contact: ''
                });
            }, (error) => {
                setLoading(false);
                console.error('EmailJS Error:', error);
                alert(`Something went wrong: ${error.text || error.message || JSON.stringify(error)}`);
            });
    };

    return (
        <section id="contact" className="section text-center">
            <div className="container" style={{ maxWidth: '600px' }}>
                <h2 className="fade-in" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                    <span className="text-accent">03.</span> What's Next?
                </h2>
                <h1 className="fade-in" style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Get In Touch</h1>

                <p className="fade-in" style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    I'm currently looking for new opportunities, my inbox is always open. Whether you have a question or just want
                    to say hi, I'll try my best to get back to you!
                </p>

                {/* Contact Form Card */}
                <div className="contact-card fade-in glass">
                    <form ref={form} onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Your name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="Message here.."
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact">How can i contact you?</label>
                            <input
                                type="text"
                                id="contact"
                                name="contact"
                                placeholder="Mobile number or Email"
                                value={formData.contact}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                            {loading ? 'Sending...' : 'Submit'}
                        </button>
                    </form>
                </div>

                {/* Social Links */}
                <div className="social-links-container fade-in glass">
                    <h3 style={{ textAlign: 'left', marginBottom: '1rem' }}>Follow me on:</h3>
                    <div className="social-icons">
                        {/* Instagram */}
                        <a href="https://www.instagram.com/mr_xx_torta?igsh=MW02dGRocWttdnU1Zw==" target="_blank" rel="noopener noreferrer" className="social-icon instagram">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                        </a>

                        {/* LinkedIn */}
                        <a href="https://www.linkedin.com/in/jarsith-jarsith-b02b372b7" target="_blank" rel="noopener noreferrer" className="social-icon linkedin">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                            </svg>
                        </a>

                        {/* GitHub */}
                        <a href="https://github.com/users/mohammadjarsith/succession/invitation" target="_blank" rel="noopener noreferrer" className="social-icon github">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </a>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Contact
