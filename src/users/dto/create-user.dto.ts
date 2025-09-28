import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsDate,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  IsUrl,
  ValidateNested
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
//tronform จะทำก่อน validate
class Address {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.trim().toLocaleUpperCase();
    }
  })
  street: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.trim().toLocaleUpperCase();
    }
  })
  city: string;
}
export class CreateUserDto {
  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name is required' })
  name: string;

  @IsEmail()
  email: string;

  password: string;

  @Type(() => Date)
  @IsDate()
  dob: Date;

  @IsInt()
  point: number;

  @IsBoolean()
  status: boolean;

  //ถ้าใช้ isArray ต้องใช้ each true
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @IsString({ each: true })
  hashTag: string[];

  @IsUrl()
  image: string;

  @ValidateNested()
  @Type(() => Address) // การ trnsform
  address: Address;
}
