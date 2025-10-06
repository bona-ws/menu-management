import { IsString, IsOptional } from "class-validator";

export class CreateMenuDto {
	@IsString()
	name: string | undefined;

	@IsOptional()
	@IsString()
	parentId?: string;
}
