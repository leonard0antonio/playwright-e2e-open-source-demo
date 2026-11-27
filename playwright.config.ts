import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: 1, // Tenta de novo se o site do OrangeHRM der erro de rede
  timeout: 60000,

  // Configuração de Relatórios Limpos
  reporter: [
    ["list"], // Mostra o progresso no terminal
    ["html", { open: "never", outputFolder: "playwright-report" }], // Gera o HTML que virará PDF
  ],

  expect: {
    timeout: 15000, // Dá ao Playwright até 15 segundos para encontrar elementos na tela
  },

  use: {
    baseURL: "https://opensource-demo.orangehrmlive.com",
    trace: "on-first-retry", // Grava logs completos se falhar
    // Não usamos screenshot 'on' aqui porque vamos tirar fotos manuais a cada passo do teste!
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
