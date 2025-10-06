import {
	Controller,
	Get,
	Post,
	Patch,
	Delete,
	Param,
	Body,
} from "@nestjs/common";
import { MenusService } from "./menus.service";
import { CreateMenuDto } from "./dto/create-menu.dto";
import { UpdateMenuDto } from "./dto/update-menu.dto";

@Controller("menus")
export class MenusController {
	constructor(private readonly menusService: MenusService) {}

	@Get()
	getTree() {
		return this.menusService.getTree();
	}

	@Post()
	create(@Body() dto: CreateMenuDto) {
		return this.menusService.create(dto);
	}

	@Patch(":id")
	update(@Param("id") id: string, @Body() dto: UpdateMenuDto) {
		return this.menusService.update(id, dto);
	}

	@Delete(":id")
	remove(@Param("id") id: string) {
		return this.menusService.remove(id);
	}
}
