import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { CreateMenuDto } from "./dto/create-menu.dto";
import { UpdateMenuDto } from "./dto/update-menu.dto";

@Injectable()
export class MenusService {
	constructor(private prisma: PrismaService) {}

	async getTree() {
		const menus = await this.prisma.menu.findMany({
			include: { children: true },
		});

		// build nested tree
		const map: any = new Map(menus.map((m) => [m.id, { ...m, children: [] }]));
		let root: any[] = [];

		for (let m of map.values()) {
			if (m.parentId) {
				map.get(m.parentId)?.children.push(m);
			} else {
				root.push(m);
			}
		}
		return root;
	}

	async create(dto: CreateMenuDto) {
		return this.prisma.menu.create({
			data: {
				name: dto.name ?? "",
				parentId: dto.parentId ?? null,
			},
		});
	}

	async update(id: string, dto: UpdateMenuDto) {
		const menu = await this.prisma.menu.findUnique({ where: { id } });
		if (!menu) throw new NotFoundException("Menu not found");

		return this.prisma.menu.update({
			where: { id },
			data: { ...dto },
		});
	}

	async remove(id: string) {
		const menu = await this.prisma.menu.findUnique({ where: { id } });
		if (!menu) throw new NotFoundException("Menu not found");

		// Delete all children recursively
		await this.prisma.$transaction(async (prisma) => {
			const deleteChildren = async (parentId: string) => {
				const children = await prisma.menu.findMany({ where: { parentId } });
				for (const child of children) {
					await deleteChildren(child.id);
				}
				await prisma.menu.deleteMany({ where: { parentId } });
			};

			await deleteChildren(id);
			await prisma.menu.delete({ where: { id } });
		});

		return { message: "Deleted successfully" };
	}
}
