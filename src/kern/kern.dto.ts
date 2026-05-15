import { 
  IsString, IsNumber, IsNotEmpty, IsDateString, IsOptional, 
  IsEnum, Min, Max 
} from 'class-validator';

export class DigitalCoreDto {
  // --- ОБЩИЕ ДАННЫЕ --- [cite: 1, 3]
  @IsString()
	@IsNotEmpty()
	coreId!: string

  @IsString()
	@IsNotEmpty()
	field!: string

  @IsString()
	@IsNotEmpty()
	well!: string

  @IsNumber()
	depth!: number

  @IsNumber()
	depthFrom!: number

  @IsNumber()
	depthTo!: number

  @IsString()
	formation!: string

  @IsString()
	rockType!: string

  @IsDateString()
	samplingDate!: string

  // --- ГЕОМЕТРИЯ И МАССА --- [cite: 4, 6]
  @IsNumber()
	@Min(0)
	length!: number

  @IsNumber()
	@Min(0)
	diameter!: number

  @IsNumber()
	@Min(0)
	dryMass!: number

  @IsNumber()
	volume!: number

  @IsNumber()
	grainDensity!: number

  @IsNumber()
	bulkDensity!: number

  // --- МИНЕРАЛОГИЯ (%) --- [cite: 10, 12]
  @IsNumber() @Min(0) @Max(100)
	quartz!: number

  @IsNumber() @Min(0) @Max(100)
	feldspar!: number

  @IsNumber() @Min(0) @Max(100)
	clay!: number

  @IsNumber() @Min(0) @Max(100)
	carbonates!: number

  @IsNumber() @Min(0) @Max(100)
	gypsum!: number

  @IsNumber() @Min(0) @Max(100)
	otherSulfates!: number

  @IsNumber() @Min(0) @Max(100)
	organicMatter!: number

  @IsNumber() @Min(0) @Max(100)
	coalyMatter!: number

  @IsNumber() @Min(0)
	uranium!: number // мг/кг [cite: 12]

  @IsNumber() @Min(0) @Max(100)
	others!: number

  // --- ТЕКСТУРНЫЕ ПАРАМЕТРЫ --- [cite: 15, 17]
  @IsNumber()
	grainSizeD50!: number

  @IsNumber()
	fineFraction!: number

  @IsString()
	sorting!: string // Можно заменить на Enum: 'Очень хорошая', 'Хорошая' и т.д. [cite: 20]

  @IsString()
	cementation!: string // Слабая, Сильная и т.д. [cite: 24]

  @IsString()
	cementType!: string

  @IsString()
	fracturing!: string

	// --- Прогнозные результаты
	@IsNumber()
	predUSolutionMgL?: number

	@IsNumber()
  predUMassMg?: number

	@IsNumber()
  predRecoveryPct?: number

	@IsNumber()
  predUResidualMg?: number

	@IsNumber()
  predAcidLossCarb?: number

	@IsNumber()
  predActiveAcidG?: number

	@IsNumber()
  predEffAcidGL?: number

	@IsNumber()
  predSpecificAcidKg?: number

	@IsNumber()
  predColmatation?: number

	@IsNumber()
  predConfidence?: number

	// --- Хим. состав
	@IsNumber()
	actualOutputPh?: number

	@IsNumber()
  actualOutputEhMv?: number

	@IsNumber()
  actualFe2MgL?: number

	@IsNumber()
  actualFe3MgL?: number

	@IsNumber()
  actualSulfateMgL?: number

	@IsNumber()
  actualCalciumMgL?: number

	@IsNumber()
  actualMagnesiumMgL?: number

	@IsNumber()
  actualAluminumMgL?: number

	@IsNumber()
  actualMechanicalImpuritiesMgL?: number

	@IsNumber()
  actualDryResidueMgL?: number
}