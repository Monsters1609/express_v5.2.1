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
export enum Gender {
    MAN = 'man',
    WOMAN = 'woman',
    OTHER = 'other',
}
