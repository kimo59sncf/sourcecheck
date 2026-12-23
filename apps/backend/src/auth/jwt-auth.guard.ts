import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { AuthService, AuthUser } from './auth.service';

export interface AuthenticatedRequest extends Request {
  user: AuthUser;
}

/**
 * Guard JWT : extrait le token Bearer de l'en-tête Authorization,
 * le vérifie et attache l'utilisateur à la requête.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const header = request.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Token manquant (en-tête Authorization: Bearer <token>)',
      );
    }

    const token = header.slice('Bearer '.length).trim();
    const user = await this.authService.verifyToken(token);
    request.user = user;
    return true;
  }
}