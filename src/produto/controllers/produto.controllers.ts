import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { Produto } from "../entities/produto.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { DeleteResult } from "typeorm";
import { CategoriaService } from "../../categoria/services/categoria.service";
import { CreateProdutoDto } from "../dto/create-produto.dto";
import { UpdateProdutoDto } from "../dto/update-produto.dto";

@Injectable()
export class ProdutoService {
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
        private categoriaService: CategoriaService
    ) {}

    async findAll(): Promise<Produto[]> {
        return await this.produtoRepository.find({
            relations: { categoria: true }
        });
    }

    async findById(id: number): Promise<Produto> {
        const produto = await this.produtoRepository.findOne({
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

    async create(dto: CreateProdutoDto): Promise<Produto> {
        // Verifica se a categoria existe
        await this.categoriaService.findById(dto.categoria.id);

        const novoProduto = this.produtoRepository.create(dto);

        return await this.produtoRepository.save(novoProduto);
    }

    async update(id: number, dto: UpdateProdutoDto): Promise<Produto> {
        const produtoExistente = await this.findById(id);

        if (!produtoExistente) {
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);
        }

        // Se quiser atualizar categoria
        if (dto.categoria?.id) {
            await this.categoriaService.findById(dto.categoria.id);
        }

        const produtoAtualizado = {
            ...produtoExistente,
            ...dto,
            id,
        };

        return await this.produtoRepository.save(produtoAtualizado);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);

        return await this.produtoRepository.delete(id);
    }
}
