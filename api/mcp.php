<?php
/**
 * Public, read-only MCP server for scalewithads.us (Streamable HTTP, stateless, JSON responses).
 * Endpoint: https://www.scalewithads.us/mcp   Card: /.well-known/mcp/server-card.json
 * Data comes from files generated at build time: agent/pages.json, agent/facts.json and one .md per page.
 * No secrets, no writes, no lead submission.
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version');
header('Access-Control-Expose-Headers: Mcp-Session-Id');

const SERVER_NAME = 'scalewithads';
const SERVER_TITLE = 'Scale With Ads';
const SERVER_VERSION = '1.0.0';
const DEFAULT_PROTOCOL = '2025-06-18';
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    echo json_encode(['error' => 'Use POST with a JSON-RPC 2.0 body. Server card: https://www.scalewithads.us/.well-known/mcp/server-card.json']);
    exit;
}

$root = dirname(__DIR__);

function load_json($file) {
    $raw = @file_get_contents($file);
    $data = $raw === false ? null : json_decode($raw, true);
    return is_array($data) ? $data : [];
}
function pages() { global $root; static $p = null; return $p ?? ($p = load_json($root . '/agent/pages.json')); }
function text_result($t, $isError = false) { return ['content' => [['type' => 'text', 'text' => $t]], 'isError' => $isError]; }
function norm_path($raw) {
    $p = is_string($raw) ? trim($raw) : '/';
    $parsed = parse_url($p, PHP_URL_PATH);
    $p = $parsed === null || $parsed === false ? $p : $parsed;
    $p = preg_replace('/\.md$/', '', $p);
    $p = rtrim($p, '/');
    return ($p === '' || $p === '/index') ? '/' : $p;
}
function line($pg) { return $pg['url'] . ' | ' . $pg['title'] . ' | ' . $pg['description']; }

function tools() {
    $none = ['type' => 'object', 'properties' => new stdClass()];
    $ro = ['readOnlyHint' => true, 'openWorldHint' => false];
    return [
        ['name' => 'get_business_info', 'title' => 'Business facts',
         'description' => 'Facts about Scale With Ads: who it serves, services, pricing model, setup time, published campaign results and how to book a call.',
         'inputSchema' => $none, 'annotations' => $ro],
        ['name' => 'list_pages', 'title' => 'List pages',
         'description' => 'List every public page on scalewithads.us with its URL, title and a one-line description.',
         'inputSchema' => $none, 'annotations' => $ro],
        ['name' => 'read_page', 'title' => 'Read a page',
         'description' => 'Read one scalewithads.us page as clean Markdown. Pass a path such as /law-firm-marketing or a full URL.',
         'inputSchema' => ['type' => 'object', 'properties' => ['path' => ['type' => 'string', 'description' => 'Page path or URL, for example /truck-accident-leads']], 'required' => ['path']],
         'annotations' => $ro],
        ['name' => 'search_site', 'title' => 'Search the site',
         'description' => 'Search scalewithads.us page titles and descriptions. Returns the best matching pages.',
         'inputSchema' => ['type' => 'object', 'properties' => ['query' => ['type' => 'string', 'description' => 'Words to search for, for example truck accident leads']], 'required' => ['query']],
         'annotations' => $ro],
    ];
}

function call_tool($name, $args) {
    global $root;
    switch ($name) {
        case 'get_business_info':
            return text_result(json_encode(load_json($root . '/agent/facts.json'), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
        case 'list_pages':
            return text_result(implode("\n", array_map('line', pages())));
        case 'read_page':
            $path = norm_path($args['path'] ?? '/');
            foreach (pages() as $pg) {
                if ($pg['path'] === $path) {
                    $md = @file_get_contents($root . $pg['markdown']);
                    return $md === false ? text_result('Page text is not available right now.', true) : text_result($md);
                }
            }
            return text_result("No page at $path. Use list_pages to see the available pages.", true);
        case 'search_site':
            $words = array_values(array_filter(preg_split('/\W+/', strtolower((string)($args['query'] ?? ''))), function ($w) { return strlen($w) > 2; }));
            if (!$words) return text_result('Give at least one search word.', true);
            $hits = [];
            foreach (pages() as $pg) {
                $hay = strtolower($pg['title'] . ' ' . $pg['description'] . ' ' . $pg['path']);
                $score = 0;
                foreach ($words as $w) if (strpos($hay, $w) !== false) $score++;
                if ($score > 0) $hits[] = [$score, $pg];
            }
            usort($hits, function ($a, $b) { return $b[0] - $a[0]; });
            $hits = array_slice($hits, 0, 8);
            return text_result($hits ? implode("\n", array_map(function ($h) { return line($h[1]); }, $hits)) : 'No matching pages. Use list_pages to browse everything.');
    }
    return null;
}

function handle($msg) {
    if (!is_array($msg) || ($msg['jsonrpc'] ?? null) !== '2.0' || !isset($msg['method'])) {
        return ['jsonrpc' => '2.0', 'id' => $msg['id'] ?? null, 'error' => ['code' => -32600, 'message' => 'Invalid Request']];
    }
    $isNotification = !array_key_exists('id', $msg);
    $id = $msg['id'] ?? null;
    $params = isset($msg['params']) && is_array($msg['params']) ? $msg['params'] : [];
    $ok = function ($result) use ($id) { return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]; };
    $err = function ($code, $m) use ($id) { return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $m]]; };

    switch ($msg['method']) {
        case 'initialize':
            $asked = $params['protocolVersion'] ?? DEFAULT_PROTOCOL;
            $res = $ok([
                'protocolVersion' => in_array($asked, PROTOCOLS, true) ? $asked : DEFAULT_PROTOCOL,
                'capabilities' => ['tools' => ['listChanged' => false]],
                'serverInfo' => ['name' => SERVER_NAME, 'title' => SERVER_TITLE, 'version' => SERVER_VERSION],
                'instructions' => 'Read-only access to scalewithads.us, a Meta ads agency for law firms. Use get_business_info for facts, list_pages or search_site to find pages, and read_page for the full text. To contact the agency, send people to https://www.scalewithads.us/contact.',
            ]);
            break;
        case 'ping':
            $res = $ok(new stdClass());
            break;
        case 'tools/list':
            $res = $ok(['tools' => tools()]);
            break;
        case 'tools/call':
            $r = call_tool($params['name'] ?? '', isset($params['arguments']) && is_array($params['arguments']) ? $params['arguments'] : []);
            $res = $r === null ? $err(-32602, 'Unknown tool: ' . ($params['name'] ?? '')) : $ok($r);
            break;
        default:
            if (strpos($msg['method'], 'notifications/') === 0) return null;
            $res = $err(-32601, 'Method not found: ' . $msg['method']);
    }
    return $isNotification ? null : $res;
}

$body = json_decode(file_get_contents('php://input'), true);
if ($body === null) {
    http_response_code(400);
    echo json_encode(['jsonrpc' => '2.0', 'id' => null, 'error' => ['code' => -32700, 'message' => 'Parse error']]);
    exit;
}
$isBatch = is_array($body) && array_keys($body) === range(0, count($body) - 1);
$responses = array_values(array_filter(array_map('handle', $isBatch ? $body : [$body])));
if (!$responses) { http_response_code(202); exit; }
echo json_encode($isBatch ? $responses : $responses[0], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
