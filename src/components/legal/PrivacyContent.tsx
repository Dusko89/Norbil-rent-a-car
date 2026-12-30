// Privacy Policy. Copied from the live site (src/pages/Privacy.jsx on main), except sections 6, 7,
// 8 and 11, which describe the new form (Resend and Cloudflare Turnstile instead of Formspree),
// the mailbox and WhatsApp, the document details and car condition records (sections 2 and 8),
// review requests (section 3) and partner companies (section 6).
// It stays in English on every language version until a native speaker has reviewed a translation.
// Do not edit the wording here without Dusko's approval: it is a legal text.

import styles from './Legal.module.css'

export function PrivacyContent() {
  return (
    <>
      <h1 className={styles.title}>Privacy Policy</h1>
      <p className={styles.updated}>Last updated: 30 December 2026</p>

      <p className={styles.lede}>
          NORBIL DOO respects your privacy and is committed to protecting your personal
          data. This Privacy Policy explains what personal data we collect, why we collect
          it, how we use and protect it, and what rights you may have in relation to that data.
      </p>

      <h2 className={styles.h2}>1. Who We Are</h2>
      <p>The controller responsible for your personal data is:</p>
      <address className={styles.address}>
          NORBIL DOO<br />
          Mojanska Ulica 51, Mojanovići, Zeta, Montenegro<br />
          Tax Identification Number (PIB): 04405463<br />
          Company Registration Number: 5-0137412/001<br />
          Business activity: Rental and leasing of cars and light motor vehicles (7711)<br />
          Phone: <a href="tel:+38267961062">+382 67 961 062</a><br />
          Email: <a href="mailto:booking@norbil.me">booking@norbil.me</a>
      </address>
      <p>
          For questions concerning privacy or the use of your personal data, please contact
          us at the email address above.
      </p>

      <h2 className={styles.h2}>2. Personal Data We Collect</h2>
      <p>
          When you submit a rental request or contact us through our website, we may collect
          the information you provide to us, including:
      </p>
      <p>
          Your full name, email address, telephone number, requested rental dates, pickup and
          return locations, selected vehicle or vehicle category, flight number where
          applicable, requested extras, the language of the page you used and any information you
          choose to include in your message.
      </p>
      <p>
          We do not ask for your driving licence, passport or identity card through the website
          form. Before a rental, we ask each driver only for the number and expiry date of their
          driving licence and the number of their passport or national identity card, for the
          rental agreement. Please do not send photos of these documents. We check the originals
          at pick-up.
      </p>
      <p>
          At pick-up and return, we record the condition of the car with photos, together with the
          mileage and fuel level. The rental agreement also contains your signature.
      </p>
      <p>
          Please do not include sensitive personal information in the free-text message field
          unless it is genuinely necessary.
      </p>
      <p>
          Our website and service providers may also process limited technical information
          necessary for security and delivery of the website or form, such as IP address,
          browser type, referring page, date and time of the request and similar technical
          information.
      </p>
      <p>We do not use this information for behavioural advertising or profiling.</p>

      <h2 className={styles.h2}>3. Why We Process Your Personal Data</h2>
      <p>
          We process the information contained in a rental inquiry primarily so that we can
          review your request, check availability, prepare an offer and communicate with you
          before a possible rental agreement is concluded.
      </p>
      <p>
          Where the GDPR applies, the main legal basis for this processing is Article 6(1)(b)
          GDPR: processing necessary in order to take steps at your request prior to entering
          into a contract.
      </p>
      <p>
          If a reservation or rental is subsequently concluded, we may continue processing
          relevant information where necessary for the performance of that contract.
      </p>
      <p>
          We may also process information where necessary to comply with applicable legal,
          accounting or tax obligations.
      </p>
      <p>
          Limited technical information may be processed where necessary to protect our
          website, prevent fraud or spam and maintain the security of our services, on the
          basis of our legitimate interests where applicable.
      </p>
      <p>
          We do not use information submitted through a rental request for unrelated marketing
          purposes unless you have separately and expressly agreed to receive such communications.
      </p>
      <p>
          After your rental, we may send you one message asking for a review. You can tell us at
          any time that you do not want it.
      </p>

      <h2 className={styles.h2}>4. Sending a Request Is Not Consent to Unrelated Processing</h2>
      <p>
          We do not rely on your consent as the legal basis for processing information that is
          necessary to respond to your rental request or take steps toward entering into a
          rental agreement.
      </p>
      <p>
          Any checkbox referring to this Privacy Policy is therefore an acknowledgement that
          you have received and read information about how your data is processed. It is not
          consent to unrelated use of your personal data.
      </p>
      <p>
          Where we need consent for a separate activity, such as optional marketing
          communications, we will request it separately.
      </p>

      <h2 className={styles.h2}>5. Is Providing the Information Mandatory?</h2>
      <p>You are not legally required to contact us through the website.</p>
      <p>
          However, certain information such as your name, contact details and requested rental
          dates may be necessary for us to process your request and prepare an accurate offer.
      </p>
      <p>
          If required information is not provided, we may be unable to respond to or process
          the request.
      </p>

      <h2 className={styles.h2}>6. Service Providers and Recipients</h2>
      <p>
          We only disclose personal data where reasonably necessary for providing our services,
          operating the website, complying with legal obligations or protecting our legal rights.
      </p>
      <p>
          Our service providers may include website hosting and infrastructure providers, email
          providers and security services.
      </p>
      <p>
          Requests sent through our website form are delivered by email using Resend,
          a service of Plus Five Five, Inc. in the United States. Resend acts as our
          processor. It processes the content of your request and the confirmation
          email we send to you.
      </p>
      <p>
          Our website is hosted by Cloudflare, Inc. in the United States, which also
          forwards the email sent to our address.
      </p>
      <p>
          Our mailbox is provided by Google (Gmail). Google stores the emails we receive and
          send, including the copy of your request.
      </p>
      <p>
          If you contact us on WhatsApp, your messages and phone number are processed by
          WhatsApp, a service of the Meta group, under its own terms and privacy policy. Using
          WhatsApp is optional: you can always contact us by email or phone instead.
      </p>
      <p>
          The request form is protected by Cloudflare Turnstile, which checks that the
          form is sent by a person and not by an automated program. Turnstile
          processes technical information such as your IP address, browser type and
          details of the connection. Cloudflare does this on our behalf and also uses
          this information, as an independent controller, to improve its bot
          detection. More information is available in the{" "}
          <a href="https://www.cloudflare.com/turnstile-privacy-policy/" rel="noopener noreferrer">
            Turnstile Privacy Addendum
          </a>
          .
      </p>
      <p>
          If a partner company provides your car, we share with it only the details it needs for
          the rental, such as your name, contact details, rental dates, flight number and driver
          details. We tell you in advance when a partner provides the car.
      </p>
      <p>
          We may also disclose information to professional advisers, insurers, competent public
          authorities, courts or law enforcement bodies where required or permitted by law.
      </p>
      <p>We do not sell your personal data.</p>

      <h2 className={styles.h2}>7. International Processing and Transfers</h2>
      <p>NORBIL DOO is established in Montenegro.</p>
      <p>
          Where the GDPR applies to our processing and personal data is transferred to a
          processor in a country outside the EEA that does not benefit from an applicable
          adequacy decision, appropriate transfer safeguards are used where required.
      </p>
      <p>
          Form submission data is processed by Resend. The emails are sent from
          Ireland, but Resend stores their content and delivery records in the United
          States. Cloudflare may also process technical information in the United
          States. We rely on the transfer safeguards in their data processing
          agreements, which include the European Commission&apos;s Standard Contractual
          Clauses. We keep these arrangements under review and will update this
          Privacy Policy if they change.
      </p>
      <p>
          Google and WhatsApp may also process information in the United States and other
          countries.
      </p>

      <h2 className={styles.h2}>8. How Long We Keep Personal Data</h2>
      <p>
          If your inquiry does not result in a reservation, NORBIL will normally retain the
          correspondence and related inquiry information for no longer than 12 months after the
          last meaningful communication, unless there is a legitimate reason or legal obligation
          requiring a different retention period.
      </p>
      <p>
          If the inquiry results in a confirmed reservation or rental agreement, relevant
          information may be retained for longer where required for contractual, accounting,
          tax, insurance, dispute-resolution or other legal purposes.
      </p>
      <p>
          Your driving licence details and passport or identity card number are part of the rental
          agreement, which we keep with the invoice for as long as accounting and tax law
          requires. If you send us a photo of a document anyway, we delete it.
      </p>
      <p>
          We keep photos of the car&apos;s condition until any question about damage from that
          rental is settled.
      </p>
      <p>
          Emails sent through the website form are stored by Resend for 30 days. The
          copies we receive in our mailbox are deleted when they are no longer
          required, within the retention period described above.
      </p>
      <p>
          When information is no longer required for the purpose for which it was collected, and
          there is no legal reason to retain it, it will be deleted or securely anonymised.
      </p>

      <h2 className={styles.h2}>9. Your Data Protection Rights</h2>
      <p>
          Depending on the law applicable to your situation, you may have the right to request
          access to personal data we hold about you and to request correction of inaccurate or
          incomplete information.
      </p>
      <p>
          You may also have the right to request deletion of your personal data, restriction of
          processing, portability of data you have provided to us and, in certain circumstances,
          to object to processing based on legitimate interests.
      </p>
      <p>
          These rights are not absolute. For example, we may be required to retain certain
          information despite a deletion request where retention is required by law or necessary
          for the establishment, exercise or defence of legal claims.
      </p>
      <p>
          Where processing is based specifically on consent, you may withdraw that consent at any
          time without affecting the lawfulness of processing carried out before withdrawal.
      </p>
      <p>
          To exercise your rights, contact us at{" "}
          <a href="mailto:booking@norbil.me">booking@norbil.me</a>
      </p>
      <p>
          Where the GDPR applies, we will normally respond without undue delay and within one
          month of receiving a valid request. This period may be extended where permitted by law
          for complex or numerous requests.
      </p>
      <p>
          We may request reasonable information to verify your identity before responding to a
          request involving personal data.
      </p>

      <h2 className={styles.h2}>10. Complaints</h2>
      <p>
          If you believe that your personal data has been processed unlawfully, we encourage you
          to contact us first so that we can investigate the matter.
      </p>
      <p>You may also contact the competent data protection authority.</p>
      <p>
          In Montenegro, the supervisory authority is the Agency for Personal Data Protection and
          Free Access to Information (Agencija za zaštitu ličnih podataka i slobodan pristup
          informacijama).
      </p>
      <p>
          Where the GDPR applies, you may also have the right to lodge a complaint with a
          competent supervisory authority in the EEA.
      </p>

      <h2 className={styles.h2}>11. Cookies and Analytics</h2>
      <p>
          NORBIL does not currently use advertising, analytics or other non-essential cookies on
          this website.
      </p>
      <p>
          Limited technical information may nevertheless be processed automatically by our
          hosting, security or email providers in order to deliver and protect their
          services.
      </p>
      <p>
          The security check on the request form (Cloudflare Turnstile) loads only
          when you start to fill in your details, or send the form. We use it only to
          protect the form against automated abuse.
      </p>
      <p>
          If we introduce analytics, advertising technologies or other non-essential cookies in
          the future, this Privacy Policy will be updated and an appropriate consent mechanism
          will be implemented where legally required.
      </p>

      <h2 className={styles.h2}>12. Automated Decision-Making</h2>
      <p>
          NORBIL does not use personal information submitted through the rental request form to
          make decisions about you solely through automated decision-making or profiling that
          produces legal or similarly significant effects.
      </p>
      <p>Rental requests are reviewed before a reservation is confirmed.</p>

      <h2 className={styles.h2}>13. Security</h2>
      <p>
          We take reasonable technical and organisational measures designed to protect personal
          data against unauthorised access, loss, misuse, alteration or disclosure.
      </p>
      <p>
          However, no method of transmission over the internet or electronic storage can be
          guaranteed to be completely secure.
      </p>

      <h2 className={styles.h2}>14. Changes to This Privacy Policy</h2>
      <p>
          We may update this Privacy Policy where our services, service providers or legal
          obligations change.
      </p>
      <p>
          The current version and its last-updated date will always be published on this website.
      </p>

      <h2 className={styles.h2}>15. Contact</h2>
      <p>For privacy questions or requests concerning your personal data, contact:</p>
      <address className={styles.address}>
          NORBIL DOO<br />
          Mojanska Ulica 51, Mojanovići, Zeta, Montenegro<br />
          Phone: <a href="tel:+38267961062">+382 67 961 062</a><br />
          Email: <a href="mailto:booking@norbil.me">booking@norbil.me</a>
      </address>
    </>
  )
}
