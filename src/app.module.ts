import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import * as Joi from "joi";

import { DatabaseModule } from "./modules/database/database.module";
import { UsersModule } from "./modules/users/users.module";
import { HabitsModule } from "./modules/habits/habits.module";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: [".env"],
            validationSchema: Joi.object({
                NODE_ENV: Joi.string()
                    .valid("development", "production", "test")
                    .default("development"),
                PORT: Joi.number().default(3000),
                API_PREFIX: Joi.string().default("api"),
                CORS: Joi.string().default("*"),
            }),
            validationOptions: {
                allowUnknown: true,
                abortEarly: false,
            },
        }),

        DatabaseModule,
        UsersModule,
        HabitsModule,
    ],
})
export class AppModule {}