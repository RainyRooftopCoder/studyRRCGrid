
export function createToolbar(config = {}) {
    // 버튼 영역
    const toolbar = document.createElement('div');
    if (config.gridToolBar && config.buttons && Array.isArray(config.buttons)) {
        config.buttons.forEach(btn => {
            const button = document.createElement('button');
            const strong = document.createElement('strong');

            strong.textContent = btn.label || '버튼';
            strong.style.color = btn.options.color;
            button.appendChild(strong);

            button.type = btn.type || 'button';
            button.style.width = btn.width || '4rem';

            // 옵션 적용
            if (btn.options) {
                if (btn.options.onClick) button.addEventListener('click', btn.options.onClick);
                if (btn.options.backgroundColor) button.style.backgroundColor = btn.options.backgroundColor;
                if (btn.options.img) {
                    const img = document.createElement('img');
                    img.src = btn.options.img;
                    img.alt = '';
                    img.style.width = '1rem';
                    img.style.marginRight = '0.2rem';
                    button.prepend(img);
                }
            }

            toolbar.className = 'rrc-toolbar';
            toolbar.appendChild(button);
        });
    }

    return toolbar;
}