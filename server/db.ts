import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, partnerCompanies, testResults, PartnerCompany, TestResult } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Partner Companies queries
export async function getAllPartnerCompanies(): Promise<PartnerCompany[]> {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(partnerCompanies);
  } catch (error) {
    console.error("[Database] Failed to get partner companies:", error);
    return [];
  }
}

export async function getPartnerCompanyById(id: number): Promise<PartnerCompany | undefined> {
  const db = await getDb();
  if (!db) return undefined;

  try {
    const result = await db.select().from(partnerCompanies).where(eq(partnerCompanies.id, id)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get partner company:", error);
    return undefined;
  }
}

export async function validatePartnerPassword(companyId: number, password: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const result = await db
      .select()
      .from(partnerCompanies)
      .where(eq(partnerCompanies.id, companyId))
      .limit(1);

    if (result.length === 0) return false;
    return result[0].password === password;
  } catch (error) {
    console.error("[Database] Failed to validate password:", error);
    return false;
  }
}

export async function createPartnerCompany(name: string, password: string, description?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    const result = await db.insert(partnerCompanies).values({
      name,
      password,
      description,
      isActive: 1,
    });
    return result;
  } catch (error) {
    console.error("[Database] Failed to create partner company:", error);
    throw error;
  }
}

// Test Results queries
export async function saveTestResult(data: {
  companyId: number;
  name: string;
  email: string;
  phone: string;
  partnerCompanyName: string;
  ageRange: string;
  education: string;
  employment: string;
  riasecProfile: string;
  scores: Record<string, number>;
  acceptedLGPD: boolean;
  acceptedCommunications: boolean;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    const result = await db.insert(testResults).values({
      companyId: data.companyId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      partnerCompanyName: data.partnerCompanyName,
      ageRange: data.ageRange,
      education: data.education,
      employment: data.employment,
      riasecProfile: data.riasecProfile,
      scores: JSON.stringify(data.scores),
      acceptedLGPD: data.acceptedLGPD ? 1 : 0,
      acceptedCommunications: data.acceptedCommunications ? 1 : 0,
    });
    return result;
  } catch (error) {
    console.error("[Database] Failed to save test result:", error);
    throw error;
  }
}

export async function getTestResultsByCompanyId(companyId: number): Promise<TestResult[]> {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(testResults).where(eq(testResults.companyId, companyId));
  } catch (error) {
    console.error("[Database] Failed to get test results:", error);
    return [];
  }
}

export async function getAllTestResults(): Promise<TestResult[]> {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(testResults);
  } catch (error) {
    console.error("[Database] Failed to get all test results:", error);
    return [];
  }
}
