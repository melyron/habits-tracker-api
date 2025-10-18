import { Controller, Get, Put, Delete, Post, Param, Body, ParseIntPipe, HttpCode } from "@nestjs/common";
import { User } from "./user.entity";
import { UsersService } from "./users.service";
import { CreateUserDto, UpdateUserDto } from "./user.dto";

@Controller("users")
export class UsersController {
    constructor(private readonly userService: UsersService) {}

    @Post()
    async create(@Body() data: CreateUserDto) {
        return await this.userService.createUser(data);
    }

    @Get()
    async getAll(): Promise<User[]> {
        return await this.userService.findAll();
    }

    @Get(":id")
    async getOne(@Param("id", ParseIntPipe) id: number): Promise<User | null> {
        return await this.userService.findOne(id);
    }

    @Put(":id")
    async update(
        @Param("id", ParseIntPipe) id: number,
        @Body() data: UpdateUserDto,
    ): Promise<User | null> {
        return await this.userService.updateUser(id, data);
    }

    @Delete(":id")
    @HttpCode(204)
    async delete(@Param("id", ParseIntPipe) id: number): Promise<void> {
        return await this.userService.deleteUser(id);
    }
}