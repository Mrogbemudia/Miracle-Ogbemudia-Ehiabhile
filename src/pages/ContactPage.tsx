import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";

const contactEmail = "ogbemudiaehiabhile@gmail.com";
const contactTopics = [
  "Project inquiry",
  "Freelance opportunity",
  "Full-time role",
  "Collaboration",
];

type FormFeedback = {
  type: "error" | "status";
  message: string;
  draftUrl?: string;
};

function ContactPage() {
  const [subject, setSubject] = useState("");
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#contact-form") {
      document
        .getElementById("contact-form")
        ?.scrollIntoView({ block: "start" });
    }
  }, [hash]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (
      !form.checkValidity() ||
      !name ||
      !email ||
      !subject.trim() ||
      !message
    ) {
      form.reportValidity();
      setFeedback({
        type: "error",
        message: "Please complete each field and enter a valid email address.",
      });
      return;
    }

    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    const draftUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;

    setFeedback({
      type: "status",
      message:
        "Your email app should open with a draft. Review it and press Send; if it does not open, use the draft link below.",
      draftUrl,
    });
    window.location.assign(draftUrl);
  };

  return (
    <main className="contact-page" id="contact">
      <section className="contact-intro">
        <p className="eyebrow">Contact</p>
        <h1>Let&apos;s Build Something Together</h1>
        <p>
          Have a project in mind, a question, or want to collaborate? Feel free
          to send a message or reach out through social channels.
        </p>
      </section>
      <div className="contact-layout">
        <section
          className="contact-details"
          aria-labelledby="contact-details-heading"
        >
          <h2 id="contact-details-heading">Find me here</h2>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Benin City, Edo State</dd>
            </div>
            <div>
              <dt>Call</dt>
              <dd>+234 0907 088 4477</dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a
                  href="https://www.linkedin.com/in/miracle-ehiabhile-2497043b9"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/Miracle-Ehiabhile
                </a>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a
                  href="https://github.com/Mrogbemudia"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/Mrogbemudia
                </a>
              </dd>
            </div>
          </dl>
        </section>
        <section
          className="contact-form-section"
          id="contact-form"
          aria-labelledby="contact-form-heading"
        >
          <h2 id="contact-form-heading">Send a message</h2>
          <p className="contact-form-note">
            Your message will be prepared in your email app. You&apos;ll send it
            from there.
          </p>
          <div className="contact-topics" aria-label="Choose a message topic">
            {contactTopics.map((topic) => (
              <button
                aria-pressed={subject === topic}
                className="topic-chip"
                key={topic}
                onClick={() => {
                  setSubject(topic);
                  setFeedback(null);
                }}
                type="button"
              >
                {topic}
              </button>
            ))}
          </div>
          <form
            noValidate
            onChange={() => setFeedback(null)}
            onSubmit={handleSubmit}
          >
            <div className="form-field">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                onChange={(event) => setSubject(event.target.value)}
                required
                value={subject}
              />
            </div>
            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
              ></textarea>
            </div>
            <button className="button button-primary" type="submit">
              Send Message
            </button>
            {feedback && (
              <div
                className={`form-feedback form-feedback-${feedback.type}`}
                role={feedback.type === "error" ? "alert" : "status"}
              >
                <p>{feedback.message}</p>
                {feedback.draftUrl && (
                  <a href={feedback.draftUrl}>Open email draft</a>
                )}
              </div>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}

export default ContactPage;
