export enum AccountStatus {
    ACTIVE = 'active', // trạng thái hoạt động
    INACTIVE = 'inactive', // trạng thái không hoạt động
    SUSPENDED = 'suspended', // trạng thái bị treo
    BUSYNESS = 'busyness', // trạng thái bận
}

export enum ApprovalStatus {
    PENDING_PROFILE = 'pending_profile', // trạng thái chờ hồ sơ
    PENDING_APPROVAL = 'pending_approval', // trạng thái chờ phê duyệt
    ACTIVE = 'active', // trạng thái hoạt động
    REJECTED = 'rejected', // trạng thái bị từ chối
}

export interface ProfileData {
    full_name: string;
    gender: string;
    date_of_birth: string;
    address: string;
    email: string;
    avatar_url: string | null;
}

export interface UpdateProfileResponse {
    message: string;
    status: number;
    reasonStatusCode: string;
    data: ProfileData;
    is_success: boolean;
    includeData: boolean;
}
