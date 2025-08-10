
const combo1 = {M: '남', F: '여'};
const combo2 = {
    A: '사과',
    B: '바나나',
    M: '메론',
    W: '수박',
};

const clickEvent = () => {
    alert('btn Click!');
}

(() => {
    const grid = new RRCGrid();
    // const grid1 = new RRCGrid();

    grid.setConfig({
        theme:'white',
        shape:'square',
        mode: 'edit',
        parentId: 'grid',
        parentWidth: '80vw',
        height: '20.8rem',
        gridToolBar: true,
        gridInfo: true,
        gridPagination: true,
        buttons: [
            {label: '추가', type: 'button', width: '4rem', options: {onClick: clickEvent, img: '', color: 'white', backgroundColor: '#4CAF50'}},
            {label: '저장', type: 'button', width: '4rem', options: {onClick: clickEvent, img: '', color: 'white', backgroundColor: '#2196F3'}},
            {label: '삭제', type: 'button', width: '4rem', options: {onClick: clickEvent, img: '', color: 'white', backgroundColor: '#F44336'}},
            {label: '엑셀다운', type: 'button', width: '6rem', options: {onClick: clickEvent, img: '', color: 'white', backgroundColor: '#2E7D32'}},
        ],
        columns: [
            { label: '', key: '', type: 'checkbox', width: '2rem'},
            // { label: '번호', key: 'no', type: 'no', width: '2rem'},
            // { label: '아이디', key: 'id', type: 'text', width: '7rem', align: 'center'},
            { label: '이름', key: 'name', type: 'text', width: '5rem', align: 'center'},
            { label: '이메일', key: 'email', type: 'text', width: '10rem'},
            { label: '생일', key: 'birthDate', type: 'date', width: '7rem'},
            // { label: '출생시간', key: 'birthTime', type: 'time', width: '7rem'},
            // { label: '급여', key: 'salary', type: 'radio', width: '10rem'},
            { label: '상태', key: 'status', type: 'text', width: '6rem', align: 'center'},
            { label: '과일', key: 'fruits', type: 'select', options: {data: combo2, default: 'M'}, width: '4rem'},
            { label: '성별', key: 'gender', type: 'checkbox', options: combo1, width: '4rem'},
            { label: '성별', key: 'gender', type: 'radio', options: {data: combo1, default: 'M'}, width: '4rem'},
            { label: '승인', key: 'status', type: 'button', options: {onClick: clickEvent, img: '', color: 'black', backgroundColor: '#43aa8b'}, width: '4rem'}
        ]
    });

    // grid1.setConfig({
    //     gridStyle: 'white-round',
    //     mode: 'read',
    //     parentId: 'grid1',
    //     parentWidth: '80vw',
    //     parentHeight: '600px',
    //     columns: [
    //         { label: '', key: 'ch', type: 'checkbox', width: '2rem'},
    //         { label: '번호', key: 'no', type: 'no', width: '2rem'},
    //         { label: '아이디', key: 'id', type: 'text', width: '7rem', align: 'center'},
    //         { label: '이름', key: 'name', type: 'text', width: '5rem', align: 'center'},
    //         { label: '이메일', key: 'email', type: 'text', width: '10rem'},
    //         { label: '생일', key: 'birthDate', type: 'date', width: '7rem'},
    //         { label: '급여', key: 'salary', type: 'money', width: '10rem'},
    //         { label: '상태', key: 'status', type: 'text', width: '6rem', align: 'center'},
    //         { label: '성별', key: 'gender', type: 'select', options: ['남', '여'], width: '4rem'}
    //     ]
    // });
    //createLoadingView("wrapper");
    // fetch('/gridData')
    //     .then(res => res.json())
    //     .then(data => {
    //         console.log('받은 데이터:', data);
    //
    //         const gridEl = document.querySelector('#grid');
    //         // const gridEl1 = document.querySelector('#grid1');
    //
    //         //console.log(gridEl);
    //         if (gridEl) {
    //             grid.render(data);
    //             gridEl.appendChild(grid);
    //             // grid1.render(data);
    //             // gridEl1.appendChild(grid1);
    //         } else {
    //             console.warn('rrc-grid element not found');
    //         }
    //         //document.getElementById("loadingView")?.remove();
    //     }).catch(err => {
    //     //document.getElementById("loadingView")?.remove();
    // });
    fetch('/api/sample')
        .then(res => res.json())
        .then(data => {
            console.log('받은 데이터:', data);

            const gridEl = document.querySelector('#grid');
            // const gridEl1 = document.querySelector('#grid1');

            //console.log(gridEl);
            if (gridEl) {
                grid.render(data);
                gridEl.appendChild(grid);
                // grid1.render(data);
                // gridEl1.appendChild(grid1);
            } else {
                console.warn('rrc-grid element not found');
            }
            //document.getElementById("loadingView")?.remove();
        }).catch(err => {
        //document.getElementById("loadingView")?.remove();
    });

/*
    createLoadingView("wrapper");

    setTimeout(() => {
        document.getElementById("loadingView")?.remove();
    }, 10000);*/
})();