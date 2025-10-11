import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  Req,
  ParseIntPipe,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import type { AuthRequest } from 'src/core/types';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um produto' })
  create(@Req() req: AuthRequest, @Body() createProductDto: CreateProductDto) {
    return this.productsService.createProduct(req.user.id, createProductDto);
  }

  @Get('me')
  @ApiOperation({ summary: 'Listar meus produtos' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'search', required: false })
  getMyProducts(
    @Req() req: AuthRequest,
    @Query('page', ParseIntPipe) page?: number,
    @Query('limit', ParseIntPipe) limit?: number,
    @Query('search') search?: string,
  ) {
    return this.productsService.getMyProduct({
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      search: search || null,
      userId: req.user.id,
    });
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os produtos (público)' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'search', required: false })
  getProducts(
    @Query('page', ParseIntPipe) page?: number,
    @Query('limit', ParseIntPipe) limit?: number,
    @Query('search') search?: string,
  ) {
    return this.productsService.getProducts({
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      search: search || null,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalhes de um produto' })
  getProductDetails(@Param('id', ParseIntPipe) productId: number) {
    return this.productsService.getProductDetails(productId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar um produto' })
  updateProduct(
    @Req() req: AuthRequest,
    @Param('id', ParseIntPipe) productId: number,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.updateProduct(
      req.user.id,
      productId,
      updateProductDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar um produto' })
  deleteProduct(
    @Req() req: AuthRequest,
    @Param('id', ParseIntPipe) productId: number,
  ) {
    return this.productsService.deleteProducts(req.user.id, productId);
  }
}
