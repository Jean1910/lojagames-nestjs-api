import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produtos' })
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false })
  titulo: string;

  @Column({ length: 100, nullable: false })
  descricao: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: false })
  preco: number;

  @Column({ length: 50, nullable: false })
  plataforma: string; // PC, PS5, Switch, Xbox…

  @Column({ type: 'int', default: 0 })
  estoque: number;

  @UpdateDateColumn()
  dataLancamento: Date;

  @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'categoria_id' })
  categoria: Categoria;
}
