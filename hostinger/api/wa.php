<?php
/**
 * WhatsApp click counter for the Hostinger build.
 *
 * POST /api/wa  {"page": "/law-firm-marketing/tampa-fl", "place": "floating|form|footer|link"}
 *   Sent by the site (navigator.sendBeacon) on every click on a wa.me link.
 *   Each click is appended to api/wa-clicks.log (blocked from the web by api/.htaccess).
 *
 * Daily summary: the first click after 24 hours emails a summary of the clicks since the
 * last summary to LEAD_EMAIL_TO (config.php) or hello@scalewithads.us. No setup needed.
 *
 * Optional live stats page: add 'WA_STATS_KEY' => 'a long random value' to config.php,
 * then open /api/wa?key=that-value. Without the key the stats page does not exist.
 */
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

$dir = __DIR__;
$log = $dir . '/wa-clicks.log';
$stateFile = $dir . '/wa-state.json';
$cfg = file_exists($dir . '/config.php') ? (include $dir . '/config.php') : [];

function read_clicks($log) {
    $rows = [];
    if (!is_readable($log)) return $rows;
    foreach (file($log, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $r = json_decode($line, true);
        if (is_array($r) && isset($r['at'], $r['page'], $r['place'])) $rows[] = $r;
    }
    return $rows;
}

function tally($rows, $key) {
    $t = [];
    foreach ($rows as $r) $t[$r[$key]] = ($t[$r[$key]] ?? 0) + 1;
    arsort($t);
    return $t;
}

function table($title, $counts) {
    $h = '<h3 style="font-family:sans-serif;margin:18px 0 6px">' . $title . '</h3><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">';
    foreach ($counts as $k => $n) {
        $h .= '<tr><td style="padding:4px 12px;border:1px solid #e7e5e4">' . htmlspecialchars((string) $k, ENT_QUOTES) . '</td><td style="padding:4px 12px;border:1px solid #e7e5e4;text-align:right"><b>' . (int) $n . '</b></td></tr>';
    }
    return $h . '</table>';
}

// Private stats page.
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $key = (string) ($cfg['WA_STATS_KEY'] ?? '');
    if ($key === '' || !hash_equals($key, (string) ($_GET['key'] ?? ''))) { http_response_code(404); exit; }
    $rows = read_clicks($log);
    $now = time();
    $since = function ($days) use ($rows, $now) { return array_values(array_filter($rows, function ($r) use ($days, $now) { return strtotime($r['at']) >= $now - $days * 86400; })); };
    $d30 = $since(30);
    $byDay = [];
    foreach ($d30 as $r) { $d = substr($r['at'], 0, 10); $byDay[$d] = ($byDay[$d] ?? 0) + 1; }
    krsort($byDay);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<!doctype html><meta name="robots" content="noindex"><title>WhatsApp clicks</title><body style="font-family:sans-serif;padding:20px">';
    echo '<h2>WhatsApp clicks: scalewithads.us</h2><p>All time: <b>' . count($rows) . '</b> | Last 7 days: <b>' . count($since(7)) . '</b> | Last 30 days: <b>' . count($d30) . '</b></p>';
    echo table('Last 30 days by page', tally($d30, 'page')) . table('Last 30 days by button', tally($d30, 'place')) . table('Last 30 days by day (UTC)', $byDay);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }

// Skip obvious bots.
$ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
if ($ua === '' || preg_match('/bot|crawl|spider|slurp|headless|lighthouse/i', $ua)) { http_response_code(204); exit; }

$body = json_decode(file_get_contents('php://input'), true);
$page = is_array($body) && isset($body['page']) && is_string($body['page']) ? mb_substr(trim($body['page']), 0, 200) : '';
$place = is_array($body) && isset($body['place']) && is_string($body['place']) ? $body['place'] : '';
if ($page === '' || $page[0] !== '/') $page = '/';
if (!in_array($place, ['floating', 'form', 'footer', 'link'], true)) $place = 'link';

@file_put_contents($log, json_encode(['at' => gmdate('c'), 'page' => $page, 'place' => $place]) . PHP_EOL, FILE_APPEND | LOCK_EX);

// Daily summary email, at most once every 24 hours.
$fh = @fopen($stateFile, 'c+');
if ($fh && flock($fh, LOCK_EX)) {
    $state = json_decode(stream_get_contents($fh), true);
    $last = is_array($state) && isset($state['last']) ? (int) $state['last'] : 0;
    $now = time();
    if ($last === 0) {
        $last = $now - 86400; // First click ever: report from the last 24 hours.
    }
    if ($now - $last >= 86400) {
        $rows = read_clicks($log);
        $period = array_values(array_filter($rows, function ($r) use ($last) { return strtotime($r['at']) > $last; }));
        $to = array_filter(array_map('trim', explode(',', ($cfg['LEAD_EMAIL_TO'] ?? '') ?: 'hello@scalewithads.us')));
        $from = $cfg['LEAD_EMAIL_FROM'] ?? 'Scale With Ads <hello@scalewithads.us>';
        $subject = 'WhatsApp clicks: ' . count($period) . ' since ' . gmdate('j M H:i', $last) . ' UTC (' . count($rows) . ' all time)';
        $html = '<h2 style="font-family:sans-serif">WhatsApp clicks on scalewithads.us</h2><p style="font-family:sans-serif">' . count($period) . ' clicks since ' . gmdate('j M Y H:i', $last) . ' UTC. All time: ' . count($rows) . '.</p>'
            . table('By page', tally($period, 'page')) . table('By button', tally($period, 'place'))
            . '<p style="font-family:sans-serif;color:#78716c;font-size:12px">A click means someone opened WhatsApp from the site. Check WhatsApp for the actual chats.</p>';
        $headers = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: " . $from . "\r\n";
        @mail(implode(',', $to), '=?UTF-8?B?' . base64_encode($subject) . '?=', $html, $headers);
        $last = $now;
    }
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode(['last' => $last]));
    fflush($fh);
    flock($fh, LOCK_UN);
}
if ($fh) fclose($fh);

http_response_code(204);
