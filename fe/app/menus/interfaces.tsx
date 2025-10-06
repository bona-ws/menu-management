export type MenuType = {
	id: string;
	name: string;
	children?: MenuType[];
	parentId?: string | null;
};

export interface FormType extends MenuType {
	depth?: number | undefined;
	parentName?: string | null;
}
