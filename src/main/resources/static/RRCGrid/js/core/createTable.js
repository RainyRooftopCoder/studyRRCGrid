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

    return wrapper;
}