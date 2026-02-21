import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('AuthService', () => {
  let service: AuthService;
  let fakeUsersService: Partial<UsersService>;

  beforeEach(async () => {
    // 1. Buat fake/mock service dengan bantuan Partial agar tidak perlu implementasi semua method
    const users: User[] = [];
    fakeUsersService = {
      find: (email: string) => {
        const filteredUsers = users.filter((user) => user.email === email);
        return Promise.resolve(filteredUsers);
      },
      create: (email: string, password: string) => {
        const user = {
          id: Math.floor(Math.random() * 999999),
          email,
          password,
        } as User;
        users.push(user);
        return Promise.resolve(user);
      },
    };

    // 2. Setup Testing Module
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          // Memberitahu Nest: "Jika ada yang minta UsersService, kasih fakeUsersService saja"
          provide: UsersService,
          useValue: fakeUsersService,
        },
      ],
    }).compile();

    // 3. Ambil instance AuthService dari module testing
    service = module.get<AuthService>(AuthService);
  });

  it('can create an instance of auth service', async () => {
    // 4. KOREKSI UTAMA: Tambahkan Assertion (Pengecekan)
    // Memastikan bahwa service benar-benar terdefinisi (bukan null/undefined)
    expect(service).toBeDefined();
  });

  // membuat user baru
  it('creates a new user with a salted and hashed password', async () => {
    const user = await service.signup('test@gmail.com', 'password123');
    expect(user.password).not.toEqual('password123');
    const [salt, hash] = user.password.split('.');
    expect(salt).toBeDefined();
    expect(hash).toBeDefined();
  });

  // melempar error jika user register dengan email yang udah ada
  it('throws an error if user signs up with email that is in use', async () => {
    await service.signup('asdf@asdf.com', 'asdf');
    await expect(service.signup('asdf@asdf.com', 'asdf')).rejects.toThrow(
      BadRequestException,
    );
  });

  // melempar error jika pengguna sign in menggunakan email yang belum terdaftar
  it('throws if signin is called with an unused email', async () => {
    await expect(
      service.signin('asdasd@gmail.com', 'asdasdasd'),
    ).rejects.toThrow(NotFoundException);
  });

  // error jika password tidak cocok
  it('throws if an invalid password is provided', async () => {
    await service.signup('laskdjf@alskdfj.com', 'passowrd');
    await expect(
      service.signin('laskdjf@alskdfj.com', 'passowrdw'),
    ).rejects.toThrow(BadRequestException);
  });

  // mengembalikan data user jika password benar
  it('return a user if correct password is provided', async () => {
    await service.signup('test@gmail.com', 'mypassword');

    const user = await service.signin('test@gmail.com', 'mypassword');
    expect(user).toBeDefined();
  });
});
