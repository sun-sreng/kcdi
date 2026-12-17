-- Seeds the /contact page content with the text it had when it was hard-coded.
-- INSERT OR IGNORE so re-running never overwrites content edited since.
INSERT OR IGNORE INTO `site_settings` (`key`, `value`) VALUES
('contact.copy', json('{
  "title": "Contact Us",
  "intro": "Have questions about KCDI? We''d love to hear from you. Get in touch with our team.",
  "channelsTitle": "Get in Touch",
  "topicsTitle": "What can we help you with?",
  "faqTitle": "Frequently Asked Questions",
  "faqText": "Check our FAQ section for quick answers to common questions about using KCDI.",
  "faqButton": "View FAQ",
  "communityTitle": "Join Our Community",
  "communityText": "Connect with fellow Khmer creators and stay updated on new features and cultural celebrations.",
  "responseTimeTitle": "Our Response Time",
  "responseTimeText": "We typically respond to all inquiries within 24 hours during business days. For urgent technical issues, please include \"URGENT\" in your subject line."
}')),
('contact.channels', json('[
  { "type": "email", "label": "Email", "value": "sun.sreng123@gmail.com", "note": "We''ll late to respond" },
  { "type": "phone", "label": "Phone", "value": "+1 (555) 123-4567", "note": "Mon-Fri, 9AM-6PM PST" },
  { "type": "address", "label": "Address", "value": "Phnom Penh, Cambodia" }
]')),
('contact.topics', json('[
  { "title": "Technical Support", "description": "Issues with frame creation or downloads" },
  { "title": "Feature Requests", "description": "Suggestions for new frames or features" },
  { "title": "Cultural Inquiries", "description": "Questions about Khmer cultural elements" },
  { "title": "Partnership", "description": "Collaboration opportunities" }
]')),
('contact.social', json('[
  { "label": "Facebook", "url": "" },
  { "label": "Instagram", "url": "" }
]'));
