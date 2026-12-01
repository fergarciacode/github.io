const lifeGraphFrame = document.querySelector(".grafo-embed");

lifeGraphFrame.addEventListener("load", () => {
    lifeGraphFrame.contentWindow.postMessage({ type: "requestHeight" }, "*");
});

window.addEventListener("message", event => {
    if (event.source !== lifeGraphFrame.contentWindow) return;
    if (event.data?.type !== "setHeight") return;
    if (!Number.isFinite(event.data.height)) return;

    lifeGraphFrame.style.height = `${Math.max(320, Math.ceil(event.data.height))}px`;
});
