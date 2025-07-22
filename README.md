# 🍌 Banana Token (BAN)

Banana Token is a simple ERC-20 token built on the Ethereum blockchain using Solidity, Hardhat, and React.

## 🌟 Features

- ✅ ERC-20 compliant
- ✅ Mintable & Burnable
- ✅ React frontend with MetaMask integration
- ✅ Live token balance, transfer history, and transaction feedback
- ✅ Mobile responsive UI

## 🧱 Smart Contract

Written in Solidity and deployed on the Sepolia testnet.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract BananaToken is ERC20, Ownable {
    constructor() ERC20("Banana", "BAN") {
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }
}
```

## 🚀 How to Run

### Backend (Hardhat)

```bash
cd banana-token
npm install
npx hardhat run scripts/deploy.js --network sepolia
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## 📄 License

MIT License
