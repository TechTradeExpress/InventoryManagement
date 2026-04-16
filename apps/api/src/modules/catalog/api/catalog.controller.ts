import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { CreateCategoryUseCase } from '../application/use-cases/create-category.use-case';
import { ListCategoriesUseCase } from '../application/use-cases/list-categories.use-case';
import { CreateCategoryDto, CategoryResponseDto, UpdateCategoryDto } from './dto/category.dto';
import { CreateAttributeDefinitionDto, UpdateAttributeDefinitionDto } from './dto/attribute.dto';
import { PaginationDto } from '../../../shared/dto/pagination.dto';
import { wrapOne, wrapMany } from '../../../shared/dto/api-response.dto';

@ApiTags('catalog')
@ApiBearerAuth('JWT')
@Controller('catalog')
export class CatalogController {
  constructor(
    private readonly listCategories: ListCategoriesUseCase,
    private readonly createCategory: CreateCategoryUseCase,
  ) {}

  // ---------------------------------------------------------------------------
  // Categories
  // ---------------------------------------------------------------------------

  @Get('categories')
  @ApiOperation({ summary: 'List categories' })
  @ApiResponse({ status: 200, description: 'Paginated list of categories' })
  async listCategoriesHandler(@Query() query: PaginationDto) {
    const result = await this.listCategories.execute(query);
    return wrapMany(result.items, result.total, result.page, result.limit);
  }

  @Post('categories')
  @ApiOperation({ summary: 'Create a category' })
  @ApiResponse({ status: 201, type: CategoryResponseDto })
  async createCategoryHandler(@Body() dto: CreateCategoryDto) {
    const category = await this.createCategory.execute(dto);
    return wrapOne(category);
  }

  @Get('categories/:id')
  @ApiOperation({ summary: 'Get a category by ID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiResponse({ status: 200, type: CategoryResponseDto })
  @ApiResponse({ status: 404, description: 'Category not found' })
  async getCategoryHandler(@Param('id', ParseUUIDPipe) _id: string) {
    // TODO: implement GetCategoryUseCase
    throw new Error('Not implemented');
  }

  @Patch('categories/:id')
  @ApiOperation({ summary: 'Update a category' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async updateCategoryHandler(
    @Param('id', ParseUUIDPipe) _id: string,
    @Body() _dto: UpdateCategoryDto,
  ) {
    // TODO: implement UpdateCategoryUseCase
    throw new Error('Not implemented');
  }

  @Delete('categories/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a category' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiResponse({ status: 204, description: 'Category deleted' })
  async deleteCategoryHandler(@Param('id', ParseUUIDPipe) _id: string) {
    // TODO: implement DeleteCategoryUseCase
    throw new Error('Not implemented');
  }

  // ---------------------------------------------------------------------------
  // Brands — placeholder routes
  // ---------------------------------------------------------------------------

  @Get('brands')
  @ApiOperation({ summary: 'List brands' })
  async listBrandsHandler(@Query() _query: PaginationDto) {
    // TODO: implement ListBrandsUseCase
    throw new Error('Not implemented');
  }

  @Post('brands')
  @ApiOperation({ summary: 'Create a brand' })
  async createBrandHandler(@Body() _dto: unknown) {
    // TODO: implement CreateBrandUseCase
    throw new Error('Not implemented');
  }

  // ---------------------------------------------------------------------------
  // Product Families — placeholder routes
  // ---------------------------------------------------------------------------

  @Get('product-families')
  @ApiOperation({ summary: 'List product families' })
  async listFamiliesHandler(@Query() _query: PaginationDto) {
    // TODO: implement ListProductFamiliesUseCase
    throw new Error('Not implemented');
  }

  @Post('product-families')
  @ApiOperation({ summary: 'Create a product family' })
  async createFamilyHandler(@Body() _dto: unknown) {
    // TODO: implement CreateProductFamilyUseCase
    throw new Error('Not implemented');
  }

  // ---------------------------------------------------------------------------
  // Product Variants — placeholder routes
  // ---------------------------------------------------------------------------

  @Get('product-variants')
  @ApiOperation({ summary: 'List product variants' })
  async listVariantsHandler(@Query() _query: PaginationDto) {
    // TODO: implement ListProductVariantsUseCase
    throw new Error('Not implemented');
  }

  @Post('product-variants')
  @ApiOperation({ summary: 'Create a product variant' })
  async createVariantHandler(@Body() _dto: unknown) {
    // TODO: implement CreateProductVariantUseCase
    throw new Error('Not implemented');
  }

  // ---------------------------------------------------------------------------
  // Attribute Definitions — placeholder routes
  // ---------------------------------------------------------------------------

  @Get('attributes')
  @ApiOperation({ summary: 'List attribute definitions' })
  async listAttributesHandler(@Query() _query: PaginationDto) {
    // TODO: implement ListAttributeDefinitionsUseCase
    throw new Error('Not implemented');
  }

  @Post('attributes')
  @ApiOperation({ summary: 'Create an attribute definition' })
  async createAttributeHandler(@Body() _dto: CreateAttributeDefinitionDto) {
    // TODO: implement CreateAttributeDefinitionUseCase
    throw new Error('Not implemented');
  }

  @Get('attributes/:id')
  @ApiOperation({ summary: 'Get an attribute definition by ID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async getAttributeHandler(@Param('id', ParseUUIDPipe) _id: string) {
    // TODO: implement GetAttributeDefinitionUseCase
    throw new Error('Not implemented');
  }

  @Patch('attributes/:id')
  @ApiOperation({ summary: 'Update an attribute definition' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async updateAttributeHandler(
    @Param('id', ParseUUIDPipe) _id: string,
    @Body() _dto: UpdateAttributeDefinitionDto,
  ) {
    // TODO: implement UpdateAttributeDefinitionUseCase
    throw new Error('Not implemented');
  }
}
