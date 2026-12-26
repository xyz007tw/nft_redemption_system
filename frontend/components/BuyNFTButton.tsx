'use client';

import { useState, useEffect } from 'react';
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import { 
  WEIXIANG_NFT_ADDRESS, 
  WEIXIANG_NFT_ABI, 
  POLYGON_USDT_ADDRESS, 
  USDT_ABI 
} from '@/lib/contractAbi';
import { useLanguage } from '@/lib/LanguageContext';
import { useRouter } from 'next/navigation';

interface BuyNFTButtonProps {
  packageId: number;
  priceInUSDT: number;
}

export default function BuyNFTButton({ packageId, priceInUSDT }: BuyNFTButtonProps) {
  const { address, isConnected } = useAccount();
  const { t, lang } = useLanguage();
  const router = useRouter();

  const price = parseUnits(priceInUSDT.toString(), 6);

  // Read USDT Allowance
  const { data: allowanceData, refetch: refetchAllowance } = useReadContract({
    address: POLYGON_USDT_ADDRESS as `0x${string}`,
    abi: USDT_ABI,
    functionName: 'allowance',
    args: address ? [address, WEIXIANG_NFT_ADDRESS] : undefined,
    query: {
      enabled: !!address,
    }
  });

  const allowance = allowanceData ? (allowanceData as bigint) : BigInt(0);
  const needsApproval = allowance < price;

  // Write Contracts (Approve & Buy)
  const { data: hash, writeContract, isPending } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  });

  const [txType, setTxType] = useState<'approve' | 'buy' | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [buyerEmail, setBuyerEmail] = useState('');
  const [showCrypto, setShowCrypto] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('weixiang_user_email');
    if (saved && saved.includes('@')) {
      setBuyerEmail(saved);
    }
  }, []);

  useEffect(() => {
    if (isConfirmed) {
      if (txType === 'approve') {
        refetchAllowance();
      } else if (txType === 'buy') {
        if (buyerEmail && buyerEmail.includes('@')) {
          localStorage.setItem('weixiang_user_email', buyerEmail.trim().toLowerCase());
        }
        setStatusMsg("🎉 付款確認成功！即將為您導向授權啟用頁面...");
        setTimeout(() => router.push('/redeem'), 1000);
      }
      setTxType(null);
    }
  }, [isConfirmed, txType, refetchAllowance, router, buyerEmail]);

  const handleAction = () => {
    if (!isConnected) {
      setStatusMsg("⚠️ 請先連結錢包");
      return;
    }
    if (!buyerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail.trim())) {
      setStatusMsg("⚠️ 請先填寫有效的電子信箱 (Email)，以便核銷時同步寄發您的「萬商廣告通行證 (帳密與一鍵免密連結)」電郵備份！");
      return;
    }
    localStorage.setItem('weixiang_user_email', buyerEmail.trim().toLowerCase());
    setStatusMsg(null);

    if (needsApproval) {
      setTxType('approve');
      writeContract({
        address: POLYGON_USDT_ADDRESS as `0x${string}`,
        abi: USDT_ABI,
        functionName: 'approve',
        args: [WEIXIANG_NFT_ADDRESS, price],
      });
    } else {
      setTxType('buy');
      writeContract({
        address: WEIXIANG_NFT_ADDRESS as `0x${string}`,
        abi: WEIXIANG_NFT_ABI,
        functionName: 'buyPackage',
        args: [BigInt(packageId)]
      });
    }
  };

  let buttonText = `💎 USDT (Polygon) 即時付款 ($${priceInUSDT})`;
  if (isPending || isConfirming) {
    buttonText = txType === 'approve' ? '⏳ USDT 額度授權確認中...' : '⏳ 鏈上授權開通處理中...';
  } else if (isConnected && needsApproval) {
    buttonText = `Step 1: 授權 USDT 額度 ($${priceInUSDT})`;
  } else if (isConnected && !needsApproval) {
    buttonText = `Step 2: 確認支付 $${priceInUSDT} USDT`;
  }

  // 簡體中文模式自動隱藏加密貨幣 USDT 支付按鈕，避免大陸合規風控（繁中/英/日 100% 照舊顯示）
  if (lang === 'zh-CN') {
    return null;
  }

  return (
    <div className="flex flex-col items-center w-full">
      <button
        type="button"
        onClick={() => setShowCrypto((prev) => !prev)}
        className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-gray-300 transition-all cursor-pointer flex items-center justify-center gap-1.5"
      >
        <span>💎</span>
        <span>使用 Polygon USDT 加密貨幣支付</span>
        <span className="text-[10px] opacity-75">{showCrypto ? '▲' : '▼'}</span>
      </button>

      {showCrypto && (
        <div className="w-full mt-3 p-3.5 rounded-2xl bg-slate-900/90 border border-white/10 flex flex-col items-center">
          {isConnected ? (
            <>
              <div className="w-full mb-3 text-left bg-gray-950/90 border border-emerald-500/30 rounded-xl p-3">
                <label className="block text-xs font-bold text-emerald-300 mb-1.5">
                  📩 接收系統授權與開通通知之電子信箱 (必填)：
                </label>
                <input
                  type="email"
                  value={buyerEmail}
                  onChange={(e) => {
                    setBuyerEmail(e.target.value);
                    if (statusMsg) setStatusMsg(null);
                  }}
                  placeholder="example@gmail.com"
                  className="w-full bg-black border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
                <p className="text-[11px] text-gray-400 mt-1">
                  ✓ 完成付款後系統將同步寄送開通連結與通行資訊至此信箱。
                </p>
              </div>
              <button
                type="button"
                onClick={handleAction}
                disabled={isPending || isConfirming}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-bold text-white transition-all cursor-pointer"
              >
                {buttonText}
              </button>
            </>
          ) : (
            <p className="text-xs text-gray-400 text-center py-1">
              支援 Polygon 鏈上 USDT 即時結帳；請先點擊錢包插件連線後即可支付（一般刷卡用戶請直接點擊上方 PayPal 按鈕）。
            </p>
          )}
          {statusMsg && (
            <p className={`${statusMsg.startsWith('⚠️') ? 'text-amber-300' : 'text-emerald-400'} text-xs mt-2 font-bold text-center`}>{statusMsg}</p>
          )}
          {isConfirmed && txType === 'approve' && (
            <p className="text-green-400 text-sm mt-2">{t.buyApproveSuccess}</p>
          )}
        </div>
      )}
    </div>
  );
}
