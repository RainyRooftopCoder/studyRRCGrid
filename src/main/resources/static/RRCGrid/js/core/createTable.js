import {renderBody, renderHeader} from "./renderer.js";

export function createTable(data = [], config = {}) {

    /* Grid Container */
    const wrapper = document.createElement('div');
    const table = document.createElement('table');

    wrapper.className = 'rrc-table';
    wrapper.style.width = '100%';
    wrapper.style.height = config.height;
    wrapper.style.overflow = 'auto';

    //if (config.className) table.className = config.className;

    table.style.width = '100%';

    table.appendChild(renderHeader(config.columns));
    table.appendChild(renderBody(data, config.columns, config.mode));

    wrapper.appendChild(table);

    requestAnimationFrame(() => {
        if (!Array.isArray(data) || data.length === 0) {
            const tbody = table.tBodies[0];
            const tr = tbody?.rows?.[0];
            const td = tr?.cells?.[0];
            if (!tr || !td) return;

            // 현재 그리드 래퍼/헤더 높이 측정
            const wrapperHpx = wrapper.clientHeight; // px 값
            const theadHpx = table.tHead ? table.tHead.offsetHeight : 0;

            // root font-size (HTML 기본 글자 크기)
            const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize); // px → 숫자

            // px → rem 변환
            const wrapperHrem = wrapperHpx / rootFontSize;
            const theadHrem = theadHpx / rootFontSize;

            // tr 높이를 래퍼 - 헤더 만큼으로 설정
            const fillH = Math.max(0, wrapperHrem - theadHrem);
            tr.style.height = fillH + 'rem';
            tr.style.verticalAlign = 'middle';     // 중앙정렬
            td.style.padding = '0';                // 빈 여백 제거
        }
    });

    return wrapper;
}