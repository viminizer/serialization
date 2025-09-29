import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { UserResponseDto } from './dto/user-response.dto';

interface User {
  _id: number;
  name: string;
  password: string;
  age: number;
  _v: number;
}

const user: User = {
  _id: 1,
  name: 'Kevin',
  password: 'changeme',
  age: 28,
  _v: 1,
};

const users: User[] = [
  {
    _id: 1,
    name: 'Kevin',
    password: 'changeme',
    age: 28,
    _v: 1,
  },
  {
    _id: 1,
    name: 'John',
    password: 'changeme',
    age: 28,
    _v: 1,
  },
];

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('user')
  getUser(): UserResponseDto {
    return new UserResponseDto(user);
  }

  @Get('users')
  getUsers(): UserResponseDto[] {
    return users.map((user) => new UserResponseDto(user));
  }
}
