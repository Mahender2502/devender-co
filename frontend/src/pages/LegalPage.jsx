import { useLocation, Link } from 'react-router-dom';
import './LegalPage.css';

const legalContent = {
  '/privacy-policy': {
    title: 'Privacy Policy',
    label: 'Regulatory Information',
    content: `Devender and Co ("we", "our", "us") respects client confidentiality and is committed to protecting all personal and financial data shared with our firm.

1. Information Collection
We collect information provided directly by clients when interacting with our website (such as Name, Email, Phone Number, Service Domain, and Inquiry Context).

2. Purpose of Data Use
Information collected is utilized exclusively to provide Chartered Accountant services, process consultation requests, conduct regulatory verifications, and communicate regarding statutory matters. We do not monetize or share client details with unauthorized third parties.

3. Professional Standards & Data Confidentiality
In compliance with the Code of Ethics issued by the Institute of Chartered Accountants of India (ICAI), all client information is kept strictly confidential.

4. Contact
For any data privacy inquiries, please contact our office at info@devenderandco.com.`
  },
  '/terms': {
    title: 'Terms & Conditions',
    label: 'Legal Terms',
    content: `Welcome to the official website of Devender and Co, Chartered Accountants.

1. Professional Disclaimer
The materials and information on this website are provided for general guidance and informational purposes only. Accessing this site does not establish a formal client-auditor relationship.

2. Intellectual Property
All content, design systems, logos, and written materials on this site are the property of Devender and Co.

3. ICAI Guidelines
Services and professional representations adhere strictly to the rules, regulations, and guidelines prescribed by the Institute of Chartered Accountants of India (ICAI).

4. Jurisdiction
These terms are governed by the laws of India, and any disputes are subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.`
  },
  '/disclaimer': {
    title: 'ICAI Regulatory Disclaimer',
    label: 'Professional Notice',
    content: `Regulatory Notice as per Institute of Chartered Accountants of India (ICAI) Guidelines:

Under the regulations of the ICAI, Chartered Accountant firms are restricted from soliciting work or advertising through public media.

By accessing this website, the user explicitly acknowledges:
1. The user has sought information about Devender and Co voluntarily for their own knowledge and information.
2. There has been no solicitation, invitation, advertisement, or inducement of any kind from Devender and Co or any of its partners.
3. Content on this site is purely informational and does not constitute formal legal, accounting, tax, or audit advice.

For specific professional engagement, please contact our Begumpet office.`
  }
};

export default function LegalPage() {
  const { pathname } = useLocation();
  const pageData = legalContent[pathname] || legalContent['/disclaimer'];

  return (
    <>
      <section className="page-hero section-light" aria-label="Legal document">
        <div className="container page-hero__inner">
          <span className="eyebrow-badge">{pageData.label}</span>
          <h1 className="page-hero__title">{pageData.title}</h1>
        </div>
      </section>

      <section className="legal section-white">
        <div className="container container-narrow">
          <div className="legal__card">
            <div className="legal__text">
              {pageData.content.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="legal__footer">
              <Link to="/" className="btn btn-outline">Return to Home</Link>
              <Link to="/contact" className="btn btn-primary">Contact Office</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
