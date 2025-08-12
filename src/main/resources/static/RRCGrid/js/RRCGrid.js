'use strict';

import { renderHeader, renderBody } from './core/renderer.js';
import {createPagination} from "./core/createPagination.js";
import {createStyleSheet} from "./core/createStyleSheet.js";
import {createInfo} from "./core/createInfo.js";
import {createToolbar} from "./core/createToolbar.js";
import {createTable} from "./core/createTable.js";
import {bindEvents} from "./core/bindEvents.js";

export default class RRCGrid extends HTMLElement {
    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });

        createStyleSheet(this.shadow, [
            '/RRCGrid/css/rrc-config.css',
            '/RRCGrid/css/rrc-style.css',
        ]);

        this._root = document.createElement('div');
        this._root.className = 'rrc-root';
        this.shadow.appendChild(this._root);

        // 내부 상태 초기화
        this.config = {
            columns: [],
            className: '',
            mode: 'read',
            parentWidth: null,
            parentHeight: null,
        };
        this.data = [];

    }

    setConfig(config = {}) {
        this.theme = config.theme || 'white';
        this.shape = config.shape || 'square';
        this.classList.toggle(`theme-${this.theme}`, true);
        this.classList.toggle(`shape-${this.shape}`, true);
        /*
        const styleClass = config.gridStyle
            ? 'theme-' + config.gridStyle.split('-')[0] + ' shape-' + config.gridStyle.split('-')[1]
            : 'theme-white shape-square';
        */

        this.config = {
            ...this.config,
            ...config,
            //className: styleClass || config.className || '', // 우선순위: gridStyle > className
        };

        //this.classList.remove('theme-white','theme-dark','shape-round','shape-square');
        //styleClass.split(' ').forEach(c => this.classList.add(c));

        // ✅ 부모 DOM 스타일 조정 (width, height)
        const parent = document.querySelector('#' + config.parentId);
        //console.log('parentId:', config.parentId, parent);
        if (parent && (config.parentWidth || config.parentHeight)) {
            if (config.parentWidth) parent.style.width = config.parentWidth;
            if (config.parentHeight) parent.style.height = config.parentHeight || 'auto';
            //parent.style.overflow = 'auto';
            parent.style.margin = '1rem 0';
            parent.style.boxSizing = 'border-box'; // overflow 잘리거나 border 문제 방지
        }
    }

    render(data = []) {
        this.data = data;

        /* Grid Style */
        //const stylesheet = createStyleSheet();
        /* 버튼 영역 */
        const toolbar = createToolbar(this.config);
        /* 데이터 정보(건수, 데이터 사이즈) */
        const info = createInfo([]);
        /* 데이터 테이블 */
        const gridWrapper = createTable([], this.config);

        // 기존 내용을 모두 지우고 새로 렌더링
        //this.shadow.innerHTML = '';
        
        /* 생성 영역 삽입 */
        this._root.replaceChildren(
            ...(this.config.gridToolBar ? [toolbar] : []),
            ...(this.config.gridInfo ? [info] : []),
            gridWrapper,
        );
        //this.shadow.appendChild(stylesheet);
        // if(this.config.gridToolBar) this.shadow.appendChild(toolbar);
        // if(this.config.gridInfo) this.shadow.appendChild(info);
        // this.shadow.appendChild(gridWrapper);
        // if(this.config.gridPagination) this.shadow.appendChild(pagination);

        /* 이벤트 저장 함수 */
        bindEvents(this, gridWrapper);
    }

    setDate(data = []) {
        //console.log(this._root);

        /* 데이터 테이블 */
        const newTable = createTable(this.data, this.config);
        /* 페이지네이션 */
        const newPagination = createPagination(this, this.data);

        const oldTable = this._root.querySelector(".rrc-root .rrc-table");
        //console.log(oldTable);

        if (oldTable) {
            oldTable.replaceWith(newTable); // ✅ 교체
        } else {
            this._root.append(newTable); // 없으면 그냥 추가
        }

        const oldPagination = this._root.querySelector(".rrc-root .rrc-pagination");
        //console.log(oldPagination);

        if (oldPagination) {
            oldPagination.replaceWith(newPagination); // ✅ 교체
        } else {
            this._root.append(newPagination); // 없으면 그냥 추가
        }
    }
}

customElements.define('rrc-grid', RRCGrid);
window.RRCGrid = RRCGrid;
