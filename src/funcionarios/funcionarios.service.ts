import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class FuncionariosService{
      constructor(private prisma: PrismaService){}
   
     
   cadastrar(nome: string, cargo: string){
       return this.prisma.funcionario.create({
        data: {
            nome,
            cargo,
        }
       })
    };
   
   
   atualizar(id: number, nome: string, cargo:string){
       return this.prisma.funcionario.update({
        where: {
            id,
        },
        data: {
           nome,
           cargo, 
        }
        
       })
   }

   remover(id: number){
    return this.prisma.funcionario.delete({
        where: {
            id,
        }  
    })
   }

   findAll() {
  return this.prisma.funcionario.findMany();
   }
}