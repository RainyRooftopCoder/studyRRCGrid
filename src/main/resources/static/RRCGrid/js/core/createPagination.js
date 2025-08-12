
export function  createPagination(gridInstance, data = []) {
    // console.log(gridInstance);
    // console.log(gridInstance.shadowRoot);
    // console.log(gridInstance.shadowRoot.querySelector(".rrc-root .rrc-info"));
    // console.log(gridInstance.shadowRoot.querySelectorAll(".rrc-root .rrc-info"));
    // console.log(gridInstance.shadowRoot.querySelectorAll(".rrc-root .rrc-info .page-size"));

    // 페이지네이션
    const pagination = document.createElement('div');
    pagination.className = 'rrc-pagination';
    pagination.innerHTML = `
                  <button class="page-arrow" data-action="first">
                    <img src="/RRCGrid/icon/pagination_start_black_icon.png" alt="맨처음">
                  </button>
                  <button class="page-arrow" data-action="prev">
                    <img src="/RRCGrid/icon/pagination_prev_black_icon.png" alt="이전">
                  </button>
                
                  <button class="page-btn active">1</button>
                  <button class="page-btn">2</button>
                  <button class="page-btn">3</button>
                
                  <button class="page-arrow" data-action="next">
                    <img src="/RRCGrid/icon/pagination_next_black_icon.png" alt="다음">
                  </button>
                  <button class="page-arrow" data-action="last">
                    <img src="/RRCGrid/icon/pagination_end_black_icon.png" alt="맨끝">
                  </button>
                `;
    return pagination;
}