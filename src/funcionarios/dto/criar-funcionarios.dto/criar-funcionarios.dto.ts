import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CriarFuncionarioDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  nome: string;

  @IsString()
  @IsNotEmpty()
  cargo: string;
}