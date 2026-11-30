// src/models/auth/profile.model.ts
import { BaseEntity, Column, Entity, JoinColumn, OneToOne, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { Accounts } from './account.model';

enum Gender {
    MAN = 'man', // nam
    WOMAN = 'woman', // nữ
    OTHER = 'other', // khác
}

@Entity({ name: 'profile' })
export class Profiles extends BaseEntity {
    // account_id (Primary Key / Foreign Key)
    @PrimaryColumn({ type: 'uuid' })
    account_id: string;

    // full_name là tên đầy đủ của người dùng
    @Column({ type: 'varchar', length: 255 })
    full_name: string;

    // gender là giới tính của người dùng
    @Column({ type: 'enum', enum: Gender })
    gender: Gender;

    // date_of_birth là ngày sinh của người dùng
    @Column({ type: 'date' })
    date_of_birth: string;

    // address là địa chỉ của người dùng
    @Column({ type: 'varchar', length: 255 })
    address: string;

    // email là địa chỉ email của người dùng
    @Column({ type: 'varchar', length: 255 })
    email: string;

    // avatar_url là đường dẫn đến ảnh đại diện của người dùng
    @Column({ type: 'varchar', length: 255, nullable: true })
    avatar_url: string | null;

    // updated_at là thời gian cập nhật hồ sơ gần nhất
    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at: Date;

    // ========== Relationships ==========

    // account là tài khoản của người dùng, liên kết với bảng account qua account_id
    @OneToOne(() => Accounts, (account) => account.profile, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'account_id' })
    account: Accounts;
}
