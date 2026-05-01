import { Link } from 'react-router-dom';
import { APP_NAME, ROUTES } from '../utils/constants';
import './StaticPage.css';

/**
 * Privacy Policy Page
 * Route: /privacy
 */
function PrivacyPolicy() {
  return (
    <main className="static-page page-wrapper">
      <div className="static-page__container">

        {/* Breadcrumb */}
        <nav className="static-page__breadcrumb" aria-label="Breadcrumb">
          <Link to={ROUTES.PRODUCTS}>Home</Link> / Privacy Policy
        </nav>

        {/* Header */}
        <header className="static-page__header">
          <h1 className="static-page__title">Privacy Policy</h1>
          <p className="static-page__updated">Last Updated: 1 May 2025</p>
        </header>

        {/* Intro */}
        <p className="static-page__intro">
          At {APP_NAME}, your privacy is important to us. This Privacy Policy explains how we
          collect, use, disclose, and safeguard your information when you visit our platform or
          make a purchase. Please read this policy carefully.
        </p>

        {/* Section 1 */}
        <section className="static-section">
          <h2 className="static-section__title">1. Information We Collect</h2>
          <p className="static-section__text">
            We collect information you voluntarily provide when you register, place an order,
            or contact us. This includes:
          </p>
          <ul className="static-section__list">
            <li><strong>Personal Information:</strong> Name, mobile number, email address, and gender.</li>
            <li><strong>Transactional Data:</strong> Purchase history, order details, payment method type (not card numbers).</li>
            <li><strong>Delivery Information:</strong> Shipping address and contact details.</li>
            <li><strong>Usage Data:</strong> Pages visited, search queries, product interactions, time spent on platform.</li>
            <li><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers.</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="static-section">
          <h2 className="static-section__title">2. How We Use Your Information</h2>
          <p className="static-section__text">We use the information we collect to:</p>
          <ul className="static-section__list">
            <li>Process and fulfil your orders and send you related information.</li>
            <li>Manage your account and provide customer support.</li>
            <li>Send transactional and promotional communications (with your consent).</li>
            <li>Personalise your shopping experience and recommend products.</li>
            <li>Improve our platform, services, and marketing efforts.</li>
            <li>Detect, investigate, and prevent fraudulent or illegal activities.</li>
            <li>Comply with legal obligations.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="static-section">
          <h2 className="static-section__title">3. Cookies &amp; Tracking Technologies</h2>
          <p className="static-section__text">
            We use cookies, web beacons, and similar tracking technologies to collect usage data
            and enhance your experience. Cookies help us remember your preferences, keep you
            signed in, and understand how you interact with our platform.
          </p>
          <p className="static-section__text">
            You may configure your browser to refuse cookies, but this may affect certain
            features of our platform. By using {APP_NAME}, you consent to our use of cookies
            as described in this policy.
          </p>
        </section>

        {/* Section 4 */}
        <section className="static-section">
          <h2 className="static-section__title">4. Sharing Your Information</h2>
          <p className="static-section__text">
            We do not sell, trade, or rent your personal information. We may share your data with:
          </p>
          <ul className="static-section__list">
            <li><strong>Service Providers:</strong> Third parties who assist in platform operations (e.g., payment processors, logistics partners, email services).</li>
            <li><strong>Legal Authorities:</strong> When required by law, court order, or government authority.</li>
            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or asset sale, your data may be transferred to the acquiring entity.</li>
          </ul>
          <p className="static-section__text">
            All third-party service providers are contractually obligated to maintain the
            confidentiality and security of your data and to use it only for the purposes
            we specify.
          </p>
        </section>

        {/* Section 5 */}
        <section className="static-section">
          <h2 className="static-section__title">5. Data Security</h2>
          <p className="static-section__text">
            We implement industry-standard security measures — including SSL encryption, secure
            database storage, and access controls — to protect your personal information from
            unauthorised access, alteration, disclosure, or destruction.
          </p>
          <p className="static-section__text">
            However, no method of transmission over the internet or electronic storage is 100%
            secure. While we strive to protect your data, we cannot guarantee its absolute security.
          </p>
        </section>

        {/* Section 6 */}
        <section className="static-section">
          <h2 className="static-section__title">6. Data Retention</h2>
          <p className="static-section__text">
            We retain your personal information only for as long as necessary to fulfil the
            purposes outlined in this policy, unless a longer retention period is required or
            permitted by law. When your data is no longer needed, we securely delete or anonymise it.
          </p>
        </section>

        {/* Section 7 */}
        <section className="static-section">
          <h2 className="static-section__title">7. Your Rights</h2>
          <p className="static-section__text">You have the right to:</p>
          <ul className="static-section__list">
            <li>Access the personal data we hold about you.</li>
            <li>Request correction of inaccurate or incomplete data.</li>
            <li>Request deletion of your personal data (subject to legal obligations).</li>
            <li>Opt out of marketing communications at any time.</li>
            <li>Lodge a complaint with the relevant data protection authority.</li>
          </ul>
          <p className="static-section__text">
            To exercise any of these rights, please contact us at{' '}
            <a href="mailto:privacy@commercecore.in" style={{ color: 'var(--color-primary)' }}>
              privacy@commercecore.in
            </a>.
          </p>
        </section>

        {/* Section 8 */}
        <section className="static-section">
          <h2 className="static-section__title">8. Children's Privacy</h2>
          <p className="static-section__text">
            {APP_NAME} is not intended for use by individuals under the age of 18. We do not
            knowingly collect personal information from minors. If you believe a child has
            provided us with personal data, please contact us and we will promptly delete it.
          </p>
        </section>

        {/* Section 9 */}
        <section className="static-section">
          <h2 className="static-section__title">9. Third-Party Links</h2>
          <p className="static-section__text">
            Our platform may contain links to third-party websites. We are not responsible for
            the privacy practices of those sites. We encourage you to review the privacy policies
            of any external websites you visit.
          </p>
        </section>

        {/* Section 10 */}
        <section className="static-section">
          <h2 className="static-section__title">10. Changes to This Policy</h2>
          <p className="static-section__text">
            We may update this Privacy Policy from time to time. We will notify you of any
            significant changes by posting the new policy on this page with an updated date.
            Your continued use of the platform after changes are posted constitutes acceptance
            of the updated policy.
          </p>
        </section>

        {/* Footer */}
        <div className="static-page__footer">
          <p>
            Questions about this Privacy Policy? Contact our Privacy team at{' '}
            <a href="mailto:privacy@commercecore.in">privacy@commercecore.in</a>.
          </p>
          <p>
            Also see our{' '}
            <Link to={ROUTES.TERMS}>Terms &amp; Conditions</Link>.
          </p>
        </div>

      </div>
    </main>
  );
}

export default PrivacyPolicy;
