import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import { LogoutIcon } from '../icons';

interface ProfileProps {
  currentUser: User;
  onUpdateProfile: (user: User) => void;
  onLogout: () => void;
}

const ProfileSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg mb-4">
    <h2 className="text-lg font-bold text-gray-800 mb-4">{title}</h2>
    {children}
  </div>
);

const ConfirmationModal: React.FC<{ title: string, body: string, confirmText: string, onConfirm: () => void; onCancel: () => void; }> = ({ title, body, confirmText, onConfirm, onCancel }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-xl p-5 shadow-2xl w-full max-w-sm text-center">
        <h3 className="font-bold text-lg text-gray-800">{title}</h3>
        <p className="text-gray-600 my-4">{body}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={onCancel} className="px-6 py-2 rounded-lg font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300">Cancel</button>
          <button onClick={onConfirm} className={`px-6 py-2 rounded-lg font-semibold text-white ${confirmText === 'Logout' ? 'bg-red-500 hover:bg-red-600' : 'bg-green-600 hover:bg-green-700'}`}>{confirmText}</button>
        </div>
      </div>
    </div>
);

const ChatModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [messages, setMessages] = useState([{ text: "Hello! 👋 Please describe your issue below. Our team will respond shortly.", sender: 'assistant' }]);
    const [inputValue, setInputValue] = useState('');

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if(!inputValue.trim()) return;
        const newMessages = [...messages, { text: inputValue, sender: 'user' }];
        setMessages(newMessages);
        setInputValue('');

        setTimeout(() => {
            setMessages(prev => [...prev, { text: "Thanks for your message! We’ve received your query and will reply soon. You can continue chatting here.", sender: 'assistant' }]);
        }, 1000);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md h-[70vh] flex flex-col">
                <header className="p-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-gray-800">Support Chat</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-2xl">&times;</button>
                </header>
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>
                <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 flex items-center gap-2">
                    <input 
                        type="text" 
                        value={inputValue}
                        onChange={e => setInputValue(e.target.value)}
                        placeholder="Type your message here..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
                    />
                    <button type="submit" className="px-4 py-2 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700">Send</button>
                </form>
            </div>
        </div>
    );
};


