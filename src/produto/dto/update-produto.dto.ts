import { IsNumber, IsOptional, IsString } from "class-validator";
import { Categoria } from "../../categoria/entities/categoria.entity";

export class UpdateProdutoDto {
  @IsOptional()
  @IsString()
  titulo?: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsNumber()
  preco?: number;

  @IsOptional()
  categoria?: Categoria;
}
