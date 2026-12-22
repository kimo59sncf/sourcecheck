import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

export interface PlatformMetadata {
  platform: string;
  title: string | null;
  authorName: string | null;
  authorUrl: string | null;
  thumbnailUrl: string | null;
  providerName: string | null;
  raw: Record<string, unknown> | null;
}

/**
 * Connecteurs de plateformes.
 *
 * Extraction des métadonnées autorisées via les endpoints oEmbed publics.
 * Aucun contournement de DRM, CAPTCHA ou restriction d'accès.
 */
@Injectable()
export class ConnectorsService {
  constructor(private readonly httpService: HttpService) {}

  private readonly oembedEndpoints: Record<string, string> = {
    youtube: 'https://www.youtube.com/oembed',
    tiktok: 'https://www.tiktok.com/oembed',
    instagram: 'https://graph.facebook.com/v18.0/instagram_oembed',
    facebook: 'https://graph.facebook.com/v18.0/oembed_video',
  };

  /**
   * Récupère les métadonnées autorisées d'une vidéo via oEmbed.
   * Retourne null si la plateforme n'est pas supportée ou si l'appel échoue.
   */
  async fetchMetadata(
    platform: string,
    url: string,
  ): Promise<PlatformMetadata | null> {
    const endpoint = this.oembedEndpoints[platform];
    if (!endpoint) {
      return null;
    }

    try {
      const response = await firstValueFrom(
        this.httpService.get(endpoint, {
          params: { url, format: 'json' },
          timeout: 10000,
          headers: { 'User-Agent': 'SourceCheck/0.1' },
        }),
      );

      const data = response.data as Record<string, unknown>;

      return {
        platform,
        title: (data.title as string) ?? null,
        authorName: (data.author_name as string) ?? null,
        authorUrl: (data.author_url as string) ?? null,
        thumbnailUrl: (data.thumbnail_url as string) ?? null,
        providerName: (data.provider_name as string) ?? null,
        raw: data,
      };
    } catch {
      // L'échec d'extraction n'est pas bloquant : on retourne null.
      return null;
    }
  }
}