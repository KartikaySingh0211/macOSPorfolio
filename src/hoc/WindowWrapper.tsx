import { useRef, type ComponentType } from "react";
import useWindowStore from "../store/window";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { WINDOW_CONFIG } from "../constants";

type WindowKey = keyof typeof WINDOW_CONFIG;

const WindowWrapper = <Props extends object>(
	Component: ComponentType<Props>,
	windowKey: WindowKey,
) => {
	const Wrapped = (props: Props) => {
		const { focusWindow, windows } = useWindowStore();
		const { isOpen, zIndex } = windows[windowKey];
		const ref = useRef<HTMLElement | null>(null);

		useGSAP(() => {
			const el = ref.current;
			if (!el || !isOpen) return;

			gsap.fromTo(
				el,
				{ scale: 0.8, opacity: 0, y: 40 },
				{
					scale: 1,
					opacity: 1,
					y: 0,
					duration: 0.4,
					ease: "power3.out",
				}
			);
		}, [isOpen]);

		useGSAP(() => {
			const el = ref.current;
			if (!el) return;

			const [instance] = Draggable.create(el, {
				trigger: el.querySelector<HTMLElement>("#window-header") ?? el,
				dragClickables: false,
				onPress: () => focusWindow(windowKey),
			});

			return () => instance.kill();
		}, []);

		return (
			<section
				id={windowKey}
				ref={ref}
				style={{ zIndex, display: isOpen ? undefined : "none" }}
				className={isOpen ? "absolute window-open" : "absolute"}
			>
				<Component {...props} />
			</section>
		);
	};
	Wrapped.displayName = `WindowWrapper(${
		Component.displayName || Component.name || "Component"
	})`;
	return Wrapped;
};

export default WindowWrapper;
