// Full JS script for client side with Alchemy IPFS upload

let contract;
let account;

async function connectWallet() {
  const web3 = new Web3(window.ethereum);
  await window.ethereum.request({ method: "eth_requestAccounts" });
  account = (await web3.eth.getAccounts())[0];

  const abi = (await fetch("./build/contracts/CertificateStorage.json")).json();
  const contractAddress = "0xac747B065597c7d5937922Bfbd344B5E4f10366B";

  abi.then((data) => {
    contract = new web3.eth.Contract(data.abi, contractAddress);
    console.log("Contract loaded.");
  });
}

async function uploadToIPFS(file) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("https://ipfs-api.alchemy.com/api/v2/ipfs/upload", {
    method: "POST",
    headers: {
      Authorization: "Bearer GDez5Y4Zl2DcuTgfwEfZ-I-YDj3fPRdVY",
    },
    body: formData,
  });
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Upload failed:", errorText);
    throw new Error("IPFS upload failed.");
  }
  const data = await res.json();
  console.log("Upload response:", data);
  if (!data || !data.cid)
    throw new Error("IPFS upload failed: No CID returned");
  return data.cid;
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
    console.log("IPFS Hash (CID):", ipfsHash);

    await contract.methods
      .issueCertificate(ipfsHash, studentWallet, "MyUniversity")
      .send({ from: account });

    alert("Certificate uploaded and stored on blockchain.");
  } catch (error) {
    console.error("Upload error:", error);
    alert("Error uploading certificate. Check console for details.");
  }
}
