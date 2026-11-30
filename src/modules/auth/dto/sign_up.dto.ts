// src/models/auth/dto.ts (Bước 1)
import { IsNotEmpty, IsString, Matches, MinLength, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class SignUpDto {
    @Transform(({ value }) => (typeof value === 'number' ? value.toString() : value))
    @IsNotEmpty({ message: 'Số điện thoại không được để trống' })
    @IsString()
    @Matches(/^(0|\+84)(\d{9})$/, {
        message: 'Số điện thoại không hợp lệ (phải là 10 số, bắt đầu bằng 0 hoặc +84)',
    })
    phone_number: string;

    @IsNotEmpty({ message: 'Mật khẩu không được để trống' })
    @IsString()
    @MinLength(8, { message: 'Mật khẩu phải có ít nhất 8 ký tự' })
    @MaxLength(255)
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/, {
        message: 'Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ thường, 1 số và 1 ký tự đặc biệt',
    })
    password: string;
}
