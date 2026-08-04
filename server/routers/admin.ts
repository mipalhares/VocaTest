import { z } from "zod";
import { eq } from "drizzle-orm";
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
  getDemographicStats,
  saveTestResult,
  trackWhatsappClick,
  getWhatsappClicksByCompany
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

  // Save test result
  saveTestResult: publicProcedure
    .input(z.object({
      name: z.string(),
      email: z.string(),
      phone: z.string(),
      partnerCompanyName: z.string(),
      ageRange: z.string(),
      education: z.string(),
      employment: z.string(),
      testType: z.enum(['vocaInterest', 'vocaSkills', 'vocaStyle']).default('vocaInterest'),
      vocaInterestProfile: z.string().optional(),
      vocaSkillsProfile: z.string().optional(),
      vocaStyleProfile: z.string().optional(),
      vocaSkillsScores: z.any().optional(),
      scores: z.record(z.string(), z.number()),
      acceptedLGPD: z.boolean(),
      acceptedCommunications: z.boolean(),
      companyId: z.number(),
    }))
    .mutation(async ({ input }) => {
      return await saveTestResult(input);
    }),

  // Track WhatsApp click
  trackWhatsappClick: publicProcedure
    .input(z.object({
      testResultId: z.number(),
      companyId: z.number(),
    }))
    .mutation(async ({ input }) => {
      return await trackWhatsappClick(input.testResultId, input.companyId);
    }),

  // Get WhatsApp clicks by company
  getWhatsappClicksByCompany: publicProcedure
    .input(z.object({
      companyId: z.number(),
    }))
    .query(async ({ input }) => {
      return await getWhatsappClicksByCompany(input.companyId);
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
