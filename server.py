import json
import mimetypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse


ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"

PORTFOLIO = {
    "hero": {
        "eyebrow": "BSIT STUDENT · FRONT-END & UI/UX",
        "titleLine": "Menchie",
        "titleAccent": "Egan.",
        "intro": "I’m a BSIT student at La Consolacion College Bacolod, interested in front-end development, user interface design, and emerging technologies.",
        "footnote": "BUILDING THOUGHTFUL DIGITAL EXPERIENCES",
    },
    "about": {
        "intro": "I enjoy translating ideas into clean, intuitive web and mobile interfaces that make software easy and accessible for everyday users.",
        "focus": "Through collaborative capstone research and hands-on coursework, I focus on building user-friendly screens and contributing to practical systems that solve real-world institutional and agricultural challenges.",
    },
    "expertise": [
        {
            "title": "Interface building",
            "description": "Hands-on practice creating mobile views, screens, and responsive interface layouts.",
            "skills": ["Flutter", "Stateful & stateless widgets", "Responsive UI"],
        },
        {
            "title": "UI / UX",
            "description": "Recreating layouts and shaping straightforward, accessible screens around user needs.",
            "skills": ["UI layout recreation", "Mobile screens", "Usability evaluation"],
        },
        {
            "title": "Emerging technology",
            "description": "Exploring notebook-based analysis and pre-trained computer vision models.",
            "skills": ["Google Colab", "Pre-trained YOLO26n"],
        },
    ],
    "projects": [
        {
            "name": "Assetory",
            "category": "BSIT CAPSTONE",
            "tagline": "PPGS Institutional Fixed Assets Inventory and Management System",
            "description": "A collaborative capstone research project: a web and mobile platform designed to streamline school asset tracking.",
            "contribution": "Contributed to the project documentation, describing Assetory’s purpose, asset-tracking workflow, and key features.",
            "highlights": [
                "QR code scanning for asset tracking",
                "Simple item encoding forms",
                "Clear asset reporting views",
            ],
            "skills": ["Web & mobile", "Asset tracking", "QR codes", "Capstone research"],
            "url": "https://github.com/kur0gir1/PPGS-Asset-Management",
            "linkLabel": "View GitHub repository",
        },
        {
            "name": "Lost & Found",
            "category": "GITHUB REPOSITORY",
            "tagline": "Project repository",
            "description": "Browse the repository for the project’s README, source code, and feature details.",
            "contributionLabel": "PROJECT LINK",
            "contribution": "Open the GitHub repository to review its implementation and documentation.",
            "highlights": [],
            "skills": [],
            "url": "https://github.com/chweeeee/task-3",
            "linkLabel": "View GitHub repository",
        },
        {
            "name": "Attendance App",
            "category": "GITHUB REPOSITORY",
            "tagline": "Attendance tracking app",
            "description": "Browse the repository for the project’s README, source code, and feature details.",
            "contributionLabel": "PROJECT LINK",
            "contribution": "Open the GitHub repository to review its implementation and documentation.",
            "highlights": [],
            "skills": [],
            "url": "https://github.com/chweeeee/task-3",
            "linkLabel": "View GitHub repository",
        },
        {
            "name": "UI/UX Prototype",
            "category": "FIGMA PROTOTYPE",
            "tagline": "Interactive Figma prototype",
            "description": "Explore the project’s screens and interactions in the linked Figma prototype.",
            "contributionLabel": "PROTOTYPE LINK",
            "contribution": "Open the interactive prototype to view the interface and flows.",
            "highlights": [],
            "skills": [],
            "url": "https://www.figma.com/proto/cUaT0Kp9Y61Y6YIep07svU/Untitled?node-id=22-5&t=uHFCjmVMwRngtwlX-1",
            "linkLabel": "Open Figma prototype",
        },
        {
            "name": "Calling",
            "category": "FIGMA PROTOTYPE",
            "tagline": "Interactive calling prototype",
            "description": "Explore the project’s screens and interactions in the linked Figma prototype.",
            "contributionLabel": "PROTOTYPE LINK",
            "contribution": "Open the interactive prototype to view the interface and flows.",
            "highlights": [],
            "skills": [],
            "url": "https://www.figma.com/proto/LyWkNXU88IjUnMlwx0NTC8/Untitled?node-id=1-951&t=ae9p92LEGQbmNCNY-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A951",
            "linkLabel": "Open Figma prototype",
        },
        {
            "name": "Egan Lab Midterm Exam",
            "category": "FIGMA PROTOTYPE",
            "tagline": "Interactive Figma prototype",
            "description": "Explore the project’s screens and interactions in the linked Figma prototype.",
            "contributionLabel": "PROTOTYPE LINK",
            "contribution": "Open the interactive prototype to view the interface and flows.",
            "highlights": [],
            "skills": [],
            "url": "https://www.figma.com/proto/Mg6Imxn7b00aoP08khGv1n/EGAN-LAB-MIDTERM-EXAM?node-id=54-282&starting-point-node-id=5%3A2&t=sQTi4F8c5X0nl9ab-1",
            "linkLabel": "Open Figma prototype",
        },
    ],
    "experience": {
        "summary": "Beyond classroom lectures, I take part in team-based software development, usability evaluation, and campus technology showcases.",
        "highlights": [
            {
                "title": "Capstone collaboration & usability",
                "description": "As part of a capstone triad, helped conduct system usability testing and user feedback surveys, focusing on interfaces people can navigate without extensive training.",
            },
            {
                "title": "SBIT Expo 2026",
                "description": "Explored software engineering exhibits, UI/UX competitions, and AI project demonstrations at a campus technology event.",
            },
        ],
    },
    "contact": {
        "goal": "As I work toward completing my BSIT degree, I’m seeking an IT internship or On-the-Job Training opportunity in front-end development, UI/UX design, or IT support. I’m excited to apply my interface design skills, learn from experienced mentors, and continue growing as a developer.",
        "email": "menchie.egan@lccbonline.edu.ph",
    },
}


class PortfolioHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        request_path = urlparse(self.path).path
        if request_path == "/api/portfolio":
            payload = json.dumps(PORTFOLIO, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        if request_path.startswith("/api/"):
            self.send_error(404, "API route not found")
            return

        self._serve_static(request_path)

    def _serve_static(self, request_path):
        if not DIST.is_dir():
            self.send_error(503, "Frontend build not found. Run npm run build first.")
            return

        relative_path = unquote(request_path).lstrip("/")
        target = (DIST / relative_path).resolve() if relative_path else DIST / "index.html"
        if not target.is_relative_to(DIST.resolve()):
            self.send_error(403, "Forbidden")
            return
        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            target = DIST / "index.html"

        content = target.read_bytes()
        content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
        self.send_response(200)
        self.send_header("Content-Type", f"{content_type}; charset=utf-8")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)


if __name__ == "__main__":
    address = ("127.0.0.1", 8000)
    print(f"Portfolio API available at http://{address[0]}:{address[1]}")
    ThreadingHTTPServer(address, PortfolioHandler).serve_forever()
