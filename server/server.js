const express = require("express");
const app = express();
const Web3 = require("web3").default;
const cors = require("cors");
const fs = require("fs");
const path = require("path");

app.use(cors());

async function startServer() {
  const abiPath = path.join(
    __dirname,
    "../build/contracts/CertificateStorage.json"
  );
  const contractJson = JSON.parse(fs.readFileSync(abiPath));
  const abi = contractJson.abi;
  const contractAddress = "0x6318588f9Bdce989C56f7c3a6D0788860B191e9a";
  const web3 = new Web3("http://127.0.0.1:7545");
  const contract = new web3.eth.Contract(abi, contractAddress);

  // Get method for the verification portal
  app.get("/verify/:walletAddress", async (req, res) => {
    const walletAddress = req.params.walletAddress;
    const hashToVerify = req.query.hash;
    const total = await contract.methods.totalCertificates().call();

    for (let i = 0; i < total; i++) {
      const cert = await contract.methods.getCertificate(i).call();
      if (cert[1] === walletAddress && cert[0] === hashToVerify) {
        // Can't send cert directly as JSON because
        // BigInt is not JSON serializable.
        // return res.send({ valid: true, cert }); // Wrong X
        // Actually, in cert timestamp is in BigInt format, which is not JSON serializable
        // So, we need to convert it to a string.
        const serializedCert = {
          ipfsHash: cert[0],
          student: cert[1],
          issuer: cert[2],
          timestamp: cert[3].toString(),
        };
        return res.send({ valid: true, cert: serializedCert });
      }
    }

    res.send({ valid: false });
  });

  // Get method for the student portal
  app.get("/studentCertificates/:walletAddress", async (req, res) => {
    // console.log("hey");
    const walletAddress = req.params.walletAddress;
    const total = await contract.methods.totalCertificates().call();
    const certificates = [];
    console.log("Querying certificates for wallet:", walletAddress);
    for (let i = 0; i < total; i++) {
      const cert = await contract.methods.getCertificate(i).call();
      const certObj = {
        ipfsHash: cert[0],
        student: cert[1],
        issuer: cert[2],
        timestamp: cert[3],
      };

      if (certObj.student === walletAddress) {
        certificates.push(certObj);
      }
    }
    // Can't sent certificates directly as JSON because
    // BigInt is not JSON serializable.
    // res.send(certificates);

    // Actually, in certificates timestamp is in BigInt format, which is not JSON serializable.
    // So, we need to convert it to a string.
    const serializedCertificates = certificates.map((cert) => {
      return {
        ...cert,
        timestamp: cert.timestamp.toString(),
      };
    });
    res.send(serializedCertificates);
  });

  app.listen(3000, () => console.log("Verifier API running on port 3000"));
}

startServer();
