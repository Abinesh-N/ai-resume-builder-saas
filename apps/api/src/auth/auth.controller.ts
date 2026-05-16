import { Body, Controller, Get, Post } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { AuthTokens } from '@resume-builder/shared';
import { requiredJwtSecret } from './dev-auth.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly jwt: JwtService) {}

  @Post('register')
  register(@Body() body: { email: string; name: string }): AuthTokens {
    return this.tokensFor(body.email, body.name);
  }

  @Post('login')
  login(@Body() body: { email: string }): AuthTokens {
    return this.tokensFor(body.email, 'Local User');
  }

  @Post('refresh')
  refresh(@Body() body: { userId?: string; email?: string }): { accessToken: string } {
    return { accessToken: this.signAccessToken(body.userId ?? 'user_local', body.email ?? 'local@example.com') };
  }

  @Get('me')
  me() {
    return this.tokensFor('local@example.com', 'Local User').user;
  }

  private tokensFor(email: string, name: string): AuthTokens {
    const now = new Date().toISOString();
    const user = { id: `user_${Buffer.from(email).toString('base64url').slice(0, 12)}`, email, name, role: 'user' as const, createdAt: now, updatedAt: now };
    return {
      accessToken: this.signAccessToken(user.id, email),
      refreshToken: this.jwt.sign(
        { sub: user.id, email, type: 'refresh' },
        { secret: requiredJwtSecret(), expiresIn: (process.env.JWT_REFRESH_TTL ?? '7d') as never },
      ),
      user,
    };
  }

  private signAccessToken(userId: string, email: string): string {
    return this.jwt.sign(
      { sub: userId, email, type: 'access' },
      { secret: requiredJwtSecret(), expiresIn: (process.env.JWT_ACCESS_TTL ?? '15m') as never },
    );
  }
}
