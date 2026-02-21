import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// createParamDecorator adalah fungsi bawaan NestJS untuk membuat decorator kustom
export const CurrentUser = createParamDecorator(
  /**
   * data: Argumen yang dilewatkan ke decorator, misal @CurrentUser('admin').
   * Karena di sini tipenya 'never', berarti kita tidak berekspektasi ada data yang masuk.
   * * context: Ini adalah ExecutionContext yang berisi detail tentang request yang sedang berjalan.
   */
  (data: never, context: ExecutionContext) => {
    // switchToHttp() mengubah context menjadi context HTTP.
    // getRequest() mengambil object Request standar (dari Express atau Fastify).
    const request = context.switchToHttp().getRequest();
    return request.currentUser;
  },
);
