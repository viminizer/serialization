import { Exclude, Expose, Transform } from 'class-transformer';

interface User {
  _id: number;
  name: string;
  age: number;
  password: string;
  _v: number;
}

export class UserResponseDto {
  @Expose()
  @Transform(({ obj }) => String(obj._id))
  id: string;

  @Expose()
  name: string;

  @Expose()
  age: number;

  @Exclude()
  password: string;

  @Exclude()
  _v: number;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}
