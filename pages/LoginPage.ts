import { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly campoUsername: Locator;
  readonly campoPassword: Locator;
  readonly botaoLogin: Locator;

  constructor(page: Page) {
    this.page = page;
    // Mapeamento dos elementos da tela de login
    this.campoUsername = page.locator('input[name="username"]');
    this.campoPassword = page.locator('input[name="password"]');
    this.botaoLogin = page.locator('button[type="submit"]');
  }

  // Função para acessar a página inicial
  async acessarPagina() {
    await this.page.goto("/web/index.php/auth/login");
    // Aguarda o formulário carregar para garantir que a tela está pronta
    await this.campoUsername.waitFor({ state: "visible" });
  }

  // Função para preencher os dados e clicar em entrar
  async preencherLogin(usuario: string, senha: string) {
    await this.campoUsername.fill(usuario);
    await this.campoPassword.fill(senha);
    await this.botaoLogin.click();
  }
}
