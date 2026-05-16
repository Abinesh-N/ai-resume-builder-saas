import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

interface RequestLike {
  headers: Record<string, string | string[] | undefined>;
}

@Injectable()
export class DevAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    if (process.env.NODE_ENV !== 'production') {
      return true;
    }
    const request = context.switchToHttp().getRequest<RequestLike>();
    const authorization = request.headers.authorization;
    const token = Array.isArray(authorization) ? authorization[0] : authorization;
    if (!token?.startsWith('Bearer ') || token.length <= 'Bearer '.length) {
      throw new UnauthorizedException('Bearer token required');
    }
    return true;
  }
}
