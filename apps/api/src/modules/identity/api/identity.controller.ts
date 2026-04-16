import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaginationDto } from '../../../shared/dto/pagination.dto';

@ApiTags('identity')
@ApiBearerAuth('JWT')
@Controller('identity')
export class IdentityController {
  @Get('users')
  @ApiOperation({ summary: 'List users' })
  async listUsers(@Query() _query: PaginationDto) {
    // TODO: implement ListUsersUseCase
    throw new Error('Not implemented');
  }

  @Get('roles')
  @ApiOperation({ summary: 'List roles with permissions' })
  async listRoles() {
    // TODO: implement ListRolesUseCase
    throw new Error('Not implemented');
  }

  @Get('permissions')
  @ApiOperation({ summary: 'List all available permissions' })
  async listPermissions() {
    // TODO: implement ListPermissionsUseCase
    throw new Error('Not implemented');
  }
}
