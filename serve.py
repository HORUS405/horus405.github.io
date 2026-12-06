#!/usr/bin/env python3
"""
SPA-aware static development/preview server for HORUS405 Portfolio (dist/).
Serves static assets from ./dist and falls back to ./dist/index.html for client-side routes.
"""
import http.server
import os
import socketserver

PORT = 4173
DIST_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dist")


class SpaHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST_DIR, **kwargs)

    def do_GET(self):
        requested_path = self.translate_path(self.path)
        if os.path.exists(requested_path):
            return super().do_GET()
        # Fallback to index.html for client-side React Router routes
        self.path = "/index.html"
        return super().do_GET()


if __name__ == "__main__":
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", PORT), SpaHandler) as httpd:
        print(f"[HORUS405] Serving production build from {DIST_DIR} at http://localhost:{PORT}")
        httpd.serve_forever()
