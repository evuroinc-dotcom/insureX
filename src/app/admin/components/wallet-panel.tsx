
export default function WalletPanel({ wallet }: { wallet: { balance: string; lastPayout: string; } }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h4 className="font-bold text-lg">Wallet Balance</h4>
      <p className="text-2xl text-green-600">${wallet.balance}</p>
      <p className="text-sm text-gray-500">Last payout: {wallet.lastPayout}</p>
    </div>
  );
}
