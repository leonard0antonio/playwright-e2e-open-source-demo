import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("OrangeHRM - Autenticação com Relatório de Evidências", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test("Deve fazer login com sucesso e capturar telas de cada passo", async ({
    page,
  }, testInfo) => {
    // PASSO 1: Acesso
    await test.step("1. Acessar a tela de Login", async () => {
      await loginPage.acessarPagina();

      // Tira um print e anexa no relatório com o nome da tela
      await testInfo.attach("1. Tela de Login Carregada", {
        body: await page.screenshot(),
        contentType: "image/png",
      });
    });

    // PASSO 2: Ação de Login
    await test.step("2. Preencher credenciais e confirmar", async () => {
      await loginPage.preencherLogin("Admin", "admin123");

      // Garante que a URL mudou para o Dashboard antes de procurar elementos na tela
      await page.waitForURL("**/dashboard/index", { timeout: 15000 });

      // Aguarda o painel inicial carregar
      await expect(page.locator(".oxd-topbar-header-breadcrumb h6")).toHaveText(
        "Dashboard",
      );

      // Tira o print do resultado (Dashboard)
      await testInfo.attach("2. Dashboard Carregado com Sucesso", {
        body: await page.screenshot(),
        contentType: "image/png",
      });
    });
  });
});
