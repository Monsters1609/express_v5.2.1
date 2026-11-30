// src/models/auth/session_token.model.ts
import {
    BaseEntity,
    BeforeInsert,
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    PrimaryColumn,
} from 'typeorm';
import { v7 as uuidv7 } from 'uuid';
import { Accounts } from './account.model';

@Entity({ name: 'session_token' })
export class SessionTokens extends BaseEntity {
    // session_token_id (Primary Key)
    @PrimaryColumn({ type: 'uuid' })
    session_token_id: string;

    // account_id (Foreign Key)
    @Column({ type: 'uuid' })
    account_id: string;

    // refresh_token là token được sử dụng để làm mới access_token khi access_token hết hạn
    @Column({ type: 'varchar', length: 255 })
    refresh_token: string;

    // expires_at là thời gian hết hạn của refresh_token
    @Index()
    @Column({ type: 'timestamp' })
    expires_at: Date;

    // ip_address là địa chỉ IP của thiết bị đăng nhập
    @Column({ type: 'varchar', length: 45, nullable: true })
    ip_address: string | null;

    // device_info là thông tin về thiết bị đăng nhập
    @Column({ type: 'varchar', length: 255, nullable: true })
    device_info: string | null;

    // created_at là thời gian tạo session_token
    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    // ========== Relationships ==========

    @ManyToOne(() => Accounts, (account) => account.sessionTokens, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'account_id' })
    account: Accounts;

    @BeforeInsert()
    generate_session_token_id() {
        if (!this.session_token_id) {
            this.session_token_id = uuidv7();
        }
    }
}
