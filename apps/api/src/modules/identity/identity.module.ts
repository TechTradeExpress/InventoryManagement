import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { AuthController } from './api/auth.controller';
import { IdentityController } from './api/identity.controller';
import { LoginUseCase } from './application/use-cases/login.use-case';
import { JwtStrategy } from './infrastructure/jwt.strategy';
import { USER_REPOSITORY } from './domain/repositories/user.repository';
// TODO: import PrismaUserRepository when implemented
// import { PrismaUserRepository } from './infrastructure/repositories/prisma-user.repository';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: config.get<number>('JWT_EXPIRATION', 3600) },
      }),
    }),
  ],
  controllers: [AuthController, IdentityController],
  providers: [
    LoginUseCase,
    JwtStrategy,

    // TODO: bind USER_REPOSITORY to PrismaUserRepository
    // {
    //   provide: USER_REPOSITORY,
    //   useClass: PrismaUserRepository,
    // },
  ],
  exports: [JwtModule, PassportModule],
})
export class IdentityModule {}
