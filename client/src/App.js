// src/App.js

import { useState } from "react";
import { ethers } from "ethers";
import contractData from "./EventPass.json";
import { CONTRACT_ADDRESS } from "./config";
import "./App.css";

function App() {

  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);

  const [loading, setLoading] = useState(false);

  const [studentName, setStudentName] = useState("");
  const [eventName, setEventName] = useState("");

  const [tokenId, setTokenId] = useState("");
  const [tokenOwner, setTokenOwner] = useState("");

  async function connectWallet() {

    if (!window.ethereum) {
      alert("Please Install MetaMask");
      return;
    }

    try {

      // Switch to Hardhat Localhost
      try {

        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: "0x7A69" }],
        });

      } catch (switchError) {

        // Add network if not added
        if (switchError.code === 4902) {

          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: "0x7A69",
                chainName: "Hardhat Localhost",
                rpcUrls: ["http://127.0.0.1:8545"],
                nativeCurrency: {
                  name: "ETH",
                  symbol: "ETH",
                  decimals: 18,
                },
              },
            ],
          });
        }
      }

      // Connect wallet
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setAccount(accounts[0]);

      // Provider
      const provider = new ethers.BrowserProvider(window.ethereum);

      // Signer
      const signer = await provider.getSigner();

      // Contract
      const eventContract = new ethers.Contract(
        CONTRACT_ADDRESS,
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

    if (!studentName || !eventName) {
      alert("Enter all details");
      return;
    }

    try {

      setLoading(true);

      const tx = await contract.mintPass(
        account,
        eventName,
        studentName
      );

      await tx.wait();

      alert("NFT Event Pass Minted Successfully");

      setLoading(false);

      setStudentName("");
      setEventName("");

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

    if (!tokenId) {
      alert("Enter Token ID");
      return;
    }

    try {

      const result = await contract.verifyPass(tokenId);

      setTokenOwner(result[2]);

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

        <div className="info-box">

          <h3>Connected Wallet</h3>

          <p>
            {
              account
                ? `${account.slice(0, 6)}...${account.slice(-4)}`
                : "Not Connected"
            }
          </p>

        </div>

        <input
          type="text"
          placeholder="Enter Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          className="input-box"
        />

        <input
          type="text"
          placeholder="Enter Event Name"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          className="input-box"
        />

        <button
          onClick={mintPass}
          disabled={loading}
        >
          {loading ? "Minting..." : "Mint NFT Pass"}
        </button>

        <hr />

        <input
          type="number"
          placeholder="Enter Token ID"
          value={tokenId}
          onChange={(e) => setTokenId(e.target.value)}
          className="input-box"
        />

        <button onClick={verifyOwner}>
          Verify NFT Owner
        </button>

        <div className="info-box">

          <h3>Owner Wallet</h3>

          <p>{tokenOwner}</p>

        </div>

      </div>

    </div>
  );
}

export default App;