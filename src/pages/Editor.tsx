import { useState } from "react";
import Chat from "../components/Chat";
import Nav from "../components/Nav";
import type { PageData } from "../core/interfaces/data";

function Editor() {
    const [pageScale,] = useState(1); 
    const pages: PageData[] = [
        { sections: [] },
        // { sections: [] },
        // { sections: [] },
    ];
    
    return <div className="flex flex-col justify-center items-center h-screen w-screen">
        <Nav />
        <div className="flex-1 flex items-center justify-center w-full bg-gray-200">
            <div className="flex-1 w-full max-h-[calc(100vh-64px)] overflow-y-auto">
                <div className="flex flex-col items-center gap-3 py-20" style={{ transform: `scale(${pageScale})`, transformOrigin: 'top center' }}>
                    {pages.map((page, index) => (
                        <div key={index} className="bg-white w-[210mm] h-[297mm] shadow-lg border border-gray-300">
                            {/* Render page content here */}
                        </div>
                    ))}
                </div>
            </div>
            <Chat />
        </div>
    </div>
}

export default Editor;