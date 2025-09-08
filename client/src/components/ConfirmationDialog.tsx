import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConfirmationDialogProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
  loading?: boolean;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'warning',
  loading = false
}) => {
  const typeStyles = {
    danger: {
      icon: '🗑️',
      buttonClass: 'bg-red-600 hover:bg-red-700',
      borderClass: 'border-red-800'
    },
    warning: {
      icon: '⚠️',
      buttonClass: 'bg-yellow-600 hover:bg-yellow-700',
      borderClass: 'border-yellow-800'
    },
    info: {
      icon: 'ℹ️',
      buttonClass: 'bg-blue-600 hover:bg-blue-700',
      borderClass: 'border-blue-800'
    }
  };

  const style = typeStyles[type];

  // Keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'Escape') {
        onCancel();
      } else if (e.key === 'Enter' && !loading) {
        onConfirm();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel, onConfirm, loading]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50"
            onClick={onCancel}
          />
          
          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className={`bg-gray-900 rounded-lg p-6 max-w-md w-full border ${style.borderClass}`}>
              <div className="flex items-start gap-4">
                <div className="text-3xl">{style.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                  <p className="text-gray-400 mb-6">{message}</p>
                  
                  <div className="flex gap-3 justify-end">
                    <button
                      onClick={onCancel}
                      disabled={loading}
                      className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      {cancelText}
                    </button>
                    <button
                      onClick={onConfirm}
                      disabled={loading}
                      className={`px-4 py-2 text-white rounded transition-colors disabled:opacity-50 ${style.buttonClass}`}
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </span>
                      ) : (
                        confirmText
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Batch action confirmation
export const BatchActionDialog: React.FC<{
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  itemCount: number;
  action: string;
  loading?: boolean;
}> = ({ isOpen, onConfirm, onCancel, itemCount, action, loading }) => {
  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onConfirm={onConfirm}
      onCancel={onCancel}
      title={`${action} ${itemCount} items?`}
      message={`This action will affect ${itemCount} selected items. This cannot be undone.`}
      confirmText={`${action} All`}
      type="warning"
      loading={loading}
    />
  );
};

// Delete confirmation with extra safety
export const DeleteConfirmationDialog: React.FC<{
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  itemName: string;
  requireTyping?: boolean;
  loading?: boolean;
}> = ({ isOpen, onConfirm, onCancel, itemName, requireTyping = false, loading }) => {
  const [confirmText, setConfirmText] = React.useState('');
  const expectedText = 'DELETE';
  
  const handleConfirm = () => {
    if (requireTyping && confirmText !== expectedText) {
      return;
    }
    onConfirm();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50"
            onClick={onCancel}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full border border-red-800">
              <h3 className="text-xl font-bold text-white mb-2">Delete {itemName}?</h3>
              <p className="text-gray-400 mb-4">
                This action cannot be undone. All data associated with this item will be permanently deleted.
              </p>
              
              {requireTyping && (
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-2">
                    Type <span className="font-mono text-red-500">{expectedText}</span> to confirm:
                  </label>
                  <input
                    type="text"
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
                    className="w-full px-3 py-2 bg-black border border-gray-800 rounded text-white focus:border-red-500 focus:outline-none"
                    placeholder="Type DELETE"
                  />
                </div>
              )}
              
              <div className="flex gap-3 justify-end">
                <button
                  onClick={onCancel}
                  disabled={loading}
                  className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={loading || (requireTyping && confirmText !== expectedText)}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Deleting...' : 'Delete Permanently'}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};