import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { LoginUseCase } from '../application/use-cases/login.use-case';
import { Public } from '../../../shared/decorators/public.decorator';
import { wrapOne } from '../../../shared/dto/api-response.dto';

class LoginDto {
  @ApiProperty({ example: 'admin@example.local' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'CHANGE_ME' })
  @IsString()
  @MinLength(8)
  password!: string;
}

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

  @Post('login')
  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Obtain JWT access token' })
  @ApiResponse({ status: 200, description: 'Login successful, tokens returned' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() dto: LoginDto) {
    const result = await this.loginUseCase.execute(dto);
    return wrapOne(result);
  }

  @Post('refresh')
  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access token using refresh token' })
  async refresh(@Body() _dto: unknown) {
    // TODO: implement RefreshTokenUseCase
    throw new Error('Not implemented');
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Invalidate current session' })
  async logout() {
    // TODO: implement token revocation if needed
    return;
  }
}
