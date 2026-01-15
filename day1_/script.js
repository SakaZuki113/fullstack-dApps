const connectBtn = document.getElementById("connectBtn");
const statusEl = document.getElementById("status");
const addressEl = document.getElementById("address");
const networks = document.getElementById("network");
const balances = document.getElementById("balance");

const AVALANCE_FUJI_CHAIN = "0xa869";

function formatAvaxBalance(balanceWei){
    const balance = parseInt(balanceWei, 16);
    return (balance / 1e18).toFixed(4);
}

async function connectWallet(){
    if (typeof window.ethereum === "undefined"){
        alert("Core wallet tidak terdeteksi. Silahkan install Core wallet");
    }

    console.log("window.ethereum", window.ethereum);

    try {
        statusEl.textContent = "Connecting....";
        const accountsz = await window.ethereum.request({
            method: "eth_requestAccounts",
        });
        const address = accountsz[0];
        addressEl.textContent = address;

        const chainId = await window.ethereum.request({
            method: "eth_chainId",
        });

        if (chainId === AVALANCE_FUJI_CHAIN){
            networks.textContent = "Avalanche Fuji Testnet";
            statusEl.textContent = "Connected";
            statusEl.style.color = "#4cd137";
            
            const balanceWei = await window.ethereum.request({
                method: "eth_getBalance",
                params: [address, "latest"]
            });

            balances.textContent = formatAvaxBalance(balanceWei);
        }else{
            networks.textContent = "Kesalahan jaringan";
            statusEl.textContent = "Ganti ke jaringan Avalanche Fuji";
            statusEl.style.color = "#fbc531";
            balances.textContent = "-";
        }
    } catch (error) {
        console.log(error);
        statusEl.textContent = "Connection Failed";
    }
}
connectBtn.addEventListener("click", connectWallet);