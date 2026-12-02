import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { FuncionariosService } from './funcionarios.service';
import { CriarFuncionarioDto } from './dto/criar-funcionarios.dto/criar-funcionarios.dto'


@Controller('funcionarios')
export class FuncionariosController{
    constructor(private readonly funcionariosService: FuncionariosService){

    }
@Get()
findAll() {
  return this.funcionariosService.findAll();
   }


@Post()
    cadstrar(@Body() dados: CriarFuncionarioDto){
        return this.funcionariosService.cadastrar(
        dados.nome,
        dados.cargo
        )
    }

@Put(':id')
   autalizar(@Param('id') id: string,
    @Body() dados: CriarFuncionarioDto){
        return this.funcionariosService.atualizar(
        Number(id),
        dados.nome,
        dados.cargo
        )
    }

@Delete(':id')
    remover(@Param('id') id: String){
       return this.funcionariosService.remover(Number(id));
    }  

    }




