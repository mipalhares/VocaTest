import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { 
  getAllPartnerCompanies, 
  getTestResultsByCompanyId, 
  getAllTestResults,
  createPartnerCompany,
  validatePartnerPassword,
  getTestCountByCompany,
  getMonthlyTestStats,
  getRiasecDistribution,
  getConversionStats,
  getDemographicStats
} from "../db";

export const adminRouter = router({
  // Get all partner companies
  getCompanies: publicProcedure.query(async () => {
    return await getAllPartnerCompanies();
  }),

  // Get test results for a specific company
  getCompanyResults: publicProcedure
    .input(z.object({ companyId: z.number() }))
    .query(async ({ input }) => {
      return await getTestResultsByCompanyId(input.companyId);
    }),

  // Get all test results (admin only)
  getAllResults: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.user?.role !== "admin") {
      throw new Error("Unauthorized");
    }
    return await getAllTestResults();
  }),

  // Validate company password
  validatePassword: publicProcedure
    .input(z.object({ companyId: z.number(), password: z.string() }))
    .mutation(async ({ input }) => {
      const isValid = await validatePartnerPassword(input.companyId, input.password);
      return { isValid };
    }),

  // Create new partner company (admin only)
  createCompany: protectedProcedure
    .input(z.object({ 
      name: z.string(), 
      password: z.string(),
      description: z.string().optional() 
    }))
    .mutation(async ({ input, ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return await createPartnerCompany(input.name, input.password, input.description);
    }),

  // Analytics endpoints
  getTestCountByCompany: publicProcedure.query(async () => {
    return await getTestCountByCompany();
  }),

  getMonthlyStats: publicProcedure.query(async () => {
    return await getMonthlyTestStats();
  }),

  getRiasecDistribution: publicProcedure.query(async () => {
    return await getRiasecDistribution();
  }),

  getConversionStats: publicProcedure.query(async () => {
    return await getConversionStats();
  }),

  getDemographicStats: publicProcedure.query(async () => {
    return await getDemographicStats();
  }),
});
