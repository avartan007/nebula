import { X, Copy, MessageCircle, Check, Send, Globe } from 'lucide-react';
import { useState } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  sign?: string;
}

export default function ShareModal({ isOpen, onClose, title, content, sign }: Props) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareText = `${title}\n\n${content.slice(0, 200)}...\n\n✨ Check your horoscope on Nebula!`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText('https://nebula-astrology.app');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const shareUrl = encodeURIComponent('https://nebula-astrology.app');
  const shareTextEncoded = encodeURIComponent(shareText);

  const socialLinks = [
    {
      name: 'X/Twitter',
      icon: Send,
      color: 'bg-[#1DA1F2]',
      url: `https://twitter.com/intent/tweet?text=${shareTextEncoded}&url=${shareUrl}`,
    },
    {
      name: 'Facebook',
      icon: Globe,
      color: 'bg-[#4267B2]',
      url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareTextEncoded}`,
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'bg-[#25D366]',
      url: `https://wa.me/?text=${shareTextEncoded}%20${shareUrl}`,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md glass rounded-2xl overflow-hidden animate-slide-in share-modal-content">
        <div className="p-4 border-b border-nebula-500/10 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-star-white">Share Reading</h3>
          <button onClick={onClose} aria-label="Close share modal" title="Close" className="p-1 rounded-lg hover:bg-nebula-700/50 text-star-dim">
            <X size={18} />
          </button>
        </div>

        <div className="p-4">
          <div className="flex items-start gap-3 mb-3">
            {sign && (
              <div className="text-3xl">
                {sign}
              </div>
            )}
            <div className="flex-1">
              <p className="text-sm font-semibold text-star-white">{title}</p>
              <p className="text-xs text-star-dim line-clamp-4 mt-1">{content}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={handleCopyLink} aria-label="Copy share link" title="Copy share link" className="text-sm text-cosmic-blue underline">
              Copy link
            </button>
            <div className="flex-1" />
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div className="flex gap-3 justify-center">
            {socialLinks.map(({ name, icon: Icon, color, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Share to ${name}`}
                title={`Share to ${name}`}
                className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white hover:opacity-90 transition-opacity`}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          <button
            onClick={handleCopy}
            aria-label="Copy to clipboard"
            className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all ${
              copied
                ? 'bg-cosmic-green text-white'
                : 'glass text-star-white hover:bg-nebula-600/50'
            }`}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied!' : 'Copy to clipboard'}
          </button>
        </div>
      </div>
    </div>
  );
}
