"use client";

import VoiceCapture from "@/components/VoiceCapture";
import { useState } from "react";
import { demoData } from "@/data/demoData";

export default function Home() {
  const [name, setName] = useState("");
  const [pan, setPan] = useState("");
  const [bank, setBank] = useState("");
  const [branch, setBranch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);

  if (submitted) {
    return (
      <main className="min-h-screen bg-green-50 p-10">
        <h1 className="text-4xl font-bold mb-6">
          PaisaWapas Results
        </h1>

        <div className="space-y-2">
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Bank:</strong> {bank}</p>
          <p><strong>Branch:</strong> {branch}</p>
        </div>

        <div className="mt-8 p-4 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3">
            Recovery Assessment
          </h2>

          {searchResult ? (
            <>
              <div className="bg-green-100 border border-green-400 p-4 rounded-lg mb-4">
                <h3 className="text-xl font-bold text-green-800">
                  ✅ Recovery Opportunity Found
                </h3>

                <p className="mt-2">
                  Demo Mode: Recovery data shown for demonstration purposes.
                </p>
              </div>

              <div className="space-y-2">

                <p>
                  <strong>Name:</strong> {searchResult.name}
                </p>

                <p>
                  <strong>Institution:</strong> {searchResult.bank}
                </p>

                <p>
                  <strong>Branch:</strong> {searchResult.branch}
                </p>

                <p className="text-2xl font-bold text-blue-700 mt-4">
                  Potential Recovery Amount
                </p>

                <p className="text-4xl font-bold text-green-700">
                  {searchResult.amount}
                </p>

                <p>
                  <strong>Confidence:</strong>{" "}
                {searchResult.confidence}
                </p>

                <p>
                  <strong>Claim Readiness:</strong> HIGH
                </p>

              </div>

              <div className="mt-6 bg-gray-100 p-4 rounded">

                <h4 className="font-semibold">
                  Documents Available
                </h4>

                <p>✅ Name</p>
                <p>✅ Bank Information</p>

                <h4 className="font-semibold mt-4">
                  Recommended Documents
                </h4>

                <p>□ PAN Card</p>
                <p>□ Passbook Copy</p>
                <p>□ Address Proof</p>

              </div>
            </>
          ) : (
            <p>
              No recovery opportunities found.
            </p>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold text-blue-800 mb-4">
        PaisaWapas
      </h1>

      <p className="mb-2 text-gray-700">
        Speak. Search. Recover.
      </p>

      <p className="mb-8 text-center text-gray-500">
        Voice-first recovery assistant for
        dormant bank accounts and
        unclaimed financial assets.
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

        <p className="text-sm text-gray-500 text-center">
          Try saying:
          <br />
          "My name is Sunil Patil"
          <br />
          "ICICI Bank"
          <br />
          "Pune Camp branch"
        </p>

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
        {/*
        <input
          className="w-full border p-2 rounded"
          placeholder="PAN Number"
          value={pan}
          onChange={(e) => setPan(e.target.value)}
        />
        */}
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
          onClick={() => {
            const match = demoData.find(
              (item) =>
                item.name.toLowerCase() ===
                  name.toLowerCase() &&
                item.bank.toLowerCase() ===
                  bank.toLowerCase()
            );

            setSearchResult(match || null);

            setSubmitted(true);
          }}
        >
          Search Recovery Sources
        </button>

        </div>
    </main>
  );
}