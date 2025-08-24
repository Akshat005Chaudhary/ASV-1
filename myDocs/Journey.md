# ASV-1 (Academic System Verification 1):

[Followed this chat for setup](https://chatgpt.com/c/687c8a2d-e0dc-800d-b13c-eaa881ecf771)

1. Download truffle, gananche, solidity
2. Initialize truffle inside project directory
3. Put solidity contract in contracts/
4. Start ganache and create a new workspace for ASV-1
5. Now go to truffle-config.js config the development network and the compilers and save it
6. Add the standard migration script in 2_deploy_contracts.js
7. `truffle compile`
8. `truffle migrate --network development`
9. Create the HTML page in the client folder as index.html
10. Write client side JS for interacting with contract's ABI and address, connecting wallet and uploading certificate for IPFS storage and CID hash value.
11. Using Alchemy for storing files on IPFS using their API (use dotenv to store credentials like api key)
    > Remember you do not need to connect wallet when deploying using Ganache
12. I have integrated upload script to IPFS (via alchemy) at client side only
13. Write the server side code to verify the certificate is genuine or not. If 'true' it means the cert was uploaded by a genuine entity to the blockchain network (ganache), as it was verified using a valid hash. If 'false' it implies the cert has been tampered with and therefore the hash is different.

### How to run this:

1. Start Ganache workspace
2. Start the server: `node server.js` (port 3000 probably)
3. Go live on index.html (at 5500 port probably)
4. Account 5 on metamask is a imported account (from Ganache) and acting as university
5. So on client browser connect to that account only
6. Upload necessary cert
7. Put certificate in either student 1 or student 2 wallet address
8. Upload it
9. Comes up a MetaMask popup asking for confirmation.
10. On Ganache GUI, under the Transactions tab, you should see the contract call.
11. Verify using curl: `curl http://localhost:3000/verify/<cid>`

### Whats need to be fixed

1. After uploading cert i dont know where i will receive the cid
2. There should be a student's portal where on adding students wallet address the student should see his achieved certificates
3. There should be way to get cid for certificates who didnt went to this all blockchain process. This is used for fail cases verification where a cert was been verified for its genuineness.

# August 1st:

### Updates

- Last time I tried to run the project, it wasnt successful
- As Alchemy no longer supports API keys for IPFS uploads
- Lets try NFT.storage
- Well NFT.storage is not free
- Also web3.storage is frutile as it asks for
- None of the 3rd party applications seem to work for ipfs uploading
- So I will just setup my own IPFS node and upload the certificates there.

### Uploading a file to IPFS via local node

- Im trying to upload a file to IPFS locally
- First install IPFS desktop, it'll automatically initialize and start a local node on setup
- You can optionally setup IPFS daemon and CLI to work with IPFS or just use GUI
- Upload and retrieve file on IPFS locally and get the CID
- By default IPFS does not let you store files permanently on IPFS
- To store it permanently you will need to keep your node online and pin the file on IPFS
- By default the file will be removed if you shut the port (i'm using 8081 for IPFS) or shut your PC
- This default behavior I guess is enough for my project
- Once you upload a file via GUI, it will be made available in the files section, you can copy its cid and browse it online
- e.g. `http://127.0.0.1:8081/ipfs/QmP5KuT72g2wAKzRa1TsBSpdJUnqAmt3mzcWJMCVQdhv9C`
- I could have made it public on ipfs public server by pinning it, in which case this file would be accessible from any device at `https://ipfs.io/ipfs/QmP5KuT72g2wAKzRa1TsBSpdJUnqAmt3mzcWJMCVQdhv9C`
- But since this is a personal project and I just want Proof Of Concept, so skip that
- Install kubo Daemon and CLI for IPFS
- Lets use Kubo RPC client for uploading the file on the IPFS server.
- Referred examples on uploading file to ipfs from client side
- But to use kubo rpc client you must resolve core which i did from some ipfs commands (need to be done once only, already done)
- Coded script.js using kubo-rpc-client for uploading to ipfs
- This much works
- Now after you upload the certificate a alert gets popped up showing your cid

### How to start after these recent update which uses kubo-rpc-client

- Start Ganache workspace
- Start IPFS `ipfs daemon`
- Deploy smart contract

```
truffle compile
truffle migrate --network development
```

- Start backend server `node server.js`
- Then just use the application it will work

### Correct way of how it works up-till now:

- I start the Ganache and IPFS app
- I spin up the server on port 3000
- I go live on index.html
- I connect wallet to University account (account 5 in metamask wallet) under Ganache network only, 'contract loaded' message in console comes up
- I mention the designated student wallet address
- I upload it
- CID is received in console
- Transaction confirmation prompt appears on metamask, confirm it
- File gets successfully uploaded to Blockchain
- Now you can view certificates at student portal as a student or can verify certificates at verification portal as a verifier

### If you update your smart contract:

- You have to migrate and compile it first
- Then you'll get your new contract address
- After that you must update the contract address in the codebase wherever the old contract address was used, it must be replaced by the new one
- NOTE that this way you'll lose the track of the certificates you issued to the students based on the old contract address

### If you want to delete a certificate from the student

- This gets to the core of limitations of blockchain technology
- As a certificate once issued cannot be deleted as its immutable
- Best you can do is design a contract with revocation logic using flags for revocation
