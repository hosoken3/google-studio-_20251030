import React from 'react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg m-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">遊び方</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
        </div>
        
        <div className="space-y-6 text-gray-700">
            <div>
                <h3 className="text-xl font-semibold text-blue-600 mb-2">マニュアルモード</h3>
                <p>自由に会話を作成するモードです。</p>
                <ul className="list-disc list-inside mt-1 space-y-1">
                    <li><strong>話者切り替え:</strong> 入力欄の左にあるボタンで「先生」と「生徒」を切り替えられます。</li>
                    <li><strong>メッセージ送信:</strong> テキストを入力して送信ボタンを押すと、会話が追加されます。</li>
                    <li>自分だけのオリジナルストーリーを作ってみましょう！</li>
                </ul>
            </div>

            <div>
                <h3 className="text-xl font-semibold text-green-600 mb-2">セミオートモード</h3>
                <p>シナリオに沿って会話を進めるモードです。</p>
                 <ul className="list-disc list-inside mt-1 space-y-1">
                    <li><strong>選択肢:</strong> 画面下に表示される先生のセリフの選択肢を選んでください。</li>
                    <li><strong>自動返信:</strong> 選択肢を選ぶと、生徒が自動的に返信してくれます。</li>
                    <li>会話の流れを掴む練習に最適です。</li>
                </ul>
            </div>

            <div>
                <h3 className="text-xl font-semibold text-purple-600 mb-2">フルオートモード (AI)</h3>
                <p>AIを相手に自由に会話練習をするモードです。</p>
                 <ul className="list-disc list-inside mt-1 space-y-1">
                    <li><strong>初期設定:</strong> 生徒の名前、会話したいトピック、自分の日本語レベルを設定します。</li>
                    <li><strong>自由会話:</strong> 設定が終わったら、人間と話すように自由にメッセージを送ってみましょう。AIが返信してくれます。</li>
                    <li>実践的な会話練習ができます。</li>
                </ul>
            </div>

            <div className="border-t pt-4">
                 <h3 className="text-xl font-semibold text-gray-700 mb-2">共通設定</h3>
                 <p>右上の歯車アイコンから、生徒の名前とプロフィール画像を変更できます。お気に入りの設定で楽しんでください！</p>
            </div>
        </div>

         <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};

export default HowToPlayModal;