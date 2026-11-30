// src/models/auth/dto.ts (Bước 2 - đã fix)
import { IsNotEmpty, IsString, IsOptional, IsEnum, IsDateString, IsEmail, Length, ValidateIf } from 'class-validator';
import { Transform } from 'class-transformer';
import { formatDateToISO } from '../../helpers/utils/formart_date_time.util';

export enum Gender {
    MAN = 'man',
    WOMAN = 'woman',
    OTHER = 'other',
}

export class CompleteProfileDto {
    @IsNotEmpty({ message: 'Họ tên không được để trống' })
    @IsString()
    @Length(1, 255)
    full_name: string;

    @IsNotEmpty({ message: 'Giới tính không được để trống' })
    @IsEnum(Gender, { message: 'Giới tính phải là man, woman hoặc other' })
    gender: Gender;

    @IsNotEmpty({ message: 'Ngày sinh không được để trống' })
    @Transform(({ value }) => formatDateToISO(value))
    @IsDateString({}, { message: 'Ngày sinh không hợp lệ (định dạng YYYY-MM-DD)' })
    date_of_birth: string;

    @IsNotEmpty({ message: 'Địa chỉ không được để trống' })
    @IsString()
    @Length(1, 255)
    address: string;

    @IsOptional()
    @IsEmail({}, { message: 'Email không hợp lệ' })
    @Length(0, 255)
    email?: string | null;

    @IsOptional()
    @IsString()
    @Length(0, 255)
    avatar_url?: string | null;
}

export class UpdateProfileRequest {
    @IsOptional()
    @IsString()
    @Length(1, 255)
    full_name?: string;

    @IsOptional()
    @IsEnum(Gender, { message: 'Giới tính phải là man, woman hoặc other' })
    gender?: Gender;

    @IsOptional()
    @Transform(({ value }) => (value ? formatDateToISO(value) : value))
    @IsDateString({}, { message: 'Ngày sinh không hợp lệ (định dạng YYYY-MM-DD)' })
    date_of_birth?: string;

    @IsOptional()
    @IsString()
    @Length(1, 255)
    address?: string;

    @IsOptional()
    @IsEmail({}, { message: 'Email không hợp lệ' })
    email?: string;

    /** Cho phép null để xóa avatar; nếu có giá trị thì phải là string */
    @IsOptional()
    @ValidateIf((_, v) => v !== null)
    @IsString()
    @Length(0, 255)
    avatar_url?: string | null;
}
