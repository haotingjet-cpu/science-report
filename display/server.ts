import { resolve } from "node:path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

function getPdfPath(args: string[]): string {
  if (args.length !== 2 || args[0] !== "-p" || !args[1].trim()) {
    throw new Error('用法：bun run display -p "PDF 路徑"');
  }

  return resolve(args[1]);
}

async function main() {
  const pdfPath = getPdfPath(Bun.argv.slice(2));
  const pdfFile = Bun.file(pdfPath);

  if (!(await pdfFile.exists())) {
    throw new Error(`找不到 PDF 檔案：${pdfPath}`);
  }

  const pdfBytes = new Uint8Array(await pdfFile.arrayBuffer());
  const loadingTask = getDocument({
    data: new Uint8Array(pdfBytes),
    // isEvalSupported: false,
  });
  const pdfDocument = await loadingTask.promise;
  const pageCount = pdfDocument.numPages;
  await loadingTask.destroy();

  if (pageCount !== 4) {
    throw new Error(`PDF 必須剛好有 4 頁，目前為 ${pageCount} 頁。`);
  }

  const root = new URL(".", import.meta.url);
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 4173,
    fetch(request) {
      const { pathname } = new URL(request.url);

      if (pathname === "/") {
        return new Response(Bun.file(new URL("./index.html", root)));
      }

      if (pathname === "/viewer.js") {
        return new Response(Bun.file(new URL("./viewer.js", root)));
      }

      if (pathname === "/styles.css") {
        return new Response(Bun.file(new URL("./styles.css", root)));
      }

      if (pathname === "/board.pdf") {
        return new Response(pdfBytes, {
          headers: { "Content-Type": "application/pdf" },
        });
      }

      if (pathname === "/pdfjs/pdf.mjs") {
        return new Response(
          Bun.file(new URL("./node_modules/pdfjs-dist/build/pdf.mjs", root)),
          { headers: { "Content-Type": "text/javascript; charset=utf-8" } },
        );
      }

      if (pathname === "/pdfjs/pdf.worker.mjs") {
        return new Response(
          Bun.file(
            new URL("./node_modules/pdfjs-dist/build/pdf.worker.mjs", root),
          ),
          { headers: { "Content-Type": "text/javascript; charset=utf-8" } },
        );
      }

      return new Response("Not found", { status: 404 });
    },
  });

  console.log(`已載入 4 頁 PDF：${pdfPath}`);
  console.log(`展板顯示器：http://${server.hostname}:${server.port}`);
  console.log("按 Ctrl+C 結束。");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
