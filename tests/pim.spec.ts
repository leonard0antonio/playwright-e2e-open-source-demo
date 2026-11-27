import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PIMPage } from "../pages/PIMPage";

test.describe("OrangeHRM - Módulo de Funcionários (PIM)", () => {
  let loginPage: LoginPage;
  let pimPage: PIMPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    pimPage = new PIMPage(page);

    await loginPage.acessarPagina();
    await loginPage.preencherLogin("Admin", "admin123");
    await page.waitForURL("**/dashboard/index", { timeout: 15000 });
  });

  test("Deve cadastrar um novo funcionário com sucesso e gerar evidências nítidas", async ({
    page,
  }, testInfo) => {
    const nome = "QA";
    const sobrenome = `Tester_${Date.now()}`;

    // ==========================================
    // PASSO 1
    // ==========================================
    await test.step("1. Navegar até o módulo PIM", async () => {
      await pimPage.acessarModuloPIM();

      // ESTABILIZAÇÃO ANTES DA FOTO
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1000); // Respiro de 1s para a tela estabilizar

      await testInfo.attach("Tela de Listagem de Funcionários", {
        body: await page.screenshot(),
        contentType: "image/png",
      });
    });

    // ==========================================
    // PASSO 2
    // ==========================================
    await test.step("2. Preencher dados do novo funcionário e Salvar", async () => {
      await pimPage.adicionarFuncionario(nome, sobrenome);

      await expect(pimPage.tituloDetalhes).toBeVisible({ timeout: 15000 });

      // ESTABILIZAÇÃO ANTES DA FOTO
      // No OrangeHRM o carregamento pós-salvamento é demorado, garantimos que terminou:
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1500); // Damos 1.5s para a foto não pegar a tela em branco

      await testInfo.attach("Funcionário Salvo com Sucesso", {
        body: await page.screenshot(),
        contentType: "image/png",
      });
    });

    // ==========================================
    // PASSO 3
    // ==========================================
    await test.step("3. Validar se o nome do funcionário aparece no perfil", async () => {
      const nomeNoPerfil = page.locator(".orangehrm-edit-employee-name");
      await expect(nomeNoPerfil).toHaveText(`${nome} ${sobrenome}`);

      // ESTABILIZAÇÃO ANTES DA FOTO
      await page.waitForTimeout(500); // 0.5s é suficiente aqui, pois a tela já carregou no passo anterior

      await testInfo.attach("Validação do Nome no Perfil", {
        body: await page.screenshot(),
        contentType: "image/png",
      });
    });
  });
});
