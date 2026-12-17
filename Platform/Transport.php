<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Platform;

use Piwik\Config;
use Piwik\Http;

/**
 * The only way this plugin talks to the outside: Matomo's HTTP client, server side, 5 s, a fixed user agent. Tests
 * replace it (Platform\Transport in the container).
 */
class Transport
{
    private const TIMEOUT = 5;
    public const USER_AGENT = 'Feinwerk-Campaign-Manager/1.0';

    /**
     * @param list<string> $headers
     * @return array{status: int, headers: array<string, string|string[]>, body: string, error: string} status 0 when
     *         there was no answer
     */
    public function send(string $method, string $url, array $headers, ?string $body): array
    {
        $transport = $this->defaultTransport();
        // Matomo's fopen transport (hosts without curl) sends every method but POST as GET: the revoke (DELETE) would
        // reach the platform as a read. Its socket transport takes an answer without a body (204) for a broken one.
        // So such a method goes through PHP's own stream with the method kept.
        if ($transport === 'fopen' && !in_array(strtoupper($method), ['GET', 'POST'], true)) {
            return $this->sendByStream($method, $url, $headers, $body);
        }
        if ($transport === null) {
            return ['status' => 0, 'headers' => [], 'body' => '', 'error' => 'no HTTP transport on this server'];
        }

        // Matomo's client copies an incoming proxy chain (HTTP_VIA) into its Via header: leave it out
        $via = $_SERVER['HTTP_VIA'] ?? null;
        unset($_SERVER['HTTP_VIA']);
        try {
            $result = Http::sendHttpRequestBy(
                $transport,
                $url,
                self::TIMEOUT,
                self::USER_AGENT,
                null,
                null,
                0,
                false,
                false,
                false,
                true,
                $method,
                null,
                null,
                $body,
                $headers
            );
        } catch (\Throwable $e) {
            // also \Error: Matomo's fopen transport calls ini_set, which a host may have disabled
            return ['status' => 0, 'headers' => [], 'body' => '', 'error' => $e->getMessage()];
        } finally {
            if ($via !== null) {
                $_SERVER['HTTP_VIA'] = $via;
            }
        }
        if (!is_array($result)) {
            return ['status' => 0, 'headers' => [], 'body' => '', 'error' => 'no answer'];
        }

        return [
            'status' => (int) ($result['status'] ?? 0),
            'headers' => is_array($result['headers'] ?? null) ? $result['headers'] : [],
            'body' => (string) ($result['data'] ?? ''),
            'error' => '',
        ];
    }

    /** Matomo's choice of HTTP transport on this server: curl, fopen, socket or null (none) */
    protected function defaultTransport(): ?string
    {
        return Http::getTransportMethod();
    }

    /**
     * One request through PHP's http stream wrapper (allow_url_fopen is on wherever Matomo picks fopen), with Matomo's
     * proxy settings, no redirect followed, the answer read whatever its status.
     *
     * @param list<string> $headers
     * @return array{status: int, headers: array<string, string|string[]>, body: string, error: string}
     */
    private function sendByStream(string $method, string $url, array $headers, ?string $body): array
    {
        $http = [
            'method' => strtoupper($method),
            'header' => implode("\r\n", array_merge(['User-Agent: ' . self::USER_AGENT, 'Connection: close'], $headers)),
            'timeout' => self::TIMEOUT,
            'ignore_errors' => true,
            'follow_location' => 0,
            'max_redirects' => 0,
            'protocol_version' => 1.0,
        ];
        if ($body !== null && $body !== '') {
            $http['content'] = $body;
        }
        [$host, $port, $user, $password] = self::proxy($url);
        if ($host !== '' && $port !== '') {
            $http['proxy'] = 'tcp://' . $host . ':' . $port;
            $http['request_fulluri'] = true;
            if ($user !== '' && $password !== '') {
                $http['header'] .= "\r\nProxy-Authorization: Basic " . base64_encode($user . ':' . $password);
            }
        }
        try {
            $stream = @fopen($url, 'rb', false, stream_context_create(['http' => $http]));
            if ($stream === false) {
                $error = error_get_last();
                return ['status' => 0, 'headers' => [], 'body' => '', 'error' => (string) ($error['message'] ?? 'no answer')];
            }
            // the answer's header lines, from the stream itself (the same on PHP 8.1 to 8.5)
            $meta = stream_get_meta_data($stream);
            $lines = is_array($meta['wrapper_data'] ?? null) ? $meta['wrapper_data'] : [];
            $answer = (string) stream_get_contents($stream);
            fclose($stream);
        } catch (\Throwable $e) {
            return ['status' => 0, 'headers' => [], 'body' => '', 'error' => $e->getMessage()];
        }
        $status = 0;
        $out = [];
        foreach ($lines as $line) {
            if (preg_match('~^HTTP/\d(?:\.\d)?\s+(\d{3})~', (string) $line, $m)) {
                $status = (int) $m[1];
                $out = [];
                continue;
            }
            $parts = explode(':', (string) $line, 2);
            if (count($parts) === 2) {
                $out[strtolower(trim($parts[0]))] = trim($parts[1]);
            }
        }
        return ['status' => $status, 'headers' => $out, 'body' => $answer, 'error' => ''];
    }

    /** @return array{0: string, 1: string, 2: string, 3: string} Matomo's proxy host, port, user, password ('' each when none) */
    private static function proxy(string $url): array
    {
        try {
            $proxy = (array) Config::getInstance()->proxy;
        } catch (\Throwable $e) {
            return ['', '', '', ''];
        }
        $host = strtolower((string) parse_url($url, PHP_URL_HOST));
        $exclude = array_filter(array_map('trim', explode(',', (string) ($proxy['exclude'] ?? ''))));
        if ($host === '' || in_array($host, ['localhost', '127.0.0.1', '::1'], true) || in_array($host, $exclude, true)) {
            return ['', '', '', ''];
        }
        return [(string) ($proxy['host'] ?? ''), (string) ($proxy['port'] ?? ''), (string) ($proxy['username'] ?? ''), (string) ($proxy['password'] ?? '')];
    }
}
