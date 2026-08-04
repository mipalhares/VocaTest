import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, partnerCompanies, testResults, PartnerCompany, TestResult, whatsappClicks } from "../drizzle/schema";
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
  testType: 'vocaInterest' | 'vocaSkills' | 'vocaStyle';
  vocaInterestProfile?: string;
  vocaSkillsProfile?: string;
  vocaStyleProfile?: string;
  vocaSkillsScores?: any;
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
      testType: data.testType,
      vocaInterestProfile: data.vocaInterestProfile || null,
      vocaSkillsProfile: data.vocaSkillsProfile || null,
      vocaStyleProfile: data.vocaStyleProfile || null,
      scores: JSON.stringify(data.vocaSkillsScores || data.scores),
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

// Analytics queries
export async function getTestCountByCompany() {
  const db = await getDb();
  if (!db) return [];

  try {
    const results = await db.select().from(testResults);
    const counts = new Map<number, { companyName: string; count: number; companyId: number }>();

    for (const result of results) {
      if (!counts.has(result.companyId)) {
        counts.set(result.companyId, {
          companyId: result.companyId,
          companyName: result.partnerCompanyName,
          count: 0,
        });
      }
      const current = counts.get(result.companyId)!;
      current.count++;
    }

    return Array.from(counts.values());
  } catch (error) {
    console.error("[Database] Failed to get test count by company:", error);
    return [];
  }
}

export async function getMonthlyTestStats() {
  const db = await getDb();
  if (!db) return [];

  try {
    const results = await db.select().from(testResults);
    const stats = new Map<string, number>();

    for (const result of results) {
      const date = new Date(result.createdAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      stats.set(monthKey, (stats.get(monthKey) || 0) + 1);
    }

    return Array.from(stats.entries())
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => a.month.localeCompare(b.month));
  } catch (error) {
    console.error("[Database] Failed to get monthly stats:", error);
    return [];
  }
}

export async function getRiasecDistribution() {
  const db = await getDb();
  if (!db) return {};

  try {
    const results = await db.select().from(testResults);
    const distribution: Record<string, number> = {};

    for (const result of results) {
      const profile = result.vocaInterestProfile;
      if (profile) {
        distribution[profile] = (distribution[profile] || 0) + 1;
      }
    }

    return distribution;
  } catch (error) {
    console.error("[Database] Failed to get RIASEC distribution:", error);
    return {};
  }
}

export async function getConversionStats() {
  const db = await getDb();
  if (!db) return { total: 0, acceptedCommunications: 0, acceptedLGPD: 0 };

  try {
    const results = await db.select().from(testResults);
    const total = results.length;
    const acceptedCommunications = results.filter(r => r.acceptedCommunications).length;
    const acceptedLGPD = results.filter(r => r.acceptedLGPD).length;

    return {
      total,
      acceptedCommunications,
      acceptedLGPD,
      communicationRate: total > 0 ? (acceptedCommunications / total * 100).toFixed(1) : '0',
      lgpdRate: total > 0 ? (acceptedLGPD / total * 100).toFixed(1) : '0',
    };
  } catch (error) {
    console.error("[Database] Failed to get conversion stats:", error);
    return { total: 0, acceptedCommunications: 0, acceptedLGPD: 0 };
  }
}

export async function getDemographicStats() {
  const db = await getDb();
  if (!db) return {};

  try {
    const results = await db.select().from(testResults);
    const stats: Record<string, Record<string, number>> = {
      ageRange: {},
      education: {},
      employment: {},
    };

    for (const result of results) {
      stats.ageRange[result.ageRange] = (stats.ageRange[result.ageRange] || 0) + 1;
      stats.education[result.education] = (stats.education[result.education] || 0) + 1;
      stats.employment[result.employment] = (stats.employment[result.employment] || 0) + 1;
    }

    return stats;
  } catch (error) {
    console.error("[Database] Failed to get demographic stats:", error);
    return {};
  }
}

// WhatsApp Click tracking
export async function trackWhatsappClick(testResultId: number, companyId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    await db.insert(whatsappClicks).values({
      testResultId,
      companyId,
    });
    
    // Update test result to mark whatsappClicked
    await db.update(testResults)
      .set({ whatsappClicked: 1 })
      .where(eq(testResults.id, testResultId));
      
    return true;
  } catch (error) {
    console.error("[Database] Failed to track WhatsApp click:", error);
    throw error;
  }
}

export async function getWhatsappClicksByCompany(companyId: number) {
  const db = await getDb();
  if (!db) return 0;

  try {
    const results = await db.select().from(testResults)
      .where(and(
        eq(testResults.companyId, companyId),
        eq(testResults.whatsappClicked, 1)
      ));
    return results.length;
  } catch (error) {
    console.error("[Database] Failed to get WhatsApp clicks:", error);
    return 0;
  }
}
