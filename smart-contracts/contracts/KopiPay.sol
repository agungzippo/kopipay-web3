// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title KopiPay
 * @dev Smart contract for handling coffee shop payments with Ethereum
 * Supports product purchases, transaction tracking, and owner withdrawals
 */
contract KopiPay is Ownable, ReentrancyGuard {
    // Struct untuk menyimpan informasi produk
    struct Product {
        uint256 id;
        string name;
        uint256 price; // dalam wei
        bool isActive;
        uint256 stock;
    }

    // Struct untuk menyimpan informasi transaksi
    struct Transaction {
        uint256 id;
        address buyer;
        uint256 productId;
        uint256 quantity;
        uint256 totalAmount; // dalam wei
        uint256 timestamp;
        bool isCompleted;
        string transactionHash;
    }

    // Mapping untuk produk dan transaksi
    mapping(uint256 => Product) public products;
    mapping(uint256 => Transaction) public transactions;

    // Counter untuk ID
    uint256 private nextProductId = 1;
    uint256 private nextTransactionId = 1;

    // Events
    event ProductAdded(uint256 indexed productId, string name, uint256 price);
    event ProductUpdated(uint256 indexed productId, string name, uint256 price);
    event ProductDeactivated(uint256 indexed productId);
    event PurchaseMade(
        uint256 indexed transactionId,
        address indexed buyer,
        uint256 indexed productId,
        uint256 quantity,
        uint256 totalAmount
    );
    event Withdrawal(address indexed owner, uint256 amount);

    // Modifiers
    modifier productExists(uint256 _productId) {
        require(products[_productId].id != 0, "Product does not exist");
        _;
    }

    modifier productActive(uint256 _productId) {
        require(products[_productId].isActive, "Product is not active");
        _;
    }

    modifier sufficientStock(uint256 _productId, uint256 _quantity) {
        require(products[_productId].stock >= _quantity, "Insufficient stock");
        _;
    }

    modifier validPayment(uint256 _productId, uint256 _quantity) {
        uint256 totalPrice = products[_productId].price * _quantity;
        require(msg.value >= totalPrice, "Insufficient payment");
        _;
    }

    /**
     * @dev Constructor - set owner
     */
    constructor() {}

    /**
     * @dev Add new product (only owner)
     */
    function addProduct(
        string memory _name,
        uint256 _priceInEth,
        uint256 _stock
    ) external onlyOwner returns (uint256) {
        require(bytes(_name).length > 0, "Product name cannot be empty");
        require(_priceInEth > 0, "Price must be greater than 0");

        uint256 productId = nextProductId++;

        products[productId] = Product({
            id: productId,
            name: _name,
            price: _priceInEth * 1 ether, // convert ETH to wei
            isActive: true,
            stock: _stock
        });

        emit ProductAdded(productId, _name, products[productId].price);
        return productId;
    }

    /**
     * @dev Update product details (only owner)
     */
    function updateProduct(
        uint256 _productId,
        string memory _name,
        uint256 _priceInEth,
        uint256 _stock
    ) external onlyOwner productExists(_productId) {
        require(bytes(_name).length > 0, "Product name cannot be empty");
        require(_priceInEth > 0, "Price must be greater than 0");

        products[_productId].name = _name;
        products[_productId].price = _priceInEth * 1 ether;
        products[_productId].stock = _stock;

        emit ProductUpdated(_productId, _name, products[_productId].price);
    }

    /**
     * @dev Deactivate product (only owner)
     */
    function deactivateProduct(uint256 _productId) external onlyOwner productExists(_productId) {
        products[_productId].isActive = false;
        emit ProductDeactivated(_productId);
    }

    /**
     * @dev Purchase product
     */
    function purchaseProduct(
        uint256 _productId,
        uint256 _quantity,
        string memory _transactionHash
    )
        external
        payable
        nonReentrant
        productExists(_productId)
        productActive(_productId)
        sufficientStock(_productId, _quantity)
        validPayment(_productId, _quantity)
    {
        require(_quantity > 0, "Quantity must be greater than 0");
        require(bytes(_transactionHash).length > 0, "Transaction hash required");

        uint256 totalAmount = products[_productId].price * _quantity;

        // Update stock
        products[_productId].stock -= _quantity;

        // Create transaction record
        uint256 transactionId = nextTransactionId++;
        transactions[transactionId] = Transaction({
            id: transactionId,
            buyer: msg.sender,
            productId: _productId,
            quantity: _quantity,
            totalAmount: totalAmount,
            timestamp: block.timestamp,
            isCompleted: true,
            transactionHash: _transactionHash
        });

        // Refund excess payment
        if (msg.value > totalAmount) {
            payable(msg.sender).transfer(msg.value - totalAmount);
        }

        emit PurchaseMade(transactionId, msg.sender, _productId, _quantity, totalAmount);
    }

    /**
     * @dev Get product details
     */
    function getProduct(uint256 _productId) external view returns (
        uint256 id,
        string memory name,
        uint256 price,
        bool isActive,
        uint256 stock
    ) {
        Product memory product = products[_productId];
        return (product.id, product.name, product.price, product.isActive, product.stock);
    }

    /**
     * @dev Get transaction details
     */
    function getTransaction(uint256 _transactionId) external view returns (
        uint256 id,
        address buyer,
        uint256 productId,
        uint256 quantity,
        uint256 totalAmount,
        uint256 timestamp,
        bool isCompleted,
        string memory transactionHash
    ) {
        Transaction memory transaction = transactions[_transactionId];
        return (
            transaction.id,
            transaction.buyer,
            transaction.productId,
            transaction.quantity,
            transaction.totalAmount,
            transaction.timestamp,
            transaction.isCompleted,
            transaction.transactionHash
        );
    }

    /**
     * @dev Get all active products (helper function)
     */
    function getActiveProducts() external view returns (uint256[] memory) {
        uint256 activeCount = 0;

        // Count active products
        for (uint256 i = 1; i < nextProductId; i++) {
            if (products[i].isActive) {
                activeCount++;
            }
        }

        uint256[] memory activeProductIds = new uint256[](activeCount);
        uint256 index = 0;

        // Collect active product IDs
        for (uint256 i = 1; i < nextProductId; i++) {
            if (products[i].isActive) {
                activeProductIds[index] = i;
                index++;
            }
        }

        return activeProductIds;
    }

    /**
     * @dev Get transactions by buyer
     */
    function getTransactionsByBuyer(address _buyer) external view returns (uint256[] memory) {
        uint256 transactionCount = 0;

        // Count transactions for buyer
        for (uint256 i = 1; i < nextTransactionId; i++) {
            if (transactions[i].buyer == _buyer) {
                transactionCount++;
            }
        }

        uint256[] memory buyerTransactionIds = new uint256[](transactionCount);
        uint256 index = 0;

        // Collect transaction IDs
        for (uint256 i = 1; i < nextTransactionId; i++) {
            if (transactions[i].buyer == _buyer) {
                buyerTransactionIds[index] = i;
                index++;
            }
        }

        return buyerTransactionIds;
    }

    /**
     * @dev Withdraw funds (only owner)
     */
    function withdrawFunds(uint256 _amount) external onlyOwner nonReentrant {
        require(address(this).balance >= _amount, "Insufficient contract balance");

        payable(owner()).transfer(_amount);
        emit Withdrawal(owner(), _amount);
    }

    /**
     * @dev Get contract balance
     */
    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }

    /**
     * @dev Emergency withdraw all funds (only owner)
     */
    function emergencyWithdraw() external onlyOwner nonReentrant {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");

        payable(owner()).transfer(balance);
        emit Withdrawal(owner(), balance);
    }

    /**
     * @dev Fallback function to receive ETH
     */
    receive() external payable {}
}
