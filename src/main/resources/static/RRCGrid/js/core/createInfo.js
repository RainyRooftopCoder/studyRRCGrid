
export function createInfo(data = []) {
    // 데이터 건수 & 페이지크기
    const info = document.createElement('div');

    info.className = 'rrc-info';
    info.innerHTML = `
          <span class='count'>${data.length ? data.length : 0} 건</span>
          <select class='page-size'>
            <option value='10'>10개씩 조회</option>
            <option value='20'>20개씩 조회</option>
            <option value='30'>30개씩 조회</option>
            <option value='40'>40개씩 조회</option>
            <option value='50'>50개씩 조회</option>
            <option value='all'>전체 조회</option>
          </select>
        `;

    return info;
}