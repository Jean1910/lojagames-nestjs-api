import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Categoria } from '../../categoria/entities/categoria.entity';

export class CreateProdutoDto {
  @IsNotEmpty()
  @IsString()
  titulo: string;

  @IsNotEmpty()
  @IsString()
  descricao: string;

  @IsNotEmpty()
  @IsNumber()
  preco: number;

  @IsNotEmpty()
  categoria: Categoria;
}
