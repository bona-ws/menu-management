"use client";

import { useState, useEffect } from "react";
import { MenuType, FormType } from "../interfaces";

export default function MenuTree({
	data,
	onSelect,
	expandAllTrigger,
	collapseAllTrigger,
	onAddChild,
}: {
	data: MenuType[];
	onSelect?: (menu: FormType) => void;
	expandAllTrigger?: number;
	collapseAllTrigger?: number;
	onAddChild?: (parent: MenuType) => void;
}) {
	const [expanded, setExpanded] = useState<Record<string, boolean>>({});
	const [hovered, setHovered] = useState<MenuType | null>();

	useEffect(() => {
		setExpanded(
			data.reduce((acc, menu) => {
				acc[menu.id] = false;
				return acc;
			}, {} as Record<string, boolean>)
		);
	}, []);

	// Expand All
	useEffect(() => {
		if (expandAllTrigger !== undefined) {
			const expandRecursively = (
				nodes: MenuType[],
				acc: Record<string, boolean>
			) => {
				nodes.forEach((n) => {
					acc[n.id] = true;
					if (n.children) expandRecursively(n.children, acc);
				});
				return acc;
			};
			setExpanded(expandRecursively(data, {}));
		}
	}, [expandAllTrigger, data]);

	// Collapse All
	useEffect(() => {
		if (collapseAllTrigger !== undefined) {
			setExpanded({});
		}
	}, [collapseAllTrigger]);

	const toggleExpand = (id: string) => {
		setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
	};

	const renderNode = (node: MenuType, parent: MenuType | null, depth = 0) => {
		const isExpanded = expanded[node.id];
		const hasChildren = node.children && node.children.length > 0;

		return (
			<li key={node.id}>
				<div
					onMouseEnter={() => setHovered(node)}
					onMouseLeave={() => setHovered(null)}
					key={node.id}
					className={`flex items-center gap-3 px-2 py-1 cursor-pointer`}
					style={{ paddingLeft: depth * 16 + 8 }}
					onClick={() => {
						if (onSelect) {
							onSelect({ ...node, parentName: parent?.name, depth });
						}
					}}
				>
					<div className="flex items-center gap-2">
						{hasChildren && (
							<button
								onClick={(e) => {
									e.stopPropagation();
									toggleExpand(node.id);
								}}
								className="text-xs"
							>
								{isExpanded ? "▼" : "▶"}
							</button>
						)}
						<span>{node.name}</span>
					</div>
					<button
						className="text-gray-400 hover:text-blue-500"
						onClick={(e) => {
							e.stopPropagation();
							if (onAddChild) onAddChild(hovered || ({} as MenuType));
							setExpanded((prev) => ({ ...prev, [node.id]: true }));
						}}
					>
						{hovered?.id === node.id && (
							<img src="/icon-plus.svg" alt="icon-plus" className="w-[20px]" />
						)}
					</button>
				</div>

				{hasChildren && isExpanded && (
					<ul>
						{node.children!.map((child) => renderNode(child, node, depth + 1))}
					</ul>
				)}
			</li>
		);
	};

	return (
		<ul className="p-2 text-sm">
			{data.length > 0 ? (
				data.map((n) => renderNode(n, null))
			) : (
				<button
					className="text-gray-400 hover:text-blue-500"
					onClick={(e) => {
						e.stopPropagation();
						if (onAddChild) onAddChild(hovered || ({} as MenuType));
					}}
				>
					<img src="/icon-plus.svg" alt="icon-plus" className="w-[20px]" />
				</button>
			)}
		</ul>
	);
}
