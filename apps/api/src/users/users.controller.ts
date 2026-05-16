import { UseGuards, Controller, Get } from '@nestjs/common';
import { DevAuthGuard } from '../auth/dev-auth.guard.js';

@UseGuards(DevAuthGuard)
@Controller('users')
export class UsersController {
  @Get('me')
  me() {
    const now = new Date().toISOString();
    return { id: 'user_local', email: 'local@example.com', name: 'Local User', role: 'user', createdAt: now, updatedAt: now };
  }
}
