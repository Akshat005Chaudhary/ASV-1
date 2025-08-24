// function to fetch certificates
async function fetchCertificates() {
  const walletAddress = document.getElementById("studentWallet").value;
  const response = await fetch(
    `http://127.0.0.1:3000/studentCertificates/${walletAddress}`
  ); // use backend server port
  const certificates = await response.json();
  const certificatesDisplay = document.getElementById(
    "certificatesDisplayResult"
  );
  certificatesDisplay.innerHTML = "";
  if (certificates.length > 0) {
    certificates.forEach((cert) => {
      const certElement = document.createElement("div");
      certElement.innerHTML = `
            <strong>IPFS Hash:</strong> ${cert.ipfsHash}<br>
            <strong>Student:</strong> ${cert.student}<br>
            <strong>Issuer:</strong> ${cert.issuer}<br>
            <strong>Timestamp:</strong> ${cert.timestamp}<br>
            <strong>View Certificate:</strong> <a href="http://127.0.0.1:8081/ipfs/${cert.ipfsHash}" target="_blank">View</a><br><br>
        `;
      certificatesDisplay.appendChild(certElement);
    });
  } else {
    certificatesDisplay.innerHTML = "No certificates found.";
  }
}
