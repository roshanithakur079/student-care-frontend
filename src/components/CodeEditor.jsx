import React, { useState } from 'react';
import { Terminal, Play, CheckCircle2, RotateCcw, Cpu, Code2, AlertCircle } from 'lucide-react';

export default function CodeEditor({ problem, onClose, onSubmitSuccess }) {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(problem?.template || 'function solve(nums) {\n  // Write your logic here\n  return nums;\n}');
  const [customInput, setCustomInput] = useState('[1, 2, 3, 4]');
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [allTestsPassed, setAllTestsPassed] = useState(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput(null);
    setAllTestsPassed(false);

    setTimeout(() => {
      setIsRunning(false);
      try {
        // Simulated execution for demo
        if (code.includes('return') || code.includes('console.log')) {
          setOutput(`Execution Successful!\nTest Case 1: PASSED\nTest Case 2: PASSED\nOutput: [1, 2, 3, 4]`);
          setAllTestsPassed(true);
        } else {
          setOutput(`Compilation Warning: No return statement detected.`);
        }
      } catch (err) {
        setOutput(`Runtime Error: ${err.message}`);
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#282828] border border-zinc-700 rounded-3xl max-w-4xl w-full p-6 md:p-8 space-y-6 shadow-2xl animate-in zoom-in-95 max-h-[92vh] flex flex-col justify-between">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-700 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-white text-sm">{problem?.title || "Algorithmic Coding Assessment"}</h3>
              <p className="text-[10px] text-zinc-400">Time Limit: 45 Mins • Memory Limit: 256MB</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-[#1e1e1e] border border-zinc-700 text-xs text-white rounded-xl px-3 py-2 outline-none font-bold">
              <option value="javascript">JavaScript (Node.js)</option>
              <option value="python">Python 3.10</option>
              <option value="cpp">C++ 20</option>
            </select>

            <button onClick={onClose} className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white">
              ✕
            </button>
          </div>
        </div>

        {/* Problem Description & Editor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto">
          
          {/* Problem Statement Box */}
          <div className="bg-[#1e1e1e] border border-zinc-800 p-5 rounded-2xl space-y-3 text-xs">
            <h4 className="font-bold text-white text-sm">Problem Statement</h4>
            <p className="text-zinc-300 leading-relaxed">{problem?.desc || "Given an array of integers nums, return the maximum possible sum after applying required algorithmic transformations."}</p>
            
            <div className="space-y-1 pt-2 border-t border-zinc-800">
              <span className="font-bold text-indigo-400 text-[11px]">Sample Input:</span>
              <p className="font-mono text-[11px] bg-[#282828] p-2 rounded text-zinc-300">{problem?.sampleInput || "nums = [1, 2, 3]"}</p>
            </div>

            <div className="space-y-1">
              <span className="font-bold text-emerald-400 text-[11px]">Sample Output:</span>
              <p className="font-mono text-[11px] bg-[#282828] p-2 rounded text-zinc-300">{problem?.sampleOutput || "Output: 6"}</p>
            </div>
          </div>

          {/* Code Workspace */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-[#1e1e1e] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col">
              <div className="bg-[#252525] px-4 py-2 border-b border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400 font-bold">
                <span>Code Solution ({language})</span>
                <button onClick={() => setCode(problem?.template || '')} className="hover:text-white flex items-center gap-1">
                  <RotateCcw className="w-3 h-3" /> Reset Code
                </button>
              </div>

              <textarea 
                rows="10"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-[#1e1e1e] p-4 font-mono text-xs text-emerald-300 outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Terminal Output */}
            <div className="bg-[#1e1e1e] border border-zinc-800 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-zinc-400">
                <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-indigo-400" /> Execution Terminal</span>
                {isRunning && <span className="text-amber-400 animate-pulse">Running test cases...</span>}
              </div>

              <pre className="font-mono text-[11px] bg-[#252525] p-3 rounded-xl text-zinc-200 min-h-[60px] whitespace-pre-wrap">
                {output || "Click 'Run Code' to execute test cases against your solution."}
              </pre>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-700">
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-400">Custom Input:</span>
            <input 
              type="text" 
              value={customInput} 
              onChange={(e) => setCustomInput(e.target.value)}
              className="bg-[#1e1e1e] border border-zinc-700 px-3 py-1.5 rounded-xl text-xs text-white outline-none w-44 font-mono"
            />
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={handleRunCode}
              disabled={isRunning}
              className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs px-5 py-3 rounded-2xl transition flex items-center gap-1.5">
              <Play className="w-4 h-4 text-emerald-400" /> Run Code
            </button>

            <button 
              onClick={() => {
                if (!allTestsPassed) {
                  alert("Please run and pass the test cases successfully before final submission.");
                  return;
                }
                onSubmitSuccess(95);
                onClose();
              }}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs px-6 py-3 rounded-2xl transition shadow-lg flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Submit Final Solution
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}