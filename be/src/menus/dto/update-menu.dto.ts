import { IsString, IsOptional } from "class-validator";

export class UpdateMenuDto {
	@IsOptional()
	@IsString()
	name?: string;
}
