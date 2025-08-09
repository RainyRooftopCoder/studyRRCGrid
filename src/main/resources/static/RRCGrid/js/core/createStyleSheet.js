
export function createStyleSheet(shadowRoot, hrefs = []) {
    // const link = document.createElement('link');
    // link.rel = 'stylesheet';
    // link.href = '/RRCGrid/css/rrc-style.css';
    //
    // return link;

    hrefs.forEach(href => {
        console.log(href);
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href; //new URL(href, import.meta.url).toString();
        shadowRoot.appendChild(link);
    });
}