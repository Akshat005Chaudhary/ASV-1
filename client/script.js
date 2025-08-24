// Full JS script for client side with Alchemy IPFS upload

// import { create } from "kubo-rpc-client";

let contract;
let account;
let universityAccount;

async function connectWallet() {
  const web3 = new Web3(window.ethereum);
  await window.ethereum.request({ method: "eth_requestAccounts" });
  account = (await web3.eth.getAccounts())[0];
  console.log("Connected Certificate Issuer Account:", account);
  // University account in string format so that it can be used in the contract methods
  // This is the account that will issue certificates.
  universityAccount = account.toString();

  const abi = (
    await fetch("../build/contracts/CertificateStorage.json")
  ).json();
  const contractAddress = "0x6318588f9Bdce989C56f7c3a6D0788860B191e9a";

  abi.then((data) => {
    contract = new web3.eth.Contract(data.abi, contractAddress);
    console.log("Contract loaded.");
  });
}

// Connect to your local Kubo node (globally available via cdn unpkg)

async function uploadToIPFS(file) {
  try {
    const ipfs = KuboRpcClient.create({ url: "http://localhost:5001/api/v0" });
    const added = await ipfs.add(file);
    return added.cid.toString(); // return the CID
  } catch (err) {
    console.error("IPFS upload failed:", err);
    throw err;
  }
}

async function uploadCert() {
  const file = document.getElementById("certFile").files[0];
  const studentWallet = document.getElementById("studentWallet").value;

  if (!file || !studentWallet) {
    alert("Please select a file and enter student wallet address.");
    return;
  }

  try {
    const ipfsHash = await uploadToIPFS(file);
    alert("Certificate uploaded. CID: " + ipfsHash);
    console.log("IPFS Hash (CID):", ipfsHash);

    await contract.methods
      .issueCertificate(ipfsHash, studentWallet, universityAccount)
      .send({ from: account });

    alert("Certificate uploaded and stored on blockchain.");
  } catch (error) {
    console.error("Upload error:", error);
    alert("Error uploading certificate. Check console for details.");
  }
}
