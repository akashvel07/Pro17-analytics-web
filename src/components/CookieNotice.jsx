import React, { useState } from 'react';

const NOTICE_KEY = 'pro17_cookie_notice_seen';

export default function CookieNotice({ onNavigate }) {
  const [isVisible, setIsVisible] = useState(() => {
    try {
      return sessionStorage.getItem(NOTICE_KEY) !== 'true';
    } catch (error) {
      console.warn('Unable to read cookie notice state from session storage.', error);
      return true;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(NOTICE_KEY, 'true');
    } catch (error) {
      console.warn('Unable to save cookie notice state to session storage.', error);
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside className="cookie-notice" aria-label="Cookie and privacy notice" aria-live="polite">
      <p>
        This site uses browser storage to remember this notice and save contact form entries on this device.
        In this build, submitted name, work email, company, area of interest, and message are not sent to Pro17Analytics.
        No analytics cookies are loaded. Read our{' '}
        <button className="cookie-notice-link" type="button" onClick={() => onNavigate('privacy-policy')}>Privacy Policy</button>
        {' '}and{' '}
        <button className="cookie-notice-link" type="button" onClick={() => onNavigate('cookie-policy')}>Cookie Policy</button>.
      </p>
      <button className="cookie-notice-dismiss" type="button" onClick={dismiss}>Got it</button>
    </aside>
  );
}
