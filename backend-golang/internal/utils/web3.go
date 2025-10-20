package utils

import (
	"context"
	"crypto/ecdsa"
	"fmt"
	"log"
	"math/big"

	"github.com/ethereum/go-ethereum/common"
	"github.com/ethereum/go-ethereum/core/types"
	"github.com/ethereum/go-ethereum/crypto"
	"github.com/ethereum/go-ethereum/ethclient"
)

// Web3Client handles Ethereum blockchain interactions
type Web3Client struct {
	client     *ethclient.Client
	chainID    *big.Int
	privateKey *ecdsa.PrivateKey
}

// NewWeb3Client creates a new Web3 client
func NewWeb3Client(rpcURL, privateKeyHex string) (*Web3Client, error) {
	client, err := ethclient.Dial(rpcURL)
	if err != nil {
		return nil, fmt.Errorf("failed to connect to Ethereum client: %v", err)
	}

	chainID, err := client.ChainID(context.Background())
	if err != nil {
		return nil, fmt.Errorf("failed to get chain ID: %v", err)
	}

	privateKey, err := crypto.HexToECDSA(privateKeyHex)
	if err != nil {
		return nil, fmt.Errorf("failed to parse private key: %v", err)
	}

	return &Web3Client{
		client:     client,
		chainID:    chainID,
		privateKey: privateKey,
	}, nil
}

// GetBalance gets the ETH balance of an address
func (w *Web3Client) GetBalance(address string) (*big.Int, error) {
	account := common.HexToAddress(address)
	balance, err := w.client.BalanceAt(context.Background(), account, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to get balance: %v", err)
	}
	return balance, nil
}

// SendTransaction sends ETH to an address
func (w *Web3Client) SendTransaction(toAddress string, amount *big.Int) (string, error) {
	fromAddress := crypto.PubkeyToAddress(w.privateKey.PublicKey)

	// Get nonce
	nonce, err := w.client.PendingNonceAt(context.Background(), fromAddress)
	if err != nil {
		return "", fmt.Errorf("failed to get nonce: %v", err)
	}

	// Get gas price
	gasPrice, err := w.client.SuggestGasPrice(context.Background())
	if err != nil {
		return "", fmt.Errorf("failed to get gas price: %v", err)
	}

	// Create transaction
	to := common.HexToAddress(toAddress)
	tx := types.NewTransaction(nonce, to, amount, 21000, gasPrice, nil)

	// Sign transaction
	signedTx, err := types.SignTx(tx, types.NewEIP155Signer(w.chainID), w.privateKey)
	if err != nil {
		return "", fmt.Errorf("failed to sign transaction: %v", err)
	}

	// Send transaction
	err = w.client.SendTransaction(context.Background(), signedTx)
	if err != nil {
		return "", fmt.Errorf("failed to send transaction: %v", err)
	}

	log.Printf("Transaction sent: %s", signedTx.Hash().Hex())
	return signedTx.Hash().Hex(), nil
}

// VerifyTransaction verifies a transaction hash on the blockchain
func (w *Web3Client) VerifyTransaction(txHash string) (*types.Receipt, error) {
	hash := common.HexToHash(txHash)
	receipt, err := w.client.TransactionReceipt(context.Background(), hash)
	if err != nil {
		return nil, fmt.Errorf("failed to get transaction receipt: %v", err)
	}
	return receipt, nil
}

// GetTransaction gets transaction details by hash
func (w *Web3Client) GetTransaction(txHash string) (*types.Transaction, bool, error) {
	hash := common.HexToHash(txHash)
	tx, isPending, err := w.client.TransactionByHash(context.Background(), hash)
	if err != nil {
		return nil, false, fmt.Errorf("failed to get transaction: %v", err)
	}
	return tx, isPending, nil
}

// EstimateGas estimates gas for a transaction
func (w *Web3Client) EstimateGas(toAddress string, data []byte) (uint64, error) {
	to := common.HexToAddress(toAddress)
	from := crypto.PubkeyToAddress(w.privateKey.PublicKey)

	msg := bind.CallOpts{
		From: from,
		To:   &to,
		Data: data,
	}

	gasLimit, err := w.client.EstimateGas(context.Background(), msg)
	if err != nil {
		return 0, fmt.Errorf("failed to estimate gas: %v", err)
	}

	return gasLimit, nil
}

// IsContract checks if an address is a smart contract
func (w *Web3Client) IsContract(address string) (bool, error) {
	addr := common.HexToAddress(address)
	bytecode, err := w.client.CodeAt(context.Background(), addr, nil)
	if err != nil {
		return false, fmt.Errorf("failed to get code: %v", err)
	}
	return len(bytecode) > 0, nil
}

// GetBlockNumber gets the latest block number
func (w *Web3Client) GetBlockNumber() (*big.Int, error) {
	blockNumber, err := w.client.BlockNumber(context.Background())
	if err != nil {
		return nil, fmt.Errorf("failed to get block number: %v", err)
	}
	return big.NewInt(int64(blockNumber)), nil
}

// Close closes the Web3 client connection
func (w *Web3Client) Close() {
	w.client.Close()
}

// Web3Utils contains utility functions for Web3 operations
type Web3Utils struct{}

// NewWeb3Utils creates a new Web3Utils instance
func NewWeb3Utils() *Web3Utils {
	return &Web3Utils{}
}

// WeiToEth converts Wei to ETH
func (w *Web3Utils) WeiToEth(wei *big.Int) float64 {
	eth := new(big.Float).SetInt(wei)
	eth = eth.Quo(eth, big.NewFloat(1e18))
	ethFloat, _ := eth.Float64()
	return ethFloat
}

// EthToWei converts ETH to Wei
func (w *Web3Utils) EthToWei(eth float64) *big.Int {
	wei := new(big.Float).SetFloat64(eth)
	wei = wei.Mul(wei, big.NewFloat(1e18))
	weiInt, _ := wei.Int(nil)
	return weiInt
}

// FormatAddress formats an Ethereum address
func (w *Web3Utils) FormatAddress(address string) string {
	if len(address) < 42 {
		return address
	}
	return address[:6] + "..." + address[len(address)-4:]
}

// IsValidAddress checks if an address is a valid Ethereum address
func (w *Web3Utils) IsValidAddress(address string) bool {
	return common.IsHexAddress(address)
}
