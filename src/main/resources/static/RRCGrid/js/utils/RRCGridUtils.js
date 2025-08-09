
// 랜덤 ID 생성
export function generateId(prefix = 'id') {
    return `${prefix}-${crypto.randomUUID()}`;
}