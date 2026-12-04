class CartPage {
  constructor(page) {
    this.page = page;
    this.cart = '#nav-cart';
  }

  async openCart() {
    await this.page.click(this.cart);
  }
}
module.exports = CartPage;