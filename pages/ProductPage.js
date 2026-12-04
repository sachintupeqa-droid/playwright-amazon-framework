class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToCart = '#add-to-cart-button';
  }

  async addProductToCart() {
    await this.page.click(this.addToCart);
  }
}
module.exports = ProductPage;