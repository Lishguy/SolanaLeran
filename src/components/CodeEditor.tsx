import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Check, X, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const defaultCode = `use anchor_lang::prelude::*;

declare_id!("YourProgramIdHere");

#[program]
pub mod solana_academy {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.count = 0;
        msg!("Counter initialized!");
        Ok(())
    }

    pub fn increment(ctx: Context<Update>) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.count += 1;
        msg!("Count: {}", counter.count);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(init, payer = user, space = 8 + 8)]
    pub counter: Account<'info, Counter>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Update<'info> {
    #[account(mut)]
    pub counter: Account<'info, Counter>,
}

#[account]
pub struct Counter {
    pub count: u64,
}`;

interface CodeEditorProps {
  className?: string;
}

export function CodeEditor({ className = '' }: CodeEditorProps) {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleRun = () => {
    setIsRunning(true);
    setStatus('idle');
    setOutput([]);

    // Simulate compilation and testing
    setTimeout(() => {
      setOutput([
        '> anchor build',
        'Compiling solana-academy v0.1.0...',
        '    Finished release [optimized] target(s) in 3.42s',
        '',
        '> anchor test',
        'Running tests...',
        '  solana-academy',
        '    ✓ Initialize counter',
        '    ✓ Increment counter',
        '    ✓ Multiple increments',
        '',
        '3 passing (1.2s)',
      ]);
      setStatus('success');
      setIsRunning(false);
    }, 2000);
  };

  const handleReset = () => {
    setCode(defaultCode);
    setOutput([]);
    setStatus('idle');
  };

  return (
    <div className={`rounded-[22px] overflow-hidden border border-[#2A3270] bg-[#0B0F3A] ${className}`}>
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#111755] border-b border-[#2A3270]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF4757]" />
            <div className="w-3 h-3 rounded-full bg-[#B6FF2E]" />
            <div className="w-3 h-3 rounded-full bg-[#2ED573]" />
          </div>
          <span className="ml-3 text-sm text-[#A7B1D8] font-mono">lib.rs</span>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="text-[#A7B1D8] hover:text-[#F5F7FF] hover:bg-[#2A3270]"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            onClick={handleRun}
            disabled={isRunning}
            className="bg-[#B6FF2E] text-[#070A29] hover:bg-[#9ee029]"
          >
            {isRunning ? (
              <>
                <div className="w-4 h-4 mr-2 border-2 border-[#070A29] border-t-transparent rounded-full animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Run
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Editor */}
      <div className="h-[300px] lg:h-[400px]">
        <Editor
          value={code}
          onChange={(value) => setCode(value || '')}
          language="rust"
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            readOnly: false,
            automaticLayout: true,
            padding: { top: 16 },
            fontFamily: 'IBM Plex Mono, monospace',
          }}
        />
      </div>

      {/* Output Panel */}
      {output.length > 0 && (
        <div className="border-t border-[#2A3270] bg-[#070A29]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#111755]">
            <span className="text-xs font-mono text-[#A7B1D8] uppercase tracking-wider">Output</span>
            {status === 'success' && (
              <div className="flex items-center gap-1 text-[#2ED573]">
                <Check className="w-4 h-4" />
                <span className="text-xs">Success</span>
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-1 text-[#FF4757]">
                <X className="w-4 h-4" />
                <span className="text-xs">Error</span>
              </div>
            )}
          </div>
          <div className="p-4 font-mono text-sm max-h-[150px] overflow-auto">
            {output.map((line, i) => (
              <div
                key={i}
                className={`${
                  line.startsWith('✓')
                    ? 'text-[#2ED573]'
                    : line.startsWith('>')
                    ? 'text-[#B6FF2E]'
                    : 'text-[#A7B1D8]'
                }`}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}