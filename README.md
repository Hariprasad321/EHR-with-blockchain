# EHR-with-blockchain
This project is a minimal decentralized Electronic Health Record (EHR) system built on Ethereum, designed to demonstrate how sensitive healthcare data can be securely stored and accessed using blockchain technology.

The application allows users to create, store, and retrieve Electronic Health Records on the blockchain using a unique patient ID, ensuring data integrity, transparency, and tamper resistance.
Decentralized Data Storage
Patient EHR data is stored on the Ethereum blockchain via a Solidity smart contract, eliminating reliance on centralized servers.

Unique Patient Identification
Each record is mapped to a unique patient ID, enabling accurate retrieval and preventing data collisions.

User-Controlled Access
Only users interacting through their Ethereum wallet (MetaMask) can create or update records, promoting ownership and control over personal health data.

Web-Based Frontend Interface
A simple and intuitive frontend allows users to:

Add new EHR details

Fetch existing EHR data from the blockchain

Interact seamlessly with the smart contract

Testnet Deployment Ready
The smart contract is deployed on the Sepolia Ethereum Test Network, making it safe for experimentation and learning without real ETH.
