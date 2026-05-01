import { Link } from 'react-router-dom';
import { APP_NAME, ROUTES } from '../utils/constants';
import './StaticPage.css';

/**
 * Terms and Conditions Page
 * Route: /terms
 */
function TermsAndConditions() {
  return (
    <main className="static-page page-wrapper">
      <div className="static-page__container">

        {/* Breadcrumb */}
        <nav className="static-page__breadcrumb" aria-label="Breadcrumb">
          <Link to={ROUTES.PRODUCTS}>Home</Link> / Terms &amp; Conditions
        </nav>

        {/* Header */}
        <header className="static-page__header">
          <h1 className="static-page__title">Terms &amp; Conditions</h1>
          <p className="static-page__updated">Last Updated: 1 May 2025</p>
        </header>

        {/* Intro */}
        <p className="static-page__intro">
          Welcome to {APP_NAME}. By accessing or using our platform, you agree to be bound by
          these Terms and Conditions. Please read them carefully before making any purchase or
          using any service on our website.
        </p>

        {/* Section 1 */}
        <section className="static-section">
          <h2 className="static-section__title">1. Acceptance of Terms</h2>
          <p className="static-section__text">
            By creating an account, browsing, or purchasing on {APP_NAME}, you confirm that you
            are at least 18 years of age and have the legal authority to enter into these Terms.
            If you do not agree, please discontinue use of this platform immediately.
          </p>
        </section>

        {/* Section 2 */}
        <section className="static-section">
          <h2 className="static-section__title">2. Use of the Platform</h2>
          <p className="static-section__text">You agree to use {APP_NAME} solely for lawful purposes. You must not:</p>
          <ul className="static-section__list">
            <li>Use the platform in any way that violates applicable local, national, or international laws or regulations.</li>
            <li>Attempt to gain unauthorised access to any part of our platform or systems.</li>
            <li>Transmit any unsolicited or unauthorised advertising or promotional material.</li>
            <li>Misrepresent your identity or impersonate any person or entity.</li>
            <li>Engage in any conduct that restricts or inhibits other users from enjoying the platform.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="static-section">
          <h2 className="static-section__title">3. User Accounts</h2>
          <p className="static-section__text">
            When you create an account with us, you must provide accurate and complete information.
            You are solely responsible for maintaining the confidentiality of your account credentials
            and for all activities that occur under your account. You must notify us immediately at
            support@commercecore.in of any unauthorised use of your account.
          </p>
        </section>

        {/* Section 4 */}
        <section className="static-section">
          <h2 className="static-section__title">4. Products, Pricing &amp; Availability</h2>
          <p className="static-section__text">
            All product descriptions, images, and prices are subject to change without notice.
            We reserve the right to limit quantities, refuse orders, and discontinue products at
            any time. Prices are displayed in Indian Rupees (INR) and are inclusive of applicable
            taxes unless stated otherwise.
          </p>
          <p className="static-section__text">
            We make every effort to ensure accuracy of product information, but errors may occur.
            In the event a product is listed at an incorrect price due to a typographical or
            system error, {APP_NAME} reserves the right to refuse or cancel such orders.
          </p>
        </section>

        {/* Section 5 */}
        <section className="static-section">
          <h2 className="static-section__title">5. Orders &amp; Payment</h2>
          <ul className="static-section__list">
            <li>Placing an order constitutes an offer to purchase the selected product(s).</li>
            <li>We reserve the right to accept or decline any order at our discretion.</li>
            <li>Payment must be completed at the time of order placement.</li>
            <li>All transactions are secured with industry-standard SSL encryption.</li>
            <li>We accept major credit/debit cards, UPI, net banking, and wallet payments.</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="static-section">
          <h2 className="static-section__title">6. Shipping &amp; Delivery</h2>
          <p className="static-section__text">
            Estimated delivery timelines are provided at checkout and are subject to change based
            on location, product availability, and logistics conditions. {APP_NAME} is not
            responsible for delays caused by third-party delivery partners or force majeure events.
          </p>
        </section>

        {/* Section 7 */}
        <section className="static-section">
          <h2 className="static-section__title">7. Returns &amp; Refunds</h2>
          <p className="static-section__text">
            Our return policy allows returns within 30 days of delivery for eligible products.
            Items must be unused, in original packaging, and accompanied by proof of purchase.
            Refunds are processed within 5–7 business days of return confirmation.
          </p>
          <p className="static-section__text">
            Certain product categories (e.g., innerwear, swimwear, earrings) are not eligible
            for return due to hygiene reasons. Please review the product page for specific
            return eligibility.
          </p>
        </section>

        {/* Section 8 */}
        <section className="static-section">
          <h2 className="static-section__title">8. Intellectual Property</h2>
          <p className="static-section__text">
            All content on this platform — including logos, text, images, graphics, and software —
            is the property of {APP_NAME} or its content suppliers and is protected under
            applicable intellectual property laws. Reproduction or redistribution without written
            permission is strictly prohibited.
          </p>
        </section>

        {/* Section 9 */}
        <section className="static-section">
          <h2 className="static-section__title">9. Limitation of Liability</h2>
          <p className="static-section__text">
            To the fullest extent permitted by law, {APP_NAME} shall not be liable for any
            indirect, incidental, special, or consequential damages arising from your use of or
            inability to use the platform or its services.
          </p>
        </section>

        {/* Section 10 */}
        <section className="static-section">
          <h2 className="static-section__title">10. Governing Law</h2>
          <p className="static-section__text">
            These Terms shall be governed by and construed in accordance with the laws of India.
            Any disputes arising from these Terms shall be subject to the exclusive jurisdiction
            of the courts located in Bengaluru, Karnataka.
          </p>
        </section>

        {/* Section 11 */}
        <section className="static-section">
          <h2 className="static-section__title">11. Changes to These Terms</h2>
          <p className="static-section__text">
            We reserve the right to update these Terms at any time. Continued use of the platform
            after changes are posted constitutes your acceptance of the revised Terms. We encourage
            you to review this page periodically.
          </p>
        </section>

        {/* Footer */}
        <div className="static-page__footer">
          <p>
            For questions about these Terms, contact us at{' '}
            <a href="mailto:support@commercecore.in">support@commercecore.in</a>.
          </p>
          <p>
            Also see our{' '}
            <Link to={ROUTES.PRIVACY}>Privacy Policy</Link>.
          </p>
        </div>

      </div>
    </main>
  );
}

export default TermsAndConditions;
