import { Send } from "lucide-react";

function Chat() {
    return <div className="flex flex-col bg-white p-4 w-[25%] h-full">
        {/* <div className="font-semibold text-lg mb-4">Chat</div> */}
        <div className="flex-1 overflow-y-auto">

        </div>
        <div className="flex justify-center items-center gap-2 mt-4">
            <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="Type a message..." />
            <button className="text-white px-3 py-3.5! rounded-lg">
                <Send size={16} />
            </button>
        </div>
    </div>
}

export default Chat;