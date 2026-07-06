import * as fs from "fs";
import * as http from "http";
import * as path from "path";

export class PreviewServer {

    private server?: http.Server;
    private siteRoot = "";
    private currentPage = "index.html";

    public start(siteRoot: string): void {

        this.siteRoot = siteRoot;

        if (this.server) {
            return;
        }

        this.server = http.createServer((req, res) => {

            let url = decodeURIComponent(req.url || "/");

            if (url === "/ping") {

                res.writeHead(200, {
                    "Content-Type": "text/plain"
                });

                res.end(this.currentPage);
                return;

            }

            if (url === "/") {
                url = "/" + this.currentPage;
            }

            const filePath = path.join(
                this.siteRoot,
                url.substring(1)
            );

            fs.readFile(filePath, (err, data) => {

                if (err) {
                    res.writeHead(404);
                    res.end();
                    return;
                }

                const ext = path.extname(filePath).toLowerCase();

                const mime: Record<string, string> = {
                    ".html": "text/html; charset=utf-8",
                    ".css": "text/css",
                    ".js": "application/javascript",
                    ".png": "image/png",
                    ".jpg": "image/jpeg",
                    ".jpeg": "image/jpeg",
                    ".gif": "image/gif",
                    ".svg": "image/svg+xml",
                    ".ico": "image/x-icon",
                    ".woff": "font/woff",
                    ".woff2": "font/woff2",
                    ".ttf": "font/ttf",
                    ".otf": "font/otf",
                    ".mp3": "audio/mpeg",
                    ".wav": "audio/wav"
                };

                let body = data;

                if (ext === ".html") {

                    const html = data.toString();

                    const script = `
<script>
setInterval(async () => {

    const page = await fetch("/ping").then(r => r.text());

    if (page !== location.pathname.substring(1)) {
        location.href = "/" + page;
    }

}, 300);
</script>
`;

                    body = Buffer.from(
                        html.replace(
                            "</body>",
                            script + "</body>"
                        )
                    );

                }

                res.writeHead(200, {
                    "Content-Type": mime[ext] || "application/octet-stream"
                });

                res.end(body);

            });

        });

        this.server.listen(3578);

    }

    public setCurrent(page: string): void {
        this.currentPage = page;
    }

}