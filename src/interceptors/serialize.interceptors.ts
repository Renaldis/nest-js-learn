import {
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  UseInterceptors,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { plainToClass } from 'class-transformer';

interface ClassConstructor {
  new (...args: any[]): {};
}

export function Serialize(dto: ClassConstructor) {
  return UseInterceptors(new SerializeInterceptor(dto));
}

// SerializeInterceptor digunakan untuk mengubah data response (biasanya objek database)
// menjadi objek DTO (Data Transfer Object) sebelum sampai ke tangan client.
export class SerializeInterceptor implements NestInterceptor {
  constructor(private dto: any) {}

  intercept(
    context: ExecutionContext, // Menyediakan detail request yang sedang diproses
    next: CallHandler, // Memberikan akses ke 'stream' response
  ): Observable<any> | Promise<Observable<any>> {
    // --- AREA BEFORE HANDLER ---
    // Kode di sini dijalankan SEBELUM request sampai ke Controller
    console.log('Im running before the handler', context);

    return next.handle().pipe(
      // --- AREA AFTER HANDLER ---
      // .pipe(map(...)) digunakan untuk memodifikasi data yang dikirim balik oleh Controller
      map((data: any) => {
        // 'data' adalah data yang dikembalikan oleh route handler di Controller (misal: entity User)

        // plainToClass mengubah objek plain JavaScript menjadi instance dari class UserDto.
        // Opsi 'excludeExtraneousValues: true' sangat penting:
        // Ini memastikan hanya properti yang ditandai dengan @Expose() di UserDto
        // yang akan disertakan dalam response JSON akhir.
        return plainToClass(this.dto, data, {
          excludeExtraneousValues: true,
        });
      }),
    );
  }
}
