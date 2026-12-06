import { useState } from 'react';
import { HiArrowUpRight } from 'react-icons/hi2';
import { personalInfo } from '../data';

const emailLink = personalInfo.socials.find(social => social.label === 'Email').url;
const email = emailLink.slice('mailto:'.length);

export default function Contact() {
    const [openedDraft, setOpenedDraft] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = form.get('name');
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(`From: ${name} (${form.get('email')})\n\n${form.get('message')}`);
        window.location.href = `${emailLink}?subject=${subject}&body=${body}`;
        setOpenedDraft(true);
    }

    return (
        <section id="contact" className="section contact-section">
            <div className="shell split-section">
                <div>
                    <h2>Get in <em>touch</em></h2>
                    <a className="text-link contact-email" href={emailLink}>{email} <HiArrowUpRight aria-hidden="true" /></a>
                </div>
                <form className="contact-form" onSubmit={handleSubmit} onChange={() => setOpenedDraft(false)}>
                    <div className="form-fields">
                        <label>Name<input name="name" autoComplete="name" required /></label>
                        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
                    </div>
                    <label>Message<textarea name="message" rows="4" required /></label>
                    <button type="submit" className="button button-primary">
                        Open email draft <HiArrowUpRight aria-hidden="true" />
                    </button>
                    {openedDraft && <p className="form-status" role="status">Check your email app for the draft.</p>}
                </form>
            </div>
        </section>
    );
}
