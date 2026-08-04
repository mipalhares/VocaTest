import { getDb } from "./db";
import { enterpriseCompanies, enterpriseTestResults } from "../drizzle/schema";
import { eq } from "drizzle-orm";

/**
 * Gerar código de acesso único para empresa
 */
export function generateAccessCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Criar nova empresa
 */
export async function createEnterprise(data: {
  name: string;
  email: string;
  phone: string;
  cnpj?: string;
  sector?: string;
  employees?: number;
  adminEmail: string;
  adminPassword: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const accessCode = generateAccessCode();
  
  const result = await db.insert(enterpriseCompanies).values({
    name: data.name,
    email: data.email,
    phone: data.phone,
    cnpj: data.cnpj,
    sector: data.sector,
    employees: data.employees,
    accessCode,
    adminEmail: data.adminEmail,
    adminPassword: data.adminPassword,
    isActive: 1,
  });

  return {
    id: (result as any)[0].insertId,
    accessCode,
  };
}

/**
 * Validar credenciais de admin da empresa
 */
export async function validateEnterpriseAdmin(email: string, password: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const company = await db
    .select()
    .from(enterpriseCompanies)
    .where(eq(enterpriseCompanies.adminEmail, email))
    .limit(1);

  if (company.length === 0) {
    return { isValid: false, company: null };
  }

  const isPasswordValid = company[0].adminPassword === password;
  return {
    isValid: isPasswordValid,
    company: isPasswordValid ? company[0] : null,
  };
}

/**
 * Validar código de acesso de colaborador
 */
export async function validateEmployeeAccessCode(accessCode: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const company = await db
    .select()
    .from(enterpriseCompanies)
    .where(eq(enterpriseCompanies.accessCode, accessCode))
    .limit(1);

  if (company.length === 0) {
    return { isValid: false, company: null };
  }

  return {
    isValid: company[0].isActive === 1,
    company: company[0],
  };
}

/**
 * Salvar resultado de teste de colaborador
 */
export async function saveEmployeeTestResult(data: {
  enterpriseCompanyId: number;
  employeeEmail: string;
  employeeName: string;
  employeePhone?: string;
  department?: string;
  position?: string;
  testType: 'vocaInterest' | 'vocaSkills' | 'vocaStyle';
  vocaInterestProfile?: string;
  vocaSkillsProfile?: string;
  vocaStyleProfile?: string;
  scores: Record<string, any>;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(enterpriseTestResults).values({
    enterpriseCompanyId: data.enterpriseCompanyId,
    employeeEmail: data.employeeEmail,
    employeeName: data.employeeName,
    employeePhone: data.employeePhone,
    department: data.department,
    position: data.position,
    testType: data.testType,
    vocaInterestProfile: data.vocaInterestProfile,
    vocaSkillsProfile: data.vocaSkillsProfile,
    vocaStyleProfile: data.vocaStyleProfile,
    scores: data.scores as any,
  });

  return (result as any)[0].insertId;
}

/**
 * Obter resultados de teste de um colaborador
 */
export async function getEmployeeResults(enterpriseCompanyId: number, employeeEmail: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(enterpriseTestResults)
    .where(
      eq(enterpriseTestResults.enterpriseCompanyId, enterpriseCompanyId)
    );
}

/**
 * Obter todos os resultados de uma empresa
 */
export async function getEnterpriseResults(enterpriseCompanyId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(enterpriseTestResults)
    .where(eq(enterpriseTestResults.enterpriseCompanyId, enterpriseCompanyId));
}
