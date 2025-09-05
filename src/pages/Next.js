// src/pages/Next.js
import React from "react";
import { useNavigate } from "react-router-dom";
export default function Next() {
    const navigate = useNavigate()
    return (
        <div>
            <h1>This is the Next page 🚀</h1>
            <p>Welcome to the next route.</p>
            <button onClick={() => navigate('/back')} className="border border-black px-4 py-4">
                Go back!!
            </button>
        </div>
    );
}
