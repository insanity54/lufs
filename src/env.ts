import envPaths from 'env-paths';
const paths = envPaths('confettihat', { suffix: '' });

const env = (() => {
  if (!process.env.POCKETBASE_URL) throw new Error('POCKETBASE_URL missing in env');
  if (!process.env.PORT) throw new Error('PORT missing in env');


  const CACHE_ROOT = process.env?.CACHE_ROOT || paths.cache;

  const {
    PORT,
 
  } = process.env
  return {
    CACHE_ROOT,
    PORT,
  }
})()


export default env;