const Profile: React.FC<ProfileProps> = ({ currentUser, onUpdateProfile, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(currentUser.displayName || '');
  const [nickname, setNickname] = useState(currentUser.nickname || '');
  const [photoToSave, setPhotoToSave] = useState<string | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isSavingPhoto, setIsSavingPhoto] = useState(false);

  const [referralCode, setReferralCode] = useState('');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const referralLink = `https://yourapp.com/ref?code=${referralCode}`;

  useEffect(() => {
    setDisplayName(currentUser.displayName || '');
    setNickname(currentUser.nickname || '');
    setPhotoToSave(null);
    setPhotoPreview(null);
    setReferralCode(`KY${currentUser.email.substring(0, 3).toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`);
  }, [currentUser]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ ...currentUser, displayName, nickname });
    setIsEditing(false);
    alert('✅ Profile details updated successfully');
  };
  
  const handleCancelEdit = () => {
    setDisplayName(currentUser.displayName || '');
    setNickname(currentUser.nickname || '');
    setIsEditing(false);
  };
  
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        alert("⚠️ Please upload an image under 5 MB.");
        return;
      }
      if (!['image/jpeg', 'image/png'].includes(file.type)) {
        alert("🚫 Only JPG or PNG images allowed.");
        return;
      }
      setPhotoPreview(URL.createObjectURL(file));
      const base64 = await fileToBase64(file);
      setPhotoToSave(base64);
    }
  };
  
  const handleSavePhoto = async () => {
      if (!photoToSave) return;
      setIsSavingPhoto(true);
      try {
        await onUpdateProfile({ ...currentUser, profilePhoto: photoToSave });
        alert('✅ Profile photo saved successfully!');
      } catch (error) {
        alert('❌ Unable to upload photo. Please try again.');
      } finally {
        setIsSavingPhoto(false);
        setPhotoToSave(null);
        setPhotoPreview(null);
      }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('📋 Link copied to clipboard');
    });
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Join me on Kirana Yaad!',
      text: `Join me on Kirana Yaad! Use my referral code ${referralCode} or click the link to get started: ${referralLink}`,
      url: referralLink,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        alert('🚀 Shared successfully');
      } else {
        copyToClipboard(shareData.text);
        alert('Share not supported, referral message copied instead!');
      }
    } catch (err) {
      console.error('Share failed:', err);
    }
  };
  
  const handleLogoutConfirm = () => {
    setShowLogoutConfirm(false);
    alert('👋 Logged out successfully');
    onLogout();
  };
  
  const currentPhoto = photoPreview || currentUser.profilePhoto || `https://api.dicebear.com/8.x/initials/svg?seed=${displayName}`;

  return (
    <div className="animate-fade-in-up space-y-4">
      <h1 className="text-2xl font-bold text-gray-800 px-1">Profile</h1>
      
      <ProfileSection title="My Profile">
        <div className="flex items-center gap-4 mb-4">
          <img src={currentPhoto} alt="User profile photo" className="w-20 h-20 rounded-full bg-gray-200 object-cover" />
          <div className="space-y-2">
            <label htmlFor="photo-upload" className="cursor-pointer text-sm font-semibold text-green-600 bg-green-100 hover:bg-green-200 px-3 py-2 rounded-md">
              {currentUser.profilePhoto || photoPreview ? 'Change Photo' : 'Upload Photo'}
            </label>
            <input id="photo-upload" type="file" accept="image/png, image/jpeg" className="hidden" onChange={handlePhotoUpload} />
            <p className="text-xs text-gray-500">JPG or PNG up to 5 MB</p>
          </div>
          {!isEditing && !photoToSave && (
            <button type="button" onClick={() => setIsEditing(true)} className="ml-auto text-sm font-semibold text-blue-600 hover:underline">Edit Profile</button>
          )}
        </div>

        {photoToSave && (
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg mb-4">
            <p className="text-sm font-semibold text-blue-700">New photo selected.</p>
            <button onClick={handleSavePhoto} disabled={isSavingPhoto} className="ml-auto px-4 py-2 text-sm rounded-lg font-semibold bg-blue-500 text-white hover:bg-blue-600 disabled:bg-blue-300">
              {isSavingPhoto ? 'Saving...' : 'Save Photo'}
            </button>
             <button onClick={() => { setPhotoPreview(null); setPhotoToSave(null); }} className="text-sm text-gray-600 hover:underline">Cancel</button>
          </div>
        )}

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label htmlFor="displayName" className="block text-sm font-medium text-gray-700">Display Name</label>
            <input type="text" id="displayName" value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Enter your display name" disabled={!isEditing} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 disabled:bg-gray-100 disabled:cursor-not-allowed" />
          </div>
          <div>
            <label htmlFor="nickname" className="block text-sm font-medium text-gray-700">Nickname</label>
            <input type="text" id="nickname" value={nickname} onChange={e => setNickname(e.target.value)} placeholder="Enter your nickname" disabled={!isEditing} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 disabled:bg-gray-100 disabled:cursor-not-allowed" />
          </div>
          {isEditing && (
            <div className="flex items-center gap-4 pt-2">
              <button type="submit" className="w-full sm:w-auto px-6 py-2.5 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700 transition-colors">Save Changes</button>
              <button type="button" onClick={handleCancelEdit} className="text-sm font-semibold text-gray-600 hover:underline">Cancel</button>
            </div>
          )}
        </form>
      </ProfileSection>

      <ProfileSection title="Refer & Earn">
        <p className="text-sm text-gray-600 mb-4">Invite your friends and earn rewards when they join using your referral link or code.</p>
        <div className="space-y-3">
            <div>
                <label className="text-xs font-semibold text-gray-500">Your Referral Link</label>
                <div className="flex items-center gap-2 p-2 bg-gray-100 rounded-md">
                    <p className="font-mono text-gray-800 text-sm truncate flex-1">{referralLink}</p>
                    <button onClick={() => copyToClipboard(referralLink)} className="text-sm font-semibold text-green-600">Copy Link</button>
                </div>
            </div>
             <div>
                <label className="text-xs font-semibold text-gray-500">Your Referral Code</label>
                <div className="flex items-center gap-2 p-2 bg-gray-100 rounded-md">
                    <p className="font-mono text-gray-800 flex-1">{referralCode}</p>
                    <button onClick={() => copyToClipboard(referralCode)} className="text-sm font-semibold text-green-600">Copy Code</button>
                </div>
            </div>
        </div>
        <button onClick={handleShare} className="mt-4 w-full sm:w-auto px-6 py-2 rounded-lg font-semibold bg-blue-500 text-white hover:bg-blue-600 transition-colors">Share</button>
      </ProfileSection>
      
      <ProfileSection title="Customer Support">
        <p className="text-sm text-gray-600 mb-4">Need help? Chat with our support team and get answers in your language.</p>
        <button onClick={() => setShowChat(true)} className="w-full sm:w-auto px-6 py-2 rounded-lg font-semibold bg-gray-800 text-white hover:bg-black transition-colors">Start Chat</button>
      </ProfileSection>

      <ProfileSection title="Account Settings">
        <div className="space-y-3">
          <button
              onClick={() => setShowLogoutConfirm(true)}
              className="w-full flex items-center justify-center gap-2 mt-2 px-6 py-2.5 rounded-lg font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors"
            >
              <LogoutIcon /> Logout
          </button>
        </div>
      </ProfileSection>
      
      {showLogoutConfirm && <ConfirmationModal title="Confirm Logout" body="Are you sure you want to logout?" confirmText="Logout" onConfirm={handleLogoutConfirm} onCancel={() => setShowLogoutConfirm(false)} />}
      {showChat && <ChatModal onClose={() => setShowChat(false)} />}
    </div>
  );
};

export default Profile;
