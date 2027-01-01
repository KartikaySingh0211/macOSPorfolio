import { X } from "lucide-react";
import { WINDOW_CONFIG } from "../constants";
import useWindowStore from "../store/window";

type WindowKey = keyof typeof WINDOW_CONFIG;

const WindowControls = ({ target }: { target: WindowKey }) => {
	const closeWindow = useWindowStore((state) => state.closeWindow);
	return (
		<div id="window-controls">
			<button
				type="button"
				className="close"
				aria-label="Close window"
				title="Close window"
				onClick={() => closeWindow(target)}
			>
				<X aria-hidden="true" />
			</button>
			<div className="minimize" />
			<div className="maximize" />
		</div>
	);
};

export default WindowControls;
