import Image from "next/image";

export function Contact() {
  return (
    <section className="contact-section page-gutter section-frame scroll-reveal" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner">
        <div className="contact-portrait">
          <Image src="/images/avatar-contact.png" alt="Ahmed smiling" width={720} height={720} />
          <span className="contact-portrait-note">LET’S MAKE SOMETHING USEFUL</span>
        </div>
        <div className="contact-content">
          <p className="profile-eyebrow">OPEN TO NEW OPPORTUNITIES</p>
          <h2 id="contact-title">Get in touch with me<span>.</span></h2>
          <p className="contact-intro">I’m taking on new work. Tell me a little about what you have in mind.</p>
          <form className="contact-form" aria-label="Contact form preview">
            <div className="contact-fields" aria-disabled="true">
              <label>Your name<input type="text" name="name" placeholder="Name" disabled /></label>
              <label>Email address<input type="email" name="email" placeholder="you@example.com" disabled /></label>
              <label className="message-field">Your message<textarea name="message" rows={3} placeholder="How can I help?" disabled /></label>
            </div>
            <button className="contact-submit" type="button" disabled>Send message <span aria-hidden="true">↗</span></button>
            <p className="contact-form-note">Message delivery will be connected after the email service is set up.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
