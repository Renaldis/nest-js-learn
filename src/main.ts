import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.use(
  //   cookieSession({
  //     keys: ['asdssadfa'],
  //   }),
  // );
  // dipindahkan ke app module seperti validationpipe

  // membuat global pipes
  // app.useGlobalPipes(
  //   // membuat instance validation pipe
  //   new ValidationPipe({
  //     whitelist: true, // jika true berarti hanya akan mem pass field inputan body sesuai dengan DTO aja
  //   }),
  // );
  // sudah di pindahkan ke app module, tujuan nya agar bisa testing e2e menggunakan validation pipe nya

  await app.listen(3000);
}
bootstrap();
