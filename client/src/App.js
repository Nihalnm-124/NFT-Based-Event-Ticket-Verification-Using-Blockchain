import { useState } from "react";
import { ethers } from "ethers";
import contractData from "./EventPass.json";
import "./App.css";

function App() {

  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [tokenOwner, setTokenOwner] = useState("");
  const [loading, setLoading] = useState(false);

  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  async function connectWallet() {

    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    try {

      // Force switch to HardHat localhost
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0x7A69" }],
      });

      // Connect wallet
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setAccount(accounts[0]);

      // Create provider
      const provider = new ethers.BrowserProvider(window.ethereum);

      // Create signer
      const signer = await provider.getSigner();

      // Create contract instance
      const eventContract = new ethers.Contract(
        contractAddress,
        contractData.abi,
        signer
      );

      setContract(eventContract);

      alert("Wallet Connected Successfully");

    } catch (error) {
      console.log(error);
      alert("Connection Failed");
    }
  }

  async function mintPass() {

    if (!contract) {
      alert("Connect Wallet First");
      return;
    }

    try {

      setLoading(true);

      const tx = await contract.mintPass(
        "0xFABB0ac9d68B0B445fB7357272Ff202C5651694a",
        "College Fest 2026",
        "Nihal"
      );

      await tx.wait();

      alert("NFT Event Pass Minted Successfully");

      setLoading(false);

    } catch (error) {
      console.log(error);
      alert("Mint Failed");
      setLoading(false);
    }
  }

  async function verifyOwner() {

    if (!contract) {
      alert("Connect Wallet First");
      return;
    }

    try {

      const owner = await contract.ownerOf(1);

      setTokenOwner(owner);

    } catch (error) {
      console.log(error);
      alert("Verification Failed");
    }
  }

  return (
    <div className="container">

      <div className="card">

        <h1>Blockchain Event Pass Verification</h1>

        <p className="subtitle">
          NFT Based College Event Pass System
        </p>

        <button onClick={connectWallet}>
          Connect MetaMask
        </button>

        <button onClick={mintPass}>
          {loading ? "Minting..." : "Mint NFT Pass"}
        </button>

        <button onClick={verifyOwner}>
          Verify NFT Owner
        </button>

        <div className="info-box">

          <h3>Connected Wallet</h3>
          <p>{account}</p>

        </div>

        <div className="info-box">

          <h3>Owner Of Token ID 1</h3>
          <p>{tokenOwner}</p>

        </div>

      </div>

    </div>
  );
}

export default App;