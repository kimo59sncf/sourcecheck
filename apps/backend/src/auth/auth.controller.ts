import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
import { AuthService } from './auth.service';

class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  password!: string;
}

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Connexion (placeholder — à relier à la BDD users)' })
  async login(@Body() dto: LoginDto) {
    // Placeholder : l'authentification complète sera reliée à la table users
    // en Phase 14 (sécurité). Retourne un token signé pour un utilisateur de test.
    const token = await this.authService.signToken({
      id: '00000000-0000-0000-0000-000000000000',
      email: dto.email,
      role: 'user',
    });
    return { accessToken: token };
  }
}