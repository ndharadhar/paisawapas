"use client";

import VoiceCapture from "@/components/VoiceCapture";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [pan, setPan] = useState("");
  const [bank, setBank] = useState("");
  const [branch, setBranch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [transcript, setTranscript] = useState("");

  if (submitted) {
    return (
      <main className="min-h-screen bg-green-50 p-10">
        <h1 className="text-4xl font-bold mb-6">
          PaisaWapas Results
        </h1>

        <div className="space-y-2">
          <p><strong>Name:</strong> {name}</p>
          <p><strong>PAN:</strong> {pan}</p>
          <p><strong>Bank:</strong> {bank}</p>
          <p><strong>Branch:</strong> {branch}</p>
        </div>

        <div className="mt-8 p-4 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3">
            Recovery Sources
          </h2>

          <p>✅ RBI UDGAM - HIGH</p>
          <p>✅ Mutual Funds - MEDIUM</p>
          <p>✅ Insurance - HIGH</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold text-blue-800 mb-4">
        PaisaWapas
      </h1>

      <p className="mb-8 text-gray-700">
        Speak. Search. Recover.
      </p>

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4">
        
        <VoiceCapture
          onTranscript={(text) => {
            setTranscript(text);

            const lowerText = text.toLowerCase();

            // Name extraction
            if (
              lowerText.includes("my name is") ||
              lowerText.includes("i am")
            ) {
              let extractedName = text;

              extractedName = extractedName.replace(
                /^(my name is|i am)/i,
                ""
              );

              extractedName = extractedName
                .replace(/\.$/, "")
                .trim();

              setName(extractedName);
          }

            // PAN extraction
            const panMatch = text.match(
              /([A-Z]{5}[0-9]{4}[A-Z])/i
            );

            if (panMatch) {
              setPan(panMatch[1].toUpperCase());
            }

            // Bank extraction
            const knownBanks = [
              "ICICI Bank",
              "Canara Bank",
              "State Bank of India",
              "HDFC Bank",
              "Axis Bank",
            ];

            for (const bank of knownBanks) {
              if (
                lowerText.includes(
                  bank.toLowerCase()
                )
              ) {
                setBank(bank);
                break;
              }
            }

            // Branch extraction
            const branchMatch = text.match(
              /(.*) branch/i
            );

            if (branchMatch) {
              setBranch(
                branchMatch[1].trim()
              );
            }
          }}
        />

        {transcript && (
          <div className="bg-gray-100 p-3 rounded">
            <strong>Transcript:</strong>
            <p>{transcript}</p>
          </div>
        )}

        <input
          className="w-full border p-2 rounded"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="PAN Number"
          value={pan}
          onChange={(e) => setPan(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Bank Name"
          value={bank}
          onChange={(e) => setBank(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Branch Name"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        />

        <button
          className="w-full bg-blue-700 text-white p-3 rounded hover:bg-blue-800"
          onClick={() => setSubmitted(true)}
        >
          Search Recovery Sources
        </button>

      </div>
    </main>
  );
}