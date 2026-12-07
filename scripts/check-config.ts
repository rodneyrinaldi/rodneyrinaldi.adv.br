/**
 * Runs before every build (npm run build). Stops the build if the Next.js floating button
 * ("N", dev indicators) is turned back on in next.config.ts.
 */
import nextConfig from "../next.config";

if (nextConfig.devIndicators !== false) {
  console.error('Configuração: o botão flutuante do Next.js está ligado. Use "devIndicators: false" no next.config.ts.');
  process.exit(1);
}
console.log("Configuração: botão flutuante do Next.js desligado.");
