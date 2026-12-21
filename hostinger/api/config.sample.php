<?php
// Copy this file to config.php (same folder) in Hostinger's File Manager and fill it in.
// config.php is not in git, so your keys stay private and survive redeploys.
return [
    'LEAD_EMAIL_TO' => 'hello@scalewithads.us',
    'LEAD_EMAIL_FROM' => 'Scale With Ads <hello@scalewithads.us>',
    // Optional. Leave empty to send with Hostinger's built-in mail.
    'RESEND_API_KEY' => '',
    // Optional. Set a long random value to open WhatsApp click stats at /api/wa?key=VALUE.
    'WA_STATS_KEY' => '',
];
