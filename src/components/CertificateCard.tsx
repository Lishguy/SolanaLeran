import { Check, ExternalLink, Award, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CertificateCardProps {
  title?: string;
  recipient?: string;
  issueDate?: string;
  nftAddress?: string;
  verified?: boolean;
  className?: string;
}

export function CertificateCard({
  title = 'Smart Contract Developer',
  recipient = 'Your Name',
  issueDate = 'January 2025',
  nftAddress = 'Cert...7Xk9',
  verified = true,
  className = '',
}: CertificateCardProps) {

  return (
    <div className={`relative rounded-[28px] overflow-hidden bg-gradient-to-br from-[#111755] to-[#0B0F3A] border border-[#2A3270] p-6 lg:p-8 ${className}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #B6FF2E 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }} />
      </div>

      {/* Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B6FF2E] via-[#2ED573] to-[#B6FF2E]" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#B6FF2E]/20 flex items-center justify-center">
              <Award className="w-6 h-6 text-[#B6FF2E]" />
            </div>
            <div>
              <p className="text-xs text-[#A7B1D8] uppercase tracking-wider">Certificate of Completion</p>
              <h3 className="text-xl font-bold text-[#F5F7FF]">Solana Academy</h3>
            </div>
          </div>
          {verified && (
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#2ED573]/20 border border-[#2ED573]/30">
              <Check className="w-4 h-4 text-[#2ED573]" />
              <span className="text-xs font-medium text-[#2ED573]">Verified</span>
            </div>
          )}
        </div>

        {/* Certificate Content */}
        <div className="text-center py-6">
          <p className="text-[#A7B1D8] mb-2">This certifies that</p>
          <h2 className="text-2xl lg:text-3xl font-bold text-[#F5F7FF] mb-2">{recipient}</h2>
          <p className="text-[#A7B1D8] mb-4">has successfully completed</p>
          <h3 className="text-xl font-semibold text-[#B6FF2E]">{title}</h3>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-[#2A3270]">
          <div>
            <p className="text-xs text-[#A7B1D8]">Issued on</p>
            <p className="text-sm text-[#F5F7FF]">{issueDate}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-[#A7B1D8]">NFT Address</p>
              <p className="text-sm font-mono text-[#F5F7FF]">{nftAddress}</p>
            </div>
            <div className="w-16 h-16 rounded-xl bg-[#070A29] border border-[#2A3270] flex items-center justify-center">
              <QrCode className="w-8 h-8 text-[#A7B1D8]" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <Button
            variant="outline"
            className="flex-1 border-[#2A3270] text-[#A7B1D8] hover:bg-[#111755]"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Verify on-chain
          </Button>
          <Button
            className="flex-1 bg-[#B6FF2E] text-[#070A29] hover:bg-[#9ee029]"
          >
            Share
          </Button>
        </div>
      </div>
    </div>
  );
}