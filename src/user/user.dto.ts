import { ApiProperty } from '@nestjs/swagger'
import { IsBoolean, IsString } from 'class-validator'

export class UserDTO {
	@ApiProperty()
	@IsString()
	login!: string;

	@ApiProperty()
	@IsString()
	password!: string;
}
