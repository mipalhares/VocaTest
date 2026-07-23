import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Partner Companies Table
export const partnerCompanies = mysqlTable("partner_companies", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  description: text("description"),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PartnerCompany = typeof partnerCompanies.$inferSelect;
export type InsertPartnerCompany = typeof partnerCompanies.$inferInsert;

// Test Results Table
export const testResults = mysqlTable("test_results", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  partnerCompanyName: varchar("partnerCompanyName", { length: 255 }).notNull(),
  ageRange: varchar("ageRange", { length: 50 }).notNull(),
  education: varchar("education", { length: 100 }).notNull(),
  employment: varchar("employment", { length: 100 }).notNull(),
  testType: varchar("testType", { length: 20 }).default("riasec").notNull(), // 'riasec', 'talentview', or 'disc'
  riasecProfile: varchar("riasecProfile", { length: 10 }), // ex: "RIA" (optional for talentview/disc)
  talentviewProfile: varchar("talentviewProfile", { length: 50 }), // ex: "estrategista-inovador" (optional for riasec/disc)
  discProfile: varchar("discProfile", { length: 10 }), // ex: "DI" (optional for riasec/talentview)
  scores: json("scores").notNull(), // {R: 10, I: 15, A: 8, S: 5, E: 12, C: 9} or {competencies: {...}, values: {...}, personality: {...}} or {dominancia: 10, influencia: 15, estabilidade: 8, conformidade: 12}
  acceptedLGPD: int("acceptedLGPD").notNull(),
  acceptedCommunications: int("acceptedCommunications").notNull(),
  whatsappClicked: int("whatsappClicked").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TestResult = typeof testResults.$inferSelect;
export type InsertTestResult = typeof testResults.$inferInsert;

// WhatsApp Clicks Tracking Table
export const whatsappClicks = mysqlTable("whatsapp_clicks", {
  id: int("id").autoincrement().primaryKey(),
  testResultId: int("testResultId").notNull(),
  companyId: int("companyId").notNull(),
  clickedAt: timestamp("clickedAt").defaultNow().notNull(),
});

export type WhatsappClick = typeof whatsappClicks.$inferSelect;
export type InsertWhatsappClick = typeof whatsappClicks.$inferInsert;

// Enterprise Companies Table (Novo fluxo)
export const enterpriseCompanies = mysqlTable("enterprise_companies", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  cnpj: varchar("cnpj", { length: 20 }),
  sector: varchar("sector", { length: 100 }),
  employees: int("employees"), // número de funcionários
  accessCode: varchar("accessCode", { length: 20 }).notNull().unique(), // código único para colaboradores
  adminEmail: varchar("adminEmail", { length: 320 }).notNull(), // email do admin da empresa
  adminPassword: varchar("adminPassword", { length: 255 }).notNull(), // senha do admin
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EnterpriseCompany = typeof enterpriseCompanies.$inferSelect;
export type InsertEnterpriseCompany = typeof enterpriseCompanies.$inferInsert;

// Enterprise Test Results Table
export const enterpriseTestResults = mysqlTable("enterprise_test_results", {
  id: int("id").autoincrement().primaryKey(),
  enterpriseCompanyId: int("enterpriseCompanyId").notNull(),
  employeeEmail: varchar("employeeEmail", { length: 320 }).notNull(),
  employeeName: varchar("employeeName", { length: 255 }).notNull(),
  employeePhone: varchar("employeePhone", { length: 20 }),
  department: varchar("department", { length: 100 }),
  position: varchar("position", { length: 100 }),
  testType: varchar("testType", { length: 20 }).default("riasec").notNull(), // 'riasec', 'talentview', or 'disc'
  riasecProfile: varchar("riasecProfile", { length: 10 }),
  talentviewProfile: varchar("talentviewProfile", { length: 50 }),
  discProfile: varchar("discProfile", { length: 10 }),
  scores: json("scores").notNull(),
  notes: text("notes"), // notas do RH sobre o resultado
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EnterpriseTestResult = typeof enterpriseTestResults.$inferSelect;
export type InsertEnterpriseTestResult = typeof enterpriseTestResults.$inferInsert;
