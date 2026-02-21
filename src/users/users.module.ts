import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { AuthService } from './auth.service';
import { CurrentUserInterceptor } from './interceptors/current-user.interceptors';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // mengimport Entity trus nanti otomatis bakal generate Repository
  controllers: [UsersController],
  providers: [
    UsersService,
    AuthService,
    /**
     * Pendaftaran Global Interceptor khusus untuk UsersModule.
     * Kita menggunakan token 'APP_INTERCEPTOR' dari NestJS core.
     * * Manfaat cara ini:
     * Interceptor 'CurrentUserInterceptor' akan otomatis berjalan di SETIAP request
     * yang masuk ke UsersController tanpa perlu menulis @UseInterceptors() di setiap method.
     */
    {
      provide: APP_INTERCEPTOR,
      useClass: CurrentUserInterceptor,
    },
  ],
})
export class UsersModule {}
