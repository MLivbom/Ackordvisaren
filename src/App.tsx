import { useState, useMemo, useEffect } from 'react';
import { Search, Guitar, Music, Info, Share2, Printer, Keyboard, Music2, BookOpen, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMMON_CHORDS } from './constants';
import ChordDiagram from './components/ChordDiagram';
import PianoDiagram from './components/PianoDiagram';
import BassDiagram from './components/BassDiagram';
import InformationSection from './components/InformationSection';
import { ChordData } from './types';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedChord, setSelectedChord] = useState<ChordData>(COMMON_CHORDS[0]);
  const [instrument, setInstrument] = useState<'guitar' | 'piano' | 'bass' | 'information'>('guitar');
  const [printQueue, setPrintQueue] = useState<ChordData[]>([]);

  const rootNotes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];
  const chordTypes = [
    { id: 'dur', label: 'Dur' },
    { id: 'moll', label: 'Moll' },
    { id: '7', label: '7' },
    { id: 'maj7', label: 'Maj7' },
    { id: 'm7', label: 'm7' },
    { id: 'sus4', label: 'sus4' },
    { id: 'sus2', label: 'sus2' }
  ];
  
  const [selectedRoot, setSelectedRoot] = useState('C');
  const [selectedType, setSelectedType] = useState('dur');

  // Find chords that match root and type
  const filteredChords = useMemo(() => {
    if (searchTerm) {
      const filtered = COMMON_CHORDS.filter(chord => 
        chord.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (instrument === 'bass') {
        // Deduplicate by root note for bass
        const seen = new Set();
        return filtered.filter(chord => {
          const root = chord.name.split(' ')[0];
          if (seen.has(root)) return false;
          seen.add(root);
          return true;
        }).map(chord => ({ ...chord, name: chord.name.split(' ')[0] }));
      }
      return filtered;
    }

    if (instrument === 'bass') {
      // For bass, just find the first chord with the selected root
      const chord = COMMON_CHORDS.find(c => c.name.toLowerCase().startsWith(selectedRoot.toLowerCase()));
      return chord ? [{ ...chord, name: selectedRoot }] : [];
    }

    // Find chords that match root and type
    return COMMON_CHORDS.filter(chord => {
      const name = chord.name.toLowerCase();
      const root = selectedRoot.toLowerCase();
      
      // Ensure the root matches exactly (to avoid C matching C#)
      const nextChar = name[root.length];
      const isCorrectRoot = name.startsWith(root) && 
                           (name.length === root.length || 
                            (nextChar !== '#' && nextChar !== 'b'));
      
      if (!isCorrectRoot) return false;

      // Exclude simplified versions for non-guitar instruments
      if (instrument !== 'guitar' && name.includes('förenklat')) return false;
      
      if (selectedType === 'sus4') return name.includes('sus4');
      if (selectedType === 'sus2') return name.includes('sus2');
      if (selectedType === 'maj7') return name.includes('maj7');
      if (selectedType === 'm7') return name.includes('m7') && !name.includes('maj7');
      if (selectedType === '7') return name.includes('7') && !name.includes('maj7') && !name.includes('m7');
      if (selectedType === 'moll') return name.includes('moll') && !name.includes('m7');
      if (selectedType === 'dur') return (name.includes('dur') || name === root) && 
                                         !name.includes('7') && 
                                         !name.includes('sus') && 
                                         !name.includes('moll');
      
      return false;
    });
  }, [searchTerm, selectedRoot, selectedType, instrument]);

  // Auto-select first chord in filtered list if current selection isn't there
  useEffect(() => {
    if (filteredChords.length > 0 && !filteredChords.find(c => c.name === selectedChord.name)) {
      setSelectedChord(filteredChords[0]);
    }
  }, [filteredChords, selectedChord.name]);

  const handleShare = () => {
    const text = `Kolla in hur man spelar ${selectedChord.name} på ${instrument === 'guitar' ? 'gitarr' : 'piano'}!`;
    if (navigator.share) {
      navigator.share({
        title: 'Gitarr & Pianoackord',
        text: text,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${text} ${window.location.href}`);
      alert('Länk kopierad till urklipp!');
    }
  };

  const handlePrint = () => {
    window.focus();
    if (printQueue.length === 0) {
      // If queue is empty, just print the current selection
      setPrintQueue([selectedChord]);
      // Give React more time to render the print view before triggering print
      setTimeout(() => {
        window.print();
        // Clear the temporary queue after a delay to ensure print dialog captured it
        setTimeout(() => setPrintQueue([]), 1000);
      }, 500);
    } else {
      // Direct call to preserve user gesture context
      window.print();
    }
  };

  const togglePrintQueue = (chord: ChordData) => {
    setPrintQueue(prev => {
      const exists = prev.find(c => c.name === chord.name);
      if (exists) {
        return prev.filter(c => c.name !== chord.name);
      }
      return [...prev, chord];
    });
  };

  const isInPrintQueue = (chordName: string) => {
    return printQueue.some(c => c.name === chordName);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-gray-200 print:bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10 print:hidden">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white">
              <Guitar size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Ackord-visaren</h1>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Lärverktyg för elever</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setInstrument('guitar')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${instrument === 'guitar' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Guitar size={14} />
                Gitarr
              </button>
              <button
                onClick={() => setInstrument('bass')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${instrument === 'bass' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Music size={14} />
                Bas
              </button>
              <button
                onClick={() => setInstrument('piano')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${instrument === 'piano' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Keyboard size={14} />
                Piano
              </button>
              <button
                onClick={() => setInstrument('information')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${instrument === 'information' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <BookOpen size={14} />
                Information
              </button>
            </div>

            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Sök ackord..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent focus:bg-white focus:border-gray-200 rounded-lg text-sm transition-all outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {printQueue.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPrintQueue([])}
                  className="px-2 py-1 text-gray-400 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-wider"
                  title="Rensa utskriftslista"
                >
                  Töm
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all"
                >
                  Skriv ut ackord ({printQueue.length})
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 print:hidden">
        {/* Sidebar: Chord Selection Menu */}
        {instrument !== 'information' && (
          <div className="lg:col-span-4 space-y-8 print:hidden">
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Välj Grundton</h2>
              <div className="grid grid-cols-4 gap-2">
                {rootNotes.map((note) => (
                  <button
                    key={note}
                    onClick={() => {
                      setSelectedRoot(note);
                      setSelectedType('dur');
                      setSearchTerm('');
                    }}
                    className={`
                      py-2 rounded-lg font-bold text-sm transition-all
                      ${selectedRoot === note && !searchTerm
                        ? 'bg-gray-900 text-white shadow-md' 
                        : 'bg-white hover:bg-gray-50 border border-gray-100 text-gray-600'}
                    `}
                  >
                    {note}
                  </button>
                ))}
              </div>
            </div>

            {instrument !== 'bass' && (
              <div className="space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Välj Typ</h2>
                <div className="grid grid-cols-3 gap-2">
                  {chordTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setSelectedType(type.id);
                        setSearchTerm('');
                      }}
                      className={`
                        py-2 rounded-lg font-bold text-sm transition-all
                        ${selectedType === type.id && !searchTerm
                          ? 'bg-emerald-500 text-white shadow-md' 
                          : 'bg-white hover:bg-gray-50 border border-gray-100 text-gray-600'}
                      `}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  {searchTerm 
                    ? 'Sökresultat' 
                    : instrument === 'bass' 
                      ? 'Vald ton' 
                      : filteredChords.length <= 1 
                        ? '' 
                        : `Varianter för ${selectedRoot} ${selectedType}`}
                </h2>
                <span className="text-[10px] font-mono bg-gray-200 px-2 py-0.5 rounded text-gray-600">
                  {filteredChords.length}
                </span>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                {(searchTerm || filteredChords.length > 1) && filteredChords.map((chord) => (
                  <button
                    key={chord.name}
                    onClick={() => setSelectedChord(chord)}
                    className={`
                      flex items-center justify-between p-4 rounded-xl transition-all text-left group
                      ${selectedChord.name === chord.name 
                        ? 'bg-gray-900 text-white shadow-lg shadow-gray-200' 
                        : 'bg-white hover:bg-gray-50 border border-gray-100'}
                    `}
                  >
                    <div className="flex items-center gap-3 flex-1" onClick={() => setSelectedChord(chord)}>
                      <div className={`
                        w-8 h-8 rounded-lg flex items-center justify-center
                        ${selectedChord.name === chord.name ? 'bg-white/20' : 'bg-gray-100 text-gray-400'}
                      `}>
                        <Music size={14} />
                      </div>
                      <span className="font-semibold tracking-tight">{chord.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePrintQueue(chord);
                        }}
                        className={`
                          p-2 rounded-lg transition-all
                          ${isInPrintQueue(chord.name)
                            ? 'bg-emerald-500 text-white'
                            : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}
                        `}
                        title={isInPrintQueue(chord.name) ? "Ta bort från utskrift" : "Lägg till i utskrift"}
                      >
                        <Plus size={14} />
                      </button>
                      {selectedChord.name === chord.name && (
                        <motion.div 
                          layoutId="active-indicator"
                          className={`w-1.5 h-1.5 rounded-full ${selectedChord.name === chord.name ? 'bg-white' : 'bg-gray-900'}`} 
                        />
                      )}
                    </div>
                  </button>
                ))}
                
                {filteredChords.length === 0 && (
                  <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-gray-200">
                    <p className="text-sm text-gray-400 italic">Inga ackord matchade din sökning.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Main Content: Chord Detail or Information */}
        <div className={instrument === 'information' ? 'lg:col-span-12' : 'lg:col-span-8'}>
          <AnimatePresence mode="wait">
            {instrument === 'information' ? (
              <motion.div
                key="information-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <InformationSection />
              </motion.div>
            ) : (
              <motion.div
                key={`${selectedChord.name}-${instrument}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between print:hidden">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Ackord-detaljer</h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => togglePrintQueue(selectedChord)}
                      className={`p-2 rounded-lg transition-colors ${isInPrintQueue(selectedChord.name) ? 'bg-emerald-500 text-white' : 'hover:bg-gray-200 text-gray-500'}`}
                      title={isInPrintQueue(selectedChord.name) ? "Ta bort från utskrift" : "Lägg till i utskrift"}
                    >
                      <Plus size={18} />
                    </button>
                    <button 
                      onClick={handleShare}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-500"
                      title="Dela"
                    >
                      <Share2 size={18} />
                    </button>
                    <button 
                      onClick={handlePrint}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-500"
                      title="Skriv ut"
                    >
                      <Printer size={18} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  {instrument === 'guitar' ? (
                    <ChordDiagram chord={selectedChord} />
                  ) : instrument === 'piano' ? (
                    <PianoDiagram chord={selectedChord} />
                  ) : (
                    <BassDiagram chord={selectedChord} />
                  )}
                  
                  <div className="space-y-6">
                    <div className="p-6 bg-white rounded-2xl border border-gray-100 space-y-4">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Info size={16} />
                        <h3 className="text-[10px] font-bold uppercase tracking-widest">Instruktioner</h3>
                      </div>
                      {instrument === 'guitar' ? (
                        <>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            Siffrorna i cirklarna visar vilket finger du ska använda:
                          </p>
                          <ul className="space-y-3">
                            {[
                              { num: 1, name: 'Pekfinger' },
                              { num: 2, name: 'Långfinger' },
                              { num: 3, name: 'Ringfinger' },
                              { num: 4, name: 'Lillfinger' },
                            ].map((finger) => (
                              <li key={finger.num} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-[10px] font-bold">
                                  {finger.num}
                                </span>
                                <span className="text-sm font-medium text-gray-700">{finger.name}</span>
                              </li>
                            ))}
                          </ul>
                          
                          {filteredChords.length > 1 && (
                            <div className="pt-6 mt-6 border-t border-gray-100">
                              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Variationer</h4>
                              <div className="flex flex-wrap gap-2">
                                {filteredChords.map((chord) => (
                                  <button
                                    key={chord.name}
                                    onClick={() => setSelectedChord(chord)}
                                    className={`
                                      px-3 py-1.5 rounded-lg text-xs font-bold transition-all
                                      ${selectedChord.name === chord.name
                                        ? 'bg-emerald-500 text-white shadow-sm'
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}
                                    `}
                                  >
                                    {chord.name.includes('Förenklat') ? 'Förenklat' : 'Standard'}
                                  </button>
                                ))}
                              </div>
                              <p className="text-[10px] text-gray-400 mt-2 italic">
                                * Förenklade ackord är lättare att spela om du tycker barré är svårt.
                              </p>
                            </div>
                          )}
                        </>
                      ) : instrument === 'piano' ? (
                        <div className="space-y-4">
                          <p className="text-sm text-gray-600 leading-relaxed">
                            Tryck ner tangenterna markerade med grönt för att spela ett {selectedChord.name}.
                          </p>
                          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Noter</p>
                            <p className="text-sm font-mono font-bold text-gray-700">
                              {selectedChord.pianoKeys.map(k => ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'][k]).join(' - ')}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <p className="text-sm text-gray-600 leading-relaxed">
                            På bas spelar man oftast grundtonen. Här ser du var du hittar tonen {selectedRoot} på greppbrädan.
                          </p>
                          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Grundton</p>
                            <p className="text-sm font-mono font-bold text-gray-700">{selectedRoot}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-6 bg-gray-900 rounded-2xl text-white space-y-4 print:hidden">
                      <h4 className="text-xs font-bold uppercase tracking-widest opacity-50">Tips för elever</h4>
                      <p className="text-sm opacity-90 leading-relaxed italic">
                        {instrument === 'guitar' 
                          ? '"Tryck ner strängarna precis bakom bandstaven för att få ett rent ljud. Se till att dina fingrar inte nuddar strängarna bredvid."'
                          : instrument === 'piano'
                          ? '"Håll dina fingrar lätt böjda som om du höll i en apelsin. Slappna av i axlarna medan du spelar."'
                          : '"Använd fingertopparna och tryck bestämt. Låt tonen klinga ut ordentligt innan du byter."'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Technical Grid Accent */}
                <div className="pt-12 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Instrument</p>
                      <p className="font-mono text-sm font-bold capitalize">{instrument === 'guitar' ? 'Gitarr' : instrument === 'piano' ? 'Piano' : 'Bas'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{instrument === 'bass' ? 'Typ' : 'Ackordtyp'}</p>
                      <p className="font-mono text-sm font-bold">
                        {instrument === 'bass' 
                          ? 'Grundton' 
                          : selectedChord.name.includes('maj7') ? 'Maj7'
                          : selectedChord.name.includes('m7') ? 'm7'
                          : selectedChord.name.includes('7') ? 'Septima'
                          : selectedChord.name.includes('sus4') ? 'sus4'
                          : selectedChord.name.includes('sus2') ? 'sus2'
                          : selectedChord.name.includes('moll') ? 'Moll' 
                          : 'Dur'}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-12 border-t border-gray-200 mt-12 print:hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 opacity-40 grayscale">
          <p className="text-[10px] font-bold uppercase tracking-widest">© 2026 Ackord-visaren</p>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-bold uppercase tracking-widest">Pedagogiskt verktyg</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Musikundervisning</span>
          </div>
        </div>
      </footer>
      {/* Print View */}
      <div className="hidden print:block p-8 bg-white min-h-screen">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="border-b-2 border-gray-900 pb-6 flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-black tracking-tighter">Ackord-visaren</h1>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Utskrift av valda ackord</p>
            </div>
            <p className="text-sm font-mono text-gray-400">{new Date().toLocaleDateString('sv-SE')}</p>
          </div>

          {instrument === 'guitar' && (
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
              <div className="flex items-center gap-2 text-gray-900 mb-4">
                <Info size={16} />
                <h3 className="text-xs font-bold uppercase tracking-widest">Instruktioner för gitarr</h3>
              </div>
              <div className="flex flex-wrap gap-8">
                {[
                  { num: 1, name: 'Pekfinger' },
                  { num: 2, name: 'Långfinger' },
                  { num: 3, name: 'Ringfinger' },
                  { num: 4, name: 'Lillfinger' },
                ].map((finger) => (
                  <div key={finger.num} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-[10px] font-bold">
                      {finger.num}
                    </span>
                    <span className="text-sm font-medium text-gray-700">{finger.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-12">
            {printQueue.map((chord) => (
              <div key={chord.name} className="space-y-4 break-inside-avoid">
                <div className="flex flex-col items-center">
                  {instrument === 'guitar' ? (
                    <ChordDiagram chord={chord} />
                  ) : instrument === 'piano' ? (
                    <PianoDiagram chord={chord} />
                  ) : (
                    <BassDiagram chord={chord} />
                  )}
                </div>
              </div>
            ))}
          </div>

          <footer className="pt-12 border-t border-gray-100 text-center">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Genererad via Ackord-visaren</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
