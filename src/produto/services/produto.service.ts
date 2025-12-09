import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { Produto } from "../entities/produto.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { DeleteResult } from "typeorm/browser";
import { CategoriaService } from "../../categoria/services/categoria.service";

@Injectable()
export class ProdutoService {
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
        private categoriaService: CategoriaService
    ) {}

    async findAll(): Promise<Produto[]> {
        return await this.produtoRepository.find({
            relations: {
                categoria: true
            }
        });
    }

    async findById(id: number): Promise<Produto> {
        let produto = await this.produtoRepository.findOne({
            where: { id },
            relations: { categoria: true }
        });

        if (!produto) {
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);
        }

        return produto;
    }

    async findbyTitulo(titulo: string): Promise<Produto[]> {
        return await this.produtoRepository.find({
            where: { titulo: ILike(`%${titulo}%`) },
            relations: { categoria: true }
        });
    }

    async create(produto: Produto): Promise<Produto> {
        await this.categoriaService.findById(produto.categoria.id);
        return await this.produtoRepository.save(produto);
    }

    async update(id: number, produto: Produto): Promise<Produto> {

        await this.findById(id); 

        // Verifica categoria se veio no body
        if (produto.categoria) {
            await this.categoriaService.findById(produto.categoria.id);
        }

        // Garante que está atualizando o ID correto
        produto.id = id;

        return await this.produtoRepository.save(produto);
    }

    async delete(id: number): Promise<DeleteResult> {

        await this.findById(id); 

        return await this.produtoRepository.delete(id);
    }
}
