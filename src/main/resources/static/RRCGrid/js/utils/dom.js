import {getDefaultAlign} from "./format.js";
import {generateId} from "./RRCGridUtils.js";

/** Form 생성 함수 */
export function createInput(col, value, rowIndex) {
    let el;
    let data;
    let name;
    let id;

    switch (col.type) {
        case 'input':
        case 'text':
        case 'number':
        case 'money':
            el = document.createElement('input');
            el.value = value;
            el.name = col.key + rowIndex;
            el.id = col.key + rowIndex;

            // 정렬 스타일 적용
            el.style.textAlign = col.align || getDefaultAlign(col.type);
            break;

        case 'select':
            el = document.createElement('select');
            data = col.options.data;
            Object.entries(data || {}).forEach(([key, value]) => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = value;
                if(key === col.options.default) option.selected = true;
                el.appendChild(option);
            });
            break;

        case 'radio':
            el = document.createElement('div');
            //name = `${col.key}-${Math.random().toString(36).slice(2)}`;
            name = generateId(`${col.key}`);
            data = col.options.data;
            Object.entries(data || {}).forEach(([key, value]) => {
                //console.log(key, value);
                const label = document.createElement('label');
                const radio = document.createElement('input');

                id = generateId(`${col.key}`);
                radio.type = 'radio';
                radio.name = name;
                radio.id = id;
                radio.value = key;
                if(key === col.options.default) radio.checked = true;
                label.appendChild(radio);
                label.appendChild(document.createTextNode(value));
                el.appendChild(label);
            });
            break;

        case 'checkbox':
            el = document.createElement('div');
            // const label = document.createElement('label');
            // const checkbox = document.createElement('input');
            //name = `${col.key}-${Math.random().toString(36).slice(2)}`;
            name = generateId(`${col.key}`);
            if(col.options) {
                Object.entries(col.options || {}).forEach(([key, value]) => {
                    const label = document.createElement('label');
                    const checkbox = document.createElement('input');

                    id = generateId(`${col.key}`);
                    checkbox.type = 'checkbox';
                    checkbox.name = name;
                    checkbox.id = id;
                    checkbox.value = key;
                    //if (opt === value) checkbox.checked = true;
                    label.appendChild(checkbox);
                    label.appendChild(document.createTextNode(value));
                    el.appendChild(label);
                });
            } else {
                const label = document.createElement('label');
                const checkbox = document.createElement('input');

                id = generateId(`${col.key}`);
                checkbox.type = 'checkbox';
                checkbox.name = name;
                checkbox.id = id;
                checkbox.checked = !!value;
                label.appendChild(checkbox);
                el.appendChild(label);
            }
            break;

        case 'date':
            el = document.createElement('input');
            el.type = 'date'; // 💡 중요
            el.value = value;
            el.name = col.key + rowIndex;
            el.id = col.key + rowIndex;
            el.style.textAlign = col.align || getDefaultAlign(col.type);
            break;

        case 'time':
            el = document.createElement('input');
            el.type = 'time'; // ⏰ 브라우저 기본 TimePicker
            el.value = value;
            el.name = col.key + rowIndex;
            el.id = col.key + rowIndex;
            el.style.textAlign = col.align || getDefaultAlign(col.type);
            break;

        case 'button':
            el = document.createElement('div');
            const button = document.createElement('button');
            button.textContent = col.label || 'Button';
            button.style.width = '80%';
            button.onclick = col.options.onClick;
            el.appendChild(button);
            break;

        default:
            el = document.createTextNode(value);
    }

    el.classList?.add('grid-input');
    return el;
}
