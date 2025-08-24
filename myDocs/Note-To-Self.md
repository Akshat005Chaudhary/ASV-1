### WHAT ARE WE DOING:

- The admin has certicates with him
- These certificates which the admin has are original, proofed, and verified
- The admin wants that only the right person benefits from this certicate and also benefits from it in a legally and ethically right way
- So the admin uploads the certicate to the blockchain
- Now the certificate cannot be tampered with and if it is everyone will know.
- The admin uploads it to the blockchain using the students wallet address
- Separate portal is made for both the admin and the student
- From admins portal the authorised admin can issue the certificate and upload it to the blockchain
- From the students portal the student can take his certificate and share it legally and trustfully.
- The employers or people who might need to verify this certificate can pick it up from the blockchain and this way verify its authenticity.
- This certificate cannot be accessed by another account other than the metamask account it was configured to by the admin
- There will another portal which will serve as the verification portal which will be used by the employers who will use the students file certificate's hash and verify it.

### FILE SYSTEM TO USE:

- IPFS is a good choice

### NOTE:

- The verification portal should not require gas or even a metamask account to verify

### HOW THIS MIGHT BE USEFUL FOR GEU

- By the end of each semester students are required to submit certificates for GP
- Certificate forgery is hard to detect
- Student steal others certificates tamper it and forward it for validation.
- So my dApp will allow individuals or organizations issue out certs and upload it to blockchain using unique hash generated through ipfs/student-wallet-address.
- The student can use his portal and view his certificates and share the hash with probable employers.
- The verifiers uses those hashes to check the credibility of the certificate.

### WHATS HAPPENING:

- Suppose Aditya completes a udemy course
- Udemy recognizes that
- Udemy generates a certificate
- Udemy uploads it on blockchain and also mentions the recipents wallet address
- Udemy receives a unique hash based on IPFS
- Udemy creates a verification portal
- Verification portal uses hash bash URLs to direct links to itself and verify certification
- The generated certificate is received by the recipent based on his wallet address and it comes with the link to the verification portal with the intented certification
- The recipent can now freely share his certificate
- Employers can view the credentials without spending any ethers
