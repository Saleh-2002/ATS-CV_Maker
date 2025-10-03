import React from 'react';
import { X, Check, Crown, Download } from 'lucide-react';

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPurchase: () => void;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({ isOpen, onClose, onPurchase }) => {
  if (!isOpen) return null;

  const features = [
    'Download your CV as PDF',
    'Multiple professional templates',
    'ATS-optimized formatting',
    'Unlimited CV downloads',
    'Priority customer support',
    '30-day money-back guarantee'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative p-6 text-center border-b border-gray-200">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Crown className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Unlock Your Professional CV</h2>
          <p className="text-gray-600">Get instant access to download your ATS-optimized resume</p>
        </div>

        {/* Pricing */}
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-3xl font-bold text-gray-900">$9.99</span>
              <span className="text-lg text-gray-500 line-through">$19.99</span>
            </div>
            <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
              50% OFF - Limited Time
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3 mb-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check size={12} className="text-green-600" />
                </div>
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button
            onClick={onPurchase}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
          >
            <Download size={20} />
            Get Instant Access
          </button>

          {/* Security badges */}
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                🔒 Secure Payment
              </span>
              <span className="flex items-center gap-1">
                💳 All Cards Accepted
              </span>
            </div>
          </div>

          {/* Money back guarantee */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              30-day money-back guarantee. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};