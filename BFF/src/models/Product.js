class Product {
  constructor({ id, name, description, unitPrice, supplierId, stockQuantity, availableQuantity, approvalStatus, approvalOfficerId, imagePath }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.unitPrice = unitPrice;
    this.supplierId = supplierId;
    this.stockQuantity = stockQuantity;
    this.availableQuantity = availableQuantity;
    this.approvalStatus = approvalStatus;
    this.approvalOfficerId = approvalOfficerId;
    this.imagePath = imagePath;
  }
}
module.exports = Product;

