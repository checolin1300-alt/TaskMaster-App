import React, { useState } from 'react';
import { Modal } from './Modal';
import { useSharedLists } from '../hooks/useSharedLists';
import { Users, Trash2 } from 'lucide-react';

interface ShareListModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ShareListModal: React.FC<ShareListModalProps> = ({ isOpen, onClose }) => {
    const { sharedLists, shareWithEmail, removeShare } = useSharedLists();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleShare = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        setError(null);
        const result = await shareWithEmail(email);

        if (result.error) {
            setError(result.error);
        } else {
            setEmail('');
        }
        setLoading(false);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Share Task List">
            <div className="space-y-6">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        Invite others to view and manage tasks alongside you. They must register with the email address you provide.
                    </p>

                    <form onSubmit={handleShare} className="flex gap-2">
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="colleague@example.com"
                            className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
                        >
                            Share
                        </button>
                    </form>
                    {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 p-2 rounded-md">{error}</p>}
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Currently Shared With
                    </h4>

                    {sharedLists.length === 0 ? (
                        <p className="text-sm text-gray-500 dark:text-gray-400 italic">No one currently has access to your list.</p>
                    ) : (
                        <ul className="space-y-2 max-h-48 overflow-y-auto pr-1">
                            {sharedLists.map(share => (
                                <li key={share.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate pr-4">{share.shared_with_email}</span>
                                    <button
                                        onClick={() => removeShare(share.id)}
                                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-md transition-colors"
                                        title="Remove access"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </Modal>
    );
};
