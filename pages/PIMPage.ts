import { Page, Locator } from "@playwright/test";

export class PIMPage {
  readonly page: Page;
  readonly menuPIM: Locator;
  readonly botaoAdicionar: Locator;
  readonly campoPrimeiroNome: Locator;
  readonly campoUltimoNome: Locator;
  readonly botaoSalvar: Locator;
  readonly tituloDetalhes: Locator;

  constructor(page: Page) {
    this.page = page;

    // Mapeamento usando as melhores práticas de acessibilidade (getByRole)
    this.menuPIM = page.getByRole("link", { name: "PIM" });
    this.botaoAdicionar = page.getByRole("button", { name: " Add " });

    // Mapeamento de campos do formulário
    this.campoPrimeiroNome = page.locator('input[name="firstName"]');
    this.campoUltimoNome = page.locator('input[name="lastName"]');
    this.botaoSalvar = page.locator('button[type="submit"]');

    // Mapeamento do título que aparece após salvar com sucesso
    this.tituloDetalhes = page
      .locator("h6.oxd-text--h6")
      .filter({ hasText: "Personal Details" });
  }

  // Função para acessar o módulo PIM
  async acessarModuloPIM() {
    await this.menuPIM.click();
    // Aguarda o botão de adicionar aparecer para garantir que a tela carregou
    await this.botaoAdicionar.waitFor({ state: "visible" });
  }

  // Função para preencher os dados do novo funcionário
  async adicionarFuncionario(primeiroNome: string, ultimoNome: string) {
    await this.botaoAdicionar.click();
    await this.campoPrimeiroNome.fill(primeiroNome);
    await this.campoUltimoNome.fill(ultimoNome);
    await this.botaoSalvar.click();
  }
}
