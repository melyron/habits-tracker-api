import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigModule, ConfigService } from "@nestjs/config";
import databaseConfig from "./database.config";

import { User } from "../users/user.entity";
import { Habit } from "../habits/entities/habit.entity";
import { HabitLog } from "../habits/entities/habit-log.entity";

@Module({
    imports: [
        ConfigModule.forFeature(databaseConfig),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: "postgres",
                host: configService.get<string>("database.host")!,
                port: configService.get<number>("database.port")!,
                username: configService.get<string>("database.user")!,
                password: configService.get<string>("database.password")!,
                database: configService.get<string>("database.name")!,
                ssl: configService.get<boolean>("database.ssl")
                    ? { rejectUnauthorized: false }
                    : false,
                entities: [User, Habit, HabitLog],
                autoLoadEntities: true,
                synchronize: process.env["NODE_ENV"] !== "production",
                logging: process.env["NODE_ENV"] === "development",
            }),
        }),
    ],
    exports: [TypeOrmModule],
})
export class DatabaseModule {}
