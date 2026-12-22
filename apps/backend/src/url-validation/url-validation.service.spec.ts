import { UrlValidationService } from './url-validation.service';

describe('UrlValidationService', () => {
  let service: UrlValidationService;

  beforeEach(() => {
    service = new UrlValidationService();
  });

  describe('normalize', () => {
    it('doit normaliser une URL YouTube valide', () => {
      const result = service.normalize('https://www.youtube.com/watch?v=abc123');
      expect(result).not.toBeNull();
      expect(result?.platform).toBe('youtube');
      expect(result?.isAccessible).toBe(true);
    });

    it('doit identifier TikTok', () => {
      const result = service.normalize('https://www.tiktok.com/@user/video/123');
      expect(result?.platform).toBe('tiktok');
    });

    it('doit identifier Instagram', () => {
      const result = service.normalize('https://www.instagram.com/reel/abc/');
      expect(result?.platform).toBe('instagram');
    });

    it('doit identifier Facebook', () => {
      const result = service.normalize('https://www.facebook.com/watch/?v=123');
      expect(result?.platform).toBe('facebook');
    });

    it('doit rejeter un schéma non http(s)', () => {
      const result = service.normalize('ftp://example.com/video');
      expect(result).toBeNull();
    });

    it('doit rejeter une URL invalide', () => {
      const result = service.normalize('not-a-url');
      expect(result).toBeNull();
    });

    it('doit retourner platform null pour un domaine non supporté', () => {
      const result = service.normalize('https://example.com/video');
      expect(result?.platform).toBeNull();
      expect(result?.isAccessible).toBe(false);
    });
  });

  describe('isSafeUrl (SSRF)', () => {
    it('doit bloquer une IP loopback', async () => {
      const result = await service.isSafeUrl('http://127.0.0.1:8080/admin');
      expect(result).toBe(false);
    });

    it('doit bloquer une IP privée 10.x', async () => {
      const result = await service.isSafeUrl('http://10.0.0.1/internal');
      expect(result).toBe(false);
    });

    it('doit bloquer une IP privée 192.168.x', async () => {
      const result = await service.isSafeUrl('http://192.168.1.1/');
      expect(result).toBe(false);
    });

    it('doit bloquer une IP link-local 169.254.x', async () => {
      const result = await service.isSafeUrl('http://169.254.169.254/latest/meta-data');
      expect(result).toBe(false);
    });

    it('doit bloquer une IP IPv6 loopback', async () => {
      const result = await service.isSafeUrl('http://[::1]:8080/');
      expect(result).toBe(false);
    });

    it('doit rejeter un schéma non http(s)', async () => {
      const result = await service.isSafeUrl('file:///etc/passwd');
      expect(result).toBe(false);
    });
  });
});