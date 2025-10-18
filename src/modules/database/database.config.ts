import { registerAs } from "@nestjs/config";
import * as Joi from "joi";

export default registerAs("database", () => {
    const envVars = Joi.object({
        DB_HOST: Joi.string().required(),
        DB_PORT: Joi.number().default(5432),
        DB_USER: Joi.string().required(),
        DB_PASSWORD: Joi.string().required(),
        DB_NAME: Joi.string().required(),
        DB_SSL: Joi.boolean().default(false),
    }).validate(process.env, { allowUnknown: true, abortEarly: false });

    if (envVars.error) {
        throw new Error(`Database config validation error: ${envVars.error.message}`);
    }

    const values = envVars.value;

    return {
        host: values.DB_HOST,
        port: values.DB_PORT,
        user: values.DB_USER,
        password: values.DB_PASSWORD,
        name: values.DB_NAME,
        ssl: values.DB_SSL,
    };
});