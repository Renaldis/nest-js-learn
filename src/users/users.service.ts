import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  create(email: string, password: string) {
    const user = this.repo.create({ email, password }); // menyimpan metadata dan memastikan entity yang bakal di save nanti nya itu lengkap entitynya

    return this.repo.save(user); // save: menyimpan data / entity baru ke database dan mengaktifkan hooks seperti afterInsert

    // jadi setiap mau save pakai create dulu
  }

  findOne(id: number) {
    if (!id) {
      return null;
    }
    // method nya bisa macem macem cek dokumentasi aja
    // https://typeorm.io/docs/working-with-entity-manager/repository-api/#additional-options
    return this.repo.findOneBy({ id });
    // return this.repo.findOne({ where: { id } });
  }

  find(email: string) {
    return this.repo.findBy({ email });
    // return this.repo.find({ where: { email } });
  }

  // update(id: number, newEmail: string, newPassword: string, dll) {} --> not good kalo client cuman mau update salah satu field.
  // contoh yang di sarankan:
  // dengan seperti ini, akan membuat jadi lebih fleksibel asal atributnya tetap sesuai dengan yang ada di Entity
  async update(id: number, attrs: Partial<User>) {
    const user = await this.findOne(id);
    if (!user) {
      throw new NotFoundException('user not found');
    }
    Object.assign(user, attrs); // seluruh property dan value attrs akan menimpa data user , jadi ke update gitu deh

    return this.repo.save(user); // mengupdate data / entity serta menyimpan ke database dan mengaktifkan hook @AfterUpdate
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    if (!user) {
      throw new NotFoundException('user not found');
    }
    return this.repo.remove(user); // menghapus data / entity serta hapus dari database dan mengaktifkan hook @AfterRemove
  }
}
