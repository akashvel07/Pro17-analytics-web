import React from 'react';

const EFFECTIVE_DATE = 'June 26, 2026';
const POLICY_CONTACT_EMAIL = 'info@pro17analytics.com';

function PolicyLink({ onNavigate, route, children }) {
  return (
    <button type="button" onClick={() => onNavigate(route)}>
      {children}
    </button>
  );
}

function PrivacyPolicy({ onNavigate }) {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="legal-effective-date"><strong>Effective Date:</strong> {EFFECTIVE_DATE}</p>
      <p>
        Pro17Analytics respects your privacy. This policy explains what information this website may collect,
        how it is used, and how it is protected.
      </p>

      <section>
        <h2>Information We Collect</h2>
        <p>
          Contact forms ask for your name, work email address, company, area of interest, and inquiry message.
          Please do not include sensitive personal information in your message.
        </p>
        <p>
          In this project build, form submissions are saved in local browser storage on the device you use.
          They are not transmitted to Pro17Analytics or available to our team, so we cannot respond to form
          submissions from this build. You can contact us directly at{' '}
          <a href={`mailto:${POLICY_CONTACT_EMAIL}`}>{POLICY_CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2>How We Use Information</h2>
        <p>
          When inquiry information is provided to Pro17Analytics, it is used to respond to questions, provide
          requested information, support business communications, improve our services, and maintain security.
          The current project build does not transmit form entries for these purposes.
        </p>
      </section>

      <section>
        <h2>Analytics</h2>
        <p>
          This project build does not load Google Analytics or analytics cookies. The published Pro17Analytics
          website policy describes analytics as optional and loaded only after consent.
        </p>
      </section>

      <section>
        <h2>Sharing</h2>
        <p>
          Pro17Analytics does not sell personal information. Information provided to us may be shared with
          service providers who help operate our website or respond to business inquiries, or when required by law.
        </p>
      </section>

      <section>
        <h2>Cookies and Browser Storage</h2>
        <p>
          This project uses session storage to remember that the cookie notice was dismissed and local storage
          to keep submitted contact-form entries on your device. No analytics cookies are loaded. For more
          information, read our{' '}
          <PolicyLink onNavigate={onNavigate} route="cookie-policy">Cookie Policy</PolicyLink>.
        </p>
      </section>

      <section>
        <h2>California Privacy Notice</h2>
        <p>
          California residents may have rights to request access, correction, or deletion of certain personal
          information, subject to applicable law. Pro17Analytics does not sell or share personal information
          for cross-context behavioral advertising through this website.
        </p>
      </section>

      <section>
        <h2>Data Retention and Security</h2>
        <p>
          In this project build, contact-form entries remain in your browser storage until you clear the
          website's stored data using your browser settings. Information provided directly to Pro17Analytics
          is retained only as long as reasonably necessary for business, legal, or security purposes.
          We use reasonable technical and organizational measures to protect information submitted to us.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          For privacy questions, contact us at{' '}
          <a href={`mailto:${POLICY_CONTACT_EMAIL}`}>{POLICY_CONTACT_EMAIL}</a>.
        </p>
      </section>
    </>
  );
}

function CookiePolicy({ onNavigate }) {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p className="legal-effective-date"><strong>Effective Date:</strong> {EFFECTIVE_DATE}</p>
      <p>
        This policy explains how Pro17Analytics uses cookies and similar technologies on this website.
      </p>

      <section>
        <h2>What Cookies Are</h2>
        <p>
          Cookies are small text files stored on your device when you visit a website. Similar technologies,
          such as browser storage, can also save information on your device.
        </p>
      </section>

      <section>
        <h2>Technologies Used in This Build</h2>
        <p>
          This project build does not set analytics cookies or load Google Analytics. It uses session storage
          to remember that you dismissed the cookie notice for the current browser session. Contact-form
          submissions are saved in local storage on your device and remain there until you clear the site's
          stored data in your browser settings. See our{' '}
          <PolicyLink onNavigate={onNavigate} route="privacy-policy">Privacy Policy</PolicyLink>
          {' '}for details about the information in those entries.
        </p>
      </section>

      <section>
        <h2>Analytics and Consent</h2>
        <p>
          The published Pro17Analytics website policy states that Google Analytics is used only after visitors
          accept analytics cookies, and is not loaded when they decline. Google Analytics is not currently
          loaded by this project build.
        </p>
      </section>

      <section>
        <h2>Managing Browser Storage</h2>
        <p>
          You can clear or block cookies and browser storage using your browser settings. Clearing site data
          removes contact-form entries saved by this build and resets the cookie notice for your next visit.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          For cookie-related questions, contact us at{' '}
          <a href={`mailto:${POLICY_CONTACT_EMAIL}`}>{POLICY_CONTACT_EMAIL}</a>.
        </p>
      </section>
    </>
  );
}

export default function LegalPage({ type, onNavigate }) {
  return (
    <main className="legal-page">
      <article className="legal-content">
        <span className="label-eyebrow">Pro17Analytics Policies</span>
        {type === 'privacy-policy'
          ? <PrivacyPolicy onNavigate={onNavigate} />
          : <CookiePolicy onNavigate={onNavigate} />}
      </article>
    </main>
  );
}
