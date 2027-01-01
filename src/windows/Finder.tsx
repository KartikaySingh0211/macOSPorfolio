import { Search } from "lucide-react";
import { WindowControls } from "../components";
import WindowWrapper from "../hoc/WindowWrapper";
import { locations } from "../constants";
import useLocationStore from "../store/location";
import clsx from "clsx";
import useWindowStore from "../store/window";
import type {
	LocationChild,
	LocationRoot,
	LocationSelectable,
} from "../store/location";

const Finder = () => {
	const { activeLocation, setActiveLocation } = useLocationStore();
	const { openWindow } = useWindowStore();

	const hasChildren = (loc: LocationSelectable): loc is LocationRoot =>
		Boolean(loc && "children" in loc && Array.isArray(loc.children));

	const openItem = (item: LocationChild) => {
		if ("fileType" in item && item.fileType === "pdf")
			return openWindow("resume");
		if ("kind" in item && item.kind === "folder")
			return setActiveLocation(item);
		if (
			"fileType" in item &&
			["fig", "url"].includes(item.fileType) &&
			"href" in item &&
			item.href
		) {
			return window.open(item.href, "_blank");
		}
		if ("fileType" in item && item.fileType === "txt")
			return openWindow("txtfile", item);
		if ("fileType" in item && item.fileType === "img")
			return openWindow("imgfile", item);
	};

	const renderList = (
		name: string,
		items: (LocationRoot | LocationChild)[],
	) => (
		<div>
			<h3>{name}</h3>
			{items.map((item) => (
				<ul key={item.id}>
					<li
						onClick={() => setActiveLocation(item)}
						className={clsx(
							item.id === activeLocation?.id ? "active" : "not-active",
						)}
					>
						<img src={item.icon} className="w-4" alt={item.name} />
						<p className="text-sm font-medium truncate">{item.name}</p>
					</li>
				</ul>
			))}
		</div>
	);

	return (
		<>
			<div id="window-header">
				<WindowControls target="finder" />
				<Search className="icon" />
			</div>
			<div className="bg-white flex h-full">
				<div className="sidebar">
					{renderList("Favourites", Object.values(locations))}
					{renderList("Work", locations.work.children)}
				</div>
				<ul className="content">
					{(hasChildren(activeLocation) ? activeLocation.children : []).map(
						(item) => (
							<li
								key={item.id}
								className={"position" in item ? item.position : undefined}
								onClick={() => openItem(item)}
							>
								<img src={item.icon} alt={item.name} />
								<p className="text-black font-semibold">{item.name}</p>
							</li>
						),
					)}
				</ul>
			</div>
		</>
	);
};

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;
