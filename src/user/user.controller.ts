import { Controller, Param, Post, Get, Body, HttpCode } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDTO } from './user.dto'
import { ApiBody } from '@nestjs/swagger'

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post("/get-user")
    @HttpCode(200)
    @ApiBody({type: UserDTO})
    getUser(@Body() dto: UserDTO) {
      return this.userService.getUser(dto)
    }

    @Post("/create-user")
    @HttpCode(201)
    @ApiBody({type: UserDTO})
    async createUser(@Body() dto: UserDTO) {
      return await this.userService.createUser(dto)
    }
}
