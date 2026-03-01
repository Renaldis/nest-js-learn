import { Module, MiddlewareConsumer } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { AuthService } from './auth.service';
import { CurrentUserMiddleware } from './middlewares/current-user.middleware';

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
    // {
    //   provide: APP_INTERCEPTOR,
    //   useClass: CurrentUserInterceptor,
    // },  // interceptor udah tidak digunakan, karena sudah menggunakan CurrentUserMiddleware
  ],
})
export class UsersModule {
  // membuat middleware global
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CurrentUserMiddleware).forRoutes('*');
  }
}
