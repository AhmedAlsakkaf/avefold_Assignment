import Image from "next/image";

export function Chatbot() {
  return (
    <section className="chatbot-section page-gutter section-frame scroll-reveal" id="chat" aria-labelledby="chatbot-title">
      <div className="chatbot-inner">
        <div className="chatbot-copy">
          <p className="profile-eyebrow">A PORTFOLIO ASSISTANT</p>
          <h2 id="chatbot-title">Anything you’d like to know about me?</h2>
          <p>Explore my experience, projects, and approach to design and engineering. Start with a topic below or browse the portfolio.</p>
          <div className="chatbot-links">
            <a href="#profile">About my experience <span aria-hidden="true">↗</span></a>
            <a href="#work">Projects I’ve worked on <span aria-hidden="true">↗</span></a>
            <a href="#why-avefold">Why AveFold <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="chat-stage">
          <div className="chat-window">
            <div className="chat-window-header">
              <Image src="/images/avatar-wave.png" alt="" width={720} height={720} />
              <div><strong>Ahmed’s portfolio</strong><span><i /> PERSONAL ASSISTANT</span></div>
            </div>
            <div className="chat-conversation" aria-label="Chat preview">
              <p className="chat-timestamp">A LITTLE ABOUT ME</p>
              <div className="chat-message">Hi there. I’m here to help you get to know my work.</div>
              <div className="chat-message">Ask about Quvo, Neptune, my experience, or what I could bring to AveFold.</div>
              <div className="chat-suggestions" aria-label="Explore a topic">
                <a href="#profile">Quvo</a>
                <a href="#why-avefold">Why AveFold?</a>
                <a href="#work">Selected work</a>
              </div>
            </div>
            <div className="chat-composer" aria-label="Chat interface preview">
              <span className="chat-input-placeholder">The assistant is getting ready</span>
              <button type="button" disabled aria-label="Send message"><SendIcon /></button>
            </div>
          </div>
          <p className="chat-preview-note">Chat preview · Personal knowledge guide and live replies coming next</p>
        </div>
      </div>
    </section>
  );
}

function SendIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 16-8-5 16-3.5-6.5L4 12Z" /><path d="m11.5 13.5 4-4" /></svg>;
}
