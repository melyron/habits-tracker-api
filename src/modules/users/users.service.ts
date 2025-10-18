import { Injectable, ConflictException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import { CreateUserDto } from "./user.dto";

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    async findAll(): Promise<User[]> {
        return await this.userRepository.find({ relations: ["habits"] });
    }

    async findOne(id: number): Promise<User> {
        return await this.userRepository.findOneOrFail({
            where: {id},
            relations: ["habits"],
        });
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findOneBy({ email });
    }

    async createUser(data: CreateUserDto): Promise<User> {
        if (await this.findByEmail(data.email) !== null) {
            throw new ConflictException("User already exists");
        }

        return await this.userRepository.save(this.userRepository.create(data));
    }

    async updateUser(id: number, data: Partial<User>): Promise<User> {
        const user = await this.findOne(id);
        Object.assign(user, data);
        return this.userRepository.save(user);
    }

    async deleteUser(id: number): Promise<void> {
        const user = await this.findOne(id);
        await this.userRepository.delete(user.id);
    }
}