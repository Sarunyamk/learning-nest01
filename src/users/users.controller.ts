import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('/users')
export class UsersController {
  @Get(':userId')
  // param ตัวที่สอง pipe จะทำการ validate และ tranform ให้ และถ้าอยาก customise message error
  findById(
    @Param(
      'userId',
      new ParseIntPipe({
        // errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        exceptionFactory() {
          throw new BadRequestException('userId must be a number');
        }
      })
    )
    userId: number
  ) {
    return { userId };
  }

  @Post()
  create(
    @Body()
    createUserDto: CreateUserDto
  ) {
    return createUserDto;
  }
  //เราควร blinding global เพราะ repeat code ทุก req apply (new ValidationPipe({ transform: true, whitelist: true }))
  // create(
  //   @Body(new ValidationPipe({ transform: true, whitelist: true }))
  //   createUserDto: CreateUserDto
  // ) {
  //   return createUserDto;
  // }
}
