document.addEventListener('DOMContentLoaded', function() {
    // Generate random wallet ID for demo purposes
    const walletId = generateWalletId();
    document.getElementById('wallet-id-display').textContent = walletId;
    document.getElementById('display-wallet-id').textContent = walletId;
    
    // Modal elements
    const sendModal = document.getElementById('send-modal');
    const receiveModal = document.getElementById('receive-modal');
    const sendBtn = document.getElementById('send-btn');
    const receiveBtn = document.getElementById('receive-btn');
    const closeModals = document.querySelectorAll('.close-modal');
    const confirmSendBtn = document.getElementById('confirm-send');
    const copyWalletIdBtn = document.getElementById('copy-wallet-id');
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notification-message');
    
    // Balance toggle
    const balanceToggle = document.getElementById('balance-toggle');
    const totalBalance = document.getElementById('total-balance');
    let balanceVisible = true;
    
    // Demo data
    let walletBalance = {
        USDT: 246267,
        BTC: 0,
        ETH: 0
    };
    
    // Event listeners
    sendBtn.addEventListener('click', () => {
        sendModal.style.display = 'flex';
    });
    
    receiveBtn.addEventListener('click', () => {
        receiveModal.style.display = 'flex';
    });
    
    closeModals.forEach(btn => {
        btn.addEventListener('click', () => {
            sendModal.style.display = 'none';
            receiveModal.style.display = 'none';
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === sendModal) {
            sendModal.style.display = 'none';
        }
        if (e.target === receiveModal) {
            receiveModal.style.display = 'none';
        }
    });
    
    confirmSendBtn.addEventListener('click', () => {
        const recipientId = document.getElementById('recipient-id').value;
        const amount = parseFloat(document.getElementById('send-amount').value);
        const asset = document.getElementById('send-asset').value;
        
        if (!recipientId || recipientId.length !== 6) {
            showNotification('Please enter a valid 6-digit Wallet ID');
            return;
        }
        
        if (!amount || amount <= 0) {
            showNotification('Please enter a valid amount');
            return;
        }
        
        if (amount > walletBalance[asset]) {
            showNotification(`Insufficient ${asset} balance`);
            return;
        }
        
        // In a real app, you would send this to your backend
        walletBalance[asset] -= amount;
        updateBalances();
        
        showNotification(`Successfully sent ${amount} ${asset} to wallet ${recipientId}`);
        sendModal.style.display = 'none';
        
        // Reset form
        document.getElementById('recipient-id').value = '';
        document.getElementById('send-amount').value = '';
    });
    
    copyWalletIdBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(walletId).then(() => {
            showNotification('Wallet ID copied to clipboard');
        });
    });
    
    balanceToggle.addEventListener('click', () => {
        balanceVisible = !balanceVisible;
        if (balanceVisible) {
            totalBalance.textContent = `$${walletBalance.USDT.toLocaleString('en-US')}.00`;
            balanceToggle.classList.remove('fa-eye-slash');
            balanceToggle.classList.add('fa-eye');
        } else {
            totalBalance.textContent = '$******';
            balanceToggle.classList.remove('fa-eye');
            balanceToggle.classList.add('fa-eye-slash');
        }
    });
    
    // Helper functions
    function generateWalletId() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
    
    function showNotification(message) {
        notificationMessage.textContent = message;
        notification.style.display = 'block';
        
        // Reset animation by briefly removing and re-adding the element
        setTimeout(() => {
            notification.style.display = 'none';
            void notification.offsetWidth; // Trigger reflow
            notification.style.display = 'block';
        }, 10);
        
        // Hide after 3 seconds
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
    
    function updateBalances() {
        if (balanceVisible) {
            totalBalance.textContent = `$${walletBalance.USDT.toLocaleString('en-US')}.00`;
        }
        
        // Update asset balances
        document.querySelector('#usdt-asset .balance-amount').textContent = 
            `${walletBalance.USDT.toLocaleString('en-US')} USDT`;
        document.querySelector('#usdt-asset .balance-value').textContent = 
            `$${walletBalance.USDT.toLocaleString('en-US')}.00`;
            
        document.querySelector('#btc-asset .balance-amount').textContent = 
            `${walletBalance.BTC} BTC`;
        document.querySelector('#btc-asset .balance-value').textContent = 
            `$${(walletBalance.BTC * 50000).toLocaleString('en-US')}.00`; // Example BTC price
            
        document.querySelector('#eth-asset .balance-amount').textContent = 
            `${walletBalance.ETH} ETH`;
        document.querySelector('#eth-asset .balance-value').textContent = 
            `$${(walletBalance.ETH * 3000).toLocaleString('en-US')}.00`; // Example ETH price
    }
});