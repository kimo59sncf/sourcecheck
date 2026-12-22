import { Injectable } from '@nestjs/common';
import { lookup } from 'dns/promises';
import { isIP } from 'net';

export interface NormalizedUrl {
  original: string;
  normalized: string;
  platform: string | null;
  hostname: string;
  isAccessible: boolean;
}

const SUPPORTED_PLATFORMS: Record<string, string> = {
  'youtube.com': 'youtube',
  'www.youtube.com': 'youtube',
  'youtu.be': 'youtube',
  'm.youtube.com': 'youtube',
  'tiktok.com': 'tiktok',
  'www.tiktok.com': 'tiktok',
  'vm.tiktok.com': 'tiktok',
  'instagram.com': 'instagram',
  'www.instagram.com': 'instagram',
  'facebook.com': 'facebook',
  'www.facebook.com': 'facebook',
  'fb.watch': 'facebook',
};

// Plages d'adresses privées/réservées à bloquer (SSRF)
const BLOCKED_IPV4_PATTERNS = [
  /^0\./,
  /^10\./,
  /^100\.(6[4-9]|7[0-9]|8[0-9]|9[0-9]|1[01][0-9]|12[0-7])\./,
  /^127\./,
  /^169\.254\./,
  /^172\.(1[6-9]|2[0-9]|3[01])\./,
  /^192\.0\.0\./,
  /^192\.0\.2\./,
  /^192\.168\./,
  /^198\.(18|19)\./,
  /^198\.51\.100\./,
  /^203\.0\.113\./,
  /^224\./,
  /^240\./,
];

@Injectable()
export class UrlValidationService {
  /**
   * Valide et normalise une URL soumise par l'utilisateur.
   * Retourne null si l'URL est invalide ou non supportée.
   */
  normalize(rawUrl: string): NormalizedUrl | null {
    let parsed: URL;
    try {
      parsed = new URL(rawUrl.trim());
    } catch {
      return null;
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }

    const hostname = parsed.hostname.toLowerCase();
    const platform = SUPPORTED_PLATFORMS[hostname] ?? null;

    return {
      original: rawUrl.trim(),
      normalized: parsed.toString(),
      platform,
      hostname,
      isAccessible: platform !== null,
    };
  }

  /**
   * Vérifie qu'une URL ne pointe pas vers une adresse interne (protection SSRF).
   * Retourne true si l'URL est sûre, false si elle pointe vers une IP privée/réservée.
   */
  async isSafeUrl(rawUrl: string): Promise<boolean> {
    let parsed: URL;
    try {
      parsed = new URL(rawUrl.trim());
    } catch {
      return false;
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }

    const hostname = parsed.hostname;

    // Si c'est déjà une IP littérale, la vérifier directement
    if (isIP(hostname)) {
      return !this.isBlockedIp(hostname);
    }

    // Résoudre le DNS et vérifier toutes les adresses
    try {
      const addresses = await lookup(hostname, { all: true });
      if (addresses.length === 0) {
        return false;
      }
      return addresses.every((addr) => !this.isBlockedIp(addr.address));
    } catch {
      return false;
    }
  }

  private isBlockedIp(ip: string): boolean {
    if (ip.includes(':')) {
      // IPv6 : bloquer loopback, link-local, unique-local, multicast
      const lower = ip.toLowerCase();
      return (
        lower === '::1' ||
        lower === '::' ||
        lower.startsWith('fe80:') ||
        lower.startsWith('fc') ||
        lower.startsWith('fd') ||
        lower.startsWith('ff')
      );
    }
    return BLOCKED_IPV4_PATTERNS.some((pattern) => pattern.test(ip));
  }
}