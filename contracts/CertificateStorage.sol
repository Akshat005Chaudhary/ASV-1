// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateStorage {
    struct Certificate {
        string ipfsHash;
        address student;
        string issuer;
        uint timestamp;
    }

    Certificate[] public certificates;

    function issueCertificate(string memory _ipfsHash, address _student, string memory _issuer) public {
        certificates.push(Certificate(_ipfsHash, _student, _issuer, block.timestamp));
    }

    function getCertificate(uint index) public view returns (string memory, address, string memory, uint) {
        Certificate memory cert = certificates[index];
        return (cert.ipfsHash, cert.student, cert.issuer, cert.timestamp);
    }

    function totalCertificates() public view returns (uint) {
        return certificates.length;
    }
}
