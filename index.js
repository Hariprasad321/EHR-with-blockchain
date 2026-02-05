// Import Ethers.js
let provider, signer, contract;
const contractAddress = "0x1956d051d9ac3b617382e61108d1fa902226dd8d"; // Replace with your contract address
const contractABI = [
    {
        "inputs": [
            { "internalType": "string", "name": "uniqueId", "type": "string" },
            { "internalType": "string", "name": "name", "type": "string" },
            { "internalType": "uint256", "name": "age", "type": "uint256" },
            { "internalType": "string", "name": "medicalData", "type": "string" }
        ],
        "name": "setEHR",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "string", "name": "uniqueId", "type": "string" }],
        "name": "getEHR",
        "outputs": [
            { "internalType": "string", "name": "", "type": "string" },
            { "internalType": "uint256", "name": "", "type": "uint256" },
            { "internalType": "string", "name": "", "type": "string" }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

// Connect MetaMask
async function connectWallet() {
    if (window.ethereum) {
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();

        try {
            // Request MetaMask connection
            const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
            contract = new ethers.Contract(contractAddress, contractABI, signer);

            document.getElementById("walletStatus").innerText = `Wallet Connected: ${accounts[0]}`;
            console.log("Connected Account:", accounts[0]);
        } catch (error) {
            console.error("Wallet connection failed:", error);
            alert("MetaMask Connection Failed. Please try again.");
        }
    } else {
        alert("MetaMask is not installed. Please install it and try again.");
    }
}

// Set EHR Data with Unique ID
async function setEHR() {
    if (!contract) return alert("Please connect your wallet first!");

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const medicalRecord = document.getElementById("medicalRecord").value;

    if (!name || !age || !medicalRecord) return alert("All fields are required!");

    // Generate a unique ID using keccak256 hashing
    const uniqueId = ethers.utils.keccak256(ethers.utils.toUtf8Bytes(name + age + Date.now())).slice(0, 10);

    try {
        const tx = await contract.setEHR(uniqueId, name, age, medicalRecord, {
            gasLimit: 500000
        });

        console.log("Transaction Sent:", tx.hash);
        document.getElementById("recordId").innerText = "Transaction Pending...";

        await tx.wait();
        document.getElementById("recordId").innerText = "EHR Saved! Unique ID: " + uniqueId;
    } catch (error) {
        console.error("Transaction failed:", error);
        alert("Transaction failed. Check MetaMask or SepoliaETH balance.");
    }
}

// Get EHR Data using Unique ID
async function getEHR() {
    if (!contract) return alert("Please connect your wallet first!");

    const searchId = document.getElementById("searchId").value;
    if (!searchId) return alert("Enter a valid Unique ID!");

    try {
        const [name, age, medicalData] = await contract.getEHR(searchId);
        document.getElementById("ehrData").innerText = `Name: ${name}, Age: ${age}, Medical Record: ${medicalData}`;
    } catch (error) {
        console.error("Failed to retrieve EHR:", error);
        alert("Failed to fetch data. Please try again.");
    }
}
