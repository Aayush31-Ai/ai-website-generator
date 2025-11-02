import React from 'react';
import { Message } from '../[projectId]/page';
import { Button } from '@/components/ui/button';
import { ArrowUp, Loader2 } from 'lucide-react';

type Props = {
  chatMessage: Message[];
  onSend: (input: string) => void;
  loading: boolean;
};

function ChatSection({ chatMessage, onSend, loading }: Props) {
  const [input, setInput] = React.useState<string>('');

  const handleSubmit = () => {
    if (input.trim() === '') return;
    onSend(input);
    setInput('');
  };

  return (
    <div className="flex flex-col w-64 bg-white shadow">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-white p-3 border-b border-black">
        <h2 className="text-sm font-semibold text-center text-black">Chat Section</h2>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {chatMessage.length === 0 ? (
          <p className="text-gray-500 text-xs text-center mt-4">No messages yet</p>
        ) : (
          chatMessage.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`px-3 py-2 text-xs rounded-xl max-w-[180px] break-words ${
                  message.role === 'user'
                    ? 'bg-gray-100 text-black rounded-br-none'
                    : 'bg-gray-300 text-black rounded-bl-none'
                }`}
              >
                {message.content}
              </div>
            </div>
          ))
        )}
        
        {/* Loading indicator in chat area */}
        {loading && (
          <div className="flex justify-start">
            <div className="px-3 py-2 text-xs rounded-xl max-w-[180px] bg-gray-100 text-gray-800 rounded-bl-none">
              <Loader2 className="h-3 w-3 animate-spin" />
            </div>
          </div>
        )}
      </div>

      {/* Input Footer (fixed at bottom) */}
      <div className="p-2 bg-white border-t border-black">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="flex items-center gap-2"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="Enter your desired design..."
            className="flex-1 resize-none py-2 px-3 text-sm bg-transparent border-none focus:outline-none focus:ring-0 text-gray-900 placeholder:text-gray-500"
            rows={2}
            disabled={loading}
          />
          <Button
            type="submit"
            size="sm"
            className="h-8 w-8 p-0 text-white bg-gray-900 hover:bg-gray-700"
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowUp className="h-4 w-4" />
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default ChatSection;