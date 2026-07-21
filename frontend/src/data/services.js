export const services = [
  {
    id: 'book-keeping-and-financial-accounting',
    title: 'Book-Keeping & Financial Accounting',
    shortDescription: 'Comprehensive bookkeeping, financial accounting, and outsourced accounting solutions tailored to your business needs.',
    icon: 'book',
    image: '/images/services/bookkeeping.png',
    description: 'We provide end-to-end bookkeeping and financial accounting services that ensure your financial records are accurate, up-to-date, and compliant with applicable standards. Our team handles everything from day-to-day transaction recording to preparing comprehensive financial statements.',
    offerings: [
      'Bookkeeping and record-keeping',
      'Financial accounting and reporting',
      'Outsourced accounting services',
      'Accounts payable and receivable management',
      'Bank reconciliation and cash flow management',
      'Financial statement preparation (Balance Sheet, P&L, Cash Flow)',
      'MIS reporting and dashboards'
    ]
  },
  {
    id: 'direct-taxation',
    title: 'Direct Taxation',
    shortDescription: 'Expert guidance on domestic taxation, international taxation, and transfer pricing for individuals and corporates.',
    icon: 'tax',
    image: 'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?q=80&w=1200&auto=format&fit=crop',
    description: 'Our Direct Taxation practice delivers strategic tax planning, compliance support, and advisory services across domestic and international domains. We help clients navigate the complex landscape of income tax regulations, optimize their tax position, and ensure full regulatory compliance.',
    offerings: [
      'Domestic Taxation — Individual and corporate tax planning and compliance',
      'International Taxation — Cross-border tax structuring and advisory',
      'Transfer Pricing — Documentation, benchmarking, and compliance',
      'Tax return preparation and filing',
      'Tax assessment and appellate representation',
      'Advance tax computation and advisory',
      'Tax due diligence for M&A transactions'
    ]
  },
  {
    id: 'indirect-taxation',
    title: 'Indirect Taxation (GST)',
    shortDescription: 'End-to-end GST compliance, advisory, and Customs Duty management across your supply chain.',
    icon: 'gst',
    image: '/images/services/indirect-taxation.jpg',
    description: 'Our Indirect Taxation team assists businesses in navigating the complexities of Goods and Services Tax (GST) and Customs Duty regulations. From registration and return filing to refunds and dispute resolution, we cover the full spectrum of indirect tax requirements.',
    offerings: [
      'Goods and Services Tax (GST) registration and compliance',
      'GST return filing (GSTR-1, GSTR-3B, Annual Returns)',
      'GST refund applications and processing',
      'GST audit and assessment support',
      'Customs Duty advisory and compliance',
      'Input Tax Credit optimization',
      'GST impact analysis and restructuring advisory'
    ]
  },
  {
    id: 'audit-and-assurance',
    title: 'Audit & Assurance',
    shortDescription: 'Statutory, internal, and tax audits conducted with the highest standards of independence and professional rigor.',
    icon: 'audit',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
    description: 'Our Audit and Assurance practice is built on a foundation of independence, integrity, and professional rigor. We conduct audits that not only ensure compliance with applicable regulations but also provide meaningful insights into your organization\'s financial health and operational efficiency.',
    offerings: [
      'Statutory Audit under the Companies Act',
      'Internal Audit and controls review',
      'Tax Audit under the Income Tax Act',
      'GST Audit and reconciliation',
      'Concurrent and stock audit',
      'Due diligence audits for M&A',
      'Special purpose audits and certifications'
    ]
  },
  {
    id: 'corporate-laws',
    title: 'Corporate Laws',
    shortDescription: 'Business setup, company incorporation, and secretarial services to ensure full regulatory compliance.',
    icon: 'corporate',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    description: 'We provide comprehensive corporate law services to help you set up, manage, and grow your business in full compliance with applicable laws and regulations. From company incorporation to ongoing secretarial compliance, our team ensures your corporate governance is robust and up-to-date.',
    offerings: [
      'Business setup and company incorporation',
      'LLP formation and partnership deeds',
      'Secretarial services and compliance',
      'ROC filings and annual compliance',
      'Corporate restructuring and mergers',
      'FEMA compliance and advisory',
      'Director and shareholder services'
    ]
  },
  {
    id: 'certification-and-attestation',
    title: 'Certification & Attestation',
    shortDescription: 'Professional certifications and attestation services for regulatory, banking, and compliance purposes.',
    icon: 'certificate',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop',
    description: 'We issue a wide range of professional certifications and attestation reports required by banks, regulatory authorities, government agencies, and other stakeholders. Each certification is backed by thorough verification and compliance with applicable professional standards.',
    offerings: [
      'Net worth certificates',
      'Turnover certificates',
      'Certificates for bank loan purposes',
      'Project report certifications',
      'MSME and Udyam registration certifications',
      'Certificates for regulatory and government submissions',
      'Financial attestation and verification reports'
    ]
  },
  {
    id: 'risk-advisory-services',
    title: 'Risk Advisory Services',
    shortDescription: 'Business valuation, debt syndication, private equity advisory, and strategic risk management solutions.',
    icon: 'risk',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1200&auto=format&fit=crop',
    description: 'Our Risk Advisory Services practice combines deep domain expertise with strategic insight to help businesses navigate complex financial challenges. From business valuation and debt structuring to private equity advisory, we deliver solutions that drive growth and mitigate risk.',
    offerings: [
      'Business Valuation — comprehensive valuation for transactions, regulatory, and strategic purposes',
      'Debt Syndication — structuring and arranging debt facilities',
      'Private Equity Advisory — fundraising, investor relations, and deal structuring',
      'Risk assessment and mitigation strategy',
      'Financial modelling and forecasting',
      'Working capital management advisory',
      'Mergers & Acquisitions advisory support'
    ]
  }
];

export const serviceCategories = [
  { label: 'All Services', value: 'all' },
  ...services.map(s => ({ label: s.title, value: s.id }))
];
