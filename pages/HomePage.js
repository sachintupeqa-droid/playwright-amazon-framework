class HomePage {
  constructor(page) {
    this.page = page;
    this.searchBox = '#twotabsearchtextbox';
    this.suggestions = 'div.s-suggestion';
  }

  async searchProduct(product) {
    await this.page.fill(this.searchBox, product);
    await this.page.waitForSelector(this.suggestions);
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
  }
}
module.exports = HomePage;