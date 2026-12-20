import type { NextConfig } from 'next';

// standalone: сервер со всем нужным собирается в .next/standalone для Docker
const config: NextConfig = { output: 'standalone' };
export default config;
