import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User } from './entities/user.entity';

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  fullName?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async signToken(user: AuthUser): Promise<string> {
    return this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });
  }

  async verifyToken(token: string): Promise<AuthUser> {
    try {
      const payload = await this.jwtService.verifyAsync(token);
      return {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
      };
    } catch {
      throw new UnauthorizedException('Token invalide ou expiré');
    }
  }

  /**
   * Inscription : crée un compte utilisateur dans PostgreSQL.
   * Refuse les emails déjà utilisés et les mots de passe faibles (< 8 car.).
   */
  async register(input: RegisterInput): Promise<{
    user: { id: string; email: string; fullName: string | null };
    token: string;
  }> {
    const email = input.email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new UnauthorizedException('Adresse email invalide');
    }
    if (input.password.length < 8) {
      throw new UnauthorizedException(
        'Mot de passe trop court (minimum 8 caractères)',
      );
    }

    const existing = await this.userRepository.findOne({
      where: { email },
    });
    if (existing) {
      throw new ConflictException('Un compte existe déjà avec cet email');
    }

    const passwordHash = await this.hashPassword(input.password);
    const user = this.userRepository.create({
      email,
      passwordHash,
      fullName: input.fullName?.trim() || null,
      // Rôle par défaut : 'user' (résolu côté application, sans table roles en V1)
      roleId: null,
      isActive: true,
    });
    const saved = await this.userRepository.save(user);

    const token = await this.signToken({
      id: saved.id,
      email: saved.email,
      role: 'user',
    });

    return {
      user: { id: saved.id, email: saved.email, fullName: saved.fullName },
      token,
    };
  }

  /**
   * Connexion : vérifie les identifiants contre PostgreSQL et émet un JWT.
   */
  async login(input: LoginInput): Promise<{
    user: { id: string; email: string; fullName: string | null };
    token: string;
  }> {
    const email = input.email.trim().toLowerCase();
    const user = await this.userRepository.findOne({ where: { email } });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const valid = await this.verifyPassword(input.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    // Mettre à jour la dernière connexion
    user.lastLoginAt = new Date();
    await this.userRepository.save(user);

    const token = await this.signToken({
      id: user.id,
      email: user.email,
      role: 'user',
    });

    return {
      user: { id: user.id, email: user.email, fullName: user.fullName },
      token,
    };
  }

  /**
   * Récupère un utilisateur par ID (pour les guards et le profil).
   */
  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }
}