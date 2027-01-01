import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { WindowControls } from "../components";
import WindowWrapper from "../hoc/WindowWrapper";

import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
	"pdfjs-dist/build/pdf.worker.min.mjs",
	import.meta.url
).toString();

const Resume = () => {
	const documentRef = useRef<HTMLDivElement>(null);
	const [pageWidth, setPageWidth] = useState<number>();

	useEffect(() => {
		const element = documentRef.current;
		if (!element) return;

		const observer = new ResizeObserver(([entry]) => {
			setPageWidth(Math.floor(entry.contentRect.width));
		});
		observer.observe(element);

		return () => observer.disconnect();
	}, []);

	return (
		<>
			<div id="window-header">
				<WindowControls target="resume" />
				<h2>Resume.pdf</h2>
				<a
					href="/files/resume.pdf"
					download
					className="cursor-pointer"
					title="Download Resume"
				>
					<Download className="icon" />
				</a>
			</div>
			<div className="resume-document" ref={documentRef}>
				<Document file="/files/resume.pdf">
					<Page
						pageNumber={1}
						width={pageWidth}
						renderTextLayer
						renderAnnotationLayer
					/>
				</Document>
			</div>
		</>
	);
};

const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow;
