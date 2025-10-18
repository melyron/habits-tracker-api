import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
    ParseIntPipe, HttpCode,
} from "@nestjs/common";
import { HabitsService } from "./habits.service";
import { Habit } from "./entities/habit.entity";
import { HabitLog } from "./entities/habit-log.entity";
import { CreateHabitDto, UpdateHabitDto } from "./dto/habit.dto";
import { CreateHabitLogDto, UpdateHabitLogDto } from "./dto/habit-log.dto";

@Controller("habits")
export class HabitsController {
    constructor(private readonly habitService: HabitsService) {}

    @Get(":id")
    async get(
        @Param("id", ParseIntPipe) id: number,
    ): Promise<Habit> {
        return await this.habitService.getHabit(id);
    }

    @Put(":id")
    async update(
        @Param("id", ParseIntPipe) id: number,
        @Body() data: UpdateHabitDto,
    ): Promise<Habit | null> {
        return await this.habitService.updateHabit(id, data);
    }

    @Delete(":id")
    @HttpCode(204)
    async delete(
        @Param("id", ParseIntPipe) id: number,
    ): Promise<void> {
        await this.habitService.deleteHabit(id);
    }
}

@Controller("users/:userId/habits")
export class UserHabitsController {
    constructor(private readonly habitService: HabitsService) {}

    @Get()
    async get(
        @Param("userId", ParseIntPipe) userId: number,
    ): Promise<Habit[]> {
        return await this.habitService.findAllByUser(userId);
    }

    @Post()
    async create(
        @Param("userId", ParseIntPipe) userId: number,
        @Body() data: CreateHabitDto
    ): Promise<Habit> {
        return await this.habitService.createHabit(userId, data);
    }
}

@Controller(["habits/:habitId/logs", "habits/logs"])
export class HabitLogsController {
    constructor(private readonly habitService: HabitsService) {}

    @Get()
    async getAll(
        @Param("habitId", ParseIntPipe) habitId: number
    ): Promise<HabitLog[]> {
        return await  this.habitService.findLogs(habitId);
    }

    @Get(":logId")
    async getOne(
        @Param("logId", ParseIntPipe) logId: number,
    ): Promise<HabitLog> {
        return await this.habitService.findLog(logId);
    }

    @Post()
    async create(
        @Param("habitId", ParseIntPipe) habitId: number,
        @Body() data: CreateHabitLogDto,
    ): Promise<HabitLog> {
        return await this.habitService.createLog(habitId, data);
    }

    @Put(":logId")
    async update(
        @Param("logId", ParseIntPipe) logId: number,
        @Body() data: UpdateHabitLogDto,
    ): Promise<HabitLog> {
        return await this.habitService.updateLog(logId, data);
    }

    @Delete(":logId")
    @HttpCode(204)
    async delete(
        @Param("logId", ParseIntPipe) logId: number,
    ): Promise<void> {
        await this.habitService.deleteLog(logId);
    }
}