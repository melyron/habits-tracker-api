import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { Logger, ValidationPipe } from "@nestjs/common";

import { AppModule } from "./app.module";
import { HttpInterceptor } from "./common/interceptors/http.interceptor";
import { TimeoutInterceptor } from "./common/interceptors/timeout.interceptor";

(async () => {
    const app = await NestFactory.create(AppModule);

    const configService = app.get(ConfigService);
    const port = configService.get<number>("PORT")!;
    const globalPrefix = configService.get<string>("API_PREFIX")!;

    app.setGlobalPrefix(globalPrefix);

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
            transformOptions: {
                enableImplicitConversion: true,
            },
        }),
    );

    app.useGlobalInterceptors(
        new HttpInterceptor(),
        new TimeoutInterceptor(),
    );

    app.enableCors({
        origin: configService.get<string>("CORS")?.split(",") || "*",
        credentials: true,
    });

    app.enableShutdownHooks();

    await app.listen(port);
    (new Logger("Bootstrap")).log(`🚀 App is running | :${port}/${globalPrefix}`);
})();
