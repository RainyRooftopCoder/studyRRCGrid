import {formatValue, getDefaultAlign} from "../utils/format.js";
import {createInput} from "../utils/dom.js";
import {generateId} from "../utils/RRCGridUtils.js";

/** grid header 생성 함수 */
export function renderHeader(columns) {
    const thead = document.createElement('thead');
    const tr = document.createElement('tr');
    // tr.id = generateId('tr');
    tr.dataset.rowIdx = generateId('tr');

    columns.forEach(col => {
        const th = document.createElement('th');
        if(col.type === 'checkbox' && !col.options) {
            col.options = {key : col.label};
            const inputEl = createInput(col, '');
            th.appendChild(inputEl);
        } else {
            th.textContent = col.label || col.key;
        }
        th.style.textAlign = 'center';
        th.style.width = col.width || '100px';
        tr.appendChild(th);
    });

    thead.appendChild(tr);
    return thead;
}

/** grid body 생성 함수 */
export function renderBody(data, columns, mode = 'read') {
    const tbody = document.createElement('tbody');

    if (!Array.isArray(data) || data.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = columns.length;
        td.textContent = '조회된 데이터가 없습니다.';
        td.style.textAlign = 'center';
        tr.appendChild(td);
        tbody.appendChild(tr);
        return tbody;
    }

    data.forEach((row, rowIndex) => {
        const tr = document.createElement('tr');
        // tr.id = generateId('tr');
        tr.dataset.rowIdx = generateId('tr');

        columns.forEach((col, colIndex) => {
            const td = document.createElement('td');
            td.style.textAlign = col.align || getDefaultAlign(col.type);

            const value = col.type === 'no' ? rowIndex + 1 : row[col.key] ?? '';

            if (mode === 'edit') {
                const inputEl = createInput(col, value, rowIndex);
                td.appendChild(inputEl);
            } else {
                if(col.type === 'checkbox') {
                    const inputEl = createInput(col, value, rowIndex);
                    td.appendChild(inputEl);
                } else {
                    const span = document.createElement('span');
                    span.textContent = formatValue(col, value);
                    td.appendChild(span);
                }
            }

            tr.appendChild(td);
        });

        tbody.appendChild(tr);
    });

    return tbody;
}


