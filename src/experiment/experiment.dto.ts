import { IsString, IsOptional, IsNumber, IsInt, IsNotEmpty } from 'class-validator';

export class CreateExperimentDto {
  // --- БЛОК 1: ОБЩИЕ ДАННЫЕ ---
  @IsString()
  @IsNotEmpty()
  experimentId!: string;

  @IsString()
  @IsOptional()
  experimentDate?: string;

  @IsString()
  @IsOptional()
  experimentName?: string;

  @IsString()
  @IsOptional()
  experimentComment?: string;

  @IsString()
  @IsOptional()
  experimentType!: string;

  // --- БЛОК 2: ХАРАКТЕРИСТИКИ КЕРНА ---
  @IsString()
  @IsNotEmpty()
  coreId!: string;

  @IsString()
  @IsOptional()
  field?: string;

  @IsString()
  @IsOptional()
  well?: string;

  @IsNumber()
  @IsOptional()
  depth?: number;

  @IsNumber()
  @IsOptional()
  depthFrom?: number;

  @IsNumber()
  @IsOptional()
  depthTo?: number;

  @IsString()
  @IsOptional()
  formation?: string;

  @IsString()
  @IsOptional()
  rockType?: string;

  @IsNumber()
  @IsOptional()
  uranaium?: number;

  @IsNumber()
  @IsOptional()
  carbonates?: number;

  @IsString()
  @IsOptional()
  carbonateType?: string;

  @IsNumber()
  @IsOptional()
  clay?: number;

  @IsNumber()
  @IsOptional()
  gypsum?: number;

  @IsNumber()
  @IsOptional()
  otherSulfates?: number;

  @IsNumber()
  @IsOptional()
  fineFraction?: number;

  @IsNumber()
  @IsOptional()
  grainSizeD50?: number;

  // --- БЛОК 3: ПАРАМЕТРЫ РАСТВОРА ---
  @IsNumber()
  @IsOptional()
  sampleMassG?: number;

  @IsString()
  @IsOptional()
  acidType?: string;

  @IsNumber()
  @IsOptional()
  acidConcentrationGL?: number;

  @IsNumber()
  @IsOptional()
  solutionVolumeML?: number;

  @IsNumber()
  @IsOptional()
  liquidSolidRatioLKg?: number;

  @IsNumber()
  @IsOptional()
  temperatureC?: number;

  @IsInt()
  @IsOptional()
  reactionTimeMin?: number;

  // --- БЛОК 4: ПАВ ---
  @IsString()
  @IsOptional()
  pavUsed?: string;

  @IsString()
  @IsOptional()
  pavRecipe?: string;

  @IsNumber()
  @IsOptional()
  pavPctOfSolution?: number;
}