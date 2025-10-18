import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, Index } from "typeorm";
import { Habit } from "./habit.entity";

@Entity({ name: "habit_logs" })
export class HabitLog {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "integer", name: "habit_id" })
    @Index()
    habitId!: number;

    @Column({ type: "boolean", default: false })
    done!: boolean;

    @CreateDateColumn({ type: "timestamptz", default: () => "CURRENT_TIMESTAMP" })
    created_at!: Date;

    @UpdateDateColumn({ type: "timestamptz", nullable: true })
    updated_at?: Date;

    @ManyToOne(() => Habit, habit => habit.logs, { onDelete: "CASCADE", onUpdate: "CASCADE" })
    habit!: Habit;
}