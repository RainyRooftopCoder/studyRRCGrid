
export function bindEvents(gridInstance, tableEl) {
    tableEl.addEventListener('focusin', (e) => {
        const td = e.target.closest('td');
        if (td) {
            td.classList.add('cell-focused');
        }
    });

    tableEl.addEventListener('focusout', (e) => {
        const td = e.target.closest('td');
        if (td) {
            td.classList.remove('cell-focused');
        }
    });

    gridInstance.shadow.addEventListener('mouseover', (e) => {
       const target = e.target;

        const toolbarTh = target.closest('.rrc-table th');
        const toolbarTd = target.closest('.rrc-table td');

        if (toolbarTh || toolbarTd) {
            (toolbarTh || toolbarTd).style.transition = 'background-color 0.2s ease';
            (toolbarTh || toolbarTd).style.backgroundColor = 'rgba(200, 200, 200, 0.3)'; // 어두운 반투명 오버레이
        }
    });

    gridInstance.shadow.addEventListener('mouseout', (e) => {
       const target = e.target;

        const toolbarTh = target.closest('.rrc-table th');
        const toolbarTd = target.closest('.rrc-table td');


        if (toolbarTh || toolbarTd) {
            (toolbarTh || toolbarTd).style.backgroundColor = ''; // 원래 색으로 복구
        }
    });

    let targetId = '';
    gridInstance.shadow.addEventListener('click', (e) => {
        const target = e.target;
        console.log(target);

        const toolbarBtn = target.closest('.rrc-toolbar button');
        //console.log(toolbarBtn);

        const pageBtn = target.closest('.rrc-pagination button');
        //console.log(pageBtn);

        const tableTr = target.closest('.rrc-table tr');
        if(tableTr && tableTr.id) {
            const selectTr = gridInstance.shadow.getElementById(targetId);

            /* 이전 로우 선택 해제 */
            if(selectTr && selectTr !== tableTr) selectTr.classList.remove('is-selected');
            /* 현재 로우 선택, 아이디 저장 */
            tableTr.classList.add('is-selected');
            targetId = tableTr.id;
        }

        const tableTh= target.closest('.rrc-table th');
        if(tableTh) {
            const thCheckbox = tableTh.querySelector('input[type=checkbox]');
            if(thCheckbox) {
                const firstCells = gridInstance.shadow.querySelectorAll('.rrc-table table tbody tr td:nth-child('+(tableTh.cellIndex + 1)+') input[type=checkbox]');
                firstCells.forEach((cell, idx) => {
                    cell.checked = thCheckbox.checked;
                });
            }
        }

        const tableTd = target.closest('.rrc-table td');
        if(tableTd) {
            console.log(tableTd);
            console.log(tableTd.cellIndex);
        }

        const tableCheckbox = target.closest('.rrc-table input[type=checkbox]');
        console.log(tableCheckbox);
    });
}