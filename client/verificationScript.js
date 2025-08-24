async function verifyCertificate() {
  try {
    const walletAddress = document.getElementById("walletAddress").value;
    const ipfsHash = document.getElementById("ipfsHash").value;
    const response = await fetch(
      `http://127.0.0.1:3000/verify/${walletAddress}?hash=${ipfsHash}`
    );
    const result = await response.json();
    const verificationResult = document.getElementById("verificationResult");
    verificationResult.innerHTML = "";

    if (result.valid) {
      verificationResult.innerHTML = `<br>
        <strong>Certificate is valid!</strong><br>
        <strong>View Certificate:</strong> <a href="http://127.0.0.1:8081/ipfs/${result.cert.ipfsHash}" target="_blank">View</a>
      `;
    } else {
      verificationResult.innerHTML =
        "<strong>Certificate is invalid or not found.</strong>";
    }
  } catch (err) {
    // This is print the server side errors in browser console.
    console.error(err);
    alert("Server error: " + err.message);
  }
}
