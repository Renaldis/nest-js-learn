import { Expose } from 'class-transformer';

export class UserDto {
  // Expose-> untuk menunjukkan field sebagai output yang akan di tampilkan

  @Expose()
  id: number;

  @Expose()
  email: string;
}
