// src/modules/auth/auth.service.ts
import { auth_db_source } from '../../configs';
import { hashPassword } from '../../helpers/security';
import { Accounts } from '../../models'; // Không cần import Profiles nữa
import { SignUpDto } from './dto';

export class AuthService {
    private accountRepo = auth_db_source.getRepository(Accounts);

    public async signUp(body: SignUpDto): Promise<{ message: string; accountId: string }> {
        // Chỉ check trùng Số điện thoại
        const existedPhone = await this.accountRepo.findOneBy({ phone_number: body.phone_number });
        if (existedPhone) throw new Error('Số điện thoại đã được đăng ký');

        const hashedPassword = await hashPassword(body.password);

        const account = new Accounts();
        account.phone_number = body.phone_number;
        account.password = hashedPassword;

        // Quan trọng: Set trạng thái chờ điền profile
        account.approval_status = 'pending_profile' as typeof account.approval_status;
        account.status = 'inactive' as typeof account.status;

        await this.accountRepo.save(account);

        // Trả về accountId để FE gọi sang API Bước 2
        return {
            message: 'Tạo tài khoản thành công. Vui lòng điền thông tin cá nhân.',
            accountId: account.account_id,
        };
    }
}
