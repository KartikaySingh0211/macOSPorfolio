import { Check, Flag } from "lucide-react";
import { techStack } from "../constants";
import WindowWrapper from "../hoc/WindowWrapper";
import { WindowControls } from "../components";

const Terminal = () => {
	return (
		<>
			<div id="window-header">
				<WindowControls target="terminal" />
				<h2>Tech Stack</h2>
			</div>

			<div className="techstack">
				<p className="text-black">
					<span className="font-bold">@kartikay %</span>
					show tech stack
				</p>
				<div className="label">
					<p className="w-32 text-black">Category</p>
					<p className="text-black">Technologies</p>
				</div>

				<ul className="content text-black">
					{techStack.map(({ category, items }) => (
						<li key={category} className="flex items-center">
							<Check className="check" size={20} />
							<h3>{category}</h3>
							<ul>
								{items.map((item, i) => (
									<li key={i} className="text-black">
										{item}
										{i < items.length - 1 ? "," : ""}
									</li>
								))}
							</ul>
						</li>
					))}
				</ul>
				<div className="footnote">
					<p>
						<Check size={20} /> {techStack.length} of {techStack.length} stacks loaded successfully (100%)
					</p>
					<p className="text-black">
						<Flag size={15} fill="black" />
						Render time: 6ms
					</p>
				</div>
			</div>
		</>
	);
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;
