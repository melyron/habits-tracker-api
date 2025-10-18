import { IsBoolean, IsOptional } from "class-validator";

export class CreateHabitLogDto {
    @IsOptional()
    @IsBoolean()
    done?: boolean = false;
}

export class UpdateHabitLogDto {
    @IsOptional()
    @IsBoolean()
    done?: boolean;
}