import { Test, TestingModule } from "@nestjs/testing";
import { PrismaService } from "./prisma.service";

describe("PrismaService", () => {
  let prismaService: PrismaService;
  let module: TestingModule;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      providers: [PrismaService],
    }).compile();

    prismaService = module.get<PrismaService>(PrismaService);
    await prismaService.$connect();
  });

  afterAll(async () => {
    await module.close();
  });

  it("should execute a raw SQL query successfully", async () => {
    const result = await prismaService.$queryRaw<
      { result: bigint }[]
    >`SELECT 1 AS result`;

    expect(result).toEqual([{ result: 1n }]);
  });
});
