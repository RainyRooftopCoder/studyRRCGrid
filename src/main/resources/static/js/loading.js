/**
 * 로딩 실행 함수
 * @param parentId 부모 아이디
 * @close document.getElementById("loadingView")?.remove();
 */
function createLoadingView(parentId) {
    // 중복 방지: 이미 있으면 제거
    const existing = document.getElementById("loadingView");
    if (existing) existing.remove();

    /* 로딩 전체 화면 */
    const loadingView = document.createElement("div");
    loadingView.id = "loadingView";
    loadingView.style.position = "fixed";
    loadingView.style.top = 0;
    loadingView.style.left = 0;
    loadingView.style.width = "100vw";
    loadingView.style.height = "100vh";
    loadingView.style.backgroundColor = "rgba(0,0,0,0.5)";
    loadingView.style.display = "flex";
    loadingView.style.flexDirection = "column";
    loadingView.style.justifyContent = "center";
    loadingView.style.alignItems = "center";
    loadingView.style.zIndex = 9999;

    /* 로딩 이미지 */
    const loadingImg = document.createElement("img");
    loadingImg.src = "/icon/bar_white_loading.gif"; // 여기에 사용하려는 GIF 경로 넣으세요
    loadingImg.alt = "Loading...";
    loadingImg.style.width = "6rem";
    loadingImg.style.height = "6rem";

    loadingView.appendChild(loadingImg);
   // document.querySelector("#wrapper").appendChild(loadingView);
    document.getElementById(parentId).appendChild(loadingView);
}