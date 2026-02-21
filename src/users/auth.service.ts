import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt);

@Injectable() // biar bisa di akses di tempat lain
export class AuthService {
  constructor(private userService: UsersService) {}

  async signup(email: string, password: string) {
    // see if email is in use
    const users = await this.userService.find(email);
    if (users.length) {
      throw new BadRequestException('email in use'); // kode http 400
    }

    // hash the users password
    // Generate a salt
    const salt = randomBytes(8).toString('hex');

    // Hash the salt and the password together
    const hash = (await scrypt(password, salt, 32)) as Buffer;

    // Join the hashed result and the salt together
    const result = salt + '.' + hash.toString('hex');

    // create a new user and save it
    const user = await this.userService.create(email, result);

    // return the user
    return user;
  }

  async signin(email: string, password: string) {
    // find email already registered
    const [user] = await this.userService.find(email); // [] untuk mengembalikan object bukan array
    if (!user) {
      throw new NotFoundException('user not found'); // kode http 404
    }

    // pisahkan salt dan hash
    const [salt, storedHash] = user.password.split('.'); // separated sentences based on .

    // meng hash password yang di input dan di salt
    const hash = (await scrypt(password, salt, 32)) as Buffer;

    // membandingkan hash password dengan hash password yang ada di database
    if (storedHash !== hash.toString('hex')) {
      throw new BadRequestException('Bad password');
    }

    return user;
  }
}
