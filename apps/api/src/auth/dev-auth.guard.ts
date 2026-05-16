import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

interface RequestLike {
  headers: Record<string, string | string[] | undefined>;
  user?: { sub: string; email?: string };
}

@Injectable()
export class DevAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestLike>();
    if (process.env.NODE_ENV !== 'production') {
      request.user = { sub: 'user_local', email: 'local@example.com' };
      return true;
    }

    const authorization = request.headers.authorization;
    const token = Array.isArray(authorization) ? authorization[0] : authorization;
    if (!token?.startsWith('Bearer ') || token.length <= 'Bearer '.length) {
      throw new UnauthorizedException('Bearer token required');
    }

    try {
      const payload = this.jwt.verify<{ sub: string; email?: string }>(token.slice('Bearer '.length), {
        secret: requiredJwtSecret(),
      });
      if (!payload.sub) {
        throw new UnauthorizedException('JWT subject required');
      }
      request.user = { sub: payload.sub, email: payload.email };
      return true;
    } catch {
      throw new UnauthorizedException('Invalid bearer token');
    }
  }
}

export function requiredJwtSecret(): string {
  const secret = process.env.JWT_ACCESS_SECRET ?? '';
  if (process.env.NODE_ENV === 'production' && secret.length < 32) {
    throw new Error('JWT_ACCESS_SECRET with at least 32 characters is required in production');
  }
  return secret || 'dev-only-change-me';
}
