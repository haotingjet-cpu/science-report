import * as pdfjsLib from "/pdfjs/pdf.mjs";

pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.mjs";

const slots = [...document.querySelectorAll(".page")];
const status = document.querySelector(".status");
const board = document.querySelector(".board");
let pdfDocument;
let resizeTimer;
let rendering = false;
let rerenderRequested = false;

function fitBoard() {
  const viewportSize = Math.min(innerWidth, innerHeight);
  const gap = Math.min(16, Math.max(6, viewportSize * 0.01));
  const unit = Math.min(
    (innerWidth - 2 * gap) / 205,
    (innerHeight - gap) / 140,
  );

  board.style.setProperty("--page-gap", `${gap}px`);
  board.style.width = `${205 * unit + 2 * gap}px`;
  board.style.height = `${140 * unit + gap}px`;
}

function showError(message) {
  status.dataset.error = "true";
  status.textContent = message;
}

async function renderPage(pdf, pageNumber, slot) {
  const page = await pdf.getPage(pageNumber);
  const bounds = slot.getBoundingClientRect();
  const baseViewport = page.getViewport({ scale: 1 });
  const fitScale = Math.min(
    bounds.width / baseViewport.width,
    bounds.height / baseViewport.height,
  );
  const outputScale =
    (window.devicePixelRatio || 1) * (window.visualViewport?.scale || 1);
  const viewport = page.getViewport({ scale: fitScale * outputScale });
  const canvas = slot.querySelector("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error(`無法建立第 ${pageNumber} 頁的畫布。`);
  }

  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  await page.render({ canvasContext: context, viewport }).promise;
}

async function renderPages() {
  if (rendering) {
    rerenderRequested = true;
    return;
  }

  rendering = true;
  try {
    do {
      rerenderRequested = false;
      const results = await Promise.allSettled(
        slots.map((slot, index) =>
          renderPage(pdfDocument, index + 1, slot),
        ),
      );
      const failure = results.find((result) => result.status === "rejected");
      if (failure?.status === "rejected") {
        throw failure.reason;
      }
    } while (rerenderRequested);

    status.textContent = "";
    delete status.dataset.error;
  } finally {
    rendering = false;
  }
}

function handleResize() {
  fitBoard();
  if (!pdfDocument) {
    return;
  }

  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    renderPages().catch((error) => {
      showError(error instanceof Error ? error.message : "無法重新繪製 PDF。");
    });
  }, 120);
}

async function main() {
  fitBoard();
  pdfDocument = await pdfjsLib.getDocument({ url: "/board.pdf" }).promise;
  if (pdfDocument.numPages !== 4) {
    throw new Error(
      `PDF 必須剛好有 4 頁，目前為 ${pdfDocument.numPages} 頁。`,
    );
  }

  await renderPages();
}

window.addEventListener("resize", handleResize);
window.visualViewport?.addEventListener("resize", handleResize);

main().catch((error) => {
  showError(error instanceof Error ? error.message : "無法載入 PDF。");
});
