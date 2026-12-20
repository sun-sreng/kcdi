-- Replaces the placeholder contact details seeded by 0002. Each WHERE matches
-- only the seeded placeholder, so content edited since is left alone.
UPDATE `site_settings` SET `value` = json('[
  { "type": "email", "label": "Email", "value": "sun.sreng123@gmail.com", "note": "We usually reply within 24 hours on business days." },
  { "type": "address", "label": "Address", "value": "Phnom Penh, Cambodia" }
]') WHERE `key` = 'contact.channels' AND `value` LIKE '%(555) 123-4567%';
--> statement-breakpoint
-- No social links yet: the page hides the community card while this list is empty.
UPDATE `site_settings` SET `value` = json('[]')
WHERE `key` = 'contact.social' AND `value` = json('[{ "label": "Facebook", "url": "" }, { "label": "Instagram", "url": "" }]');
