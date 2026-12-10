class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToCart = page.locator('#add-to-cart-button');
  }

  async addProductToCart() {
    await this.addToCart.click();
  }
}
module.exports = ProductPage;