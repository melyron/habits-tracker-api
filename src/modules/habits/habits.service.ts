import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Habit } from "./entities/habit.entity";
import { HabitLog } from "./entities/habit-log.entity";
import { CreateHabitDto, UpdateHabitDto } from "./dto/habit.dto";
import { CreateHabitLogDto, UpdateHabitLogDto } from "./dto/habit-log.dto";

@Injectable()
export class HabitsService {
    constructor(
        @InjectRepository(Habit)
        private readonly habitRepository: Repository<Habit>,

        @InjectRepository(HabitLog)
        private readonly habitLogRepository: Repository<HabitLog>,
    ) {}

    // ==== HABITS ====

    async findAllByUser(userId: number): Promise<Habit[]> {
        return await this.habitRepository.find({
            where: { userId },
            relations: ["logs"],
        });
    }

    async createHabit(userId: number, data: CreateHabitDto): Promise<Habit> {
        const habit = this.habitRepository.create({ ...data, userId });
        return await this.habitRepository.save(habit);
    }

    async updateHabit(
        id: number,
        data: UpdateHabitDto,
    ): Promise<Habit | null> {
        const habit = await this.getHabit(id);
        Object.assign(habit, data);
        return await this.habitRepository.save(habit);
    }

    async deleteHabit(id: number): Promise<void> {
        const habit = await this.getHabit(id);
        await this.habitRepository.delete(habit.id);
    }

    async getHabit(id: number): Promise<Habit> {
        return await this.habitRepository.findOneByOrFail({ id });
    }


    // ==== HABIT LOGS ====

    async findLogs(habitId: number): Promise<HabitLog[]> {
        return await this.habitLogRepository.find({ where: { habitId } });
    }

    async findLog(logId: number): Promise<HabitLog> {
        return await this.habitLogRepository.findOneByOrFail({ id: logId });
    }

    async createLog(habitId: number, data: CreateHabitLogDto): Promise<HabitLog> {
        const log = this.habitLogRepository.create({ ...data, habitId });
        return await this.habitLogRepository.save(log);
    }

    async updateLog(logId: number, data: UpdateHabitLogDto): Promise<HabitLog> {
        const log = await this.findLog(logId);
        Object.assign(log, data);
        return await this.habitLogRepository.save(log);
    }

    async deleteLog(logId: number): Promise<void> {
        const log = await this.findLog(logId);
        await this.habitLogRepository.delete(log.id);
    }
}