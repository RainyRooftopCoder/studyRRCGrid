
/** 타입별 기본 정렬 함수 */
export function getDefaultAlign(type) {
    switch (type) {
        case 'number':
        case 'money':
            return 'right';
        case 'date':
        case 'time':
        case 'no':
            return 'center';
        default:
            return 'left';
    }
}

export function formatValue(col, value) {
    if (col.type === 'money') {
        return Number(value).toLocaleString();
    }
    return value;
}