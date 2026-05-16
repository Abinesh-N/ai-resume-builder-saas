import { Body, Controller, Get, Post } from '@nestjs/common';
import type { AuthTokens } from '@resume-builder/shared';

@Controller('auth')
export class AuthController {
  @Post('register')
  register(@Body() body: { email: string; name: string }): AuthTokens {
    return this.mockTokens(body.email, body.name);
  }

  @Post('login')
  login(@Body() body: { email: string }): AuthTokens {
    return this.mockTokens(body.email, 'Local User');
  }

  @Post('refresh')
  refresh(): { accessToken: string } {
    return { accessToken: 'dev-access-token' };
  }

  @Get('me')
  me() {
    return this.mockTokens('local@example.com', 'Local User').user;
  }

  private mockTokens(email: string, name: string): AuthTokens {
    const now = new Date().toISOString();
    return {
      accessToken: 'dev-access-token',
      refreshToken: 'dev-refresh-token',
      user: { id: 'user_local', email, name, role: 'user', createdAt: now, updatedAt: now },
    };
  }
}
