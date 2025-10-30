import React, { useState, useEffect } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentName: string;
  currentImage: string;
  onSave: (newName: string, newImage: string) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, currentName, currentImage, onSave }) => {
  const [name, setName] = useState(currentName);
  const [image, setImage] = useState(currentImage);

  useEffect(() => {
    setName(currentName);
    setImage(currentImage);
  }, [currentName, currentImage, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSave = () => {
    onSave(name, image);
    onClose();
  };
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target && typeof event.target.result === 'string') {
          setImage(event.target.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md m-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">設定</h2>
        
        {/* Profile Settings */}
        <div className="space-y-4">
          <div>
            <label htmlFor="studentNameModal" className="block text-sm font-medium text-gray-700">
              生徒の名前
            </label>
            <input
              id="studentNameModal"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              生徒の画像
            </label>
            <div className="mt-1 flex items-center gap-4">
              <img src={image} alt="Student" className="w-16 h-16 rounded-full object-cover" />
              <label htmlFor="imageUpload" className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <span>変更</span>
                <input id="imageUpload" name="imageUpload" type="file" className="sr-only" onChange={handleImageUpload} accept="image/*" />
              </label>
            </div>
          </div>
        </div>

        {/* How to Play Section */}
        <div className="mt-6 border-t pt-4">
            <h3 className="text-lg font-bold mb-2 text-gray-800">遊び方</h3>
            <div className="space-y-3 text-sm text-gray-600">
                <div>
                    <h4 className="font-semibold text-gray-700">マニュアルモード</h4>
                    <p>先生と生徒のセリフを自由に入力して、オリジナルの会話を作成できます。</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-700">セミオートモード</h4>
                    <p>表示される選択肢から先生のセリフを選び、会話を進めていくモードです。</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-700">フルオートモード (AI)</h4>
                    <p>AIと自由に会話ができます。名前や会話のトピックを設定して、リアルな会話練習をしましょう。</p>
                </div>
            </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            キャンセル
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;