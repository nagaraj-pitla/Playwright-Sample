import dotenv from 'dotenv';

const testEnv = process.env.TEST_ENV ?? 'dev';
const result = dotenv.config({path: `.env.${testEnv}`, quiet:true});

if(result.error) {
    throw new Error (`Could not load .env.${testEnv} (TEST_ENV="${testEnv}"). Valid values: dev, preprod, prod.`); 
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name} in .env.${testEnv}`);
  }
  return value;
}

export const env = { testEnv,
  baseUrl: required('BASE_URL'),
  saucePassword: required('SAUCE_PASSWORD'),};