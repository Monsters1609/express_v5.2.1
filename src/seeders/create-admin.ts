import { auth_db_source } from '../configs';
import { Accounts, Profiles } from '../models';
import { hashPassword } from '../helpers/security';
import { v7 as uuidv7 } from 'uuid';
import { ApprovalStatus, AccountStatus, Gender } from './types';

async function createAdmin() {
    await auth_db_source.initialize();
    const accountRepo = auth_db_source.getRepository(Accounts);
    const profileRepo = auth_db_source.getRepository(Profiles);

    const adminPhone = '0949896390';

    // Kiểm tra xem admin đã tồn tại chưa
    const existingAdmin = await accountRepo.findOneBy({ phone_number: adminPhone });
    if (existingAdmin) {
        console.log('Admin đã tồn tại!');
        return;
    }

    const hashedPassword = await hashPassword('Admin@1609');

    // Tạo Account
    const account = new Accounts();
    account.account_id = uuidv7();
    account.phone_number = adminPhone;
    account.password = hashedPassword;
    account.status = AccountStatus.ACTIVE; // Online
    account.approval_status = ApprovalStatus.ACTIVE; // Đã duyệt

    await accountRepo.save(account);
    console.log('Đã tạo tài khoản Admin!');

    // Tạo Profile
    const profile = new Profiles();
    profile.account_id = account.account_id;
    profile.full_name = 'Monster Admin';
    profile.gender = Gender.MAN;
    profile.date_of_birth = '2001-09-16';
    profile.address = '250 đường Vân Trì, Viên Nội, Phúc Thịnh, Hà Nội';
    profile.email = 'ducdat169@gmail.com';

    await profileRepo.save(profile);
    console.log('Đã tạo Profile cho Admin!');

    process.exit(0);
}

createAdmin().catch(console.error);
