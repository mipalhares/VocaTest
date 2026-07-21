import { drizzle } from 'drizzle-orm/mysql2';
import { partnerCompanies } from './drizzle/schema.ts';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL not set');
  process.exit(1);
}

const db = drizzle(DATABASE_URL);

const testCompanies = [
  {
    name: 'EAD Adventista',
    password: 'ead123456',
    description: 'Educação a Distância Adventista'
  },
  {
    name: 'Empresa Demo',
    password: 'demo123456',
    description: 'Empresa de demonstração'
  },
  {
    name: 'Teste Interno',
    password: 'teste123456',
    description: 'Empresa para testes internos'
  }
];

async function seedCompanies() {
  try {
    console.log('🌱 Iniciando seed de empresas...');
    
    for (const company of testCompanies) {
      const result = await db.insert(partnerCompanies).values({
        name: company.name,
        password: company.password,
        description: company.description,
        isActive: 1,
      });
      
      console.log(`✅ Empresa criada: ${company.name}`);
      console.log(`   Senha: ${company.password}`);
    }
    
    console.log('\n✨ Seed concluído com sucesso!');
    console.log('\n📝 Empresas disponíveis para teste:');
    testCompanies.forEach((company) => {
      console.log(`   - ${company.name}: ${company.password}`);
    });
    
  } catch (error) {
    console.error('❌ Erro ao fazer seed:', error);
    process.exit(1);
  }
}

seedCompanies();
