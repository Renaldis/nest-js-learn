import { Expose, Transform } from 'class-transformer';

export class ReportDto {
  @Expose()
  id: number;
  @Expose()
  price: number;
  @Expose()
  year: number;
  @Expose()
  lng: number;
  @Expose()
  lat: number;
  @Expose()
  make: number;
  @Expose()
  model: number;
  @Expose()
  mileage: number;
  @Expose()
  approved: boolean;

  /**
   * @Transform di sini berfungsi untuk "meratakan" (flattening) data.
   * * Kenapa dipakai?
   * Biasanya, objek 'Report' asli punya relasi 'user' yang isinya objek lengkap:
   * { id: 1, price: 5000, user: { id: 99, email: 'test@test.com' } }
   * * Dengan @Transform, kita bilang ke class-transformer:
   * "Eh, jangan ambil semua data user. Ambil 'id'-nya saja dari objek asal (obj),
   * lalu simpan ke properti 'userId' di DTO ini."
   * * Parameter { obj } adalah objek sumber (original entity) sebelum diubah jadi DTO.
   */
  @Transform(({ obj }) => obj.user.id)
  @Expose()
  userId: number;
}
